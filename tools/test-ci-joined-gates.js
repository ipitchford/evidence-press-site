#!/usr/bin/env node
'use strict';
// Real integration shell, Git diff, pack manifest generator and text scanner.
// Only unrelated renderers/heavy checks are substituted in this small checkout.
const assert=require('node:assert/strict'), fs=require('node:fs'), os=require('node:os');
const path=require('node:path'), cp=require('node:child_process');
const source=path.join(__dirname,'..'), root=fs.mkdtempSync(path.join(os.tmpdir(),'ep-ci-joined-'));
const write=(p,s)=>{const f=path.join(root,p);fs.mkdirSync(path.dirname(f),{recursive:true});fs.writeFileSync(f,s);};
const copy=p=>write(p,fs.readFileSync(path.join(source,p)));
const call=(exe,args,env={})=>cp.spawnSync(exe,args,{cwd:root,encoding:'utf8',env:{...process.env,...env}});
const ok=r=>{assert.equal(r.status,0,r.stderr||r.stdout);return r;};
const run=(args=[],extra={})=>call('bash',['protocols/deploy/integrate.sh',...args],{REQUIRE_COMMITTED_MANIFESTS:'1',...extra});
const pack='protocols/protocols/example';
try {
  for(const p of ['protocols/deploy/integrate.sh','protocols/tools/make-manifest.js','protocols/tools/lib/util.js','protocols/tools/lib/yaml.js','tools/check-public-text.js','tools/ref_leak_scanner.py']) copy(p);
  write(pack+'/protocol.yaml','version: 0.1.0\npermissions: []\n');
  write(pack+'/README.md','A bounded example.');
  write('build.js',"const f=require('fs'); f.mkdirSync('dist',{recursive:true}); f.writeFileSync('dist/index.html','Root page'); console.log('fixture renderer');");
  write('protocols/tools/verify-all.js',"require('assert').deepEqual(process.argv.slice(2),['--no-build']); require('./make-manifest').makeManifest('example'); require('fs').appendFileSync('verified.log','v');");
  write('protocols/build-protocols.js',"const f=require('fs'); f.mkdirSync('protocols/dist',{recursive:true}); f.writeFileSync('protocols/dist/late.txt',process.env.CONTAMINATED==='1'?'REF grade 4':'Mounted only during integration');");
  write('tools/merge-protocols-sitemap.js',"require('fs').writeFileSync('dist/sitemap.xml','<urlset/>');");
  for (const p of ['tools/make-thumb.js','protocols/tools/test-starter-kit.js']) write(p,'');
  ok(call('git',['init','--quiet']));
  ok(call('node',['protocols/tools/make-manifest.js','example']));
  ok(call('git',['add',pack]));
  ok(call('git',['-c','user.name=Test','-c','user.email=test@example.invalid','-c','commit.gpgsign=false','commit','-qm','Fixture manifest']));

  const pass=ok(run(['--public-text-report'])), report=JSON.parse(pass.stdout);
  assert.equal(report.status,'no-findings-in-checked-text'); assert.equal(report.siteScope.stage,'built');
  for (const f of ['index.html','sitemap.xml','protocols/late.txt']) assert(report.coverage.text_checked.includes(path.join(fs.realpathSync(root),'dist',f)) || report.coverage.text_checked.includes(path.join(root,'dist',f)),f);
  assert.equal(fs.readFileSync(path.join(root,'verified.log'),'utf8'),'v');
  const direct=ok(call('node',['tools/check-public-text.js','--built'])); assert.deepEqual(JSON.parse(direct.stdout),report);

  const rejected=run(['--public-text-report'],{CONTAMINATED:'1'});
  assert.notEqual(rejected.status,0); assert.match(rejected.stderr,/public-text built gate refused/);
  assert(JSON.parse(rejected.stdout).findings.some(f=>f.source.endsWith('/dist/protocols/late.txt')));
  assert.doesNotMatch(rejected.stderr,/done: merged site/);
  const local=run([],{CONTAMINATED:'1'}); assert.notEqual(local.status,0); assert.match(local.stderr,/public-text built gate refused/);
  assert.match(local.stdout,/1\/7  main site build/);
  write(pack+'/README.md','Changed public content requiring a new committed hash.');
  const stale=run(['--public-text-report']); assert.notEqual(stale.status,0);
  assert.equal(stale.stdout,''); assert.match(stale.stderr,/MANIFEST\.json/); assert.doesNotMatch(stale.stderr,/4\/7  protocols build/);

  const ci=fs.readFileSync(path.join(source,'.github/workflows/ci.yml'),'utf8');
  assert.doesNotMatch(ci,/node protocols\/tools\/(?:make-manifest|verify-all)\.js|node tools\/check-public-text\.js --built/);
  const jobs=ci.split('\n').filter(l=>l.includes('./protocols/deploy/integrate.sh'));
  assert.equal(jobs.length,3); assert(jobs.every(l=>l.includes('REQUIRE_COMMITTED_MANIFESTS=1 ./protocols/deploy/integrate.sh --public-text-report > /tmp/public-text-')));
  assert.match(ci,/uses: actions\/upload-artifact@[0-9a-f]{40}[^\n]*\n[\s\S]*?path: \|\n\s+\/tmp\/public-text-built\.json\n\s+\/tmp\/public-text-rebuild\.json\n\s+if-no-files-found: error/);
  const verifyAll=fs.readFileSync(path.join(source,'protocols/tools/verify-all.js'),'utf8');
  assert.match(verifyAll,/for \(const id of packs\) makeManifest\(id\);\s*const git = U\.gitIdentity\(\);/,'each committed protocol manifest must be regenerated before recording the verified source identity');
  console.log('PASS joined CI gates: retained full report, rejected mounted contamination in both modes, rejected stale regenerated manifest');
} finally {fs.rmSync(root,{recursive:true,force:true});}
