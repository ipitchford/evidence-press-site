'use strict';

// A snapshot covers only the canonical URLs advertised by the site's sitemap.
// Compare actual served page bytes: lastmod is optional and is not a content
// fingerprint. A new or ambiguous routing convention needs explicit support.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const ORIGIN = 'https://evidencepress.org';
const SHA = /^[0-9a-f]{64}$/;
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
const plain = obj => obj !== null && typeof obj === 'object' &&
  [null,Object.prototype].includes(Object.getPrototypeOf(obj));

function leafPath(url) {
  // Test the original bytes, not URL.pathname: URL parsers normalize dot
  // segments, authorities, default ports and backslashes before inspection.
  if (typeof url !== 'string' || url.length > 2048 || !url.startsWith(ORIGIN + '/')) throw Error('noncanonical sitemap URL');
  const route = url.slice(ORIGIN.length);
  // Atlas identifiers are case sensitive; video IDs can start with - or _,
  // and some course identifiers contain a literal colon.
  if (!/^(?:\/[A-Za-z0-9_:-]+)*\/$/.test(route) || /[\r\n]/.test(route)) throw Error('unsupported or unsafe sitemap path: ' + url);
  return route.slice(1) + 'index.html';
}

function urls(xml) {
  // Recognize the complete, intentionally small XML dialect emitted by both
  // site generators. Never silently skip a malformed node or expand entities.
  const doc = xml.trim();
  const start = /^(?:<\?xml version="1\.0" encoding="UTF-8"\?>\s*)?<urlset\s+xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"\s*>\s*/.exec(doc);
  if (!start || !doc.endsWith('</urlset>')) throw Error('unrecognized or incomplete sitemap');
  const entries = doc.slice(start[0].length, -'</urlset>'.length);
  const item = /<url>\s*<loc>([^<>\s]+)<\/loc>\s*(?:<lastmod>[^<>&\s]+<\/lastmod>\s*)?<\/url>\s*/gy;
  const result = new Set();
  for (let pos = 0; pos < entries.length;) {
    const match = item.exec(entries);
    if (!match || match.index !== pos) throw Error('unexpected sitemap entry at offset ' + pos);
    pos = item.lastIndex;
    const url = match[1]; leafPath(url);
    if (result.has(url)) throw Error('duplicate sitemap URL: ' + url);
    result.add(url);
    if (result.size > 50000) throw Error('oversized sitemap URL set');
  }
  if (!result.size) throw Error('empty sitemap');
  return [...result].sort();
}

function snapshot(distRoot, receiptFiles) {
  // Work only in a real artifact directory; callers with a system /tmp alias
  // should pass its realpath. Each file below it must also be a plain file.
  if (!path.isAbsolute(distRoot) || fs.realpathSync.native(distRoot) !== distRoot || !fs.lstatSync(distRoot).isDirectory())
    throw Error('expected absolute, symlink-free artifact directory');
  let inventory;
  if (receiptFiles !== undefined) {
    if (!Array.isArray(receiptFiles)) throw Error('invalid receipt inventory');
    inventory = new Map();
    for (const f of receiptFiles) {
      if (!plain(f) || typeof f.path !== 'string' || inventory.has(f.path)) throw Error('invalid or duplicate receipt inventory entry');
      inventory.set(f.path, f);
    }
  }
  function exists(rel) {
    try { fs.lstatSync(path.join(distRoot,rel)); return true; }
    catch (e) { if (e.code === 'ENOENT') return false; throw e; }
  }
  for (const override of ['_redirects','_worker.js','_routes.json','functions']) {
    if (exists(override) || inventory?.has(override)) throw Error('cannot fingerprint sites with custom routing: ' + override);
  }
  function read(rel, wantBytes = false) {
    const file = path.join(distRoot,rel);
    if (fs.realpathSync.native(file) !== file) throw Error('symlink or noncanonical path: ' + rel);
    const fd = fs.openSync(file, fs.constants.O_RDONLY | fs.constants.O_NOFOLLOW | fs.constants.O_NONBLOCK);
    try {
      const stat = fs.fstatSync(fd);
      if (!stat.isFile() || stat.size > 50*1024*1024) throw Error('missing, nonregular or oversized input: ' + rel);
      const data = fs.readFileSync(fd), digest = hash(data);
      if (data.length !== stat.size) throw Error('artifact changed during read: ' + rel);
      if (inventory) {
        const expected = inventory.get(rel);
        if (!expected || expected.executable !== false || expected.bytes !== data.length || expected.sha256 !== digest)
          throw Error('bytes do not match sealed receipt: ' + rel);
      }
      return wantBytes ? data : digest;
    } finally { fs.closeSync(fd); }
  }
  const result = {};
  for (const url of urls(new TextDecoder('utf-8',{fatal:true}).decode(read('sitemap.xml',true)))) {
    const leaf = leafPath(url), digest = read(leaf);
    if (leaf !== 'index.html') {
      // If Pages can also resolve a flat pretty-URL file, both representations
      // must agree. The existing /minds-explored/404/ has such a matching pair.
      const alias = leaf.slice(0, -'/index.html'.length) + '.html';
      if (exists(alias) || inventory?.has(alias)) {
        if (read(alias) !== digest) throw Error('ambiguous route has different page bytes: ' + url);
      }
    }
    result[url] = digest;
  }
  return result;
}

function diff(before, after) {
  for (const state of [before,after]) {
    if (!plain(state)) throw Error('invalid URL snapshot');
    for (const [url,digest] of Object.entries(state)) {
      leafPath(url);
      if (typeof digest !== 'string' || digest.length !== 64 || !SHA.test(digest)) throw Error('invalid URL fingerprint');
    }
  }
  return [...new Set([...Object.keys(before),...Object.keys(after)])]
    .filter(url => before[url] !== after[url]).sort();
}

module.exports = {snapshot, diff, leafPath};
