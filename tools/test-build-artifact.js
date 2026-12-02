#!/usr/bin/env node
'use strict';
const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const cp = require('child_process');
const A = require('./build-artifact');
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'ep-artifact-hostile-'));
let checks = 0;
const originalThumbDir = process.env.EVIDENCE_PRESS_THUMBNAIL_DIR;
const originalRequireThumbs = process.env.EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS;
const originalTmp = process.env.TMPDIR;
process.env.TMPDIR = temporary; // also contain the automatic default-receipt cache
const write = (file, value) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, value); };
function git(root, ...args) {
  return cp.execFileSync('git', args, { cwd: root, env: { ...process.env, GIT_CONFIG_GLOBAL: '/dev/null', GIT_CONFIG_NOSYSTEM: '1' }, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
}
function commit(root) {
  git(root, 'add', '.');
  git(root, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid', 'commit', '-qm', 'fixture');
}
function fixture(name, control = {}) {
  const root = path.join(temporary, name);
  fs.mkdirSync(root);
  const publicText = require('./check-public-text');
  for (const dir of publicText.SOURCE_ROOTS) fs.mkdirSync(path.join(root, dir), {recursive:true});
  for (const file of publicText.SERVED_DOCS) write(path.join(root,file), 'Fixture public documentation.');
  write(path.join(root,'site.config.json'), '{}');
  git(root, 'init', '-q');
  write(path.join(root, '.gitignore'), 'dist/\nprotocols/dist/\nprotocols/RECEIPT.json\nprotocols/protocols/*/RECEIPT.json\nignored-source.txt\nnode_modules/\n');
  write(path.join(root, 'source.txt'), 'reviewed source\n');
  write(path.join(root, 'control.json'), JSON.stringify(control));
  write(path.join(root, 'thumbs/test.jpg'), 'thumbnail');
  write(path.join(root, 'papers/test/meta.json'), JSON.stringify({ slug: 'test' }));
  write(path.join(root, 'protocols/PUBLISHED.json'), JSON.stringify({ source: { commit: 'a'.repeat(40), dirty: false } }));
  write(path.join(root, 'protocols/protocols/test/input.json'), '{}');
  write(path.join(root, 'tools/build-runtime-guard.js'), fs.readFileSync(path.join(__dirname, 'build-runtime-guard.js')));
  write(path.join(root, 'tools/build-runtime-loader.mjs'), fs.readFileSync(path.join(__dirname, 'build-runtime-loader.mjs')));
  write(path.join(root, 'tools/render-source.js'), fs.readFileSync(path.join(__dirname, 'render-source.js')));
  write(path.join(root, 'protocols/deploy/integrate.sh'), '#!/bin/bash\nset -eu\nnode fixture-build.js\n');
  write(path.join(root, 'protocols/tools/check-release-integrity.js'), "if (require('../../control.json').gateFail) process.exit(2);\n");
  write(path.join(root, 'fixture-build.js'), `
    const fs = require('fs'), path = require('path');
    const control = require('./control.json');
    if (control.packageLoad) require('hostile-package');
    if (control.packageImport) import('hostile-package');
    if (control.fail) process.exit(2);
    const write = (p,s) => { fs.mkdirSync(path.dirname(p), {recursive:true}); fs.writeFileSync(p,s); };
    const count = '.git/build-count';
    write(count, String(Number(fs.existsSync(count) ? fs.readFileSync(count) : 0) + 1));
    for (const p of ['dist/index.html','dist/api/build.json','dist/sitemap.xml',
        'dist/protocols/index.html','dist/protocols/api/protocols.json',
        'protocols/dist/index.html','protocols/RECEIPT.json','protocols/protocols/test/RECEIPT.json']) write(p,'reviewed bytes');
    if (control.renderSource) {
      const source = require('./tools/render-source').renderSource(process.cwd());
      write('dist/api/build.json', JSON.stringify({sourceCommit:source.short, sourceCommitFull:source.content, sourceDate:source.date}));
    }
    if (control.mutate) write('source.txt','changed during build');
    if (control.publicLeak) write('dist/index.html','The REF assessment is 4-star overall.');
  `);
  commit(root);
  write(path.join(root, 'protocols/PUBLISHED.json'), JSON.stringify({ source: { commit: git(root, 'rev-parse', 'HEAD'), dirty: false } }));
  commit(root);
  const central = path.join(temporary, `${name}-thumbs`);
  write(path.join(central, 'test.jpg'), 'thumbnail');
  process.env.EVIDENCE_PRESS_THUMBNAIL_DIR = central;
  process.env.EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS = '1';
  return { root, file: path.join(temporary, `${name}-artifact`, 'receipt.json'), central };
}
function test(name, fn) {
  fn(); checks++; console.log(`PASS ${name}`);
}
function rejectsMutation(name, mutate, pattern) {
  test(name, () => {
    const f = fixture(name.replace(/\W/g, '-'));
    const prepared = A.prepare(f.root, f.file);
    mutate(f, prepared);
    assert.throws(() => A.verify(f.root, f.file), pattern);
  });
}

function reviewedBranch(name, {differentBase = false} = {}) {
  const f = fixture(name, {renderSource:true});
  const main = git(f.root, 'branch', '--show-current');
  git(f.root, 'checkout', '-qb', 'review');
  write(path.join(f.root, 'source.txt'), 'reviewed publication\n');
  commit(f.root);
  const built = A.prepare(f.root, f.file);
  git(f.root, 'checkout', '-q', main);
  if (differentBase) { write(path.join(f.root, 'another.txt'), 'changed on main\n'); commit(f.root); }
  git(f.root, '-c','user.name=Fixture','-c','user.email=fixture@example.invalid','merge','--no-ff','-qm','production merge','review');
  return {...f, built};
}

try {
  test('unchanged build reuses exactly once and preserves a composite artifact', () => {
    const f = fixture('reuse');
    const first = A.prepare(f.root, f.file);
    const second = A.prepare(f.root, f.file);
    assert.equal(first.reused, false); assert.equal(second.reused, true);
    assert.equal(fs.readFileSync(path.join(f.root, '.git/build-count'), 'utf8'), '1');
    assert.equal(path.basename(first.artifact), `sha256-${first.receipt.output.dist.sha256}`);
    assert(fs.existsSync(path.join(first.artifact, 'protocols/index.html')));
    assert.equal(first.receipt.input.tree, git(f.root, 'rev-parse', 'HEAD^{tree}'));
    assert(!stable(first.receipt).includes('OPENAI_API_KEY'));
    const result = JSON.parse(fs.readFileSync(A.deploymentResult(f.file, 'failed'), 'utf8'));
    assert.equal(result.publication.status, 'canonical-readback-passed');
    assert.equal(result.discovery.status, 'failed');
    assert.equal(result.discovery.retryCommand, 'node tools/indexnow-submit.js');
  });
  test('identical no-FF merge reuses the reviewed bytes and records actual deployment SHA', () => {
    const f = reviewedBranch('merge-reuse');
    const m = A.prepare(f.root);
    assert(m.reused);
    assert.equal(m.receipt.kind, 'local-composite-merge-promotion');
    assert.equal(m.artifact, f.built.artifact);
    assert.equal(m.receipt.reviewed.head, f.built.receipt.input.head);
    assert.equal(m.receipt.input.head, git(f.root,'rev-parse','HEAD'));
    assert.equal(require('./render-source').renderSource(f.root).content, m.receipt.reviewed.head);
    assert(A.prepare(f.root).reused);
    assert(A.verify(f.root, m.receiptFile));
    assert.throws(() => A.verify(f.root, f.file), /inputs changed/);
    assert.equal(fs.readFileSync(path.join(f.root,'.git/build-count'),'utf8'), '1');
    assert.equal(JSON.parse(fs.readFileSync(A.deploymentResult(m.receiptFile,'accepted'))).sourceCommit, m.receipt.input.head);
    // Independent cold composite in this fixture; identical public build stamp
    // and output tree, despite distinct operational HEADs.
    const cold = A.prepare(f.root, path.join(temporary,'cold-merge-rebuild','receipt.json'));
    assert(!cold.reused);
    assert.equal(cold.receipt.output.dist.sha256, m.receipt.output.dist.sha256);
  });
  test('promotion rescans nothing the reviewed receipt already certifies; cold prepare still scans', () => {
    const publicText = require('./check-public-text'), original = publicText.check;
    let scans = 0;
    publicText.check = (...args) => { scans++; return original(...args); };
    try {
      const f = reviewedBranch('promotion-no-rescan');
      scans = 0;
      const m = A.prepare(f.root);
      assert.equal(m.receipt.kind, 'local-composite-merge-promotion');
      assert.equal(scans, 0);
      A.verify(f.root, m.receiptFile, { rescan: false });
      assert.equal(scans, 0);
      A.verify(f.root, m.receiptFile);
      assert.equal(scans, 2);
      const cold = A.prepare(f.root, path.join(temporary, 'promotion-no-rescan-cold', 'receipt.json'));
      assert(!cold.reused); assert(scans >= 4);
    } finally { publicText.check = original; }
  });
  test('integrity-only verification still refuses changed bytes', () => {
    const f = fixture('integrity-only');
    const prepared = A.prepare(f.root, f.file);
    const file = path.join(prepared.artifact, 'index.html');
    fs.chmodSync(file, 0o644); write(file, 'changed after scan');
    assert.throws(() => A.verify(f.root, f.file, { rescan: false }), /artifact changed/);
    write(path.join(f.root, 'dist/index.html'), 'changed too');
    assert.throws(() => A.verify(f.root, f.file, { rescan: false }), /output changed/);
  });
  function gatedMerge(name) {
    // Reviewed B build, prepush --built pass recorded for it, then an identical-tree merge.
    const f = fixture(name, {renderSource:true});
    const main = git(f.root, 'branch', '--show-current');
    git(f.root, 'checkout', '-qb', 'review');
    write(path.join(f.root, 'source.txt'), 'reviewed publication\n');
    commit(f.root);
    const built = A.prepare(f.root);
    const current = A.current(f.root);
    assert.equal(current.receiptFile, built.receiptFile);
    const record = A.recordGates(f.root, current.receipt.inputSha256);
    git(f.root, 'checkout', '-q', main);
    git(f.root, '-c','user.name=Fixture','-c','user.email=fixture@example.invalid','merge','--no-ff','-qm','production merge','review');
    return {...f, built, record, main};
  }
  test('current() finds only the receipted build of HEAD, by hash', () => {
    const f = fixture('current');
    assert.equal(A.current(f.root), null);
    const built = A.prepare(f.root);
    assert.equal(A.current(f.root).receiptFile, built.receiptFile);
    write(path.join(f.root, 'dist/index.html'), 'edited after the build');
    assert.throws(() => A.current(f.root), /output changed/);
    write(path.join(f.root, 'source.txt'), 'next commit'); commit(f.root);
    assert.equal(A.current(f.root), null);
  });
  test('recorded prepush pass covers only the promoted reviewed bytes', () => {
    const f = gatedMerge('gates-promoted');
    const m = A.prepare(f.root);
    assert.equal(m.receipt.kind, 'local-composite-merge-promotion');
    assert.equal(A.gatesCovered(f.root, m.receiptFile).covered, true);
    // The B receipt itself, verified at B, is covered too; a cold build of the merge is not.
    const cold = A.prepare(f.root, path.join(temporary, 'gates-promoted-cold', 'receipt.json'));
    const verdict = A.gatesCovered(f.root, cold.receiptFile);
    assert.equal(verdict.covered, false); assert.match(verdict.reason, /no tools\/prepush.sh --built record/);
  });
  test('gate record refused unless the gates started on the receipted bytes', () => {
    const f = fixture('gates-wrong-start');
    A.prepare(f.root);
    assert.throws(() => A.recordGates(f.root, 'f'.repeat(64)), /no gate record written/);
    assert.throws(() => A.recordGates(f.root, undefined), /no gate record written/);
    assert.equal(A.recordGates(fixture('gates-no-build').root, 'f'.repeat(64)), null);
  });
  test('promotion without a recorded pass runs the gates', () => {
    const f = reviewedBranch('gates-unrecorded');
    const m = A.prepare(f.root);
    assert.equal(m.receipt.kind, 'local-composite-merge-promotion');
    assert.equal(A.gatesCovered(f.root, m.receiptFile).covered, false);
  });
  test('tampered gate record does not cover', () => {
    const f = gatedMerge('gates-tampered');
    const m = A.prepare(f.root);
    const record = JSON.parse(fs.readFileSync(f.record, 'utf8'));
    fs.writeFileSync(f.record, JSON.stringify({...record, receiptFileSha256: 'e'.repeat(64)}), {mode:0o600});
    assert.equal(A.gatesCovered(f.root, m.receiptFile).covered, false);
    fs.writeFileSync(f.record, JSON.stringify({...record, outputSha256: 'e'.repeat(64)}), {mode:0o600});
    assert.equal(A.gatesCovered(f.root, m.receiptFile).covered, false);
    fs.writeFileSync(f.record, JSON.stringify(record)); fs.chmodSync(f.record, 0o644);
    assert.throws(() => A.gatesCovered(f.root, m.receiptFile), /insecure/);
  });
  test('changed bytes after the recorded pass are never covered', () => {
    const f = gatedMerge('gates-changed-output');
    const m = A.prepare(f.root);
    write(path.join(f.root, 'dist/index.html'), 'changed after review');
    assert.throws(() => A.gatesCovered(f.root, m.receiptFile), /output changed/);
  });
  test('merge with new content falls back to fresh composite build', () => {
    const f = reviewedBranch('changed-merge', {differentBase:true});
    assert.equal(require('./render-source').renderSource(f.root).content, git(f.root,'rev-parse','HEAD'));
    const fresh = A.prepare(f.root);
    assert(!fresh.reused);
    assert.equal(fs.readFileSync(path.join(f.root,'.git/build-count'),'utf8'), '2');
  });
  test('external input changes prevent promotion even on identical merge tree', () => {
    const f = reviewedBranch('changed-central-on-merge');
    write(path.join(f.central, 'test.jpg'), 'changed on disk');
    assert(!A.prepare(f.root).reused);
  });
  test('self-consistent modified reviewed receipt is not trusted on merge', () => {
    const f = reviewedBranch('changed-reviewed-file');
    const { receiptSha256, ...payload } = f.built.receipt;
    payload.createdAt = 'changed';
    write(f.file, JSON.stringify({...payload, receiptSha256:A.digest(payload)}));
    assert.throws(() => A.prepare(f.root), /receipt bytes changed/);
  });
  test('changed generated output prevents promotion', () => {
    const f = reviewedBranch('changed-reviewed-output');
    write(path.join(f.root, 'dist/index.html'), 'modified after review');
    assert.throws(() => A.prepare(f.root), /output changed/);
  });
  rejectsMutation('dirty tracked source', f => write(path.join(f.root, 'source.txt'), 'changed'), /clean/);
  rejectsMutation('untracked source', f => write(path.join(f.root, 'new.txt'), 'added'), /clean/);
  rejectsMutation('ignored source injection', f => write(path.join(f.root, 'ignored-source.txt'), 'added'), /inputs changed/);
  rejectsMutation('committed source change', f => { write(path.join(f.root, 'source.txt'), 'changed'); commit(f.root); }, /inputs changed/);
  rejectsMutation('ledger-only B seal changes invalidate A build', f => { write(path.join(f.root, 'protocols/PUBLISHED.json'), JSON.stringify({ source: { commit: git(f.root, 'rev-parse', 'HEAD'), dirty: false } })); commit(f.root); }, /inputs changed/);
  rejectsMutation('modified root output', f => write(path.join(f.root, 'dist/index.html'), 'wrong'), /output changed/);
  rejectsMutation('added root output', f => write(path.join(f.root, 'dist/extra.html'), 'wrong'), /output changed/);
  rejectsMutation('deleted root output', f => fs.unlinkSync(path.join(f.root, 'dist/sitemap.xml')), /missing/);
  rejectsMutation('protocol output mutation', f => write(path.join(f.root, 'protocols/dist/index.html'), 'wrong'), /output changed/);
  rejectsMutation('generated protocol receipt mutation', f => write(path.join(f.root, 'protocols/RECEIPT.json'), 'wrong'), /output changed/);
  rejectsMutation('frozen artifact mutation', (f, prepared) => { const file = path.join(prepared.artifact, 'index.html'); fs.chmodSync(file, 0o644); write(file, 'wrong'); }, /artifact changed/);
  rejectsMutation('receipt tampering', f => { const r = JSON.parse(fs.readFileSync(f.file)); r.input.head = 'f'.repeat(40); write(f.file, JSON.stringify(r)); }, /modified build receipt/);
  rejectsMutation('environment changes invalidate receipt', f => { process.env.EVIDENCE_PRESS_THUMBNAIL_DIR = path.join(temporary, 'changed-location'); write(path.join(process.env.EVIDENCE_PRESS_THUMBNAIL_DIR, 'test.jpg'), 'thumbnail'); }, /inputs changed/);
  rejectsMutation('external thumbnail changes invalidate receipt', f => write(path.join(f.central, 'test.jpg'), 'wrong'), /inputs changed/);
  rejectsMutation('Git assume-unchanged cannot hide changes', f => { git(f.root, 'update-index', '--assume-unchanged', 'source.txt'); write(path.join(f.root, 'source.txt'), 'hidden'); }, /assume-unchanged/);
  rejectsMutation('output symlink escape', f => { fs.unlinkSync(path.join(f.root, 'dist/index.html')); fs.symlinkSync(path.join(f.root, 'source.txt'), path.join(f.root, 'dist/index.html')); }, /symlink/);
  rejectsMutation('ignored input symlink escape', f => fs.symlinkSync(path.join(f.root, 'source.txt'), path.join(f.root, 'ignored-source.txt')), /symlink/);
  rejectsMutation('protocol receipt symlink escape', f => { fs.unlinkSync(path.join(f.root, 'protocols/RECEIPT.json')); fs.symlinkSync(path.join(f.root, 'source.txt'), path.join(f.root, 'protocols/RECEIPT.json')); }, /regular file/);
  for (const [name, control, pattern] of [
    ['public rating in built output never gets receipt', { publicLeak: true }, /public-text/],
    ['failed builder never gets receipt', { fail: true }, /failed/],
    ['failed exact protocol gate never gets receipt', { gateFail: true }, /failed/],
    ['source mutation during build never gets receipt', { mutate: true }, /clean|changed during/],
    ['mutable package loading forbidden', { packageLoad: true }, /failed/],
    ['dynamic ESM package loading forbidden', { packageImport: true }, /failed/]
  ]) test(name, () => {
    const f = fixture(name.replace(/\W/g, '-'), control);
    if (control.packageLoad || control.packageImport) write(path.join(f.root, 'node_modules/hostile-package/index.js'), 'module.exports = true;');
    assert.throws(() => A.prepare(f.root, f.file), pattern);
    assert(!fs.existsSync(f.file));
  });
  test('source leak refuses receipt even when fixture integration omits its own checks', () => {
    const f = fixture('source-leak');
    const served = require('./check-public-text').SERVED_DOCS[0];
    write(path.join(f.root, served), 'The REF assessment is 4-star overall.');
    commit(f.root);
    assert.throws(() => A.prepare(f.root, f.file), /public-text/);
    assert(!fs.existsSync(f.file));
  });
  test('receipt cannot pollute source tree', () => {
    const f = fixture('in-tree');
    assert.throws(() => A.prepare(f.root, path.join(f.root, 'receipt.json')), /outside/);
  });
  test('ambient secrets and runtime injection do not enter build environment', () => {
    const f = fixture('env-sanitization');
    const env = A.buildEnvironment(f.root);
    for (const key of ['OPENAI_API_KEY', 'ZENODO_ACCESS_TOKEN', 'NODE_PATH', 'GIT_DIR', 'LD_PRELOAD', 'DYLD_INSERT_LIBRARIES']) assert(!(key in env));
    assert(env.NODE_OPTIONS.includes('build-runtime-guard.js'));
    assert.equal(env.TZ, 'UTC');
  });
  test('A/B replay admits exact copied modules but rejects changed copies', () => {
    const f = fixture('copy-replay');
    write(path.join(f.root, 'tools/copy-probe.js'), 'console.log("exact-source-copy");');
    commit(f.root);
    // The normalized Unix build environment deliberately does not inherit TMPDIR.
    const replay = fs.mkdtempSync('/tmp/pp-build-replay-');
    try {
      const file = path.join(replay, 'tools/copy-probe.js');
      write(file, fs.readFileSync(path.join(f.root, 'tools/copy-probe.js')));
      const options = { cwd: replay, env: A.buildEnvironment(f.root), encoding: 'utf8' };
      const exact = cp.spawnSync(process.execPath, ['tools/copy-probe.js'], options);
      assert.equal(exact.status, 0, exact.stderr);
      assert(exact.stdout.includes('exact-source-copy'));
      write(file, 'console.log("unbound-copy");');
      const changed = cp.spawnSync(process.execPath, ['tools/copy-probe.js'], options);
      assert.notEqual(changed.status, 0);
      assert(changed.stderr.includes('outside the composite build closure'));
    } finally { fs.rmSync(replay, { recursive: true, force: true }); }
  });
  console.log(`build-artifact hostile tests: PASS (${checks} checks)`);
} finally {
  if (originalThumbDir === undefined) delete process.env.EVIDENCE_PRESS_THUMBNAIL_DIR;
  else process.env.EVIDENCE_PRESS_THUMBNAIL_DIR = originalThumbDir;
  if (originalRequireThumbs === undefined) delete process.env.EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS;
  else process.env.EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS = originalRequireThumbs;
  if (originalTmp === undefined) delete process.env.TMPDIR;
  else process.env.TMPDIR = originalTmp;
  fs.rmSync(temporary, { recursive: true, force: true });
}
function stable(value) { return JSON.stringify(value); }
