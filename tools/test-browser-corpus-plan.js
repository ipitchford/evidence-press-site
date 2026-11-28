#!/usr/bin/env node
'use strict';
// Synthetic two-release fixture only. No actual site, browser or network.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {execFileSync}=require('node:child_process');
const {snapshot,plan,finish,complete,leaf}=require('./browser-corpus-plan');
const tmp=fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'browser-plan-'))),root=path.join(tmp,'source');
fs.mkdirSync(root);
const put=(f,b)=>{const p=path.join(root,f);fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,b);};
const rm=f=>fs.unlinkSync(path.join(root,f));
const stage=(...paths)=>execFileSync('git',['add','--',...paths],{cwd:root});
const runtime='a'.repeat(64), groups=['releasePages','releaseHeroes','articlePaths'];
const types={releasePages:'release-page',releaseHeroes:'release-hero',articlePaths:'article-page'};
const document=(k,id)=>k==='releasePages'?'/releases/'+id+'/':k==='releaseHeroes'?'/assets/art/'+id+'.svg':id;
const article='/articles/story/', artA='/assets/art/a.svg',css='/assets/style.css',xhr='/api/aggregate.json';
const meta={schemaVersion:'1.0',slug:'story',title:'Title',standfirst:'Intro',summary:'Summary',datePublished:'2026-11-28',dateModified:'2026-11-28',articleClass:'essay',status:'published',byline:'Evidence Press',topics:['Research'],newResearchClaims:false,claimBoundary:'Not a release',sources:[],license:'CC0-1.0'};
const addRelease=id=>{put('papers/'+id+'/meta.json','{}');put('dist/releases/'+id+'/index.html','page '+id);put('dist/assets/art/'+id+'.svg','hero '+id);};
let attempt=0;
function traces(p,change){
  const dir=path.join(tmp,'traces-'+ ++attempt);fs.mkdirSync(dir);let n=0;
  for(const k of groups)for(const id of p[k])for(const viewport of k==='releaseHeroes'?['default']:['desktop','mobile']){
    const paths=[document(k,id)];
    if(k!=='releaseHeroes')paths.push(css);
    // A second release consumes the first one's art; one article fetches
    // aggregate data through a script. Filename ownership alone is not proof.
    if(k==='releasePages')paths.push(artA);
    if(k==='articlePaths'&&viewport==='mobile')paths.push(xhr);
    const row={schemaVersion:1,type:types[k],id,viewport,opaque:false,requests:paths.map(path=>({path,status:200}))};
    if(change)change(row);
    fs.writeFileSync(path.join(dir,++n+'.json'),JSON.stringify(row));
  }
  return dir;
}
try{
  execFileSync('git',['init','-q'],{cwd:root});put('.gitignore','dist/\n');
  for(const id of ['a','b'])addRelease(id);
  put('articles/story/meta.json',JSON.stringify(meta));put('articles/story/body.md','body');
  put('dist/articles/story/index.html','article');put('dist/assets/style.css','css');put('dist/assets/js/shared.js','code');
  put('dist/api/aggregate.json','aggregate');put('dist/unrelated/index.html','other page');put('tests/probe.js','v1');put('tools/indexnow-submit.js','foo');stage('.');
  const first=snapshot(root,runtime), all=plan(null,first);assert.equal(all.mode,'full');
  let prev=finish(root,null,first,all,traces(all));assert.ok(complete(prev));
  const state=()=>snapshot(root,runtime,prev), proposed=()=>plan(prev,state());
  const selection=(releases=[],heroes=[],articles=[])=>{
    const p=proposed();assert.equal(p.mode,'scoped');assert.deepEqual(p.releasePages,releases);assert.deepEqual(p.releaseHeroes,heroes);assert.deepEqual(p.articlePaths,articles);
  };
  selection();
  put('dist/unrelated/index.html','unrelated update');put('tools/indexnow-submit.js','pub tool v2');stage('tools/indexnow-submit.js');selection();
  put('dist/releases/b/index.html','edited');selection(['b']);
  let current=state(),p=plan(prev,current);
  const dir=traces(p);const files=fs.readdirSync(dir);fs.unlinkSync(path.join(dir,files[0]));
  assert.throws(()=>finish(root,prev,current,p,dir),/missing/);
  prev=finish(root,prev,current,p,traces(p));selection();
  put('dist/assets/art/a.svg','revised hero');selection(['a','b'],['a']);put('dist/assets/art/a.svg','hero a');
  put('dist/api/aggregate.json','new');selection([],[],[article]);rm('dist/api/aggregate.json');selection([],[],[article]);put('dist/api/aggregate.json','aggregate');
  put('articles/story/meta.json',JSON.stringify({...meta,byline:'Different author'}));selection([],[],[article]);put('articles/story/meta.json',JSON.stringify(meta));
  put('papers/b/meta.json','{ "new": true }');selection(['b']);put('papers/b/meta.json','{}');
  put('assets/audio/b.mp3','source audio');selection(['b']);rm('assets/audio/b.mp3');
  put('dist/assets/style.css','changed');assert.equal(proposed().mode,'full');put('dist/assets/style.css','css');
  put('dist/assets/js/shared.js','changed');assert.equal(proposed().mode,'full');put('dist/assets/js/shared.js','code');
  put('dist/assets/new.bin','unknown asset');assert.equal(proposed().mode,'full');rm('dist/assets/new.bin');
  put('tests/probe.js','new assertions');assert.equal(proposed().mode,'full');put('tests/probe.js','v1');
  put('unknown.source','new source kind');stage('unknown.source');assert.equal(proposed().mode,'full');
  rm('unknown.source');stage('unknown.source');
  assert.equal(plan(prev,snapshot(root,'b'.repeat(64),prev)).mode,'full');
  for(const mutation of [
    s=>{delete s.evidence.releasePages.a.mobile;},s=>{s.inventorySha256='0'.repeat(64);},s=>{delete s.evidence.articlePaths[article];},
    s=>{s.evidence.releaseHeroes.a.default.deps={};},s=>{s.inventory.releaseHeroes=[];},s=>{delete s.caseKeys.releasePages.a;}
  ]){
    const broken=JSON.parse(JSON.stringify(prev));mutation(broken);assert.equal(complete(broken),false);assert.equal(plan(broken,state()).mode,'full');
  }
  const opaque=finish(root,null,first,all,traces(all,row=>{if(row.id==='b'&&row.viewport==='mobile')row.opaque=true;}));
  assert.ok(plan(opaque,snapshot(root,runtime,opaque)).releasePages.includes('b'));
  const alias=path.join(root,'dist/api/aggregate.json');rm('dist/api/aggregate.json');fs.symlinkSync(path.join(root,'dist/articles/story/index.html'),alias);
  selection([],[],[article]);fs.unlinkSync(alias);put('dist/api/aggregate.json','aggregate');
  for(const value of ['/a/../b','//elsewhere','/%2fetc','/a?b','/x\\b','https://elsewhere'])assert.throws(()=>leaf(value));
  addRelease('new');stage('papers/new');selection(['new'],['new']);
  const hero=path.join(root,'dist/assets/art/a.svg');fs.renameSync(hero,hero+'.bak');assert.throws(state);fs.renameSync(hero+'.bak',hero);
  console.log('browser corpus planner: source inventory, exact cases/metadata, cross-release and transitive bytes, opaque/missing evidence, shared changes, runtime, ambiguous aliases and cold fallback passed');
}finally{fs.rmSync(tmp,{recursive:true,force:true});}
