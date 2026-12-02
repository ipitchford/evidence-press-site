#!/usr/bin/env node
'use strict';
// No provider calls: execute the actual shell wrapper against command fixtures.
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { spawnSync } = require('child_process');
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'ep-deploy-artifact-'));
const write = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, value); };
let checks = 0;
function run(name, env = {}, args = []) {
  const root = path.join(temporary, name), log = path.join(root, 'calls.log');
  write(path.join(root, 'tools/deploy.sh'), fs.readFileSync(path.join(__dirname, 'deploy.sh')));
  const fixture = `#!${process.execPath}
    const fs = require('fs'), path = require('path');
    const args = process.argv.slice(2), kind = path.basename(process.argv[1]);
    fs.appendFileSync(process.env.EP_TEST_LOG, JSON.stringify({kind,args})+'\\n');
    if (kind === 'node') {
      if (args[0] === 'tools/build-artifact.js') {
        if (process.env.EP_TEST_TEXT_FAIL === '1' && ['verify','prepare'].includes(args[1])) process.exit(2);
        if (args[1] === 'prepare') console.log('/fixture/receipt.json');
        if (args[1] === 'verify') {
          if (process.env.EP_TEST_VERIFY_FAIL === '1') process.exit(2);
          if (args.includes('--print-artifact')) console.log('/fixture/sha256-reviewed');
        }
        if (args[1] === 'deployment-result') console.log('/fixture/deployment.json');
        if (args[1] === 'gates-covered') process.exit({covered:0, crash:2}[process.env.EP_TEST_GATES_COVERED] ?? 1);
      } else {
        if (process.env.EP_TEST_TEXT_FAIL === '1' && args[0] === 'tools/check-public-text.js') process.exit(2);
        if (process.env.EP_TEST_STATIC_FAIL === '1' && args[0] === 'tools/check-static-hosting.js') process.exit(2);
        if (process.env.EP_TEST_LOCAL_FAIL === '1' && args[0] === 'tools/test-metadata.js') process.exit(2);
        if (process.env.EP_TEST_READBACK_FAIL === '1' && args[0] === 'protocols/tools/check-release-integrity.js' && args.includes('--live')) process.exit(2);
        if (process.env.EP_TEST_DISCOVERY_FAIL === '1' && args[0] === 'tools/indexnow-submit.js') process.exit(2);
        if (args[0] === 'tools/indexnow-submit.js') console.log(process.env.EP_TEST_DISCOVERY_RESULT || 'accepted');
      }
    }
    if (kind === 'npx' && args.includes('whoami') && process.env.EP_TEST_AUTH_FAIL === '1') process.exit(2);
    if (kind === 'npx' && args.includes('deploy') && process.env.EP_TEST_UPLOAD_FAIL === '1') process.exit(2);
  `;
  for (const name of ['node', 'npx']) { const file = path.join(root, 'bin', name); write(file, fixture); fs.chmodSync(file, 0o755); }
  const result = spawnSync('/bin/bash', ['tools/deploy.sh', ...args], {
    cwd: root, encoding: 'utf8', env: { ...process.env, ...env, PATH: `${path.join(root, 'bin')}:/usr/bin:/bin`, EP_TEST_LOG: log,
      EP_POST_DEPLOY_READBACK_ATTEMPTS: '1', EP_POST_DEPLOY_READBACK_DELAY_SECONDS: '0' }
  });
  return { ...result, calls: fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').map(JSON.parse) : [] };
}
const has = (r, command) => r.calls.some(c => c.args.includes(command));
function test(name, fn) { fn(); checks++; console.log(`PASS ${name}`); }
try {
  test('default path prepares and uploads only frozen content address', () => {
    const r = run('default', {}, ['--branch', 'main']);
    assert.equal(r.status, 0, r.stderr);
    assert(has(r, 'prepare')); assert(has(r, 'verify'));
    const upload = r.calls.find(c => c.kind === 'npx' && c.args.includes('deploy'));
    assert.deepEqual(upload.args, ['wrangler', 'pages', 'deploy', '/fixture/sha256-reviewed', '--project-name', 'evidence-press', '--branch', 'main']);
    const verify = r.calls.findIndex(c => c.args.includes('--print-artifact'));
    const uploadIndex = r.calls.indexOf(upload);
    assert.equal(uploadIndex, verify + 2);
    assert.equal(r.calls[verify + 1].args[0], 'tools/check-static-hosting.js');
    assert(has(r, '--post-deploy')); assert(has(r, 'deployment-result'));
    assert.deepEqual(r.calls.find(c=>c.args[0]==='tools/indexnow-submit.js').args,['tools/indexnow-submit.js','--receipt','/fixture/receipt.json']);
    assert(r.calls.findIndex(c => c.args.includes('remember')) > r.calls.findIndex(c => c.args.includes('deployment-result')));
  });
  test('explicit reviewed receipt never runs builder', () => {
    const r = run('explicit', {}, ['--build-receipt', '/reviewed/receipt.json', '--branch', 'main']);
    assert.equal(r.status, 0, r.stderr);
    assert(!has(r, 'prepare'));
    assert.equal(r.calls.filter(c => c.args.includes('verify')).length, 2);
    assert(r.calls.filter(c => c.args.includes('verify')).every(c => c.args.includes('/reviewed/receipt.json')));
  });
  for (const [name, variable] of [['public text', 'EP_TEST_TEXT_FAIL'], ['artifact mutation', 'EP_TEST_VERIFY_FAIL'], ['site gate', 'EP_TEST_LOCAL_FAIL'], ['authentication', 'EP_TEST_AUTH_FAIL'], ['static cost policy', 'EP_TEST_STATIC_FAIL']]) {
    test(`${name} failure refuses upload`, () => {
      const r = run(variable, { [variable]: '1' });
      assert.notEqual(r.status, 0); assert(!has(r, 'deploy')); assert(!has(r, 'deployment-result'));
    });
  }
  const STEP3 = (() => {
    const text = fs.readFileSync(path.join(__dirname, 'deploy.sh'), 'utf8');
    const block = text.slice(text.indexOf('==> [3/9]'), text.indexOf('==> [4/9]'));
    return [...block.matchAll(/^\s*node (tools\/(?!build-artifact)[\w.-]+\.js(?: --[\w-]+)*)\s*$/gm)].map(m => m[1]);
  })();
  test('step-3 gates are all contained in tools/prepush.sh --built (so a recorded pass covers them)', () => {
    const text = fs.readFileSync(path.join(__dirname, 'prepush.sh'), 'utf8');
    const loop = (text.match(/for t in ([^;]*); do/) || [])[1].split(/\s+/).filter(Boolean);
    const explicit = [...text.matchAll(/^\s*node (tools\/[\w.-]+\.js(?: --[\w-]+)*)/gm)].map(m => m[1]);
    assert(STEP3.length >= 16, STEP3.join(','));
    for (const gate of STEP3) {
      const [file, ...flags] = gate.split(' ');
      const name = path.basename(file, '.js');
      assert(explicit.includes(gate) || (!flags.length && loop.includes(name)), `deploy gate not in prepush --built: ${gate}`);
    }
    assert(text.indexOf('record-gates') > text.lastIndexOf('node tools/check-published.js'), 'the pass is recorded only after every built gate');
    // Public-text scans are skipped only when a receipted build of HEAD (which scanned exactly these bytes) was verified.
    for (const scan of ['node tools/check-public-text.js --source', 'node tools/check-public-text.js --built']) {
      const at = text.indexOf(scan);
      assert(at > 0, scan);
      assert(/if \[\[ -n "\$GATE_INPUT" \]\]; then\n\s*echo "[^"]*not rerun[^"]*"\n\s*else\n\s*$/.test(text.slice(0, at)), `${scan} must run unless a receipted build of HEAD was verified`);
    }
    assert(text.indexOf('GATE_INPUT="$(node tools/build-artifact.js current --print-input-digest') < text.indexOf('check-public-text.js --source'));
  });
  test('cold build (no recorded pass) runs every step-3 gate before upload', () => {
    const r = run('cold-gates', {}, ['--branch', 'main']);
    assert.equal(r.status, 0, r.stderr);
    const upload = r.calls.findIndex(c => c.kind === 'npx' && c.args.includes('deploy'));
    for (const gate of STEP3) {
      const at = r.calls.findIndex(c => c.kind === 'node' && c.args.join(' ') === gate);
      assert(at >= 0 && at < upload, `cold build skipped ${gate}`);
    }
  });
  test('recorded pass on the promoted bytes skips step 3 only', () => {
    const r = run('covered-gates', { EP_TEST_GATES_COVERED: 'covered' }, ['--branch', 'main']);
    assert.equal(r.status, 0, r.stderr);
    for (const gate of STEP3) assert(!r.calls.some(c => c.kind === 'node' && c.args.join(' ') === gate), `reran ${gate}`);
    assert(r.stdout.includes('not rerun: tools/prepush.sh --built passed on these exact bytes'));
    for (const kept of ['tools/check-published.js', 'tools/check-publication-integrity.js', 'protocols/tools/check-release-integrity.js', 'tools/check-static-hosting.js'])
      assert(r.calls.some(c => c.args[0] === kept), `skipped ${kept}`);
    assert(r.calls.some(c => c.args.includes('--live') && c.args[0] === 'tools/check-published.js'));
  });
  test('a failing coverage check fails safe into running every gate', () => {
    const r = run('crashed-gates', { EP_TEST_GATES_COVERED: 'crash', EP_TEST_LOCAL_FAIL: '1' });
    assert.notEqual(r.status, 0); assert(has(r, 'tools/test-metadata.js')); assert(!has(r, 'deploy'));
  });
  test('only the pre-upload recheck skips the public-text rescan', () => {
    const r = run('integrity-only', {}, ['--build-receipt', '/reviewed/receipt.json', '--branch', 'main']);
    assert.equal(r.status, 0, r.stderr);
    const verifies = r.calls.filter(c => c.args[1] === 'verify');
    assert.equal(verifies.length, 2);
    assert(!verifies[0].args.includes('--integrity-only'));
    assert(verifies[1].args.includes('--integrity-only') && verifies[1].args.includes('--print-artifact'));
  });
  test('upload failure cannot claim readback or discovery', () => {
    const r = run('upload-failure', { EP_TEST_UPLOAD_FAIL: '1' });
    assert.notEqual(r.status, 0); assert(has(r, 'deploy')); assert(!has(r, '--post-deploy')); assert(!has(r, 'tools/indexnow-submit.js'));
  });
  test('a preview cannot install a production baseline', () => {
    const r=run('preview',{},['--branch','preview']);
    assert.equal(r.status,0,r.stderr); assert(!has(r,'remember')); assert(!has(r,'tools/indexnow-submit.js')); assert(has(r,'not-applicable'));
  });
  test('canonical readback failure remains publication-blocking', () => {
    const r = run('readback-failure', { EP_TEST_READBACK_FAIL: '1' });
    assert.notEqual(r.status, 0); assert(has(r, 'deploy')); assert(!has(r, 'tools/indexnow-submit.js')); assert(!has(r, 'deployment-result')); assert(!has(r,'remember'));
  });
  test('IndexNow failure records discovery separately after successful readback', () => {
    const r = run('discovery-failure', { EP_TEST_DISCOVERY_FAIL: '1' }, ['--branch','main']);
    assert.equal(r.status, 0, r.stderr);
    assert(r.stderr.includes('Publication and canonical readback passed'));
    const record = r.calls.find(c => c.args.includes('deployment-result'));
    assert(record.args.includes('failed'));
    assert(r.calls.findIndex(c => c.args.includes('--post-deploy')) < r.calls.indexOf(record));
  });
  test('no changed URLs is recorded separately from provider acceptance', () => {
    const r=run('unchanged',{EP_TEST_DISCOVERY_RESULT:'unchanged'},['--branch','main']);
    assert.equal(r.status,0,r.stderr); assert(has(r,'unchanged')); assert(!has(r,'accepted'));
  });
  test('malformed duplicate receipt flags are rejected', () => {
    const r = run('bad-args', {}, ['--build-receipt', '/x', '--build-receipt', '/y']);
    assert.notEqual(r.status, 0); assert.equal(r.calls.length, 0);
  });
  test('configuration, directory and duplicate branch overrides fail before any command', () => {
    for (const args of [['--cwd','/elsewhere'], ['--config','/elsewhere/wrangler.toml'], ['--env-file','/elsewhere/.env'], ['--project-name','other'], ['--branch'], ['--branch','main','--branch','other']]) {
      const r = run('unsafe-' + checks + '-' + args.join('-').replace(/[^a-z0-9]/gi, '_'), {}, args);
      assert.notEqual(r.status, 0); assert.equal(r.calls.length, 0);
    }
  });
  console.log(`deploy artifact wrapper tests: PASS (${checks} checks)`);
} finally { fs.rmSync(temporary, { recursive: true, force: true }); }
