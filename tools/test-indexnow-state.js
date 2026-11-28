#!/usr/bin/env node
'use strict';
const fs=require('node:fs'), path=require('node:path'), os=require('node:os'), assert=require('node:assert/strict');
const {createHash}=require('node:crypto'), {fork}=require('node:child_process'), {once}=require('node:events');
const {withOutbox}=require('./indexnow-state'), {diff}=require('./indexnow-delta');
const sha=s=>createHash('sha256').update(s).digest('hex'), p='https://evidencepress.org/';
const [a,b,c,d]=['a','b','c','d'].map(n=>p+n+'/'), old={[a]:sha('a1'),[b]:sha('b1')},
  target={[a]:sha('a2'),[c]:sha('c1')}, latest={[a]:sha('a1'),[b]:sha('b1'),[d]:sha('d1')};
const evidence={sourceCommit:'a'.repeat(40),deploymentReceiptSha256:sha('deployment bytes'),artifactSha256:sha('inventory')};
async function main(){
  if(process.argv[2]==='--crash-worker'){
    return withOutbox(async box=>{
      box.plan(target);process.send({urls:box.next().urls}); // A request might have reached the provider. No acknowledgement.
      await new Promise(()=>{setInterval(()=>{},1000);});
    },{directory:process.argv[3],diff,batchSize:1});
  }
  const tmp=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'ep-indexnow-state-')));
  const directory=path.join(tmp,'isolated'), opts={directory,diff,batchSize:1};
  const use=(fn,extra={})=>withOutbox(fn,{...opts,...extra});
  let child;
  try {
    let saved, stale;
    assert.equal(await use(box=>{
      assert.equal(box.current().pristine,true);assert.equal(box.next(),null);saved=box;
      assert.throws(()=>box.seedAccepted(old,{...evidence,sourceCommit:'broken'}),/evidence/);
      box.seedAccepted(old,evidence);assert.throws(()=>box.seedAccepted(old,evidence),/established/);return 'callback result';
    }),'callback result');
    assert.throws(()=>saved.plan(latest),/closed/);
    const initial=await use(box=>box.current().acceptedId);assert.ok(initial);
    await use(box=>{
      assert.equal(box.plan({...old}).remainingCount,0);assert.equal(box.next(),null);
      assert.throws(()=>box.plan({[p+'../']:sha('bad')}),/snapshot/);
    });
    await assert.rejects(use(box=>box.plan(target),{diff:()=>[a]}),/cover/);
    await use(box=>assert.equal(box.current().pendingId,null));
    // Real separate processes, not a mocked pid/timeout: force the worker to
    // die between getting a batch and acknowledging it, then resume the same
    // batch from another process. No stale lock cleanup or network activity.
    child=fork(__filename,['--crash-worker',directory],{stdio:['ignore','ignore','inherit','ipc']});
    const exit=once(child,'exit');
    const wait=await Promise.race([once(child,'message'),exit.then(()=>{throw Error('lock worker exited early');})]);
    assert.deepEqual(wait[0].urls,[a]);
    await assert.rejects(use(()=>{throw Error('second sender entered');}),/busy/);
    child.kill('SIGKILL');await exit;child=null;
    await use(box=>{
      assert.equal(box.current().acceptedId,initial);assert.equal(box.current().remainingCount,3);
      assert.throws(()=>box.plan(latest),/pending/);const first=box.next();stale=first;
      assert.deepEqual(first.urls,[a]);assert.equal(box.next(),first);
      assert.throws(()=>box.accept(first,429),/HTTP/);assert.throws(()=>box.accept(first,undefined),/HTTP/);
      box.accept(first,202);assert.throws(()=>box.accept(first,202),/current batch/);
      assert.equal(box.current().acceptedId,initial);assert.equal(box.current().remainingCount,2);
    });
    await assert.rejects(use(box=>{assert.deepEqual(box.next().urls,[b]);throw Error('unknown response');}),/unknown response/);
    await use(box=>{
      const second=box.next();assert.deepEqual(second.urls,[b]);assert.throws(()=>box.accept(stale,200),/current batch/);
      box.accept(second,200);const final=box.next();assert.deepEqual(final.urls,[c]);box.accept(final,202);
      assert.notEqual(box.current().acceptedId,initial);assert.equal(box.current().remainingCount,0);assert.equal(box.next(),null);
      assert.equal(box.plan(target).remainingCount,0);
      // A later deployment restores a previous value and re-adds a removed
      // URL. Draining then diffing must retain both, as well as new/deleted URLs.
      box.plan(latest);assert.deepEqual(box.next().urls,[a,b,c,d]);box.accept(box.next(),200);
    },{batchSize:10000});
    assert.equal(await use(box=>box.plan(latest).remainingCount),0);
    const cp=path.join(directory,'checkpoint-v1.json'), lock=path.join(directory,'outbox.lock'), raw=fs.readFileSync(cp);
    assert.equal(fs.statSync(cp).mode&0o777,0o600);assert.equal(fs.statSync(directory).mode&0o777,0o700);
    for(const f of [cp,lock]) {
      fs.chmodSync(f,0o644);await assert.rejects(use(()=>{}),/unsafe/);fs.chmodSync(f,0o600);
      fs.renameSync(f,f+'.orig');fs.symlinkSync(f+'.orig',f);await assert.rejects(use(()=>{}));
      fs.unlinkSync(f);fs.renameSync(f+'.orig',f);
    }
    fs.chmodSync(directory,0o750);await assert.rejects(use(()=>{}),/owner-only/);fs.chmodSync(directory,0o700);
    const alias=path.join(tmp,'alias');fs.symlinkSync(directory,alias);await assert.rejects(use(()=>{},{directory:alias}),/unsafe/);
    const corrupt=JSON.parse(raw);corrupt.data.accepted=null;fs.writeFileSync(cp,JSON.stringify(corrupt));
    await assert.rejects(use(()=>{}),/checksum/);fs.unlinkSync(cp);
    await assert.rejects(use(()=>{}),/checkpoint is missing/);fs.writeFileSync(cp,raw,{mode:0o600});
    const other=path.join(tmp,'fresh');await use(box=>{
      assert.equal(box.plan(old).remainingCount,2);const pending=box.next();assert.deepEqual(pending.urls,[a,b]);
      assert.throws(()=>box.seedAccepted(old,evidence),/established/);box.accept(pending,202);assert.equal(box.plan(old).remainingCount,0);
    },{directory:other,batchSize:2});
    console.log('IndexNow outbox: exact/retry/reversion/partial-acceptance, durable kernel exclusion and crash recovery, secure paths/modes and corruption controls passed');
  } finally {if(child && child.exitCode===null && child.signalCode===null) child.kill('SIGKILL');fs.rmSync(tmp,{recursive:true,force:true});}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
