/* The learning atlases supply reviewed static files to the dependency-free host
 * build. Each edition has its own inventory, canonical URL and storage scope. */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const editions = new Map([
  ['minds-explored', 'Minds Explored'],
  ['science-explored', 'Science Explored']
]);

function editionInfo(root, edition) {
  const brand = editions.get(edition);
  if (!brand) throw new Error('Unknown learning atlas: ' + edition);
  const dir = path.join(root, 'pages', edition);
  const input = path.join(dir, 'site');
  for (const folder of [path.join(root, 'pages'), dir, input]) {
    if (!fs.lstatSync(folder).isDirectory()) throw new Error(brand + ' unexpected directory type: ' + folder);
  }
  const manifest = path.join(dir, 'manifest.json');
  if (!fs.lstatSync(manifest).isFile()) throw new Error(brand + ' unexpected manifest type');
  const m = JSON.parse(fs.readFileSync(manifest, 'utf8'));
  if (m.brand !== brand || m.baseUrl !== 'https://evidencepress.org/' + edition + '/' || m.apiMetadataRefreshDeadline !== null)
    throw new Error(brand + ' publication boundary changed');

  return { dir, m };
}

// Verify the files we actually publish, rather than validating a source and
// then copying it again. A fresh private stage prevents following old output
// links or leaving a partially verified edition at its final path.
function verify({ dir, m }, stage) {
  const brand = m.brand, input = path.join(dir, 'site'), actual = [];
  let sitemap;
  function walk(folder, prefix = '') {
    for (const file of fs.readdirSync(folder, { withFileTypes: true })) {
      const rel = prefix + file.name;
      if (file.isDirectory()) {
        if (stage) fs.mkdirSync(path.join(stage, rel));
        walk(path.join(folder, file.name), rel + '/');
      }
      else if (file.isFile()) actual.push(rel);
      else throw new Error(brand + ' unexpected file type: ' + rel);
    }
  }
  walk(input);
  const expected = m.files.map(file => file.path).sort();
  actual.sort();
  if (actual.length !== expected.length || actual.some((file, i) => file !== expected[i]))
    throw new Error(brand + ' file inventory differs');

  for (const file of m.files) {
    const fd = fs.openSync(path.join(input, file.path), fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW);
    let bytes, mode;
    try {
      const stat = fs.fstatSync(fd);
      if (!stat.isFile()) throw new Error(brand + ' unexpected file type: ' + file.path);
      mode = stat.mode & 0o777;
      bytes = fs.readFileSync(fd);
    } finally { fs.closeSync(fd); }
    if (bytes.length !== file.bytes || crypto.createHash('sha256').update(bytes).digest('hex') !== file.sha256)
      throw new Error(brand + ' hash differs: ' + file.path);
    if (stage) fs.writeFileSync(path.join(stage, file.path), bytes, { flag: 'wx', mode });
    if (file.path === 'sitemap.xml') sitemap = bytes;
  }
  return sitemap;
}

function read(root, edition = 'minds-explored') {
  const info = editionInfo(root, edition);
  verify(info);
  return info;
}

function sitemapRoutes(bytes) {
  if (!bytes) throw new Error('Missing verified learning atlas sitemap.xml');
  return [...bytes.toString('utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => ({ loc: match[1] }));
}

function build(root, dist, edition = 'minds-explored') {
  const info = editionInfo(root, edition), dest = path.join(dist, edition);
  fs.mkdirSync(dist, { recursive: true });
  if (!fs.lstatSync(dist).isDirectory() || fs.lstatSync(dest, { throwIfNoEntry: false }))
    throw new Error('Learning atlas needs a fresh output path: ' + dest);
  const stage = fs.mkdtempSync(path.join(dist, '.learning-atlas-'));
  try {
    const result = sitemapRoutes(verify(info, stage));
    fs.chmodSync(stage, fs.statSync(path.join(info.dir, 'site')).mode & 0o777);
    fs.renameSync(stage, dest);
    return result;
  } finally {
    if (fs.existsSync(stage)) fs.rmSync(stage, { recursive: true, force: true });
  }
}

function routes(root, edition = 'minds-explored') {
  return sitemapRoutes(verify(editionInfo(root, edition)));
}

module.exports = { read, build, routes };
