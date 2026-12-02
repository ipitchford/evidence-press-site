'use strict';
// This module decides only which of the already-established browser corpus
// cases must run. The caller authenticates the previous successful CI run;
// an arbitrary JSON snapshot is not proof. There is no external cache lookup.
const fs=require('node:fs'), path=require('node:path'), crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const {corpus,inventorySha256}=require('./browser-corpus-cases');
const sha=b=>crypto.createHash('sha256').update(b).digest('hex');
const hash=o=>sha(JSON.stringify(o));
const digest=s=>typeof s==='string'&&s.length===64&&/^[a-f0-9]{64}$/.test(s);
const object=o=>o!==null&&typeof o==='object'&&[null,Object.prototype].includes(Object.getPrototypeOf(o));
const groups=['releasePages','releaseHeroes','articlePaths'];
const types={releasePages:'release-page',releaseHeroes:'release-hero',articlePaths:'article-page'};
const views=k=>k==='releaseHeroes'?['default']:['desktop','mobile'];
const slug=s=>typeof s==='string'&&s.length<=220&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(s);
const article=s=>typeof s==='string'&&s.length<=512&&/^(?:\/[a-z0-9]+(?:-[a-z0-9]+)*)+\/$/.test(s);
const doc=(k,id)=>k==='releasePages'?'/releases/'+id+'/':k==='releaseHeroes'?'/assets/art/'+id+'.svg':id;
const maps=()=>Object.fromEntries(groups.map(k=>[k,Object.create(null)]));
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const keysMatch=(obj,expected)=>object(obj)&&equal(Object.keys(obj).sort(),[...expected].sort());
function validInventory(i) {
  return keysMatch(i,groups)&&groups.every(k=>Array.isArray(i[k])&&i[k].length<=50000&&
    i[k].every((s,n)=>(k==='articlePaths'?article(s):slug(s))&&(!n||i[k][n-1]<s)))&&equal(i.releasePages,i.releaseHeroes);
}
function safeRel(p) {
  return typeof p==='string'&&p.length<=2048&&!p.includes('\\')&&p.split('/').every(s=>s.length&&s!=='.'&&s!=='..'&&!s.includes('\0'));
}
function leaf(p) {
  if(typeof p!=='string'||p[0]!=='/'||p.length>2048||!/^\/[A-Za-z0-9_./:-]*$/.test(p)) throw Error('unsupported browser request path');
  const rel=p.slice(1)+(p.endsWith('/')?'index.html':'');
  if(!safeRel(rel)) throw Error('ambiguous browser request path');
  return rel;
}
function reader(root) {
  const cache=new Map();
  return rel=>{
    if(!safeRel(rel)) throw Error('unsafe artifact path');
    if(cache.has(rel))return cache.get(rel);
    const f=path.join(root,rel);
    if(fs.realpathSync.native(f)!==f)throw Error('symlink/alias in browser input: '+rel);
    const fd=fs.openSync(f,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW|fs.constants.O_NONBLOCK);
    try {
      const s=fs.fstatSync(fd);
      if(!s.isFile()||s.size>512*1024*1024)throw Error('unsupported browser input: '+rel);
      const h=crypto.createHash('sha256'),buf=Buffer.allocUnsafe(Math.min(s.size||1,256*1024));
      let length=0,n;while((n=fs.readSync(fd,buf,0,buf.length,null))){h.update(buf.subarray(0,n));length+=n;}
      if(length!==s.size)throw Error('browser input changed: '+rel);
      const val=h.digest('hex');cache.set(rel,val);return val;
    } finally{fs.closeSync(fd);}
  };
}
const tooling=/^tools\/(?:test-)?(?:indexnow-(?:artifact|delta|state|submit)|check-deploy-ci|deploy-build-artifact|prepush|deploy(?:-safe)?|make-art)\.(?:js|sh)$/;
const records=new Set(['data/ATLAS_ROADMAP.json','data/BANNER_PALETTES.json','data/METHOD_REGISTRY.json','data/THUMBNAIL_PALETTES.json','data/WORK_LEDGER.json','pages/applications.json','protocols/PUBLISHED.json','PUBLISHED.json']);
function owned(name,slugs) {
  const m=/^(?:assets\/art\/([a-z0-9-]+)\.svg|assets\/og\/([a-z0-9-]+)\.png|thumbs\/([a-z0-9-]+)\.jpg|assets\/audio\/([a-z0-9-]+)\.(?:mp3|txt|provenance\.json))$/.exec(name);
  return !!m&&slugs.has(m.slice(1).find(Boolean));
}
function sourceScope(root,read,slugs) {
  // A tracked but unclassified source change forces the complete suite. Only
  // existing publication inputs represented by checked case output/requests
  // and narrowly isolated operational tools can vary independently.
  const rows=execFileSync('git',['ls-files','--stage','-z'],{cwd:root,encoding:'utf8',maxBuffer:32<<20}).split('\0').filter(Boolean);
  return rows.flatMap(row=>{
    const m=/^(\d{6}) ([0-9a-f]{40,64}) 0\t(.+)$/.exec(row);if(!m||!safeRel(m[3]))throw Error('unsupported Git inventory');
    const [,mode,oid,file]=m;
    if(records.has(file)||tooling.test(file)||owned(file,slugs)||/^papers\/[a-z0-9-]+\/(?:body\.md|meta\.json)$/.test(file)||
       /^articles\/[a-z0-9-]+\/(?:body\.md|meta\.json)$/.test(file)||
       (file.startsWith('tools/')&&file.endsWith('-art.js')&&slugs.has(file.slice(6,-7))))return [];
    // The code that actually runs and reads author metadata is bound to
    // working bytes as well as the tested tree. Other, possibly huge, source
    // assets are already addressed by Git and by the generated resource pass.
    const direct=/^(?:tests\/|tools\/|\.github\/|protocols\/deploy\/)|^(?:playwright\.[^/]+|package(?:-lock)?\.json|build\.js)$/.test(file);
    return [[file,mode,oid,direct?read(file):null]];
  });
}
function sharedAssets(dist,read,slugs) {
  const rows=[];
  function walk(rel){
    const dir=path.join(dist,rel);
    if(fs.realpathSync.native(dir)!==dir||!fs.lstatSync(dir).isDirectory())throw Error('unsafe shared assets');
    for(const e of fs.readdirSync(dir,{withFileTypes:true}).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0)){
      const p=rel+'/'+e.name;
      if(e.isDirectory())walk(p);
      else if(!e.isFile())throw Error('nonregular shared browser asset: '+p);
      else if(!owned(p,slugs)&&p!=='assets/applications-banner.svg')rows.push([p,read(p)]);
    }
  }
  // Only the explicitly scoped ownership classes above are exempt. All
  // consumers of those bytes, including unrelated pages, carry the exact
  // hashes of their observed browser requests. Unseen cases always run.
  for(const p of ['assets','thumbs'])if(fs.existsSync(path.join(dist,p)))walk(p);
  return rows;
}
function evidenceOK(k,id,e) {
  return keysMatch(e,views(k))&&views(k).every(v=>{
    const t=e[v];if(!object(t)||typeof t.opaque!=='boolean'||!object(t.deps))return false;
    try {return Object.entries(t.deps).every(([p,s])=>{leaf(p);return digest(s);})&&(t.opaque||digest(t.deps[doc(k,id)]));}
    catch{return false;}
  });
}
function complete(s) {
  return object(s)&&s.schemaVersion===1&&validInventory(s.inventory)&&s.inventorySha256===inventorySha256(s.inventory)&&
    digest(s.runtime)&&digest(s.sharedSha256)&&keysMatch(s.caseKeys,groups)&&keysMatch(s.evidence,groups)&&
    groups.every(k=>keysMatch(s.caseKeys[k],s.inventory[k])&&keysMatch(s.evidence[k],s.inventory[k])&&
      s.inventory[k].every(id=>digest(s.caseKeys[k][id])&&evidenceOK(k,id,s.evidence[k][id])));
}
function snapshot(root,runtime,prior) {
  if(!digest(runtime))throw Error('expected exact runtime SHA-256');
  root=fs.realpathSync(root);
  const {articles,inventory:i}=corpus(root);
  if(!validInventory(i))throw Error('invalid source browser inventory');
  const slugs=new Set(i.releasePages), dist=path.join(root,'dist'),src=reader(root),built=reader(dist);
  const sharedSha256=hash([sourceScope(root,src,slugs),sharedAssets(dist,built,slugs)]);
  const byPath=new Map(articles.map(a=>[a.canonicalPath,a]));
  const caseKeys=maps();
  for(const k of groups)for(const id of i[k]){
    const page=built(leaf(doc(k,id)));
    if(k==='releaseHeroes')caseKeys[k][id]=hash([id,page]);
    else if(k==='releasePages'){
      const audio='assets/audio/'+id+'.mp3', hasAudio=fs.existsSync(path.join(root,audio));
      // The release assertions use source-side audio existence, not a guess
      // from HTML. An alias here cannot prove a portable expectation.
      if(hasAudio&&fs.realpathSync.native(path.join(root,audio))!==path.join(root,audio))throw Error('unsafe source audio');
      caseKeys[k][id]=hash([id,page,src('papers/'+id+'/meta.json'),hasAudio]);
    }else{
      const a=byPath.get(id);caseKeys[k][id]=hash([id,page,a,src(a.metaPath),src(a.sourcePath)]);
    }
  }
  const dependencies=Object.create(null);
  if(complete(prior)&&prior.runtime===runtime&&prior.sharedSha256===sharedSha256){
    for(const k of groups)for(const id of i[k]){
      if(caseKeys[k][id]!==prior.caseKeys[k][id])continue;
      for(const t of Object.values(prior.evidence[k][id]))if(!t.opaque)for(const p of Object.keys(t.deps))if(!Object.hasOwn(dependencies,p)){
        try{dependencies[p]=built(leaf(p));}catch{dependencies[p]=null;}
      }
    }
  }
  return {schemaVersion:1,runtime,sharedSha256,inventory:i,inventorySha256:inventorySha256(i),caseKeys,dependencies};
}
function full(i){return {schemaVersion:1,mode:'full',inventorySha256:inventorySha256(i),...i};}
function plan(prior,s){
  if(!complete(prior)||s.runtime!==prior.runtime||s.sharedSha256!==prior.sharedSha256)return full(s.inventory);
  const chosen={};
  for(const k of groups)chosen[k]=s.inventory[k].filter(id=>{
    if(s.caseKeys[k][id]!==prior.caseKeys[k][id])return true;
    return Object.values(prior.evidence[k][id]).some(t=>t.opaque||Object.entries(t.deps).some(([p,h])=>s.dependencies[p]!==h));
  });
  return {schemaVersion:1,mode:'scoped',inventorySha256:s.inventorySha256,...chosen};
}
function finish(root,prior,s,p,traceDir){
  if(!equal(plan(prior,s),p))throw Error('selection changed since browser planning');
  const chosen=new Set(),seen=new Set(),evidence=maps(),read=reader(path.join(fs.realpathSync(root),'dist'));
  for(const k of groups)for(const id of s.inventory[k]){
    if(p[k].includes(id)){
      evidence[k][id]={};
      for(const v of views(k))chosen.add(JSON.stringify([types[k],id,v]));
    }else evidence[k][id]=prior.evidence[k][id];
  }
  for(const f of fs.readdirSync(traceDir,{withFileTypes:true})){
    if(!f.isFile()||!f.name.endsWith('.json'))throw Error('unexpected browser trace file');
    const t=JSON.parse(fs.readFileSync(path.join(traceDir,f.name),'utf8')),key=JSON.stringify([t.type,t.id,t.viewport]);
    if(!chosen.has(key)||seen.has(key)||t.schemaVersion!==1||typeof t.opaque!=='boolean'||!Array.isArray(t.requests))throw Error('incomplete or inconsistent trace');
    seen.add(key);const k=groups.find(k=>types[k]===t.type), deps=Object.create(null);let opaque=t.opaque;
    for(const r of t.requests){try{if(r.status!==200)throw Error();deps[r.path]=read(leaf(r.path));}catch{opaque=true;}}
    if(!Object.hasOwn(deps,doc(k,t.id)))opaque=true;
    evidence[k][t.id][t.viewport]={opaque,deps};
  }
  if(seen.size!==chosen.size)throw Error('missing browser case/viewport traces');
  const {dependencies,...entity}=s,result={...entity,evidence};
  if(!complete(result))throw Error('cannot attest incomplete browser inventory');
  return result;
}
function main(argv){
  const [cmd,...pairs]=argv;const a={}; for(let j=0;j<pairs.length;j+=2)a[pairs[j]]=pairs[j+1];
  const root=a['--root'],priorFile=a['--prior'],runtime=a['--runtime'],out=a['--out-snapshot'];
  let prior=null;if(priorFile&&fs.existsSync(priorFile))try{prior=JSON.parse(fs.readFileSync(priorFile,'utf8'));}catch{}
  const write=(f,x)=>fs.writeFileSync(f,JSON.stringify(x)+'\n',{mode:0o600});
  if(cmd==='prepare'){
    try{const s=snapshot(root,runtime,prior);write(out,s);write(a['--out-plan'],plan(prior,s));}
    catch(e){console.warn('Full browser verification: '+e.message);write(out,{unavailable:true});write(a['--out-plan'],full(corpus(root).inventory));}
  }else if(cmd==='finish'){
    const p=JSON.parse(fs.readFileSync(a['--plan'],'utf8'));
    const pre=JSON.parse(fs.readFileSync(out,'utf8')),s=snapshot(root,runtime,prior);
    if(!equal(pre,s))throw Error('browser inputs changed during verification');
    write(out,finish(root,prior,s,p,a['--trace-dir']));
  }else throw Error('expected prepare or finish');
}
if(require.main===module){try{main(process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=1;}}
module.exports={snapshot,plan,finish,complete,leaf};
