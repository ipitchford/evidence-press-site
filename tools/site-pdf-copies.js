#!/usr/bin/env node
'use strict';
/* Same-site manuscript copies.

   A release page normally links its manuscript PDF at the archive (the GitHub
   release, mirrored on Zenodo). Scholarly indexers that read citation_pdf_url
   expect the PDF in the same directory as the abstract page, so a release
   listed in data/SITE_PDF_COPIES.json is also served from
   /releases/<slug>/<file>, and its citation_pdf_url names that address.

   The rule this module enforces: a served copy is byte-identical to the
   archived manuscript of the version the record links now. The register pins
   bytes and SHA-256; build.js refuses a build whose copy, register and record
   disagree, and tools/test-metadata.js replays the check on the built site
   with hostile controls. The archive stays the version of record; the visible
   page and the public JSON keep linking it.

     node tools/site-pdf-copies.js check            offline: register, files, records
     node tools/site-pdf-copies.js add <slug> ...   network: fetch from the GitHub
                                                    release and from Zenodo, require
                                                    identical bytes, then record

   Requires only Node >= 18 (built-in fetch). No packages. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const REGISTER_FILE = path.join(ROOT, 'data', 'SITE_PDF_COPIES.json');
const SOURCE_DIR = 'manuscripts';
/* Google Scholar does not index files above 5 MB; a larger copy could not serve
   its purpose, so it is refused rather than shipped. */
const MAX_BYTES = 5 * 1000 * 1000;
const FILE_OK = /^[A-Za-z0-9][A-Za-z0-9._-]{0,180}\.pdf$/;
const SLUG_OK = /^[a-z0-9][a-z0-9-]{0,239}$/;
const HASH_OK = /^[0-9a-f]{64}$/;
const DATE_OK = /^\d{4}-\d{2}-\d{2}$/;
const sha256 = bytes => crypto.createHash('sha256').update(bytes).digest('hex');

function loadCopies(file = REGISTER_FILE) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
const sourceFile = (root, copy) => path.join(root, SOURCE_DIR, copy.slug, copy.file);
const publicPath = copy => `releases/${copy.slug}/${copy.file}`;
const copiesFor = (slug, register) => (register.copies || []).filter(copy => copy && copy.slug === slug);
/* The copy of the manuscript the record links now, or null. Earlier versions'
   copies stay served at their own addresses but are never the current one. */
function currentCopy(paper, register) {
  return copiesFor(paper.slug, register).find(copy => copy.archiveUrl === paper.pdfUrl) || null;
}
function archiveFileName(url) {
  let parsed;
  try { parsed = new URL(url); } catch { return null; }
  if (parsed.protocol !== 'https:') return null;
  return decodeURIComponent(parsed.pathname.split('/').pop() || '') || null;
}

function checkSitePdfCopies(papers, register = loadCopies(), root = ROOT) {
  const errors = [];
  if (!register || register.schemaVersion !== '1.0' || !Array.isArray(register.copies))
    return ['data/SITE_PDF_COPIES.json must state schemaVersion "1.0" and a copies array'];
  const bySlug = new Map(papers.map(p => [p.slug, p]));
  const seen = new Set();
  const order = register.copies.map(c => `${c && c.slug}/${c && c.file}`);
  if (order.join('\n') !== [...order].sort().join('\n')) errors.push('site-PDF copies must be listed in slug/file order');
  for (const copy of register.copies) {
    const label = `site-PDF copy ${JSON.stringify(copy && copy.slug)}/${JSON.stringify(copy && copy.file)}`;
    if (!copy || !SLUG_OK.test(String(copy.slug)) || !FILE_OK.test(String(copy.file))) {
      errors.push(`${label}: slug and a plain .pdf file name are required`);
      continue;
    }
    if (seen.has(publicPath(copy))) errors.push(`${label}: listed twice`);
    seen.add(publicPath(copy));
    if (!Number.isSafeInteger(copy.bytes) || copy.bytes <= 0 || copy.bytes > MAX_BYTES)
      errors.push(`${label}: bytes must be a positive integer no larger than ${MAX_BYTES}`);
    if (!HASH_OK.test(String(copy.sha256))) errors.push(`${label}: sha256 must be 64 lower-case hex digits`);
    if (!DATE_OK.test(String(copy.added))) errors.push(`${label}: added must be an ISO date`);
    if (!copy.doi || !copy.version) errors.push(`${label}: doi and version are required`);
    if (archiveFileName(copy.archiveUrl) !== copy.file)
      errors.push(`${label}: archiveUrl must be an https address ending in the same file name`);
    const paper = bySlug.get(copy.slug);
    if (!paper) { errors.push(`${label}: names an unknown release`); continue; }
    const file = sourceFile(root, copy);
    let bytes = null;
    try {
      const stat = fs.lstatSync(file);
      if (!stat.isFile() || stat.isSymbolicLink()) throw new Error('not a regular file');
      bytes = fs.readFileSync(file);
    } catch (error) {
      errors.push(`${label}: ${SOURCE_DIR}/${copy.slug}/${copy.file} is missing or unreadable (${error.message})`);
    }
    if (bytes) {
      if (bytes.length !== copy.bytes) errors.push(`${label}: file is ${bytes.length} bytes, register says ${copy.bytes}`);
      if (sha256(bytes) !== copy.sha256) errors.push(`${label}: file SHA-256 differs from the register; the copy is not the archived manuscript`);
      if (bytes.subarray(0, 5).toString('latin1') !== '%PDF-') errors.push(`${label}: file is not a PDF`);
    }
  }
  for (const slug of new Set(register.copies.filter(Boolean).map(copy => copy.slug))) {
    const paper = bySlug.get(slug);
    if (!paper) continue;
    const current = copiesFor(slug, register).filter(copy => copy.archiveUrl === paper.pdfUrl);
    if (current.length !== 1) {
      errors.push(`papers/${slug}: the record links ${paper.pdfUrl || 'no PDF'}, but the site copy is of ${copiesFor(slug, register).map(copy => copy.archiveUrl).join(', ')}; run \`node tools/site-pdf-copies.js add ${slug}\` so the served copy matches the linked version`);
      continue;
    }
    if (current[0].doi !== paper.doi || current[0].version !== paper.version)
      errors.push(`papers/${slug}: site copy is recorded for DOI ${current[0].doi} version ${current[0].version}, but the record is DOI ${paper.doi} version ${paper.version}; run \`node tools/site-pdf-copies.js add ${slug}\``);
  }
  /* Nothing in manuscripts/ may be served or stored outside the register. */
  const dir = path.join(root, SOURCE_DIR);
  if (fs.existsSync(dir)) {
    for (const slug of fs.readdirSync(dir).sort()) {
      const sub = path.join(dir, slug);
      if (!fs.lstatSync(sub).isDirectory()) { errors.push(`${SOURCE_DIR}/${slug}: only release directories belong here`); continue; }
      for (const name of fs.readdirSync(sub).sort())
        if (!seen.has(`releases/${slug}/${name}`)) errors.push(`${SOURCE_DIR}/${slug}/${name}: not in data/SITE_PDF_COPIES.json`);
    }
  }
  return errors;
}

/* Check the built site: every registered copy is present with the registered
   bytes, the current copy is what citation_pdf_url names, and every other
   release still names its archive. */
function checkBuiltCopies(papers, register, dist, base) {
  const errors = [];
  const tagOf = html => (html.match(/<meta name="citation_pdf_url" content="([^"]*)">/) || [])[1] || null;
  for (const copy of register.copies || []) {
    const file = path.join(dist, publicPath(copy));
    if (!fs.existsSync(file)) { errors.push(`${publicPath(copy)}: not in the built site`); continue; }
    const bytes = fs.readFileSync(file);
    if (bytes.length !== copy.bytes || sha256(bytes) !== copy.sha256) errors.push(`${publicPath(copy)}: built bytes differ from the register`);
  }
  for (const paper of papers) {
    const page = path.join(dist, 'releases', paper.slug, 'index.html');
    const tag = tagOf(fs.readFileSync(page, 'utf8'));
    const copy = currentCopy(paper, register);
    const expected = copy ? `${base}/${publicPath(copy)}` : (paper.pdfUrl || null);
    if (tag !== expected) errors.push(`releases/${paper.slug}/: citation_pdf_url is ${tag}, expected ${expected}`);
    const extra = fs.readdirSync(path.dirname(page)).filter(name => /\.pdf$/i.test(name))
      .filter(name => !copiesFor(paper.slug, register).some(c => c.file === name));
    if (extra.length) errors.push(`releases/${paper.slug}/: unregistered PDF in the built site: ${extra.join(', ')}`);
  }
  return errors;
}

module.exports = { checkSitePdfCopies, checkBuiltCopies, loadCopies, currentCopy, copiesFor, sourceFile, publicPath, SOURCE_DIR, MAX_BYTES };

/* ------------------------------------------------------------------- CLI */
function loadPapers(root) {
  const dir = path.join(root, 'papers');
  return fs.readdirSync(dir)
    .filter(d => !d.startsWith('_') && fs.existsSync(path.join(dir, d, 'meta.json')))
    .map(d => { const meta = JSON.parse(fs.readFileSync(path.join(dir, d, 'meta.json'), 'utf8')); if (!meta.slug) meta.slug = d; return meta; });
}
async function download(url, label) {
  const response = await fetch(url, { redirect: 'follow', headers: { 'User-Agent': 'evidence-press-site-pdf-copies' } });
  if (!response.ok) throw new Error(`${label}: HTTP ${response.status} from ${new URL(url).host}`);
  return Buffer.from(await response.arrayBuffer());
}
async function add(slugs, today) {
  const papers = loadPapers(ROOT);
  const register = loadCopies();
  for (const slug of slugs) {
    const paper = papers.find(p => p.slug === slug);
    if (!paper) throw new Error(`${slug}: unknown release`);
    const file = archiveFileName(paper.pdfUrl);
    if (!file || !FILE_OK.test(file)) throw new Error(`${slug}: the record's pdfUrl does not end in a plain .pdf file name`);
    const zenodo = /^10\.5281\/zenodo\.(\d+)$/.exec(paper.doi || '');
    if (!zenodo) throw new Error(`${slug}: the DOI is not a Zenodo DOI, so the second archive copy cannot be located`);
    const fromRelease = await download(paper.pdfUrl, `${slug} (release)`);
    const record = JSON.parse((await download(`https://zenodo.org/api/records/${zenodo[1]}`, `${slug} (Zenodo record)`)).toString('utf8'));
    if (!(record.files || []).some(f => f.key === file)) throw new Error(`${slug}: Zenodo record ${zenodo[1]} holds no file named ${file}`);
    const fromZenodo = await download(`https://zenodo.org/api/records/${zenodo[1]}/files/${encodeURIComponent(file)}/content`, `${slug} (Zenodo file)`);
    if (!fromRelease.equals(fromZenodo)) throw new Error(`${slug}: the GitHub release and Zenodo hold different bytes for ${file}; nothing recorded`);
    if (fromRelease.subarray(0, 5).toString('latin1') !== '%PDF-') throw new Error(`${slug}: ${file} is not a PDF`);
    if (fromRelease.length > MAX_BYTES) throw new Error(`${slug}: ${file} is ${fromRelease.length} bytes, above the ${MAX_BYTES}-byte limit`);
    const entry = { slug, file, bytes: fromRelease.length, sha256: sha256(fromRelease), archiveUrl: paper.pdfUrl, doi: paper.doi, version: paper.version, added: today };
    const same = register.copies.find(copy => copy.slug === slug && copy.file === file);
    if (same && same.sha256 === entry.sha256 && same.archiveUrl === entry.archiveUrl) { console.log(`unchanged ${slug}/${file}`); continue; }
    register.copies = register.copies.filter(copy => copy !== same).concat(entry)
      .sort((a, b) => `${a.slug}/${a.file}` < `${b.slug}/${b.file}` ? -1 : 1);
    fs.mkdirSync(path.dirname(sourceFile(ROOT, entry)), { recursive: true });
    fs.writeFileSync(sourceFile(ROOT, entry), fromRelease);
    console.log(`${same ? 'replaced' : 'added'} ${slug}/${file} ${entry.bytes} bytes sha256 ${entry.sha256}`);
  }
  fs.writeFileSync(REGISTER_FILE, JSON.stringify(register, null, 2) + '\n');
}

if (require.main === module) {
  const [command, ...rest] = process.argv.slice(2);
  const finish = errors => {
    if (errors.length) { console.error(`Site-PDF copy check failed:\n  - ${errors.join('\n  - ')}`); process.exit(1); }
    console.log(`site-PDF copies: ${loadCopies().copies.length} registered, all byte-identical to the register`);
  };
  if (command === 'check' && rest.length === 0) finish(checkSitePdfCopies(loadPapers(ROOT)));
  else if (command === 'add' && rest.length && rest.every(slug => SLUG_OK.test(slug)))
    add(rest, new Date().toISOString().slice(0, 10)).then(() => finish(checkSitePdfCopies(loadPapers(ROOT))))
      .catch(error => { console.error(`REFUSED: ${error.message}`); process.exit(1); });
  else { console.error('Usage: node tools/site-pdf-copies.js check | add <slug> [<slug> ...]'); process.exit(1); }
}
