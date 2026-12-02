#!/usr/bin/env node
'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const C=require('./browser-corpus-cases');
const temp=fs.mkdtempSync(path.join(os.tmpdir(),'ep-browser-cases-'));
const root=path.join(temp,'checkout'),planFile=path.join(temp,'plan.json');
const write=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s);};
for(const s of ['one','two'])write(path.join(root,'papers',s,'meta.json'),'{}');
const i=C.inventory(root);
const base={schemaVersion:1,mode:'scoped',inventorySha256:C.inventorySha256(i),releasePages:['two'],releaseHeroes:['one'],articlePaths:[]};
function env(p,file=planFile){const data=JSON.stringify(p);write(file,data);return {EP_BROWSER_CORPUS_PLAN:file,EP_BROWSER_CORPUS_PLAN_SHA256:crypto.createHash('sha256').update(data).digest('hex')};}
function unit(){
  assert.deepEqual(C.select(root,i,{}),i);
  assert.deepEqual(C.select(root,i,env(base)),{releasePages:['two'],releaseHeroes:['one'],articlePaths:[]});
  assert.deepEqual(C.select(root,i,env({...base,mode:'full',...i})),i);
  for(const patch of [{inventorySha256:'stale'}, {mode:'full'}, {mode:'maybe'}, {releasePages:['unknown']},{releaseHeroes:['one','one']},{articlePaths:undefined}])assert.throws(()=>C.select(root,i,env({...base,...patch})),/Invalid|stale/);
  assert.throws(()=>C.select(root,i,{EP_BROWSER_CORPUS_PLAN:planFile}),/binding/);
  assert.equal(C.corpusTimeout(0,1000),C.BASE_TIMEOUT_MS);assert.equal(C.corpusTimeout(342,1500),513000);
  for(const [n,ms] of [[-1,1000],[1.5,1000],[10,0],[10,NaN]])assert.throws(()=>C.corpusTimeout(n,ms),/Invalid corpus timeout/);
  const old=env(base);fs.appendFileSync(planFile,' ');assert.throws(()=>C.select(root,i,old),/digest/);
  assert.throws(()=>C.select(root,i,env(base,path.join(root,'untrusted.json'))),/outside/);
  const abc={releasePages:['one'],releaseHeroes:['one'],articlePaths:['/observatory/assurance/','/articles/test/'].sort()};
  assert.deepEqual(C.select(root,abc,env({...base,inventorySha256:C.inventorySha256(abc),releasePages:[],articlePaths:['/observatory/assurance/']})).articlePaths,['/observatory/assurance/']);
  console.log('PASS plan binding, known inventory, mode/field validation, independent cases and non-release article paths');
}
// Run the real release HTML contract against two tiny offline browser pages.
// No external network, production site, artifacts or publication checkout is built.
async function browserTest(){
  const {chromium,expect}=require('@playwright/test');
  const browser=await chromium.launch({channel:'chrome',headless:true});
  const spec=fs.readFileSync(path.join(__dirname,'../tests/release-corpus.spec.js'),'utf8');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>';
  let defective=false;
  async function exercise(full){
    const traces=fs.mkdtempSync(path.join(temp,'traces-')), settings={...(full?{}:env(base)),EP_BROWSER_CORPUS_TRACE_DIR:traces};
    const tests=[];
    vm.runInNewContext(spec,{URL,__dirname:path.join(root,'tests'),process:{env:settings},require:n=>n==='@playwright/test'?{test:(name,run)=>tests.push([name,run]),expect}:n==='../tools/browser-corpus-cases'?{...C,select:(r,i)=>C.select(r,i,settings),caseRunner:(...args)=>C.caseRunner(...args,settings)}:require(n)});
    const [,run]=tests.find(([name])=>name.includes('browser contract at desktop'));
    const open=browser.newContext.bind(browser),ctx=await open(),visited=[];
    browser.newContext=async opts=>{
      const child=await open(opts);await child.route('**/*',async r=>{const u=new URL(r.request().url());assert.equal(u.origin,'http://127.0.0.1:8080');visited.push(u.pathname);
        if(u.pathname==='/assets/pixel.svg') return r.fulfill({contentType:'image/svg+xml',body:svg});
        if(u.pathname==='/assets/style.css') return r.fulfill({contentType:'text/css',body:'body{margin:0}'});
        assert.match(u.pathname,/^\/releases\/(one|two)\/$/);
        const crossPage=u.pathname==='/releases/one/'?'localStorage.setItem("prior","one");window.name="one"':'if(localStorage.getItem("prior")||window.name==="one")document.body.appendChild(document.createElement("h1"))';
        return r.fulfill({contentType:'text/html',body:'<link rel="stylesheet" href="/assets/style.css"><h1>Example</h1><img src="/assets/pixel.svg"><script>'+crossPage+'</script>'+(defective&&u.pathname==='/releases/two/'?'<h1>Unexpected duplicate heading</h1>':'')});
      });
      const newPage=child.newPage.bind(child);
      // Keep the production request filter; forward permitted requests to our
      // lower-priority fixture transport instead of the operating system network.
      child.newPage=async()=>{const page=await newPage(),route=page.route.bind(page);
        page.route=(glob,handler)=>route(glob,r=>handler({request:()=>r.request(),abort:()=>r.abort(),continue:()=>r.fallback()}));return page;};return child;
    };
    try{
      const page=await ctx.newPage();
      let failure,limit;try{await run({page},{setTimeout:ms=>{limit=ms;}});}catch(e){failure=e;}
      assert(Number.isInteger(limit)&&limit>=C.BASE_TIMEOUT_MS,'whole-corpus test must set a scaled limit no lower than the global one');
      const seen=fs.readdirSync(traces).map(n=>JSON.parse(fs.readFileSync(path.join(traces,n))));return {failure,seen,visited};
    }finally{browser.newContext=open;await ctx.close();}
  }
  try{
    const reference=await exercise(true),scoped=await exercise(false);
    assert.ifError(reference.failure);assert.ifError(scoped.failure);assert.equal(reference.seen.length,2);assert.equal(scoped.seen.length,1);
    const record=scoped.seen[0];assert.deepEqual(record,reference.seen.find(x=>x.id==='two'));assert.equal(record.opaque,false);
    assert.deepEqual(record.requests.map(r=>r.path),['/assets/pixel.svg','/assets/style.css','/releases/two/']);
    assert(!scoped.visited.includes('/releases/one/'));
    defective=true;for(const full of [true,false]){const bad=await exercise(full);assert.match(bad.failure?.message||'',/two: 2 H1 elements/);assert(!bad.seen.some(x=>x.id==='two'));}
    console.log('PASS real headless Chrome: preceding-page storage and window.name isolated, scoped and exhaustive coverage identical, both rejected the changed-page defect');
  }finally{await browser.close();}
}
(async()=>{try{unit();if(process.argv.includes('--browser'))await browserTest();}finally{fs.rmSync(temp,{recursive:true,force:true});}})().catch(e=>{console.error(e);process.exitCode=1;});
