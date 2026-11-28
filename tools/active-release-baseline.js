'use strict';
// Only a guarded production deployment may advance this machine's cache anchor.
// The cache is disposable. No network call and no operator override are required.
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const sha = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const hash = s => typeof s === 'string' && /^[0-9a-f]{64}$/.test(s);
const commit = s => typeof s === 'string' && /^[0-9a-f]{40}$/.test(s);
const name = 'canonical-release-render-v1.json';
function git(root,...args) {
  return execFileSync('git',['-C',root,...args],{encoding:'utf8',stdio:['ignore','pipe','pipe'],
    env:{PATH:process.env.PATH,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null',GIT_NO_REPLACE_OBJECTS:'1'}}).trim();
}
function official(root) {
  return fs.realpathSync(git(root,'rev-parse','--show-toplevel')) === fs.realpathSync(root) &&
    /^(?:git@github\.com:|https:\/\/github\.com\/|ssh:\/\/git@github\.com\/)ipitchford\/evidence-press-site(?:\.git)?$/.test(git(root,'config','--local','--get','remote.origin.url'));
}
function privateDir(dir,create) {
  if (create && !fs.existsSync(dir)) {try {fs.mkdirSync(dir,{mode:0o700});} catch(e){if(e.code!=='EEXIST') throw e;}}
  const st=fs.lstatSync(dir);
  if (!st.isDirectory() || st.uid!==process.getuid() || (st.mode & 0o077) || dir!==fs.realpathSync(dir)) throw Error('unsafe cache directory');
}
function location(create,options) {
  // options.directory exists only for isolated unit tests; the CLI accepts no path override.
  const dir=options?.directory || path.join(os.userInfo().homedir(),'Library','Caches','org.evidencepress.release-build');
  privateDir(dir,create);
  return path.join(dir,name);
}
function bytes(file,limit,privateOnly) {
  if(!path.isAbsolute(file) || fs.realpathSync(file)!==file) throw Error('expected absolute regular path');
  const fd=fs.openSync(file,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK);
  try {const s=fs.fstatSync(fd);
    if (!s.isFile() || (privateOnly && (s.uid!==process.getuid() || (s.mode&0o077))) || s.size>limit) throw Error('unsafe receipt or pointer');
    const b=fs.readFileSync(fd); if(b.length!==s.size) throw Error('incomplete read'); return b;
  } finally {fs.closeSync(fd);}
}
function selection(root,options) {
  try {
    if(process.env.CI || process.env.GITHUB_ACTIONS || process.env.EP_FORCE_FULL_RENDER==='1') return null;
    const p=JSON.parse(bytes(location(false,options),8192,true));
    if(p.version!==1 || !commit(p.commit) || !hash(p.receiptSha256) || typeof p.receiptPath!=='string' || !official(root)) return null;
    git(root,'merge-base','--is-ancestor',p.commit,'HEAD');
    return {receiptPath:p.receiptPath,receiptSha256:p.receiptSha256,sourceCommit:p.commit};
  } catch {return null;}
}
function remember(root,deployment,options) {
  if (!official(root)) throw Error('not the canonical site checkout');
  const head=git(root,'rev-parse','HEAD');
  if(!commit(head) || git(root,'rev-parse','refs/remotes/origin/main')!==head) throw Error('not the checked-out origin/main revision');
  const d=JSON.parse(bytes(deployment,128*1024,true));
  if(d.publication?.canonical!=='https://evidencepress.org/' || d.publication.status!=='canonical-readback-passed' ||
     d.sourceCommit!==head || !hash(d.buildReceipt?.sha256) || !hash(d.artifactSha256) || !hash(d.buildReceiptSha256)) throw Error('unconfirmed deployment');
  const file=d.buildReceipt.path;
  const raw=bytes(file,64*1024*1024,true);
  if(sha(raw)!==d.buildReceipt.sha256) throw Error('deployment/build receipt hash mismatch');
  const {receiptSha256,...b}=JSON.parse(raw);
  if(!['local-composite-build','local-composite-merge-promotion'].includes(b.kind) || b.schemaVersion!==1 || b.input?.head!==head ||
      b.output?.dist?.sha256!==d.artifactSha256 || receiptSha256!==d.buildReceiptSha256 ||
      sha(JSON.stringify(b))!==receiptSha256) throw Error('unbound build receipt');
  const target=location(true,options), tmp=target+'.'+crypto.randomBytes(12).toString('hex');
  const entry={version:1,commit:head,receiptPath:file,receiptSha256:d.buildReceipt.sha256};
  fs.writeFileSync(tmp,JSON.stringify(entry)+'\n',{flag:'wx',mode:0o600});
  try {fs.renameSync(tmp,target);} finally {if(fs.existsSync(tmp)) fs.unlinkSync(tmp);}
}
if(require.main===module) {
  try {
    if(process.argv.length!==4 || process.argv[2]!=='remember') throw Error('usage: active-release-baseline.js remember DEPLOYMENT_RECEIPT');
    remember(path.resolve(__dirname,'..'),path.resolve(process.argv[3]));
  } catch(e){ console.error('Release render baseline not recorded: '+e.message);process.exitCode=1; }
}
module.exports={selection,remember};
