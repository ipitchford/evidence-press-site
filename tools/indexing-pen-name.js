#!/usr/bin/env node
'use strict';
/* Indexing pen name.

   Google Scholar includes a page only when an author tag gives a name it can
   read: its guidelines ask for "the full name of at least the first author"
   and treat a page without one as having no meta tags at all. On 12 December
   2026 Scholar listed 7 of 386 releases, and they were exactly the releases
   whose citation_author held a name-shaped string. The single word
   "Anonymous" is not read as a name.

   The rule this module applies: a release whose recorded authors are exactly
   ["Anonymous"] names the pen name of data/INDEXING_PEN_NAME.json in
   citation_author, unless the register holds that release back. Nothing else
   changes. The record (meta.json, paper.json), the JSON-LD, the BibTeX, the
   manuscript and the archive keep the authors as published, and a release
   with any other author string keeps its own tags.

     node tools/indexing-pen-name.js check     offline: register against records

   Requires only Node >= 18. No packages. */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const REGISTER_FILE = path.join(ROOT, 'data', 'INDEXING_PEN_NAME.json');
const UNNAMED = 'Anonymous';
/* Two or more capitalised words: the shape Scholar reads as a personal name. */
const NAME_OK = /^[A-Z][A-Za-z'’-]+(?: [A-Z][A-Za-z'’-]+)+$/;
const SLUG_OK = /^[a-z0-9][a-z0-9-]{0,239}$/;
const DATE_OK = /^\d{4}-\d{2}-\d{2}$/;

function load(file = REGISTER_FILE) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

const isUnnamed = p => Array.isArray(p.authors) && p.authors.length === 1 && p.authors[0] === UNNAMED;
const heldBack = register => new Set(((register.heldBack || {}).slugs) || []);
const applies = (p, register) => isUnnamed(p) && !heldBack(register).has(p.slug);

/* The author names a release gives to scholarly indexes. */
function authorsFor(p, register) {
  return applies(p, register) ? [register.penName] : p.authors;
}

function check(papers, register) {
  const errors = [];
  const bad = message => errors.push(`data/INDEXING_PEN_NAME.json: ${message}`);
  if (!register || typeof register !== 'object') return ['data/INDEXING_PEN_NAME.json: must be an object'];
  if (typeof register.penName !== 'string' || !NAME_OK.test(register.penName))
    bad('penName must be two or more capitalised words');
  else if (register.penName.split(' ').includes(UNNAMED)) bad(`penName must not contain "${UNNAMED}"`);
  if (!DATE_OK.test(String(register.started || ''))) bad('started must be a YYYY-MM-DD date');
  const held = (register.heldBack || {}).slugs;
  if (!Array.isArray(held)) { bad('heldBack.slugs must be an array'); return errors; }
  if (typeof register.heldBack.reason !== 'string' || !register.heldBack.reason.trim())
    bad('heldBack.reason must say why releases are held back');
  const bySlug = new Map(papers.map(p => [p.slug, p]));
  const seen = new Set();
  for (const slug of held) {
    if (typeof slug !== 'string' || !SLUG_OK.test(slug)) { bad(`heldBack slug ${JSON.stringify(slug)} is malformed`); continue; }
    if (seen.has(slug)) bad(`heldBack lists ${slug} twice`);
    seen.add(slug);
    const paper = bySlug.get(slug);
    if (!paper) bad(`heldBack names ${slug}, which is not a release`);
    else if (!isUnnamed(paper)) bad(`heldBack names ${slug}, whose authors are not ["${UNNAMED}"]`);
  }
  return errors;
}

const decode = text => text.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

/* Reads the author tags of every built release page and compares them with
   the rule. `read` returns the HTML of a release page. */
function checkBuilt(papers, register, read) {
  const errors = [];
  for (const p of papers) {
    const html = read(p.slug);
    const tags = [...html.matchAll(/<meta name="citation_author" content="([^"]*)">/g)].map(m => decode(m[1]));
    const want = authorsFor(p, register);
    if (JSON.stringify(tags) !== JSON.stringify(want))
      errors.push(`releases/${p.slug}/: citation_author is ${JSON.stringify(tags)}, expected ${JSON.stringify(want)}`);
    const uses = html.split(register.penName).length - 1;
    const allowed = applies(p, register) ? 1 : 0;
    if (uses !== allowed)
      errors.push(`releases/${p.slug}/: the pen name appears ${uses} time(s) on the page, expected ${allowed}`);
  }
  return errors;
}

module.exports = { load, check, checkBuilt, authorsFor, applies, isUnnamed, UNNAMED, REGISTER_FILE };

if (require.main === module) {
  const dir = path.join(ROOT, 'papers');
  const papers = fs.readdirSync(dir)
    .filter(d => !d.startsWith('_') && fs.existsSync(path.join(dir, d, 'meta.json')))
    .map(d => { const meta = JSON.parse(fs.readFileSync(path.join(dir, d, 'meta.json'), 'utf8')); if (!meta.slug) meta.slug = d; return meta; });
  const register = load();
  const errors = check(papers, register);
  if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
  const named = papers.filter(p => applies(p, register)).length;
  const held = papers.filter(p => isUnnamed(p) && !applies(p, register)).length;
  console.log(`Indexing pen name: ${named} releases name "${register.penName}"; ${held} held back; ${papers.length - named - held} keep their recorded author names.`);
}
