#!/usr/bin/env node
'use strict';
const fs=require('node:fs'), path=require('node:path'), os=require('node:os'), crypto=require('node:crypto');
const assert=require('node:assert/strict');
const {openBaseline,writeInputManifest,FILES,runtimeToolchain}=require('./release-render-cache');
const {inventory}=require('./build-artifact');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const root=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'ep-render-cache-test-')));
const slug='science-example', inputKey=sha('current inputs'), another='no-longer-present';
let receipts=0;
try {
  const trusted=path.join(root,'trusted'); fs.mkdirSync(trusted);
  const source=path.join(trusted,'full'); fs.mkdirSync(source);
  writeInputManifest(source,{[slug]:inputKey,[another]:sha('another')});
  const text=name=>slug+' '+name+'\n';
  fs.mkdirSync(path.join(source,'releases',slug),{recursive:true});
  for(const name of FILES) fs.writeFileSync(path.join(source,'releases',slug,name),text(name));
  const dist=inventory(source),baseline=path.join(trusted,'sha256-'+dist.sha256);
  fs.renameSync(source,baseline);
  const sourceCommit='b'.repeat(40), reviewedHead='a'.repeat(40);
  const body={schemaVersion:1,kind:'local-composite-build',input:{head:sourceCommit,toolchain:runtimeToolchain()},output:{dist}};
  function receipt(payload=body,innerHash=sha(JSON.stringify(payload))){
    const bytes=JSON.stringify({...payload,receiptSha256:innerHash},null,2)+'\n';
    const receiptPath=path.join(trusted,'receipt-'+ ++receipts+'.json');
    fs.writeFileSync(receiptPath,bytes);
    return {receiptPath,receiptSha256:sha(bytes)};
  }
  function directory(name){ const d=path.join(root,name);fs.mkdirSync(d);return d; }
  const pin=receipt(),cache=openBaseline(pin); assert.ok(cache);
  assert.ok(openBaseline({...pin,sourceCommit}));
  assert.equal(openBaseline({...pin,sourceCommit:reviewedHead}),null);
  const reviewed={head:reviewedHead,receiptSha256:sha('reviewed inner'),fileSha256:sha('reviewed file')};
  const promoted={...body,kind:'local-composite-merge-promotion',reviewed,inputSha256:sha(JSON.stringify(body.input))};
  const promotionPin=receipt(promoted),promotionCache=openBaseline({...promotionPin,sourceCommit});
  assert.equal(promotionCache.readRelease({slug,inputKey})['paper.json'].toString(),text('paper.json'));
  assert.equal(openBaseline(promotionPin),null);
  assert.equal(openBaseline({...promotionPin,sourceCommit:reviewed.head}),null);
  assert.equal(openBaseline({...promotionPin,sourceCommit:sha('wrong kind of digest')}),null);
  for(const variant of [null,{}, {...reviewed,head:sourceCommit}, {...reviewed,head:'main'},
      {...reviewed,receiptSha256:null}, {...reviewed,fileSha256:'not-a-sha256'},
      {...reviewed,fileSha256:reviewed.receiptSha256}]) {
    assert.equal(openBaseline({...receipt({...promoted,reviewed:variant}),sourceCommit}),null);
  }
  assert.equal(openBaseline({...receipt({...promoted,inputSha256:sha('wrong input')}),sourceCommit}),null);
  assert.equal(openBaseline({...promotionPin,receiptSha256:reviewed.fileSha256,sourceCommit}),null);
  const outDir=directory('out'), request={slug,inputKey,files:FILES,outDir};
  assert.equal(cache.restore(request),true);
  for(const name of FILES) assert.deepEqual(fs.readFileSync(path.join(outDir,'releases',slug,name),'utf8'),text(name));
  assert.throws(()=>cache.restore(request)); // no overwriting work in progress
  assert.equal(openBaseline(),null);
  assert.equal(openBaseline({receiptPath:pin.receiptPath}),null);
  assert.equal(openBaseline({...pin,receiptSha256:'0'.repeat(64)}),null);
  assert.equal(openBaseline({...pin,receiptPath:'not/absolute'}),null);
  assert.equal(openBaseline(receipt(body,'0'.repeat(64))),null);
  assert.equal(openBaseline(receipt({...body,input:{toolchain:{...body.input.toolchain,arch:'different'}}})),null);
  assert.equal(openBaseline(receipt({...body,output:{dist:{...dist,files:[]}}})),null);
  const alien={...body.input.toolchain,tools:{node:{sha256:sha('different executable')}}};
  assert.equal(openBaseline(receipt({...body,input:{toolchain:alien}})),null);
  const fakePin=receipt({...body,kind:'other'});
  assert.equal(openBaseline(fakePin),null);
  assert.equal(openBaseline({...fakePin,receiptSha256:pin.receiptSha256}),null);
  assert.equal(cache.restore({...request,inputKey:sha('changed input')}),false);
  assert.equal(cache.restore({...request,slug:'not-in-baseline'}),false);
  assert.equal(cache.restore({...request,slug:'../escape'}),false);
  assert.equal(cache.restore({...request,files:[...FILES.slice(1),'../outside']}),false);
  assert.equal(cache.restore({...request,files:FILES.slice(1)}),false);
  const ordered=directory('ordered');writeInputManifest(ordered,{[another]:sha('another'),[slug]:inputKey});
  assert.deepEqual(fs.readFileSync(path.join(ordered,'api/release-render-inputs.json')),
    fs.readFileSync(path.join(baseline,'api/release-render-inputs.json')));
  assert.throws(()=>writeInputManifest(directory('bad-manifest'),{'../escape':inputKey}));
  const f=path.join(baseline,'releases',slug,'paper.json'),orig=fs.readFileSync(f),outside=path.join(root,'outside');
  fs.writeFileSync(outside,orig);const clean=directory('corrupt');
  const reject=()=>{assert.equal(cache.restore({...request,outDir:clean}),false);
    assert.deepEqual(fs.readdirSync(clean),[]);};
  fs.writeFileSync(f,Buffer.alloc(orig.length,0x41)); reject();
  fs.unlinkSync(f); reject();
  fs.symlinkSync(outside,f);reject();fs.unlinkSync(f);fs.writeFileSync(f,orig);
  const parent=path.dirname(f),moved=path.join(root,'redirected-ancestor');
  fs.renameSync(parent,moved);fs.symlinkSync(moved,parent);reject();
  fs.unlinkSync(parent);fs.renameSync(moved,parent);
  const receiptAlias=path.join(root,'receipt-alias');fs.symlinkSync(pin.receiptPath,receiptAlias);
  assert.equal(openBaseline({...pin,receiptPath:receiptAlias}),null);
  const dest=directory('unsafe-output'),foreignDir=directory('foreign');
  fs.symlinkSync(foreignDir,path.join(dest,'releases'));assert.throws(()=>cache.restore({...request,outDir:dest}));
  assert.deepEqual(fs.readdirSync(foreignDir),[]);
  const manifest=path.join(baseline,'api/release-render-inputs.json');
  fs.appendFileSync(manifest,' ');assert.equal(openBaseline(pin),null);
  console.log('release-render-cache: authenticated cold/warm restore, runtime binding, corrupt or missing baseline, traversal, source/destination symlinks and deterministic keys passed');
} finally { fs.rmSync(root,{recursive:true,force:true}); }
