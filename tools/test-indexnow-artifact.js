'use strict';
const fs=require('node:fs'), os=require('node:os'), path=require('node:path'), cp=require('node:child_process');
const assert=require('node:assert/strict'), crypto=require('node:crypto');
const api=require('./indexnow-artifact'), anchor=require('./active-release-baseline'), {inventory}=require('./build-artifact');
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
const digest=v=>hash(JSON.stringify(v));
const site=path.resolve(__dirname,'..'), tmp=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'ep-indexnow-artifact-')));
const signedFile=path.join(tmp,'receipt.json'), deployFile=path.join(tmp,'deployment-123.json');
const old='5b2d8565dde56b07f3d0e7c7ccad91be648ca57f', oldAnchor=anchor.selection, url='https://evidencepress.org/';
const write=(f,bytes)=>fs.writeFileSync(f,bytes,{mode:0o600});
function save(file,obj) { write(file,JSON.stringify(obj)); }
function sign(obj) {return {...obj,receiptSha256:digest(obj)};}
let checks=0;
function reject(fn,re) {assert.throws(fn,re);checks++;}
try {
  const hasLegacy=cp.spawnSync('git',['-C',site,'cat-file','-e',old+':site.config.json'],{stdio:'ignore'}).status===0;
  const key=hasLegacy?JSON.parse(cp.execFileSync('git',['-C',site,'show',old+':site.config.json'])).indexNowKey:'fixture0000';
  const unsealed=path.join(tmp,'new');
  fs.mkdirSync(unsealed);fs.mkdirSync(path.join(unsealed,'api'));
  const build=JSON.stringify({sourceCommitFull:old}), xml='<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>'+url+'</loc></url></urlset>';
  write(path.join(unsealed,'api/build.json'),build);write(path.join(unsealed,'sitemap.xml'),xml);
  write(path.join(unsealed,'index.html'),'old public page');write(path.join(unsealed,key+'.txt'),key);
  const dist=inventory(unsealed), dir=path.join(tmp,'sha256-'+dist.sha256);fs.renameSync(unsealed,dir);
  const input={head:old}, record={schemaVersion:1,kind:'local-composite-build',input,inputSha256:digest(input),output:{dist}};
  const r=sign(record); save(signedFile,r);
  const h=hash(fs.readFileSync(signedFile));
  const d={schemaVersion:1,publication:{canonical:url,status:'canonical-readback-passed'},sourceCommit:old,
    buildReceipt:{path:signedFile,sha256:h},buildReceiptSha256:r.receiptSha256,artifactSha256:dist.sha256,
    discovery:{status:'accepted',provider:'IndexNow',retryCommand:null}};
  const a={receiptPath:signedFile,receiptSha256:h,sourceCommit:old};
  save(deployFile,d);
  const get=()=>api.loadTarget(signedFile);
  assert.deepEqual(get(),{sourceCommit:old,artifactSha256:dist.sha256,snapshot:{[url]:hash('old public page')},
    buildSha256:hash(build),sitemapSha256:hash(xml)});checks++;
  for(const f of ['api/build.json','sitemap.xml','index.html']) {
    const p=path.join(dir,f), raw=fs.readFileSync(p);
    write(p,'wrong bytes');reject(get,/inventory|sealed receipt/);write(p,raw);
  }
  save(signedFile,{...r,createdAt:'modified'});reject(get,/invalid build receipt/);
  save(signedFile,sign({...record,input:{head:'c'.repeat(40)}}));reject(get,/invalid build receipt/);
  save(signedFile,sign({...record,output:{dist:{...dist,files:dist.files.slice(1)}}}));reject(get,/invalid frozen site inventory/);
  save(signedFile,sign({...record,kind:'local-composite-merge-promotion'}));reject(get,/unbound merge promotion/);
  save(signedFile,r);
  const shortcut=path.join(tmp,'alias.json');fs.symlinkSync(signedFile,shortcut);
  reject(()=>api.loadTarget(shortcut),/unsafe/);
  // Isolate the independent anchor: tests neither read nor write the user's
  // pointer. Production selection has no option to supply an arbitrary hash.
  const seed=()=>api.legacySeed(site,deployFile);
  anchor.selection=()=>null;reject(seed,/no independent canonical/);
  anchor.selection=()=>a;
  for(const changed of [{sourceCommit:'b'.repeat(40)},{buildReceipt:{path:signedFile,sha256:'f'.repeat(64)}},
    {publication:{...d.publication,status:'uploaded'}},{publication:{...d.publication,canonical:'https://example.com/'}},
    {discovery:{...d.discovery,status:'failed'}},{discovery:{...d.discovery,status:'skipped'}},
    {discovery:{...d.discovery,provider:'other'}},{discovery:{...d.discovery,retryCommand:'retry'}}]){
    save(deployFile,{...d,...changed});reject(seed,/anchored build/);
  }
  save(deployFile,d);
  anchor.selection=()=>({...a,sourceCommit:'a'.repeat(40)});save(deployFile,{...d,sourceCommit:'a'.repeat(40)});
  reject(seed,/unrecognized legacy|unable to verify the deployed/);
  anchor.selection=()=>a;save(deployFile,d);
  // The canonical site's CI uses full Git history. A shallow source archive
  // without the historical policy blobs cannot admit a real legacy seed.
  if(hasLegacy){
    assert.deepEqual(seed(),{snapshot:get().snapshot,evidence:{deploymentReceiptSha256:hash(fs.readFileSync(deployFile)),
      artifactSha256:dist.sha256,sourceCommit:old}});checks++;
    for(const changed of [{artifactSha256:hash('another artifact')},{buildReceiptSha256:hash('another receipt')}]) {
      save(deployFile,{...d,...changed});reject(seed,/do not match/);
    }
    save(deployFile,d);write(path.join(dir,key+'.txt'),'different');reject(seed,/differs/);write(path.join(dir,key+'.txt'),key);
    write(signedFile,JSON.stringify(r,null,2));reject(seed,/differs from the guarded/);save(signedFile,r);
  } else console.log('Historical Git blobs unavailable: positive legacy bootstrap not exercised (refused in production).');
  console.log('IndexNow artifact and legacy evidence: '+checks+' checks passed.');
} finally {anchor.selection=oldAnchor;fs.rmSync(tmp,{recursive:true,force:true});}
