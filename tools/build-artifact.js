#!/usr/bin/env node
'use strict';

/* A local, content-addressed handoff, NOT an independent assurance certificate.
 * prepare runs the existing composite builder and exact protocol gate once.
 * verify never builds and refuses stale inputs or modified output. Deployment
 * must still run preservation/site/live gates. A/B and C/D are not collapsed:
 * even a ledger-only commit invalidates the source tree. A strict no-content
 * merge can promote one fully rechecked local build without replaying it.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const crypto = require('crypto');
const { pathToFileURL } = require('url');
const { spawnSync, execFileSync } = require('child_process');
const VERSION = 1;
const ROOT = path.resolve(__dirname, '..');
const sha = data => crypto.createHash('sha256').update(data).digest('hex');
const stable = value => JSON.stringify(value);
const digest = value => sha(stable(value));
const inside = (parent, child) => child === parent || child.startsWith(parent + path.sep);
const generated = rel => rel === 'dist' || rel.startsWith('dist/') ||
  rel === 'protocols/dist' || rel.startsWith('protocols/dist/') ||
  rel === 'protocols/RECEIPT.json' || /^protocols\/protocols\/[^/]+\/RECEIPT\.json$/.test(rel);
const operatingSystemMetadata = rel => /(^|\/)(\.DS_Store|\._[^/]+|Thumbs\.db|desktop\.ini|\.localized)$/i.test(rel);

function inventory(root, skip = () => false) {
  const files = [];
  function walk(dir, relative) {
    const stat = fs.lstatSync(dir);
    if (!stat.isDirectory() || stat.isSymbolicLink()) throw new Error(`not a real directory: ${dir}`);
    for (const name of fs.readdirSync(dir).sort()) {
      const rel = relative ? `${relative}/${name}` : name;
      if (skip(rel)) continue;
      const file = path.join(dir, name), entry = fs.lstatSync(file);
      if (entry.isSymbolicLink()) throw new Error(`symlink is outside the build receipt boundary: ${rel}`);
      if (entry.isDirectory()) { files.push({ path: rel, type: 'directory' }); walk(file, rel); }
      else if (entry.isFile()) files.push({ path: rel, bytes: entry.size, executable: Boolean(entry.mode & 0o111), sha256: sha(fs.readFileSync(file)) });
      else throw new Error(`non-regular build input/output: ${rel}`);
    }
  }
  walk(root, '');
  return { sha256: digest(files), files };
}

function resolveCommand(command, env) {
  for (const dir of env.PATH.split(path.delimiter)) {
    const candidate = path.join(dir, command);
    try { fs.accessSync(candidate, fs.constants.X_OK); return fs.realpathSync(candidate); } catch (_) { /* next */ }
  }
  throw new Error(`missing build tool: ${command}`);
}

function buildEnvironment(root) {
  // No credentials, NODE_OPTIONS, NODE_PATH, Git overrides, proxy variables or
  // model-provider configuration reaches this offline, dependency-free build.
  const env = {
    PATH: `${path.dirname(process.execPath)}:/usr/bin:/bin:/usr/sbin:/sbin:/opt/homebrew/bin`,
    HOME: os.homedir(), LANG: 'C', LC_ALL: 'C', TZ: 'UTC',
    GIT_CONFIG_NOSYSTEM: '1', GIT_CONFIG_GLOBAL: '/dev/null', GIT_NO_REPLACE_OBJECTS: '1',
    REQUIRE_COMMITTED_MANIFESTS: '1',
    // A caller may disable reuse, never introduce a cache or set a trusted pin.
    ...(process.env.CI || process.env.GITHUB_ACTIONS || process.env.EP_FORCE_FULL_RENDER === '1' ? {EP_FORCE_FULL_RENDER:'1'} : {}),
    EVIDENCE_PRESS_THUMBNAIL_DIR: process.env.EVIDENCE_PRESS_THUMBNAIL_DIR || path.join(os.homedir(), 'thumbs'),
    EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS: process.env.EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS || ''
  };
  const ledger = JSON.parse(fs.readFileSync(path.join(root, 'protocols/PUBLISHED.json'), 'utf8'));
  if (!ledger.source || ledger.source.dirty !== false || !/^[0-9a-f]{40}$/.test(ledger.source.commit || '')) {
    throw new Error('protocol ledger must pin a full clean source commit; retain the A/B seal');
  }
  env.PRODUCTIVITY_PROTOCOLS_SOURCE_COMMIT = ledger.source.commit;
  // The build has no package dependencies. Enforce this for every CommonJS
  // process, including starter replay, instead of trusting mutable node_modules.
  env.NODE_OPTIONS = `--require=${JSON.stringify(path.join(root, 'tools/build-runtime-guard.js'))} --experimental-loader=${JSON.stringify(pathToFileURL(path.join(root, 'tools/build-runtime-loader.mjs')).href)}`;
  return env;
}

function snapshot(root) {
  root = fs.realpathSync(root);
  const env = buildEnvironment(root);
  const git = args => execFileSync(resolveCommand('git', env), args, {
    cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 32 << 20
  }).trim();
  if (fs.realpathSync(git(['rev-parse', '--show-toplevel'])) !== root) throw new Error('build root must be the Git worktree root');
  if (git(['status', '--porcelain=v1', '--untracked-files=all'])) throw new Error('build receipt requires a clean tracked and untracked worktree');
  // Git status can be fooled by assume-unchanged/skip-worktree. Refuse those
  // flags and hash actual files as well as HEAD/tree and effective Git config.
  if (git(['ls-files', '-v']).split('\n').some(line => /^[a-zS] /.test(line))) throw new Error('Git assume-unchanged/skip-worktree flags are unsupported');
  const tracked = git(['ls-files', '--stage']);
  if (tracked.split('\n').some(line => /^160000 /.test(line))) throw new Error('submodules require a separate dependency closure');
  const source = inventory(root, rel => ['.git', 'node_modules', '.wrangler', 'test-results', 'playwright-report'].includes(rel) ||
    rel.endsWith('/node_modules') || generated(rel) || operatingSystemMetadata(rel));
  const tools = {};
  for (const name of ['node', 'git', 'bash', 'sh', 'cp', 'rm', 'dirname', 'python3', 'pdftotext']) {
    const file = resolveCommand(name, env);
    tools[name] = { path: file, sha256: sha(fs.readFileSync(file)) };
  }
  if (tools.node.path !== fs.realpathSync(process.execPath)) throw new Error('node executable differs from the receipt runtime');
  const requireCentral = env.EVIDENCE_PRESS_REQUIRE_CENTRAL_THUMBS === '1' ||
    (process.platform === 'darwin' && os.homedir() === '/Users/admin');
  const external = [];
  if (requireCentral) {
    // Match make-thumb --check: extra authoring guides are not release thumbs.
    for (const file of source.files.filter(item => /^papers\/[^/]+\/meta\.json$/.test(item.path))) {
      const slug = file.path.split('/')[1];
      const central = path.join(env.EVIDENCE_PRESS_THUMBNAIL_DIR, `${slug}.jpg`);
      const stat = fs.lstatSync(central);
      if (!stat.isFile() || stat.isSymbolicLink()) throw new Error(`thumbnail is not a regular file: ${central}`);
      external.push({ path: central, bytes: stat.size, sha256: sha(fs.readFileSync(central)) });
    }
  }
  return {
    schemaVersion: VERSION, root, head: git(['rev-parse', 'HEAD']), tree: git(['rev-parse', 'HEAD^{tree}']),
    sourceDate: git(['show', '-s', '--format=%cI', 'HEAD']), shortHead: git(['rev-parse', '--short', 'HEAD']),
    protocolSource: {
      commit: env.PRODUCTIVITY_PROTOCOLS_SOURCE_COMMIT,
      short: git(['rev-parse', '--short', env.PRODUCTIVITY_PROTOCOLS_SOURCE_COMMIT]),
      tree: git(['rev-parse', `${env.PRODUCTIVITY_PROTOCOLS_SOURCE_COMMIT}^{tree}`]),
      date: git(['show', '-s', '--format=%cI', env.PRODUCTIVITY_PROTOCOLS_SOURCE_COMMIT])
    },
    gitConfigSha256: sha(git(['config', '--null', '--list'])), trackedIndexSha256: sha(tracked),
    sourceSha256: source.sha256, environment: env,
    toolchain: { platform: process.platform, arch: process.arch, osRelease: os.release(), versions: process.versions, tools },
    external
  };
}

function outputSnapshot(root) {
  const dist = inventory(path.join(root, 'dist'));
  const protocolDist = inventory(path.join(root, 'protocols/dist'));
  const receipts = [];
  for (const name of fs.readdirSync(path.join(root, 'protocols/protocols')).sort()) {
    const file = path.join(root, 'protocols/protocols', name, 'RECEIPT.json');
    if (fs.existsSync(file)) {
      if (!fs.lstatSync(file).isFile() || fs.lstatSync(file).isSymbolicLink()) throw new Error('generated receipt must be a regular file');
      receipts.push({ path: `protocols/protocols/${name}/RECEIPT.json`, sha256: sha(fs.readFileSync(file)) });
    }
  }
  const repoReceipt = path.join(root, 'protocols/RECEIPT.json');
  if (!fs.lstatSync(repoReceipt).isFile() || fs.lstatSync(repoReceipt).isSymbolicLink()) throw new Error('generated receipt must be a regular file');
  receipts.push({ path: 'protocols/RECEIPT.json', sha256: sha(fs.readFileSync(repoReceipt)) });
  for (const required of ['index.html', 'api/build.json', 'sitemap.xml', 'protocols/index.html', 'protocols/api/protocols.json']) {
    if (!dist.files.some(file => file.path === required && file.sha256)) throw new Error(`composite output missing ${required}`);
  }
  return { dist, protocolDist, receipts };
}

function externalPath(root, file) {
  const absolute = path.resolve(file);
  fs.mkdirSync(path.dirname(absolute), { recursive: true });
  const parent = fs.realpathSync(path.dirname(absolute));
  if (inside(root, parent)) throw new Error('receipts/artifacts must live outside the source worktree');
  if (fs.existsSync(absolute) && fs.lstatSync(absolute).isSymbolicLink()) throw new Error('receipt symlinks are unsupported');
  return path.join(parent, path.basename(absolute));
}

function defaultReceipt(root, input) {
  return path.join(os.tmpdir(), 'evidence-press-builds', sha(root).slice(0, 16), digest(input), 'receipt.json');
}

function readReceipt(file, expectedFileSha256) {
  if (!fs.lstatSync(file).isFile()) throw new Error('receipt must be a regular file');
  const bytes = fs.readFileSync(file);
  if (expectedFileSha256 && expectedFileSha256 !== sha(bytes)) throw new Error('reviewed build receipt bytes changed');
  const record = JSON.parse(bytes.toString('utf8'));
  const { receiptSha256, ...payload } = record;
  if (record.schemaVersion !== VERSION || receiptSha256 !== digest(payload)) throw new Error('invalid or modified build receipt');
  return record;
}

// options.rescan=false (deploy.sh's pre-upload recheck only) re-proves byte identity
// with the receipt but does not rescan public text that an earlier verification in the
// same deployment already scanned in these exact (hash-identical) bytes.
function verify(root, receiptFile, options = {}) {
  root = fs.realpathSync(root);
  receiptFile = externalPath(root, receiptFile);
  return verifyRecord(root, receiptFile, readReceipt(receiptFile), options);
}

function verifyRecord(root, receiptFile, receipt, options = {}) {
  const currentInput = snapshot(root);
  if (digest(currentInput) !== receipt.inputSha256 || digest(receipt.input) !== receipt.inputSha256) {
    const changed = [...new Set([...Object.keys(currentInput), ...Object.keys(receipt.input)])]
      .filter(key => digest(currentInput[key] ?? null) !== digest(receipt.input[key] ?? null));
    throw new Error(`build inputs changed (${changed.join(', ') || 'receipt input digest'}); prepare and review a new composite artifact`);
  }
  return verifyOutput(root, receiptFile, receipt, options);
}

function verifyOutput(root, receiptFile, receipt, { rescan = true } = {}) {
  const output = outputSnapshot(root);
  if (digest(output) !== digest(receipt.output)) throw new Error('generated output changed after build; reviewed artifact cannot be reused');
  const artifact = path.join(path.dirname(receiptFile), `sha256-${receipt.output.dist.sha256}`);
  if (fs.realpathSync(artifact) !== artifact || inventory(artifact).sha256 !== receipt.output.dist.sha256) {
    throw new Error('content-addressed artifact changed after build');
  }
  if (rescan) {
    require('./check-public-text').check(root, 'source', undefined, { env: receipt.input.environment });
    require('./check-public-text').check(root, 'built', artifact, { env: receipt.input.environment });
  }
  return { receipt, receiptFile, artifact };
}

// This checkout-local pointer is never read from tracked PR content. It pins
// the exact bytes of a receipt written here by prepare, not a self-asserted
// receipt discovered by scanning temp files. Do not share across worktrees.
function pointerPath(root, head, env) {
  if (!/^[a-f0-9]{40}$/.test(head)) throw new Error('invalid reviewed commit');
  const gitDir = execFileSync(resolveCommand('git', env), ['rev-parse', '--absolute-git-dir'],
    { cwd: root, env, encoding: 'utf8' }).trim();
  const dir = path.join(fs.realpathSync(gitDir), 'ep-tested-builds-v1');
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, {mode: 0o700});
  const st = fs.lstatSync(dir);
  if (!st.isDirectory() || (st.mode & 0o077) || st.uid !== process.getuid()) throw new Error('insecure tested-build pointer directory');
  return path.join(dir, head + '.json');
}

function rememberBuilt(root, receiptFile, input, fileSha256) {
  const pointer = pointerPath(root, input.head, input.environment);
  const tmp = pointer + '.' + crypto.randomBytes(12).toString('hex');
  const pin = {receiptFile, sha256:fileSha256};
  fs.writeFileSync(tmp, JSON.stringify(pin), {flag:'wx', mode:0o600});
  fs.renameSync(tmp, pointer);
}

function promote(root, input) {
  const render = require('./render-source').renderSource(root, input.environment);
  if (render.content === render.head || render.head !== input.head) return null;
  const pointer = pointerPath(root, render.content, input.environment);
  if (!fs.existsSync(pointer)) return null;
  const st = fs.lstatSync(pointer);
  if (!st.isFile() || (st.mode & 0o077) || st.uid !== process.getuid()) throw new Error('insecure tested-build pointer');
  const pin = JSON.parse(fs.readFileSync(pointer, 'utf8'));
  const reviewedFile = externalPath(root, pin.receiptFile);
  if (!fs.existsSync(reviewedFile)) return null; // e.g. archived review workspace
  if (!/^[a-f0-9]{64}$/.test(pin.sha256)) throw new Error('invalid tested-build pointer');
  const reviewed = readReceipt(reviewedFile, pin.sha256);
  // Require the precise parent, tree, dates, number of parents (renderSource),
  // and all non-commit inputs including local files/index, tools, protocol,
  // thumbnails and Git configuration. No reuse under a merely similar tree.
  if (reviewed.kind !== 'local-composite-build' || reviewed.inputSha256 !== digest(reviewed.input) ||
      reviewed.inputSha256 !== digest({...input, head:render.content, shortHead:render.short, sourceDate:render.date})) return null;
  const receiptFile = externalPath(root, path.join(path.dirname(reviewedFile), 'merge-' + input.head + '.json'));
  if (fs.existsSync(receiptFile)) {
    const previous = verify(root, receiptFile, { rescan: false });
    if (previous.receipt.reviewed?.fileSha256 !== pin.sha256 || digest(previous.receipt.output) !== digest(reviewed.output)) throw new Error('merge receipt does not match reviewed build');
    return { ...previous, reused:true };
  }
  // prepare wrote the pinned reviewed receipt only after the public-text source and
  // built-payload scans passed on these bytes; the identical tree carries the same
  // scanner and the input digest above fixes its environment, so they are not rerun.
  const checked = verifyOutput(root, reviewedFile, reviewed, { rescan: false });
  if (digest(snapshot(root)) !== digest(input)) throw new Error('source/environment changed during merge promotion');
  const payload = {schemaVersion: VERSION, kind:'local-composite-merge-promotion', createdAt:new Date().toISOString(),
    inputSha256:digest(input), input, output:reviewed.output, gates:reviewed.gates, assurance:reviewed.assurance,
    reviewed:{head:render.content, receiptSha256:reviewed.receiptSha256, fileSha256:pin.sha256}};
  const receipt = {...payload, receiptSha256:digest(payload)};
  fs.writeFileSync(receiptFile, JSON.stringify(receipt, null, 2) + '\n', {flag:'wx', mode:0o600});
  return {receiptFile, receipt, artifact:checked.artifact, reused:true};
}

function readPin(file) {
  const st = fs.lstatSync(file);
  if (!st.isFile() || (st.mode & 0o077) || st.uid !== process.getuid()) throw new Error('insecure tested-build record');
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// The receipted build pinned for HEAD by prepare, if the checkout still matches it
// byte for byte (hash-only: source, toolchain, environment, outputs and frozen artifact).
function current(root) {
  root = fs.realpathSync(root);
  const input = snapshot(root);
  const pointer = pointerPath(root, input.head, input.environment);
  if (!fs.existsSync(pointer)) return null;
  const pin = readPin(pointer);
  if (!/^[a-f0-9]{64}$/.test(pin.sha256 || '')) throw new Error('invalid tested-build pointer');
  const receiptFile = externalPath(root, pin.receiptFile);
  if (!fs.existsSync(receiptFile)) return null;
  const receipt = readReceipt(receiptFile, pin.sha256);
  if (receipt.kind !== 'local-composite-build' || receipt.inputSha256 !== digest(input)) {
    throw new Error('checkout differs from the build receipted for HEAD; prepare a new build');
  }
  const checked = verifyOutput(root, receiptFile, receipt, { rescan: false });
  return { ...checked, fileSha256: pin.sha256 };
}

// tools/prepush.sh --built records its pass for the receipted build of HEAD, so a
// deployment of exactly those bytes need not rerun the same gates (deploy.sh step 3).
const GATE_SET = 'tools/prepush.sh --built';
const gatesPath = (root, head, env) => pointerPath(root, head, env).replace(/\.json$/, '.gates.json');
function recordGates(root, expectInput) {
  const built = current(root);
  if (!built) return null;
  if (!expectInput || expectInput !== built.receipt.inputSha256) {
    throw new Error('the gates did not start on this receipted build, or its inputs changed while they ran; no gate record written');
  }
  const input = built.receipt.input;
  const record = { schemaVersion: VERSION, kind: 'site-gates', gateSet: GATE_SET, head: input.head,
    receiptFileSha256: built.fileSha256, inputSha256: built.receipt.inputSha256, outputSha256: digest(built.receipt.output),
    recordedAt: new Date().toISOString() };
  const file = gatesPath(root, input.head, input.environment);
  const tmp = file + '.' + crypto.randomBytes(12).toString('hex');
  fs.writeFileSync(tmp, JSON.stringify(record), { flag: 'wx', mode: 0o600 });
  fs.renameSync(tmp, file);
  return file;
}

// True only when the deployment receipt (already verified against the checkout by
// deploy.sh step 1) names bytes on which tools/prepush.sh --built passed: a reviewed B
// build promoted to an identical-tree merge, or that B build itself.
function gatesCovered(root, receiptFile) {
  root = fs.realpathSync(root);
  receiptFile = externalPath(root, receiptFile);
  const receipt = readReceipt(receiptFile);
  verifyRecord(root, receiptFile, receipt, { rescan: false });
  let head, fileSha256;
  if (receipt.kind === 'local-composite-merge-promotion') ({ head, fileSha256 } = receipt.reviewed);
  else if (receipt.kind === 'local-composite-build') { head = receipt.input.head; fileSha256 = sha(fs.readFileSync(receiptFile)); }
  else return { covered: false, reason: `unknown receipt kind ${receipt.kind}` };
  const file = gatesPath(root, head, receipt.input.environment);
  if (!fs.existsSync(file)) return { covered: false, reason: `no ${GATE_SET} record for ${head}` };
  const record = readPin(file);
  if (record.kind !== 'site-gates' || record.gateSet !== GATE_SET || record.head !== head ||
      record.receiptFileSha256 !== fileSha256 || record.outputSha256 !== digest(receipt.output)) {
    return { covered: false, reason: `the ${GATE_SET} record for ${head} does not match these bytes` };
  }
  return { covered: true, reason: `${GATE_SET} passed on these exact source and output bytes at ${head} (${record.recordedAt})` };
}

function run(root, env, command, args) {
  const result = spawnSync(command, args, { cwd: root, env, stdio: ['ignore', 2, 2] });
  if (result.error || result.status !== 0) throw new Error(`${command} failed (${result.status}): ${result.error ? result.error.message : 'see gate output'}`);
}

function prepare(root, requestedReceipt) {
  root = fs.realpathSync(root);
  const input = snapshot(root);
  const receiptFile = externalPath(root, requestedReceipt || defaultReceipt(root, input));
  if (fs.existsSync(receiptFile)) return { ...verify(root, receiptFile), reused: true };
  if (!requestedReceipt) {
    const promoted = promote(root, input);
    if (promoted) return promoted;
  }
  const lock = receiptFile + '.lock';
  fs.mkdirSync(lock); // fail closed on concurrent preparation, never steal locks
  try {
    // build.js scans public sources before rendering; integrate.sh scans the
    // full mounted site. Our final verification independently scans the source
    // and the actual frozen tree before issuing a receipt.
    run(root, input.environment, resolveCommand('bash', input.environment), ['protocols/deploy/integrate.sh']);
    run(root, input.environment, process.execPath, ['protocols/tools/check-release-integrity.js']);
    if (digest(snapshot(root)) !== digest(input)) throw new Error('source/environment changed during the build');
    const output = outputSnapshot(root);
    const artifact = path.join(path.dirname(receiptFile), `sha256-${output.dist.sha256}`);
    if (fs.existsSync(artifact)) throw new Error('unreceipted artifact already exists; choose a fresh receipt path');
    // APFS and other clone-capable filesystems need not rewrite every media
    // byte. Unsupported filesystems copy normally; the same hashes are checked.
    fs.cpSync(path.join(root, 'dist'), artifact, { recursive: true, errorOnExist: true, force: false, dereference: false, mode: fs.constants.COPYFILE_FICLONE });
    if (inventory(artifact).sha256 !== output.dist.sha256 || digest(outputSnapshot(root)) !== digest(output)) {
      throw new Error('output changed while preserving artifact');
    }
    // Discourage accidental writes; verification, not permissions, is the gate.
    for (const entry of output.dist.files.filter(item => item.sha256)) fs.chmodSync(path.join(artifact, entry.path), entry.executable ? 0o555 : 0o444);
    const payload = { schemaVersion: VERSION, kind: 'local-composite-build', createdAt: new Date().toISOString(),
      inputSha256: digest(input), input, output,
      gates: ['REQUIRE_COMMITTED_MANIFESTS=1 protocols/deploy/integrate.sh', 'node protocols/tools/check-release-integrity.js', 'public-text source and complete built payload'],
      assurance: 'Local build/replay identity only; not CI, browser QA, publication, independent review or scientific validation.' };
    const receipt = {...payload, receiptSha256:digest(payload)};
    const checked = verifyRecord(root, receiptFile, receipt);
    const bytes = JSON.stringify(receipt, null, 2) + '\n', fileSha256 = sha(bytes);
    fs.writeFileSync(receiptFile, bytes, {flag:'wx', mode:0o600});
    readReceipt(receiptFile, fileSha256);
    rememberBuilt(root, receiptFile, input, fileSha256);
    return { ...checked, reused: false };
  } finally { fs.rmdirSync(lock); }
}

function deploymentResult(receiptFile, discovery) {
  const receipt = readReceipt(receiptFile);
  if (!['accepted', 'unchanged', 'not-applicable', 'failed'].includes(discovery)) throw new Error('invalid discovery result');
  // Called only by deploy.sh after every canonical readback succeeded. This
  // operational receipt is outside dist, avoiding a publication self-hash loop.
  const result = { schemaVersion: VERSION, completedAt: new Date().toISOString(), buildReceiptSha256: receipt.receiptSha256,
    buildReceipt: { path: path.resolve(receiptFile), sha256: sha(fs.readFileSync(receiptFile)) },
    artifactSha256: receipt.output.dist.sha256, sourceCommit: receipt.input.head,
    publication: { status: 'canonical-readback-passed', canonical: 'https://evidencepress.org/' },
    discovery: { provider: 'IndexNow', status: discovery, retryCommand: discovery === 'failed' ? 'node tools/indexnow-submit.js' : null } };
  const file = path.join(path.dirname(receiptFile), `deployment-${Date.now()}.json`);
  fs.writeFileSync(file, JSON.stringify(result, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
  return file;
}

function main(argv) {
  const command = argv.shift();
  const options = {};
  while (argv.length) {
    const key = argv.shift();
    if (['--print-receipt', '--print-artifact', '--integrity-only', '--print-input-digest'].includes(key)) options[key] = true;
    else if (['--receipt', '--discovery', '--expect-input'].includes(key) && argv.length) options[key] = argv.shift();
    else throw new Error(`unknown or incomplete argument: ${key}`);
  }
  if (!['prepare', 'verify', 'deployment-result', 'current', 'record-gates', 'gates-covered'].includes(command)) {
    throw new Error('usage: build-artifact.js prepare|verify [--receipt /outside/path.json] [--print-receipt|--print-artifact] [--integrity-only] | current [--print-receipt|--print-input-digest] | record-gates --expect-input DIGEST | gates-covered --receipt R');
  }
  if (['verify', 'deployment-result', 'gates-covered'].includes(command) && !options['--receipt']) throw new Error('--receipt is required');
  if (options['--integrity-only'] && command !== 'verify') throw new Error('--integrity-only applies to verify');
  if (command === 'deployment-result') { console.log(deploymentResult(options['--receipt'], options['--discovery'])); return; }
  if (command === 'current') {
    const built = current(ROOT);
    if (!built) { console.error('build-artifact: no receipted build for HEAD'); process.exitCode = 3; return; }
    console.error(`build-artifact: checkout matches the receipted build ${built.receipt.output.dist.sha256}`);
    console.log(options['--print-input-digest'] ? built.receipt.inputSha256 : built.receiptFile);
    return;
  }
  if (command === 'record-gates') {
    const file = recordGates(ROOT, options['--expect-input']);
    console.error(file ? `build-artifact: recorded ${GATE_SET} pass for this receipted build (${file})` : 'build-artifact: no receipted build for HEAD; no gate record written');
    return;
  }
  if (command === 'gates-covered') {
    const result = gatesCovered(ROOT, options['--receipt']);
    console.error(`build-artifact: ${result.covered ? 'site gates already passed: ' : 'site gates required: '}${result.reason}`);
    if (!result.covered) process.exitCode = 1;
    return;
  }
  const result = command === 'prepare' ? prepare(ROOT, options['--receipt'])
    : verify(ROOT, options['--receipt'], { rescan: !options['--integrity-only'] });
  const how = command === 'verify' ? (options['--integrity-only'] ? 'verified byte identity (public text scanned earlier in this deployment)' : 'verified')
    : result.receipt.kind === 'local-composite-merge-promotion' ? `promoted reviewed build of ${result.receipt.reviewed.head} (no rebuild)`
    : result.reused ? 'reused (no rebuild)' : 'built and preserved';
  console.error(`build-artifact: ${how} ${result.receipt.output.dist.sha256}`);
  console.log(options['--print-receipt'] ? result.receiptFile : options['--print-artifact'] ? result.artifact : JSON.stringify({ receipt: result.receiptFile, artifact: result.artifact, sha256: result.receipt.output.dist.sha256 }));
}

if (require.main === module) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(`build-artifact: REFUSED: ${error.message}`); process.exitCode = 1; }
}
module.exports = { prepare, verify, current, recordGates, gatesCovered, snapshot, inventory, outputSnapshot, deploymentResult, digest, buildEnvironment };
