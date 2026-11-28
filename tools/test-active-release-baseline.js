#!/usr/bin/env node
'use strict';
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const crypto = require('node:crypto'), assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {selection,remember} = require('./active-release-baseline');
const {openBaseline,writeInputManifest,runtimeToolchain} = require('./release-render-cache');
const {inventory} = require('./build-artifact');
const sha = b => crypto.createHash('sha256').update(b).digest('hex');
const tmp = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(),'ep-active-baseline-')));
const root = path.join(tmp,'checkout'), options = {directory:path.join(tmp,'private-cache')};
const origin = 'https://github.com/ipitchford/evidence-press-site.git';
const receipt = path.join(tmp,'build.json'), deployment = path.join(tmp,'deployment.json');
const git = (...args) => execFileSync('git',['-C',root,'-c','user.name=Fixture','-c','user.email=nobody@example.invalid',...args],
  {env:{PATH:process.env.PATH,GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'/dev/null'},encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim();
const privateWrite = (p,data) => fs.writeFileSync(p,data,{mode:0o600});
const select = () => selection(root,options);
const register = (p=deployment) => remember(root,p,options);
try {
  for (const name of ['CI','GITHUB_ACTIONS','EP_FORCE_FULL_RENDER']) delete process.env[name];
  fs.mkdirSync(root);
  git('init','-q','-b','main'); git('commit','--allow-empty','-qm','fixture baseline');
  const head=git('rev-parse','HEAD');
  git('remote','add','origin',origin); git('update-ref','refs/remotes/origin/main',head);
  const image=path.join(tmp,'artifact'); fs.mkdirSync(image); writeInputManifest(image,{});
  const dist=inventory(image); fs.renameSync(image,path.join(tmp,'sha256-'+dist.sha256));
  const payload={schemaVersion:1,kind:'local-composite-build',input:{head,toolchain:runtimeToolchain()},output:{dist}};
  const inner=sha(JSON.stringify(payload)), raw=JSON.stringify({...payload,receiptSha256:inner})+'\n';
  privateWrite(receipt,raw);
  const data={sourceCommit:head,artifactSha256:dist.sha256,buildReceiptSha256:inner,
    buildReceipt:{path:receipt,sha256:sha(raw)},publication:{canonical:'https://evidencepress.org/',status:'canonical-readback-passed'}};
  const writeDeployment=(overrides={})=>privateWrite(deployment,JSON.stringify({...data,...overrides})+'\n');
  const expect={sourceCommit:head,receiptPath:receipt,receiptSha256:sha(raw)};
  // Exercise the actual no-options code path used by deploy.sh and build.js.
  // Mimic the OS account record, not a cache path supplied by the caller.
  const account=os.userInfo,home=path.join(tmp,'mac-account');
  fs.mkdirSync(path.join(home,'Library','Caches'),{recursive:true});
  try {
    os.userInfo=()=>({...account(),homedir:home});
    assert.equal(selection(root),null);writeDeployment();
    remember(root,deployment);
    assert.deepEqual(selection(root),expect);
    assert.ok(openBaseline(selection(root)),'production lookup and registration must open the same artifact');
  } finally {os.userInfo=account;}
  assert.equal(select(),null); writeDeployment(); register(); assert.deepEqual(select(),expect);
  assert.ok(openBaseline(select()),'the selected pin must open a real checked artifact');
  const [entry]=fs.readdirSync(options.directory); const pointer=path.join(options.directory,entry);
  const initial=fs.readFileSync(pointer);
  assert.equal(fs.statSync(pointer).mode & 0o777,0o600); assert.equal(fs.statSync(options.directory).mode & 0o777,0o700);
  const reject=(fn=register)=>{assert.throws(()=>fn());assert.deepEqual(fs.readFileSync(pointer),initial,'failed registration changed the last good pointer');};
  for(const overrides of [
    {publication:{...data.publication,canonical:'https://preview.example.org/'}},
    {publication:{...data.publication,status:'upload-accepted'}},
    {sourceCommit:'a'.repeat(40)}, {buildReceiptSha256:sha('wrong')}, {artifactSha256:sha('wrong')},
    {buildReceipt:{...data.buildReceipt,sha256:sha('wrong')}}
  ]) {writeDeployment(overrides);reject();}
  writeDeployment(); privateWrite(receipt,raw+' ');
  reject(); assert.equal(openBaseline(select()),null,'post-registration tampering must not restore bytes'); privateWrite(receipt,raw);
  for(const target of [receipt,deployment]){fs.chmodSync(target,0o644);reject();fs.chmodSync(target,0o600);}
  fs.chmodSync(pointer,0o640); assert.equal(select(),null); fs.chmodSync(pointer,0o600);
  fs.chmodSync(options.directory,0o750); assert.equal(select(),null); reject(); fs.chmodSync(options.directory,0o700);
  const alias=path.join(tmp,'pointer-target');fs.renameSync(pointer,alias);fs.symlinkSync(alias,pointer);
  assert.equal(select(),null);fs.unlinkSync(pointer);fs.renameSync(alias,pointer);
  const cacheAlias=path.join(tmp,'alias-cache');fs.symlinkSync(options.directory,cacheAlias);
  assert.equal(selection(root,{directory:cacheAlias}),null);reject(()=>remember(root,deployment,{directory:cacheAlias}));
  const depAlias=path.join(tmp,'alias-deployment'),receiptAlias=path.join(tmp,'alias-build');
  fs.symlinkSync(deployment,depAlias);reject(()=>register(depAlias));
  fs.symlinkSync(receipt,receiptAlias);writeDeployment({buildReceipt:{...data.buildReceipt,path:receiptAlias}});reject();writeDeployment();
  for(const key of ['CI','GITHUB_ACTIONS','EP_FORCE_FULL_RENDER']){process.env[key]='1';assert.equal(select(),null);delete process.env[key];}
  git('remote','set-url','origin','https://github.com/other/evidence-press-site.git');
  assert.equal(select(),null);reject();git('remote','set-url','origin',origin);
  git('switch','-qc','topic');git('commit','--allow-empty','-qm','descendant');
  assert.deepEqual(select(),expect);reject(); // selected predecessor is fine; unmerged HEAD cannot become the anchor
  git('checkout','--orphan','unrelated');git('commit','--allow-empty','-qm','orphan');assert.equal(select(),null);reject();
  git('switch','-q','main');assert.deepEqual(select(),expect);
  console.log('active-release-baseline: confirmed deployment, trusted origin/main, descendant/orphan selection, tamper checks, private modes, symlink rejection and forced cold builds passed');
} finally {fs.rmSync(tmp,{recursive:true,force:true});}
