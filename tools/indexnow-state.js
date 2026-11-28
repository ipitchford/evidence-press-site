'use strict';
// Durable private outbox. No HTTP here: the caller verifies the deployment,
// then supplies an actual provider response to accept() under a single lock.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const {createHash,randomUUID} = require('node:crypto'), {spawnSync} = require('node:child_process');
const {leafPath}=require('./indexnow-delta');
const C = fs.constants, LIMIT = 128 * 1024 * 1024;
const sha = data => createHash('sha256').update(data).digest('hex');
const hash = x => typeof x === 'string' && /^[0-9a-f]{64}$/.test(x);
const obj = x => x != null && [Object.prototype,null].includes(Object.getPrototypeOf(x));
const validUrl = s => {try {leafPath(s);return true;} catch {return false;}};
function snapshot(input) {
  if (!obj(input)) throw Error('invalid IndexNow snapshot');
  const keys = Object.keys(input).sort();
  if (!keys.length || keys.some(k => !validUrl(k) || !hash(input[k]))) throw Error('invalid IndexNow snapshot entries');
  const copy = Object.fromEntries(keys.map(k => [k,input[k]]));
  return {id:sha(JSON.stringify(copy)),snapshot:copy};
}
function proof(e) {
  if (!obj(e) || !hash(e.deploymentReceiptSha256) || !hash(e.artifactSha256) ||
      typeof e.sourceCommit !== 'string' || !/^[0-9a-f]{40}$/.test(e.sourceCommit)) throw Error('invalid legacy acceptance evidence');
  return {deploymentReceiptSha256:e.deploymentReceiptSha256,artifactSha256:e.artifactSha256,sourceCommit:e.sourceCommit};
}
function getDir(override) {
  const home=os.userInfo().homedir, d=override ?? (process.platform === 'darwin'
    ? path.join(home,'Library','Application Support','EvidencePress','indexnow')
    : path.join(home,'.local','state','evidencepress','indexnow'));
  if (!path.isAbsolute(d) || path.normalize(d)!==d) throw Error('absolute canonical outbox directory required');
  const missing=[]; let at=d;
  while (!fs.lstatSync(at,{throwIfNoEntry:false})) {missing.push(at);at=path.dirname(at);}
  if (fs.realpathSync(at)!==at || !fs.lstatSync(at).isDirectory()) throw Error('unsafe outbox directory');
  for(const n of missing.reverse()) {
    try {fs.mkdirSync(n,{mode:0o700});} catch(e) {if(e.code!=='EEXIST') throw e;}
    if (fs.realpathSync(n)!==n || !fs.lstatSync(n).isDirectory()) throw Error('unsafe outbox directory');
  }
  const s=fs.lstatSync(d);
  if (s.uid!==process.getuid() || (s.mode&0o077)) throw Error('outbox directory must be owner-only');
  return d;
}
function privateFile(fd) {
  const s=fs.fstatSync(fd);
  if(!s.isFile() || s.nlink!==1 || s.uid!==process.getuid() || (s.mode&0o077)) throw Error('unsafe outbox file');
  return s;
}
function write(dir,file,data) {
  const body=JSON.stringify(data), bytes=JSON.stringify({sha256:sha(body),data})+'\n';
  if (Buffer.byteLength(bytes)>LIMIT) throw Error('outbox state too large');
  const tmp=path.join(dir,'.state-'+randomUUID());
  const fd=fs.openSync(tmp,'wx',0o600);
  try {
    try {fs.writeFileSync(fd,bytes);fs.fsyncSync(fd);} finally {fs.closeSync(fd);}
    fs.renameSync(tmp,file);
    const parent=fs.openSync(dir,C.O_RDONLY|C.O_DIRECTORY);
    try {fs.fsyncSync(parent);} finally {fs.closeSync(parent);}
  } finally {try {fs.unlinkSync(tmp);} catch(e){if(e.code!=='ENOENT') throw e;}}
}
function load(file,lockfd) {
  let fd;
  try {fd=fs.openSync(file,C.O_RDONLY|C.O_NOFOLLOW|C.O_NONBLOCK);}
  catch(e) {
    if(e.code!=='ENOENT') throw e;
    if(fs.fstatSync(lockfd).size) throw Error('established outbox checkpoint is missing');
    return {version:1,accepted:null,pending:null};
  }
  let payload;
  try {
    const size=privateFile(fd).size;
    if(!size || size>LIMIT) throw Error('bad outbox state size');
    const bytes=fs.readFileSync(fd);
    if(bytes.length!==size) throw Error('incomplete outbox state');
    const env=JSON.parse(bytes);
    if(!hash(env.sha256) || sha(JSON.stringify(env.data))!==env.sha256) throw Error('outbox checksum differs');
    payload=env.data;
  } finally {fs.closeSync(fd);}
  if(!obj(payload) || payload.version!==1) throw Error('unknown checkpoint version');
  for(const ref of [payload.accepted,payload.pending]) {
    if(ref!==null && (!obj(ref) || snapshot(ref.snapshot).id!==ref.id)) throw Error('bad outbox snapshot identity');
  }
  if(payload.accepted?.legacyEvidence) proof(payload.accepted.legacyEvidence);
  const pending=payload.pending;
  if(pending && (!Number.isInteger(pending.batchSize) || pending.batchSize<1 || pending.batchSize>10000 ||
     !Array.isArray(pending.remaining) || !pending.remaining.length ||
     new Set(pending.remaining).size!==pending.remaining.length ||
     pending.remaining.some(u=>!validUrl(u) || (!Object.hasOwn(pending.snapshot,u) && !Object.hasOwn(payload.accepted?.snapshot ?? {},u)))))
    throw Error('invalid pending URLs');
  return payload;
}

async function withOutbox(fn,{diff,directory,batchSize=10000}={}) {
  if(typeof fn!=='function' || typeof diff!=='function' || !Number.isInteger(batchSize) ||
      batchSize<1 || batchSize>10000) throw Error('invalid outbox options');
  const dir=getDir(directory), file=path.join(dir,'checkpoint-v1.json');
  // flock is associated with the open file description shared with child fd 3.
  // The parent keeps it for the whole callback, including HTTP awaits. Closing
  // it (also on a crash) unlocks automatically. Never unlink the lock inode.
  const fd=fs.openSync(path.join(dir,'outbox.lock'),C.O_RDWR|C.O_CREAT|C.O_NOFOLLOW|C.O_NONBLOCK,0o600);
  let active=false;
  try {
    privateFile(fd);
    const lock=spawnSync('/usr/bin/python3',['-I','-c',[
      'import fcntl,sys','try: fcntl.flock(3, fcntl.LOCK_EX | fcntl.LOCK_NB)',
      'except BlockingIOError: sys.exit(75)'].join('\n')],{stdio:['ignore','ignore','pipe',fd],timeout:10000});
    if(lock.error) throw lock.error;
    if(lock.status!==0) throw Error(lock.status===75 ? 'IndexNow outbox is busy' : 'could not lock IndexNow outbox');
    let state=load(file,fd), outstanding=null;
    active=true;
    function check(){if(!active) throw Error('outbox session is closed');}
    function save(next) {
      try {
        write(dir,file,next);
        if(!fs.fstatSync(fd).size){fs.writeSync(fd,'1',0,'utf8');fs.fsyncSync(fd);}
      } catch(e) {active=false;throw e;} // No further writes if durability is uncertain.
      state=next; outstanding=null;
    }
    function current() {
      check();
      return {pristine:!state.accepted&&!state.pending,acceptedId:state.accepted?.id??null,
        pendingId:state.pending?.id??null,remainingCount:state.pending?.remaining.length??0};
    }
    const api={
      current,
      seedAccepted(input,evidence) {
        check(); if(!current().pristine) throw Error('cannot seed an established outbox');
        // Caller has verified the prior full-sitemap deployment, build, and actual acceptance.
        save({...state,accepted:{...snapshot(input),legacyEvidence:proof(evidence)}}); return current();
      },
      plan(input) {
        check(); const target=snapshot(input);
        if(state.pending){
          if(state.pending.id!==target.id) throw Error('pending IndexNow target: resume pending URLs before planning a newer target');
          return current();
        }
        if(state.accepted?.id===target.id) return current();
        const from=state.accepted?.snapshot??{}, urls=diff({...from},{...target.snapshot});
        // Ensure every changed, new and removed URL is accounted for, even if
        // an injected or upgraded diff implementation is incomplete.
        const expected=new Set([...Object.keys(from),...Object.keys(target.snapshot)].filter(k=>from[k]!==target.snapshot[k]));
        if(!Array.isArray(urls)||urls.length!==expected.size||urls.some(u=>!expected.delete(u))||expected.size||!urls.length)
          throw Error('diff does not cover the changed URLs exactly');
        save({...state,pending:{...target,batchSize,remaining:[...urls]}}); return current();
      },
      next() {
        check(); if(!state.pending) return null;
        if(!outstanding){const urls=Object.freeze(state.pending.remaining.slice(0,state.pending.batchSize));
          outstanding=Object.freeze({id:sha(JSON.stringify([state.pending.id,urls])),urls});}
        return outstanding;
      },
      accept(batch,status) {
        check();
        if(!batch || batch!==outstanding || !state.pending || ![200,202].includes(status)) throw Error('expected current batch and HTTP 200 or 202');
        const {id,snapshot:target,remaining}=state.pending, rest=remaining.slice(batch.urls.length);
        save(rest.length ? {...state,pending:{...state.pending,remaining:rest}}
          : {...state,accepted:{id,snapshot:target},pending:null});
        return current();
      }
    };
    return await fn(Object.freeze(api));
  } finally {active=false;fs.closeSync(fd);}
}
module.exports={withOutbox};
