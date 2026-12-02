'use strict';
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const PAGES=['releasePages','releaseHeroes','articlePaths'];
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function corpus(root) {
  const entries=fs.readdirSync(path.join(root,'papers'));
  const releases=entries.filter(s=>fs.existsSync(path.join(root,'papers',s,'meta.json'))).sort();
  const articles=require('./articles').loadArticles(root,{releaseSlugs:entries.filter(s=>!s.startsWith('_'))});
  return {articles,inventory:{releasePages:releases,releaseHeroes:[...releases],articlePaths:articles.map(a=>a.canonicalPath).sort()}};
}
const inventory=root=>corpus(root).inventory;
const inventorySha256=i=>sha(JSON.stringify(Object.fromEntries(PAGES.map(k=>[k,i[k]]))));
function outside(root,p) {
  if(!p||!path.isAbsolute(p)||fs.lstatSync(p).isSymbolicLink()) throw Error('Browser plans and traces require absolute, non-symlink external paths');
  const real=fs.realpathSync(p),rel=path.relative(fs.realpathSync(root),real);
  if(!(rel==='..'||rel.startsWith('..'+path.sep)||path.isAbsolute(rel))) throw Error('Browser plan/trace must be outside the site checkout');
  return real;
}
function select(root,i,env=process.env) {
  const file=env.EP_BROWSER_CORPUS_PLAN,digest=env.EP_BROWSER_CORPUS_PLAN_SHA256;
  if(file===undefined && digest===undefined) return i;
  if(!file||!/^([0-9a-f]{64})$/.test(digest||'')) throw Error('Incomplete browser corpus plan binding');
  const f=outside(root,file),fd=fs.openSync(f,fs.constants.O_RDONLY|fs.constants.O_NOFOLLOW);
  let data;
  try {const s=fs.fstatSync(fd); if(!s.isFile()||s.size>4*1024*1024) throw Error('Invalid browser corpus plan file'); data=fs.readFileSync(fd);}
  finally{fs.closeSync(fd);}
  if(sha(data)!==digest) throw Error('Browser corpus plan digest mismatch');
  const plan=JSON.parse(data);
  if(plan?.schemaVersion!==1 || !['full','scoped'].includes(plan.mode) || plan.inventorySha256!==inventorySha256(i)) throw Error('Invalid or stale browser corpus plan');
  for(const k of PAGES) {
    const values=plan[k],known=new Set(i[k]);
    if(!Array.isArray(values)||new Set(values).size!==values.length||values.some(v=>!known.has(v)) || (plan.mode==='full'&&values.length!==known.size)) throw Error(`Invalid ${k} selection`);
  }
  // Preserve the previous traversal order, regardless of plan serialization.
  return Object.fromEntries(PAGES.map(k=>{const wanted=new Set(plan[k]);return [k,i[k].filter(s=>wanted.has(s))];}));
}
function beginTrace(root,page,type,id,viewport,env=process.env) {
  if(env.EP_BROWSER_CORPUS_TRACE_DIR===undefined) return ()=>{};
  const dir=outside(root,env.EP_BROWSER_CORPUS_TRACE_DIR);
  if(!fs.statSync(dir).isDirectory()) throw Error('Browser trace destination is not a directory');
  const ctx=page.context(),pending=new Map(),requests=new Map(),listeners=[];
  let opaque=ctx.serviceWorkers().length>0 || page.workers().length>0 || ctx.pages().length!==1;
  const on=(target,event,fn)=>{target.on(event,fn);listeners.push(()=>target.off(event,fn));};
  const blocked=r=>{
    const u=new URL(r.url());
    return type!=='release-hero' && ((!['127.0.0.1','localhost'].includes(u.hostname)) || (type==='release-page'&&r.resourceType()==='media'));
  };
  on(ctx,'request',r=>{
    if(blocked(r)) return;
    const u=new URL(r.url());
    if(u.origin!=='http://127.0.0.1:8080' || r.method()!=='GET' || u.username || u.password || u.hash || (u.search && !/^\?v=[a-f0-9]{6,64}$/i.test(u.search))) {opaque=true;return;}
    pending.set(r,{path:u.pathname,status:null});
  });
  on(ctx,'response',res=>{
    const r=res.request();
    // A response to an unobserved (or supposedly aborted) request is not proof.
    if(!pending.has(r)) {opaque=true;return;}
    const row=pending.get(r);row.status=res.status();if(res.fromServiceWorker() || row.status!==200) opaque=true;
  });
  on(ctx,'requestfinished',r=>{
    const row=pending.get(r);if(!row){if(!blocked(r))opaque=true;return;} pending.delete(r);
    if(row.status!==200)opaque=true;requests.set(JSON.stringify(row),row);
  });
  on(ctx,'requestfailed',r=>{if(!blocked(r))opaque=true;pending.delete(r);});
  for(const [target,event] of [[page,'worker'],[page,'websocket'],[ctx,'serviceworker'],[ctx,'page']])on(target,event,()=>{opaque=true;});
  return passed=>{
    for(const off of listeners) off();
    if(!passed)return;
    const documentPath=type==='release-page'?`/releases/${id}/`:type==='release-hero'?`/assets/art/${id}.svg`:id;
    const rows=[...requests.values()].sort((a,b)=>a.path<b.path?-1:a.path>b.path?1:0);
    opaque=opaque||pending.size!==0||!rows.some(r=>r.path===documentPath&&r.status===200);
    const name=sha(JSON.stringify([type,id,viewport]))+'.json';
    fs.writeFileSync(path.join(dir,name),JSON.stringify({schemaVersion:1,type,id,viewport,opaque,requests:rows})+'\n',{flag:'wx',mode:0o600});
  };
}
// A case whose pass may be reused may not depend on the prior slug's browser
// storage, service workers, window.name, cookies, cache, history or open pages.
// Launch one browser for the suite, but give every reusable case its own context.
async function caseRunner(root,shared,type,viewport,configure,env=process.env){
  const isolated=env.EP_BROWSER_CORPUS_TRACE_DIR!==undefined || env.EP_BROWSER_CORPUS_PLAN!==undefined;
  if(!isolated){if(configure)await configure(shared);return async(id,run)=>run(shared);}
  return async(id,run)=>{
    const ctx=await shared.context().browser().newContext({viewport:shared.viewportSize()});
    try{
      const page=await ctx.newPage();if(configure)await configure(page);
      const finish=beginTrace(root,page,type,id,viewport,env);let passed=false;
      try{passed=(await run(page))===true;}finally{finish(passed);}
    }finally{await ctx.close();}
  };
}
// A whole-corpus test loops over every selected case inside one Playwright test,
// so its limit scales with the case count. The global per-test limit stays the
// floor; other tests keep it unchanged.
const BASE_TIMEOUT_MS=120000;
function corpusTimeout(count,perCaseMs){
  if(!Number.isInteger(count)||count<0||!Number.isFinite(perCaseMs)||perCaseMs<=0) throw Error('Invalid corpus timeout inputs');
  return Math.max(BASE_TIMEOUT_MS,Math.ceil(count*perCaseMs));
}
module.exports={corpus,inventory,inventorySha256,select,beginTrace,caseRunner,corpusTimeout,BASE_TIMEOUT_MS};
