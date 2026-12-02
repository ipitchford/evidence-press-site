#!/usr/bin/env node
'use strict';
// GitHub-hosted accessibility job only. Receipts contain data, never executable
// output. No artifact, missing permission, unfamiliar environment, or unchecked
// tree means the ordinary full Playwright corpus, not an assumed pass.
const fs=require('node:fs'),path=require('node:path'),os=require('node:os'),crypto=require('node:crypto');
const {execFileSync}=require('node:child_process');
const REPO='ipitchford/evidence-press-site', WORKFLOW='.github/workflows/ci.yml', JOB='Accessibility (axe via pa11y-ci)';
const SHA=/^[0-9a-f]{40}$/, HASH=/^[0-9a-f]{64}$/, LIMIT=16<<20, ZIP_LIMIT=6<<20, AGE=14*86400000;
const sha=b=>crypto.createHash('sha256').update(b).digest('hex'), plain=o=>o!==null&&typeof o==='object'&&!Array.isArray(o);
function assert(c,m){if(!c) throw Error(m);}
function run(cmd,args,opts={}){return execFileSync(cmd,args,{stdio:['pipe','pipe','pipe'],timeout:30000,maxBuffer:LIMIT,...opts});}
const git=(...a)=>run('git',['--no-replace-objects',...a],{encoding:'utf8'}).trim();
const route=s=>'repos/'+REPO+'/'+s;
const api=s=>JSON.parse(run('gh',['api',route(s)]));
function zipReceipt(bytes,digest) {
  assert(Buffer.isBuffer(bytes)&&bytes.length<=ZIP_LIMIT&&digest==='sha256:'+sha(bytes),'unverified archive');
  return run('python3',['-I','-c',[
    'import sys,io,zipfile,stat','z=zipfile.ZipFile(io.BytesIO(sys.stdin.buffer.read()))','entries=z.infolist()',
    'if len(entries)!=1: raise ValueError("entry count")','i=entries[0]',
    'if i.filename!="browser-receipt.json" or i.is_dir() or stat.S_ISLNK(i.external_attr>>16) or not 0<i.file_size<='+LIMIT+': raise ValueError("unsafe member")',
    'with z.open(i) as f: b=f.read('+String(LIMIT+1)+')',
    'if len(b)!=i.file_size: raise ValueError("incomplete member")','sys.stdout.buffer.write(b)'
  ].join('\n')],{input:bytes});
}

// Compare the files Chromium and the local server actually use, not merely a
// browser version label. The image identifier binds stock kernel/libraries;
// the package inventory also detects apt changes after image provisioning.
function runtime(env=process.env) {
  assert(process.platform==='linux'&&env.GITHUB_ACTIONS==='true'&&env.RUNNER_OS==='Linux'&&env.RUNNER_ARCH&&env.ImageOS&&env.ImageVersion,'unknown runner image');
  assert(!env.LD_PRELOAD&&!env.FONTCONFIG_FILE&&!env.FONTCONFIG_PATH,'unsupported environment overrides');
  const h=crypto.createHash('sha256'), seen=new Map();
  const add=(name,value)=>h.update(JSON.stringify([name,value])+'\n');
  function file(name,p) {
    const real=fs.realpathSync(p),s=fs.statSync(real);
    assert(s.isFile(),'nonregular runtime input');
    if(!seen.has(real)){
      const hash=crypto.createHash('sha256'), fd=fs.openSync(real,'r'),buf=Buffer.allocUnsafe(1<<20);
      try{let n;while((n=fs.readSync(fd,buf,0,buf.length,null)))hash.update(buf.subarray(0,n));}finally{fs.closeSync(fd);}
      seen.set(real,hash.digest('hex'));
    }
    add(name,seen.get(real));
  }
  function tree(name,dir,ancestors=new Set()){
    const real=fs.realpathSync(dir);assert(!ancestors.has(real),'runtime link cycle');
    const chain=new Set([...ancestors,real]);
    for(const n of fs.readdirSync(dir).sort()){
      const p=path.join(dir,n), label=name+'/'+n;
      if(fs.statSync(p).isDirectory())tree(label,p,chain);else file(label,p);
    }
  }
  add('runner',[env.ImageOS,env.ImageVersion,env.RUNNER_OS,env.RUNNER_ARCH,process.platform,process.arch,os.release(),os.machine(),process.versions]);
  add('locale',[env.LANG,env.LC_ALL,env.LC_CTYPE,env.TZ]);
  add('cpu',fs.readFileSync('/proc/cpuinfo','utf8').split('\n').filter(l=>/^(vendor_id|model name|flags|Features|microcode)\s*:/.test(l)).slice(0,4));
  add('packages',run('dpkg-query',['-W','-f=${binary:Package} ${Version}\n'],{encoding:'utf8'}));
  file('node',process.execPath);tree('chrome','/opt/google/chrome');file('chrome-launcher','/usr/bin/google-chrome');
  const fonts=[...new Set(run('fc-list',['--format','%{file}\\n'],{encoding:'utf8'}).trim().split('\n'))].sort();
  assert(fonts.length>0&&fonts.every(p=>path.isAbsolute(p)),'uncertain fonts');
  for(const font of fonts)file('font/'+font,font);
  tree('fontconfig','/etc/fonts');
  const conf=run('fc-conflist',[],{encoding:'utf8'}).trim().split('\n');let n=0;
  for(const l of conf){const m=/^\+ (\/[^:]+):/.exec(l);if(m){file('fontconfig-active/'+m[1],m[1]);n++;}}
  assert(n,'uncertain active font configuration');
  tree('server',path.join(env.RUNNER_TEMP,'ep-browser-server/node_modules'));
  tree('playwright',path.resolve('node_modules/playwright-core'));
  for(const source of [WORKFLOW,'tools/browser-corpus-ci.js','tools/browser-corpus-plan.js','package-lock.json','playwright.release-corpus.config.js'])file(source,source);
  return h.digest('hex');
}
function prior({base,tree,runtimeId,query=api,download=id=>run('gh',['api',route('actions/artifacts/'+id+'/zip')],{maxBuffer:ZIP_LIMIT}),
  treeOf=s=>git('rev-parse',s+'^{tree}'), now=Date.now()}) {
  assert(SHA.test(base)&&SHA.test(tree)&&HASH.test(runtimeId),'unbound prior request');
  const canonical=o=>o?.full_name===REPO;
  const targets=[{sha:base,event:'push',branch:'main'}];
  for(const pr of query('commits/'+base+'/pulls?per_page=20')) {
    if(pr.merged_at&&pr.merge_commit_sha===base&&pr.base?.ref==='main'&&canonical(pr.base.repo)&&canonical(pr.head?.repo)&&
       SHA.test(pr.head.sha)&&treeOf(pr.head.sha)===tree)targets.push({sha:pr.head.sha,event:'pull_request',branch:pr.head.ref});
  }
  for(const t of targets) {
    const list=query('actions/workflows/ci.yml/runs?head_sha='+t.sha+'&event='+t.event+'&per_page=10');
    const r=list.workflow_runs.filter(x=>x.event===t.event&&x.head_sha===t.sha&&x.head_branch===t.branch&&
      x.path===WORKFLOW&&canonical(x.repository)&&canonical(x.head_repository)).sort((a,b)=>b.id-a.id)[0];
    if(!r||r.status!=='completed'||r.conclusion!=='success'||!Number.isSafeInteger(r.id)||!Number.isSafeInteger(r.run_attempt)||
       !(now-Date.parse(r.updated_at)>=0&&now-Date.parse(r.updated_at)<AGE))continue;
    const jobs=query('actions/runs/'+r.id+'/attempts/'+r.run_attempt+'/jobs?per_page=100');
    const relevant=jobs.jobs.filter(j=>j.name===JOB);
    if(relevant.length!==1)continue;
    const j=relevant[0];
    if(j.status!=='completed'||j.conclusion!=='success'||j.head_sha!==r.head_sha||
       j.html_url!=='https://github.com/'+REPO+'/actions/runs/'+r.id+'/job/'+j.id)continue;
    const success=name=>j.steps.filter(s=>s.name===name&&s.status==='completed'&&s.conclusion==='success').length===1;
    if(!success('Audit every release at desktop and mobile widths')||!success('Run pa11y-ci with the axe runner'))continue;
    const seals=j.steps.filter(s=>/^Browser corpus receipt [a-f0-9]{64}$/.test(s.name)&&s.status==='completed'&&s.conclusion==='success');
    if(seals.length!==1)continue;
    const name='ep-browser-'+r.id+'-'+r.run_attempt;
    const candidates=query('actions/runs/'+r.id+'/artifacts?name='+name+'&per_page=10').artifacts.filter(a=>a.name===name);
    if(candidates.length!==1)continue;
    const a=candidates[0];
    if(a.expired!==false||!(Date.parse(a.expires_at)>now)||!Number.isSafeInteger(a.id)||!Number.isSafeInteger(a.size_in_bytes)||
       a.size_in_bytes<=0||a.size_in_bytes>ZIP_LIMIT||a.workflow_run?.id!==r.id||a.workflow_run?.head_sha!==r.head_sha||
       !/^sha256:[a-f0-9]{64}$/.test(a.digest))continue;
    const archive=download(a.id);assert(archive.length===a.size_in_bytes,'incomplete archive');
    const raw=zipReceipt(archive,a.digest);
    assert(sha(raw)===seals[0].name.slice(-64),'receipt is not bound to completed job');
    const rec=JSON.parse(raw);
    assert(rec.version===1&&rec.repo===REPO&&rec.workflow===WORKFLOW&&rec.runId===String(r.id)&&rec.attempt===String(r.run_attempt)&&
      rec.event===r.event&&rec.sourceHead===r.head_sha&&SHA.test(rec.checkout)&&(r.event!=='push'||rec.checkout===r.head_sha)&&
      rec.tree===tree&&rec.runtime===runtimeId&&plain(rec.snapshot),'incompatible browser evidence');
    return rec.snapshot;
  }
  return null;
}
function context(env=process.env){
  const ev=JSON.parse(fs.readFileSync(env.GITHUB_EVENT_PATH));
  const checkout=git('rev-parse','HEAD'),tree=git('rev-parse','HEAD^{tree}');
  assert(env.GITHUB_ACTIONS==='true'&&env.GITHUB_REPOSITORY===REPO&&ev.repository?.full_name===REPO&&checkout===env.GITHUB_SHA&&
    /^\d+$/.test(env.GITHUB_RUN_ID)&&/^\d+$/.test(env.GITHUB_RUN_ATTEMPT),'untrusted workflow context');
  let base,sourceHead=checkout;
  if(env.GITHUB_EVENT_NAME==='pull_request'){
    const p=ev.pull_request;
    assert(p?.base.repo.full_name===REPO&&p.base.ref==='main'&&p.head.repo?.full_name===REPO&&SHA.test(p.head.sha)&&
      git('rev-parse','HEAD^2')===p.head.sha&&git('rev-parse','HEAD^1')===p.base.sha,'not a same-repository PR merge tree');
    base=p.base.sha;sourceHead=p.head.sha;
  } else {assert(env.GITHUB_EVENT_NAME==='push'&&ev.ref==='refs/heads/main'&&ev.after===checkout,'not a canonical main push');base=ev.before;}
  assert(SHA.test(base)&&!/^0+$/.test(base),'unbound base');git('merge-base','--is-ancestor',base,checkout);
  return {repo:REPO,workflow:WORKFLOW,event:env.GITHUB_EVENT_NAME,sourceHead,runId:env.GITHUB_RUN_ID,attempt:env.GITHUB_RUN_ATTEMPT,checkout,tree,base};
}
function cli(mode,dir){
  assert(dir&&path.isAbsolute(dir)&&dir===path.join(process.env.RUNNER_TEMP,'ep-browser-corpus'),'unexpected runner temp directory');
  const loc=name=>path.join(dir,name);
  const put=(name,data)=>fs.writeFileSync(loc(name),JSON.stringify(data)+'\n',{flag:'wx',mode:0o600});
  const read=name=>JSON.parse(fs.readFileSync(loc(name)));
  const out=(name,value)=>fs.appendFileSync(process.env.GITHUB_OUTPUT,name+'='+value+'\n');
  const planner=(verb,id,args=[])=>execFileSync(process.execPath,['tools/browser-corpus-plan.js',verb,'--root',process.cwd(),'--runtime',id,
    '--prior',loc('prior.json'),...args],{stdio:'inherit'});
  if(mode==='prepare'){
    const start=performance.now();
    fs.mkdirSync(dir,{mode:0o700});fs.mkdirSync(loc('traces'),{mode:0o700});
    let ctx=null,id=null;
    try{ctx=context();id=runtime();}catch(e){console.log('Browser environment unavailable; running full corpus.');}
    if(ctx&&id)try{const s=prior({base:ctx.base,tree:git('rev-parse',ctx.base+'^{tree}'),runtimeId:id});if(s)put('prior.json',s);}
    catch(e){console.log('No compatible authenticated prior; running full corpus.');}
    const token=id??sha(crypto.randomUUID());put('context.json',{ctx,id,token});
    planner('prepare',token,['--out-snapshot',loc('snapshot.json'),'--out-plan',loc('plan.json')]);
    const selected=read('plan.json'), totals=selected.mode==='full'?selected:read('snapshot.json').inventory;
    console.log('Browser corpus: '+selected.mode+'; selected/total '+[['releases','releasePages'],['heroes','releaseHeroes'],['articles','articlePaths']]
      .map(([label,key])=>label+' '+selected[key].length+'/'+totals[key].length).join(', ')+'; planning '+((performance.now()-start)/1000).toFixed(2)+' s.');
    fs.appendFileSync(process.env.GITHUB_ENV,'EP_BROWSER_CORPUS_PLAN='+loc('plan.json')+'\nEP_BROWSER_CORPUS_PLAN_SHA256='+
      sha(fs.readFileSync(loc('plan.json')))+'\nEP_BROWSER_CORPUS_TRACE_DIR='+loc('traces')+'\n');
  }else if(mode==='receipt'){
    const {ctx,id}=read('context.json');if(!ctx||!id)return;
    if(read('snapshot.json').unavailable===true&&read('plan.json').mode==='full')return;
    planner('finish',id,['--plan',loc('plan.json'),'--out-snapshot',loc('snapshot.json'),'--trace-dir',loc('traces')]);
    put('browser-receipt.json',{version:1,...ctx,runtime:id,snapshot:read('snapshot.json')});
    const raw=fs.readFileSync(loc('browser-receipt.json'));assert(raw.length<=LIMIT,'oversized receipt');out('receipt_sha256',sha(raw));
  }else throw Error('expected prepare or receipt');
}
if(require.main===module)try{cli(...process.argv.slice(2));}catch(e){console.error(e.message);process.exitCode=1;}
module.exports={prior,zipReceipt,runtime,context};
