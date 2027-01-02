#!/usr/bin/env node
/*
 * Evidence Press — static site builder.
 * Dependency-free: runs on any Node ≥ 16. Usage: node build.js  → writes ./dist
 */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const releaseLicense = require('./tools/license-scope');
const { openProblems } = require('./tools/open-problems');
const { releaseStatusText } = require('./tools/release-status');
const {
  loadArtifacts: loadOperatingArtifacts,
  validateAll: validateOperatingModel
} = require('./tools/operating-model');
const {
  loadRelationshipArtifacts,
  validateRelationshipRegistry,
  buildResearchGraph,
  validateResearchGraph
} = require('./tools/research-graph');
const { loadAtlasRoadmap, computeAtlasBaseline, validateAtlasRoadmap } = require('./tools/atlas-roadmap');
const { loadAtlasProposals, validateRegister: validateAtlasProposalRegister } = require('./tools/atlas-proposals');
const { loadClaimAssurance, buildClaimAssuranceRegister } = require('./tools/claim-assurance');
const { loadImplementationStatus, validateImplementationStatus } = require('./tools/implementation-status');
const { loadBaselineReceipt, validateBaselineReceipt } = require('./tools/baseline-receipt');
const { loadArticles, articleAttribution } = require('./tools/articles');
const { withBriefingAudio } = require('./tools/audio-media');
const { checkManuscriptPdf } = require('./tools/manuscript-pdf-gate');
const sitePdfCopies = require('./tools/site-pdf-copies');
const indexingPenName = require('./tools/indexing-pen-name');
const SITE_NAV = require('./tools/site-nav');
const ATLAS_ROUTE_LIBRARY = require('./data/ATLAS_RESEARCH_ROUTES.json');
require('./assets/js/atlas-route-core').validateLibrary(ATLAS_ROUTE_LIBRARY);
const atlasResearchView = require('./tools/atlas-research-view');
const atlasMemory = require('./tools/atlas-memory');

const ROOT = __dirname;
/* Page-text correction mode (tools/page-fix.js). Regenerates only the named
   release and the shared generators that read release data, into a separate
   output directory. It never writes dist/; the source/built public-text scans
   are replaced by page-fix's scoped scans of the changed files. A normal build
   (no EP_PAGE_FIX_SLUG) is unaffected. */
const PAGE_FIX = process.env.EP_PAGE_FIX_SLUG ? (() => {
  const slug = process.env.EP_PAGE_FIX_SLUG, out = process.env.EP_PAGE_FIX_OUT || '';
  if (!/^[a-z0-9-]+$/.test(slug)) throw new Error('EP_PAGE_FIX_SLUG must be a release slug');
  if (!path.isAbsolute(out) || path.resolve(out) === path.join(ROOT, 'dist')) throw new Error('EP_PAGE_FIX_OUT must be an absolute directory other than dist/');
  if (fs.existsSync(out) && fs.readdirSync(out).length) throw new Error('EP_PAGE_FIX_OUT must be empty');
  return { slug, out: path.resolve(out) };
})() : null;
/* Authoring preflight only (EP_ATLAS_BASELINE_ONLY=1, normally with EP_REFRESH_ATLAS_BASELINE=1):
   validate (and refresh) the derived Atlas roadmap baseline, then exit before any output is
   written, so the refreshed file can be committed with content commit A without a composite
   build. integrate.sh and the receipted builder refuse this variable. */
const ATLAS_BASELINE_ONLY = process.env.EP_ATLAS_BASELINE_ONLY === '1';
if (ATLAS_BASELINE_ONLY && PAGE_FIX) throw new Error('EP_ATLAS_BASELINE_ONLY cannot be combined with page-fix mode');
if (!PAGE_FIX && !ATLAS_BASELINE_ONLY) require('./tools/check-public-text').check(ROOT, 'source');
const ATLAS_MEMORY = atlasMemory.buildIndex(ROOT);
require('./tools/banner-palettes').check(ROOT);
const DIST = PAGE_FIX ? PAGE_FIX.out : path.join(ROOT, 'dist');
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const OPERATING_ARTIFACTS = loadOperatingArtifacts(ROOT);
const RELATIONSHIP_ARTIFACTS = loadRelationshipArtifacts(ROOT);
const ATLAS_ROADMAP_ARTIFACTS = loadAtlasRoadmap(ROOT);
const ATLAS_ROADMAP = ATLAS_ROADMAP_ARTIFACTS.roadmap;
const ATLAS_ROADMAP_SCHEMA = ATLAS_ROADMAP_ARTIFACTS.schema;
const ATLAS_ROADMAP_ERRORS = validateAtlasRoadmap(ATLAS_ROADMAP);
if (ATLAS_ROADMAP_ERRORS.length) throw new Error(`Atlas roadmap invalid: ${ATLAS_ROADMAP_ERRORS.join('; ')}`);
const ATLAS_PROPOSAL_SCHEMA = JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas', 'atlas-proposal.schema.json'), 'utf8'));
const ATLAS_PROPOSAL_REGISTER_SCHEMA = JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas', 'atlas-proposal-register.schema.json'), 'utf8'));
const IMPLEMENTATION_STATUS_ARTIFACTS = loadImplementationStatus(ROOT);
const BASELINE_RECEIPT = loadBaselineReceipt(ROOT);
const BASELINE_RECEIPT_SCHEMA = JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas', 'baseline-receipt.schema.json'), 'utf8'));
const CLAIM_ASSURANCE_SCHEMAS = Object.fromEntries([
  'claim.schema.json', 'assurance-task.schema.json', 'replay-profile.schema.json',
  'assurance-receipt.schema.json', 'assurance-event.schema.json'
].map(name => [name, JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas', name), 'utf8'))]));
const PAGE_STRUCTURE_POLICY = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'PAGE_STRUCTURE_POLICY.json'), 'utf8'));
const PRESENTATION_EVENTS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'PRESENTATION_EVENTS.json'), 'utf8'));
const AUDIO_PROVENANCE_STATUS = JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'AUDIO_PROVENANCE_STATUS.json'), 'utf8'));
const ARTICLE_SCHEMA = JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas', 'article.schema.json'), 'utf8'));
const WORK_ATTEMPT_BY_ID = new Map(OPERATING_ARTIFACTS.workLedger.attempts.map(attempt => [attempt.attemptId, attempt]));
const BASE = CONFIG.baseUrl.replace(/\/$/, '');
const SCHEMA_VERSION = '1.6';
const MATH_OBJECT_SCHEMA_VERSION = '1.0';
const MATH_OBJECT_KINDS = [
  'statement', 'identity', 'formula', 'bound', 'recurrence',
  'generating-function', 'sequence', 'counterexample', 'obstruction'
];

const MATH_OBJECT_STATUSES = [
  'claimed-result', 'supporting-result', 'computed-finite', 'definition',
  'conjecture', 'open-problem', 'counterexample'
];
/* Build identity. The timestamp comes from the commit, never from the clock, so
   the same source always produces byte-identical output and a third party can
   rebuild a tag and compare. */
const BUILD = (() => {
  // A reviewed PR head and a byte-identical no-FF merge have one content
  // identity. The deployment receipt, not this public stamp, identifies main.
  const source = require('./tools/render-source').renderSource(__dirname, process.env, {allowSourceArchive:true});
  return {
    softwareVersion: CONFIG.softwareVersion || null,
    sourceCommit: source.short,
    sourceCommitFull: source.content,
    sourceDate: source.date,
    schemaVersion: SCHEMA_VERSION
  };
})();
const OBSERVATORY = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'observatory.json'), 'utf8'));
const OBSERVATORY_BODY = fs.readFileSync(path.join(ROOT, 'pages', 'observatory.md'), 'utf8');
const OBSERVATORY_PLACEHOLDER = /^__OBSERVATORY_[A-Z0-9_]+__$/;

const sha256File = file => crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const assetPath = url => path.join(ROOT, String(url).replace(/^\/+/, ''));
const finalValue = key => OBSERVATORY_PLACEHOLDER.test(String(OBSERVATORY[key] || '')) ? null : OBSERVATORY[key];
const OBSERVATORY_PUBLIC = {
  repositoryUrl: finalValue('repositoryUrl'),
  releaseUrl: finalValue('releaseUrl'),
  doi: finalValue('doi'),
  doiUrl: finalValue('doiUrl'),
  zenodoUrl: finalValue('zenodoUrl')
};
const OBSERVATORY_UNRESOLVED = Object.entries(OBSERVATORY)
  .filter(([, value]) => OBSERVATORY_PLACEHOLDER.test(String(value || '')))
  .map(([key]) => key);

for (const [key, value] of Object.entries(OBSERVATORY_PUBLIC)) {
  if (!value || key === 'doi') continue;
  let parsed;
  try { parsed = new URL(value); } catch { throw new Error(`pages/observatory.json: ${key} is not a URL`); }
  if (parsed.protocol !== 'https:') throw new Error(`pages/observatory.json: ${key} must use https`);
}
if (OBSERVATORY_PUBLIC.doi && !/^10\.\d{4,9}\/.+/.test(OBSERVATORY_PUBLIC.doi)) {
  throw new Error('pages/observatory.json: doi is not a DOI');
}
if (OBSERVATORY_PUBLIC.doi && OBSERVATORY_PUBLIC.doiUrl !== `https://doi.org/${OBSERVATORY_PUBLIC.doi}`) {
  throw new Error('pages/observatory.json: doiUrl must be the canonical https://doi.org/ URL');
}

const OBSERVATORY_AUDIO_FILE = assetPath(OBSERVATORY.audio.url);
const OBSERVATORY_TRANSCRIPT_FILE = assetPath(OBSERVATORY.audio.transcriptUrl);
if (!fs.existsSync(OBSERVATORY_AUDIO_FILE)) throw new Error(`Missing Observatory audio: ${OBSERVATORY_AUDIO_FILE}`);
if (!fs.existsSync(OBSERVATORY_TRANSCRIPT_FILE)) throw new Error(`Missing Observatory transcript: ${OBSERVATORY_TRANSCRIPT_FILE}`);
const OBSERVATORY_AUDIO_BYTES = fs.statSync(OBSERVATORY_AUDIO_FILE).size;
const OBSERVATORY_TRANSCRIPT = fs.readFileSync(OBSERVATORY_TRANSCRIPT_FILE, 'utf8').trim();
if (OBSERVATORY_AUDIO_BYTES !== OBSERVATORY.audio.bytes) throw new Error('Observatory audio byte count does not match pages/observatory.json');
if (sha256File(OBSERVATORY_AUDIO_FILE) !== OBSERVATORY.audio.sha256) throw new Error('Observatory audio SHA-256 does not match pages/observatory.json');
if (sha256File(OBSERVATORY_TRANSCRIPT_FILE) !== OBSERVATORY.audio.transcriptSha256) throw new Error('Observatory transcript SHA-256 does not match pages/observatory.json');
const ASSURANCE = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'assurance.json'), 'utf8'));
const ASSURANCE_RECORD = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'assurance-projects.json'), 'utf8'));
const ASSURANCE_AUDIO_FILE = assetPath(ASSURANCE.audio.url);
const ASSURANCE_TRANSCRIPT_FILE = assetPath(ASSURANCE.audio.transcriptUrl);
if (!fs.existsSync(ASSURANCE_AUDIO_FILE)) throw new Error(`Missing assurance audio: ${ASSURANCE_AUDIO_FILE}`);
if (!fs.existsSync(ASSURANCE_TRANSCRIPT_FILE)) throw new Error(`Missing assurance transcript: ${ASSURANCE_TRANSCRIPT_FILE}`);
const ASSURANCE_TRANSCRIPT = fs.readFileSync(ASSURANCE_TRANSCRIPT_FILE, 'utf8').trim();
if (fs.statSync(ASSURANCE_AUDIO_FILE).size !== ASSURANCE.audio.bytes) throw new Error('Assurance audio byte count does not match pages/assurance.json');
if (sha256File(ASSURANCE_AUDIO_FILE) !== ASSURANCE.audio.sha256) throw new Error('Assurance audio SHA-256 does not match pages/assurance.json');
if (sha256File(ASSURANCE_TRANSCRIPT_FILE) !== ASSURANCE.audio.transcriptSha256) throw new Error('Assurance transcript SHA-256 does not match pages/assurance.json');
const OBSERVATORY_PIPELINE_FILE = path.join(ROOT, 'assets', 'art', 'observatory-pipeline.png');
const OBSERVATORY_PIPELINE_PROVENANCE = JSON.parse(fs.readFileSync(path.join(ROOT, 'assets', 'art', 'observatory-pipeline.provenance.json'), 'utf8'));
if (sha256File(OBSERVATORY_PIPELINE_FILE) !== OBSERVATORY_PIPELINE_PROVENANCE.sha256) throw new Error('Observatory pipeline SHA-256 does not match its provenance record');

/* ---------------------------------------------------------------- utils */
const esc = s => String(s ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');
const escAttr = esc;
const iso = d => new Date(d + 'T12:00:00Z').toISOString();
const rfc822 = d => new Date(d + 'T12:00:00Z').toUTCString();
const niceDate = d => new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB',
  { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/* Every generated path must stay inside dist/. Source-controlled values (slugs,
   page paths) reach this function, so containment is asserted, not assumed. */
function write(rel, content) {
  const p = path.join(DIST, rel);
  const root = path.resolve(DIST);
  const target = path.resolve(p);
  if (target !== root && !target.startsWith(root + path.sep))
    throw new Error(`refusing to write outside dist/: ${rel}`);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, content);
}

/* ------------------------------------------------- minimal markdown → html */
/* Only these schemes may reach an href/src. A link carrying anything else is a
   build failure, never a silently dropped or silently emitted link: source
   markdown is trusted input, so an unexpected scheme means the source is wrong.
   Scheme-less values (/path, ../path, #anchor) are relative and always allowed. */
const ALLOWED_SCHEMES = new Set(['http:', 'https:', 'mailto:']);
function safeUrl(url, context) {
  const raw = String(url).trim();
  const scheme = raw.match(/^([a-zA-Z][a-zA-Z0-9+.-]*):/);
  if (scheme && !ALLOWED_SCHEMES.has(scheme[1].toLowerCase() + ':'))
    throw new Error(`unsupported URI scheme "${scheme[1]}:" in ${context}: ${raw.slice(0, 120)}`);
  return raw;
}

/* Stash every maths delimiter supported by assets/js/math.js before Markdown
   emphasis is expanded. In particular, the asterisk in `\mu^*` must reach
   KaTeX unchanged. Dollar-delimited inline maths follows the Pandoc rule: an
   opening "$" is not followed by whitespace, a closing "$" is not preceded by
   whitespace and not followed by a digit. That last clause stops a currency
   range such as "$290k–$430k" being parsed as maths. */
const INLINE_TOKEN = /(`[^`]+`|\$\$[\s\S]*?\$\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]|\$(?!\s)[^$\n]*[^$\s]\$(?!\d))/g;

/* Amazon Associates links (only on /shop/, under its "Ad" heading) are paid
   links: rel="sponsored" marks them as such for search engines. */
function linkRel(u) {
  if (/^https:\/\/www\.amazon\.com\//.test(u)) return ' rel="sponsored noopener"';
  return /^https?:/.test(u) ? ' rel="noopener"' : '';
}

function inline(md) {
  const stash = [];
  // U+0000 cannot survive the sanitisation below, so the sentinels can never
  // collide with document text (integers in prose corrupted a live page, 2026-08-05).
  let s = String(md).replace(/\u0000/g, '').replace(INLINE_TOKEN, m => {
    stash.push(m); return `\u0000${stash.length - 1}\u0000`;
  });
  s = esc(s);
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (m, a, u) =>
    `<img class="inline-img" src="${escAttr(safeUrl(u, 'image'))}" alt="${escAttr(a)}">`);
  // u is already HTML-escaped by esc(s) above; escaping it again would turn a
  // query-string "&" into "&amp;amp;" and break the link (found on /shop/, 2026-10-17).
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, t, u) =>
    `<a href="${safeUrl(u, 'link')}"${linkRel(u)}>${t}</a>`);
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/\*([^*\n]+)\*/g, '<em>$1</em>');
  s = s.replace(/\u0000(\d+)\u0000/g, (m, i) => {
    const v = stash[+i];
    if (v === undefined) return m;
    if (v.startsWith('`')) return `<code>${esc(v.slice(1, -1))}</code>`;
    return esc(v);
  });
  return s;
}

function markdown(md) {
  const lines = md.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let i = 0;
  const isTableRow = l => /^\s*\|.*\|\s*$/.test(l);
  while (i < lines.length) {
    let line = lines[i];
    if (/^\s*$/.test(line)) { i++; continue; }
    if (/^```/.test(line)) {
      const buf = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre tabindex="0"><code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    if (/^\$\$\s*$/.test(line)) {
      const buf = []; i++;
      while (i < lines.length && !/^\$\$\s*$/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<div class="math">$$${esc(buf.join('\n'))}$$</div>`);
      continue;
    }
    const image = line.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]+)")?\)\s*$/);
    if (image) {
      const [, alt, src, caption] = image;
      // A title of "-" suppresses the visible caption (the alt text still describes the image).
      out.push(`<figure class="article-figure"><img src="${escAttr(src)}" alt="${escAttr(alt)}" loading="lazy">${caption === '-' ? '' : `<figcaption>${inline(caption || alt)}</figcaption>`}</figure>`);
      i++; continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lvl = h[1].length;
      const text = h[2].trim();
      const id = text.toLowerCase().replace(/\$[^$]*\$/g, '').replace(/[^a-z0-9\s-]/g, '')
        .trim().replace(/\s+/g, '-') || 'section';
      out.push(`<h${lvl} id="${id}">${inline(text)}</h${lvl}>`);
      i++; continue;
    }
    if (/^---+\s*$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${markdown(buf.join('\n'))}</blockquote>`);
      continue;
    }
    if (isTableRow(line)) {
      const rows = [];
      while (i < lines.length && isTableRow(lines[i])) rows.push(lines[i++]);
      const cells = r => r.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(c => c.trim());
      const header = cells(rows[0]);
      const body = rows.slice(/^[\s|:-]+$/.test(rows[1] || '') ? 2 : 1);
      let t = '<div class="table-wrap"><table><thead><tr>';
      t += header.map(c => `<th>${inline(c)}</th>`).join('') + '</tr></thead><tbody>';
      for (const r of body) t += '<tr>' + cells(r).map((c, column) =>
        `<td data-label="${escAttr((header[column] || '').replace(/[*_`]/g, ''))}">${inline(c)}</td>`
      ).join('') + '</tr>';
      t += '</tbody></table></div>';
      out.push(t);
      continue;
    }
    if (/^\s*-\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*-\s+/.test(lines[i])) {
        let item = lines[i++].replace(/^\s*-\s+/, '');
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*-\s+/.test(lines[i]))
          item += ' ' + lines[i++].trim();
        items.push(`<li>${inline(item)}</li>`);
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    if (/^\s*\d+\.\s+/.test(line)) {
      const items = [];
      while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) {
        let item = lines[i++].replace(/^\s*\d+\.\s+/, '');
        while (i < lines.length && /^\s{2,}\S/.test(lines[i]) && !/^\s*\d+\.\s+/.test(lines[i]))
          item += ' ' + lines[i++].trim();
        items.push(`<li>${inline(item)}</li>`);
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }
    const buf = [line]; i++;
    while (i < lines.length && !/^\s*$/.test(lines[i]) && !/^(#{1,4}\s|-\s|\d+\.\s|>|\||```|\$\$|---|!\[)/.test(lines[i].trim()))
      buf.push(lines[i++]);
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return out.join('\n');
}

/* Programme landings use the same source Markdown as their alternate
   representation, but wrap each H2 section so the page can have an editorial
   grid without widening every long-form `.prose` page on the site. */
function sectionedMarkdown(md, prefix) {
  const parts = md.replace(/\r\n/g, '\n').trim().split(/(?=^##\s+)/m).filter(Boolean);
  return parts.map((part, index) => {
    const heading = part.match(/^##\s+(.+)$/m);
    const id = heading ? heading[1].toLowerCase().replace(/\$[^$]*\$/g, '')
      .replace(/[^a-z0-9\s-]/g, '').trim().replace(/\s+/g, '-') : `intro-${index + 1}`;
    return `<section class="${escAttr(prefix)}-section ${escAttr(prefix)}-${escAttr(id || `section-${index + 1}`)}">${markdown(part)}</section>`;
  }).join('\n');
}

/* ----------------------------------------------------------- load papers */
const fileVersion = file => crypto.createHash('sha256')
  .update(fs.readFileSync(file)).digest('hex').slice(0, 10);

const ORDERED_AVERAGE_TOKEN = '{{orderedDistinctAverageFormula}}';

function orderedDistinctAverageFormula(definition) {
  if (!definition || definition.indexing !== 'ordered-distinct-tuples')
    throw new Error('ordered-product formula requires indexing="ordered-distinct-tuples"');
  if (definition.termCount !== '(n)_m' || definition.normalizationDenominator !== '(n)_m')
    throw new Error('ordered distinct tuples must use the (n)_m term count and denominator');
  if (definition.termCountIdentity !== '(n)_m = n(n-1)...(n-m+1) = m! binomial(n,m)')
    throw new Error('ordered-product term-count identity is missing or malformed');
  return '\\frac{1}{(n)_m} \\sum_{\\substack{i_1, \\ldots, i_m \\\\ \\text{distinct}}} A_{i_1} \\cdots A_{i_m}';
}

function materializeResearchDefinitions(meta, body) {
  if (!body.includes(ORDERED_AVERAGE_TOKEN)) return body;
  const occurrences = body.split(ORDERED_AVERAGE_TOKEN).length - 1;
  if (occurrences !== 1)
    throw new Error(`${meta.slug}: ordered-average formula token must occur exactly once`);
  return body.replace(ORDERED_AVERAGE_TOKEN,
    orderedDistinctAverageFormula(meta.orderedProductAverage));
}

/* Link rot. A release record keeps the address it cited at publication. When that
   address is retired, data/LINK_SUCCESSORS.json records the address to link in its
   place, and the problem link, the reference links and links in the page text use it.
   Every entry must still be cited by some record, so the list cannot go stale. */
const LINK_SUCCESSORS = new Map(JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'LINK_SUCCESSORS.json'), 'utf8'))
  .successors.map(entry => [entry.retired, entry]));
const citedSuccessors = new Set();
function linkSuccessor(address) {
  const entry = LINK_SUCCESSORS.get(address);
  if (entry) citedSuccessors.add(address);
  return entry;
}
function withLinkSuccessors(meta) {
  const problem = meta.problem && linkSuccessor(meta.problem.url);
  if (problem) meta.problem = { ...meta.problem, url: problem.current };
  if (Array.isArray(meta.relatedWorks)) meta.relatedWorks = meta.relatedWorks.map(work => {
    const entry = linkSuccessor(work.url);
    return entry ? { ...work, url: entry.current, ...(entry.note ? { citation: `${work.citation} ${entry.note}` } : {}) } : work;
  });
}

function bodyWithLinkSuccessors(source) {
  let text = source;
  for (const [retired, entry] of LINK_SUCCESSORS) {
    const target = `](${retired})`;
    if (!text.includes(target)) continue;
    citedSuccessors.add(retired);
    text = text.split(target).join(`](${entry.current})`);
  }
  return text;
}

const papersDir = path.join(ROOT, 'papers');
const papers = fs.readdirSync(papersDir)
  .filter(d => !d.startsWith('_') && fs.existsSync(path.join(papersDir, d, 'meta.json')))
  .map(d => {
    const meta = JSON.parse(fs.readFileSync(path.join(papersDir, d, 'meta.json'), 'utf8'));
    releaseLicense.fields(meta);
    withLinkSuccessors(meta);
    const bodySource = bodyWithLinkSuccessors(fs.readFileSync(path.join(papersDir, d, 'body.md'), 'utf8'));
    if (!meta.slug) meta.slug = d;
    const body = materializeResearchDefinitions(meta, bodySource);
    const audioFile = path.join(ROOT, 'assets', 'audio', meta.slug + '.mp3');
    const audioPath = `/assets/audio/${meta.slug}.mp3`;
    const audioUrl = meta.audioContentVersioned && fs.existsSync(audioFile)
      ? `${audioPath}?v=${fileVersion(audioFile)}`
      : audioPath;
    meta.audio = fs.existsSync(audioFile) ? { url: audioUrl, bytes: fs.statSync(audioFile).size } : null;
    const artFile = path.join(ROOT, 'assets', 'art', meta.slug + '.svg');
    const artPath = `/assets/art/${meta.slug}.svg`;
    // Hero SVGs are cached for a week. Bind the reader-facing URL to the
    // committed bytes so a corrected release cannot display predecessor art.
    meta.art = fs.existsSync(artFile) ? `${artPath}?v=${fileVersion(artFile)}` : null;
    const ogFile = path.join(ROOT, 'assets', 'og', meta.slug + '.png');
    const ogPath = `/assets/og/${meta.slug}.png`;
    // Like banners, changed social previews must not reuse a week-cached URL.
    meta.og = fs.existsSync(ogFile) ? `${ogPath}?v=${fileVersion(ogFile)}` : null;
    meta.openProblems = openProblems(meta, body);
    return { ...meta, body };
  })
  .sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.slug.localeCompare(b.slug));
for (const address of LINK_SUCCESSORS.keys()) {
  if (!citedSuccessors.has(address)) throw new Error(`data/LINK_SUCCESSORS.json: no release record cites ${address}`);
}

const urlOf = p => `${BASE}/releases/${p.slug}/`;
const articles = loadArticles(ROOT, { releaseSlugs: papers.map(paper => paper.slug) });
const ARTICLE_SCHEMA_VERSION = '1.0';
const articleUrl = article => `${BASE}${article.canonicalPath}`;
const articleBySlug = new Map(articles.map(article => [article.slug, article]));
const paperBySlug = new Map(papers.map(paper => [paper.slug, paper]));
const githubPath = (verb, rel) => `${CONFIG.softwareRepo}/${verb}/main/${String(rel).split('/').map(encodeURIComponent).join('/')}`;

/* ------------------------------------------------- authoring-schema gate */
/* A strict gate over authored release metadata, separate from the public API
   schema. It rejects a build rather than publishing a record that downstream
   agents cannot safely interpret. Every problem is reported at once: a gate
   that surfaces one error per run is a gate people learn to route around. */
const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DOI_RE = /^10\.\d{4,9}\/\S+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const STATUSES = ['unrefereed-candidate', 'unrefereed-preprint'];

function validatePapers(list) {
  const errors = [];
  const seen = { slug: new Map(), doi: new Map(), url: new Map() };

  for (const p of list) {
    const where = `papers/${p.slug || '(missing slug)'}`;
    const bad = m => errors.push(`${where}: ${m}`);

    if (!SLUG_RE.test(String(p.slug || ''))) bad(`slug "${p.slug}" must be lower-case words joined by single hyphens`);
    for (const field of ['title', 'oneLine', 'abstract', 'version', 'evidence', 'statusDetail'])
      if (typeof p[field] !== 'string' || !p[field].trim()) bad(`${field} must be a non-empty string`);

    if (!DOI_RE.test(String(p.doi || ''))) bad(`doi "${p.doi}" is not a DOI`);
    if (p.conceptDoi != null && !DOI_RE.test(String(p.conceptDoi))) bad(`conceptDoi "${p.conceptDoi}" is not a DOI`);

    for (const field of ['datePublished', 'dateModified']) {
      const v = p[field];
      if (v == null && field === 'dateModified') continue;
      if (!DATE_RE.test(String(v || ''))) { bad(`${field} "${v}" must be an ISO calendar date`); continue; }
      const d = new Date(`${v}T12:00:00Z`);
      if (Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== v) bad(`${field} "${v}" is not a real date`);
    }
    if (p.dateModified && p.dateModified < p.datePublished)
      bad(`dateModified ${p.dateModified} precedes datePublished ${p.datePublished}`);

    for (const field of ['zenodoUrl', 'repoUrl', 'pdfUrl', 'altPdfUrl', 'releaseUrl']) {
      const v = p[field];
      if (v == null || v === '') continue;
      let parsed;
      try { parsed = new URL(v); } catch { bad(`${field} "${v}" is not a URL`); continue; }
      if (parsed.protocol !== 'https:') bad(`${field} must use https, got "${v}"`);
    }
    if (p.altPdfLabel != null && (typeof p.altPdfLabel !== 'string' || !p.altPdfLabel.trim()))
      bad('altPdfLabel must be a non-empty string when supplied');
    if (p.altPdfLabel && !p.altPdfUrl) bad('altPdfLabel requires altPdfUrl');

    if (!Array.isArray(p.authors) || !p.authors.length) bad('authors must be a non-empty array');
    else p.authors.forEach((a, i) => { if (typeof a !== 'string' || !a.trim()) bad(`authors[${i}] must be a non-empty string`); });

    if (!Array.isArray(p.keywords) || !p.keywords.length) bad('keywords must be a non-empty array');
    const mathIds = new Set();
    for (const [i, object] of (p.mathObjects || []).entries()) {
      const at = `mathObjects[${i}]`;
      if (!object || typeof object !== 'object' || Array.isArray(object)) {
        bad(`${at} must be an object`);
        continue;
      }
      if (!SLUG_RE.test(String(object.id || ''))) bad(`${at}.id "${object.id}" must be a stable lower-case slug`);
      else if (mathIds.has(object.id)) bad(`${at}.id "${object.id}" is duplicated within the release`);
      else mathIds.add(object.id);
      if (!MATH_OBJECT_KINDS.includes(object.kind)) bad(`${at}.kind "${object.kind}" is not a supported mathematical-object kind`);
      if (!MATH_OBJECT_STATUSES.includes(object.status)) bad(`${at}.status "${object.status}" is not a supported mathematical-object status`);
      for (const field of ['label', 'plainText', 'scope'])
        if (typeof object[field] !== 'string' || !object[field].trim()) bad(`${at}.${field} must be a non-empty string`);
      if (object.latex != null && (typeof object.latex !== 'string' || !object.latex.trim()))
        bad(`${at}.latex must be a non-empty string when supplied`);
      if (object.sequenceTerms != null && (!Array.isArray(object.sequenceTerms)
          || object.sequenceTerms.some(term => typeof term !== 'string' || !term.trim())))
        bad(`${at}.sequenceTerms must be an array of non-empty strings when supplied`);
      if (object.oeisId != null && !/^A\d{6}$/.test(String(object.oeisId)))
        bad(`${at}.oeisId "${object.oeisId}" must have the form A123456`);
    }
    if (p.orderedProductAverage != null) {
      try { orderedDistinctAverageFormula(p.orderedProductAverage); }
      catch (error) { bad(error.message); }
    }
    if (p.status != null && !STATUSES.includes(p.status)) bad(`status "${p.status}" is not one of ${STATUSES.join(', ')}`);
    if (p.audioContentVersioned != null && typeof p.audioContentVersioned !== 'boolean')
      bad('audioContentVersioned must be a boolean when supplied');
    if (p.audioContentVersioned && !p.audio) bad('audioContentVersioned requires a local MP3 briefing');
    if (p.ogContentVersioned != null && typeof p.ogContentVersioned !== 'boolean')
      bad('ogContentVersioned must be a boolean when supplied');
    if (p.ogContentVersioned && !p.og) bad('ogContentVersioned requires a local Open Graph image');

    for (const [i, m] of (p.media || []).entries()) {
      if (!['audio', 'video'].includes(m.type)) bad(`media[${i}].type "${m.type}" must be audio or video`);
      if (!m.url) bad(`media[${i}] has no url`);
      if (m.superseded != null && typeof m.superseded !== 'boolean') bad(`media[${i}].superseded must be a boolean when supplied`);
    }

    for (const [key, value] of [['slug', p.slug], ['doi', p.doi], ['url', `${BASE}/releases/${p.slug}/`]]) {
      if (seen[key].has(value)) errors.push(`duplicate ${key} "${value}" in ${where} and papers/${seen[key].get(value)}`);
      else seen[key].set(value, p.slug);
    }

    for (const [i, c] of (p.corrections || []).entries()) {
      if (!DATE_RE.test(String(c.date || ''))) bad(`corrections[${i}].date "${c.date}" must be an ISO calendar date`);
      if (!CORRECTION_SCOPES.includes(c.scope)) bad(`corrections[${i}].scope "${c.scope}" is not one of ${CORRECTION_SCOPES.join(', ')}`);
      if (typeof c.summary !== 'string' || !c.summary.trim()) bad(`corrections[${i}].summary must be a non-empty string`);
    }
    if (p.publicCorrectionIndexes != null) {
      if (!Array.isArray(p.publicCorrectionIndexes)) bad('publicCorrectionIndexes must be an array when supplied');
      else {
        const selected = new Set();
        for (const [i, index] of p.publicCorrectionIndexes.entries()) {
          if (!Number.isInteger(index) || index < 0 || index >= (p.corrections || []).length)
            bad(`publicCorrectionIndexes[${i}] "${index}" does not identify an existing correction`);
          if (selected.has(index)) bad(`publicCorrectionIndexes repeats correction index ${index}`);
          selected.add(index);
        }
      }
    }

    for (const field of ['pageStructureVersion', 'pageStructureVariant', 'recordMaturity', 'metadataProvenance'])
      if (typeof p[field] !== 'string' || !p[field].trim()) bad(`${field} must be a non-empty string`);
    if (!Array.isArray(p.pageStructureWaivers)) bad('pageStructureWaivers must be an array');
    if (p.grandfatheredAtSchemaVersion !== null
        && (typeof p.grandfatheredAtSchemaVersion !== 'string' || !p.grandfatheredAtSchemaVersion.trim()))
      bad('grandfatheredAtSchemaVersion must be null or a non-empty schema version');

    for (const [key, value] of Object.entries(p.assurance || {})) {
      if (!ASSURANCE_DIMENSIONS.some(d => d.key === key)) bad(`assurance.${key} is not a known assurance dimension`);
      else if (!ASSURANCE_STATES.includes(value && value.state)) bad(`assurance.${key}.state "${value && value.state}" is not one of ${ASSURANCE_STATES.join(', ')}`);
    }
  }

  if (errors.length) {
    throw new Error(`release metadata failed the authoring schema (${errors.length} problem${errors.length > 1 ? 's' : ''}):\n  - ${errors.join('\n  - ')}`);
  }
}

/* --------------------------------------------------------- assurance model */
/* Assurance is a matrix, not a ladder: independent reproduction, formal proof
   and peer review answer different questions and none sits "above" another.
   Each release may declare any dimension; anything undeclared is reported as
   not assessed rather than as a negative finding. The legacy verification
   booleans are derived from this matrix so the two can never disagree. */
const ASSURANCE_STATES = ['passed', 'partial', 'failed', 'not-assessed', 'not-applicable'];
const ASSURANCE_DIMENSIONS = [
  { key: 'availability', label: 'Availability and archiving', question: 'Is the evidence package publicly retrievable from an archive under a persistent identifier?' },
  { key: 'internalReplay', label: 'Internal replay', question: 'Does the producer’s own pipeline reproduce the stated result from the archived package?' },
  { key: 'independentRerun', label: 'Independent rerun', question: 'Has someone else run the supplied implementation and obtained the stated result?' },
  { key: 'independentReimplementation', label: 'Independent reimplementation', question: 'Has someone else reached the result from an independent implementation?' },
  { key: 'formalVerification', label: 'Formal verification', question: 'Is a formalised statement machine-checked, and over which trusted base?' },
  { key: 'specialistReview', label: 'Specialist review', question: 'Has a domain specialist assessed the argument?' },
  { key: 'editorialPeerReview', label: 'Editorial peer review', question: 'Has a journal or venue run peer review to a decision?' },
  { key: 'dataEnvironmentReproducibility', label: 'Data and environment reproducibility', question: 'Are data and computational environment pinned well enough to rebuild?' }
];

function assuranceOf(p) {
  /* Defaults encode only what the site can evidence for every release today:
     an archived deposit, and the producer's own replay. Everything else is
     explicitly unassessed until a release declares otherwise. */
  const defaults = {
    availability: { state: 'passed', evidenceUrl: p.zenodoUrl, note: 'Archived Zenodo deposit under a DOI.' },
    internalReplay: { state: 'passed', note: p.statusDetail },
    independentRerun: { state: 'not-assessed' },
    independentReimplementation: { state: 'not-assessed' },
    formalVerification: { state: 'not-assessed' },
    specialistReview: { state: 'not-assessed' },
    editorialPeerReview: { state: 'not-assessed' },
    dataEnvironmentReproducibility: { state: 'not-assessed' }
  };
  const declared = p.assurance || {};
  return ASSURANCE_DIMENSIONS.map(d => ({
    dimension: d.key,
    label: d.label,
    question: d.question,
    state: 'not-assessed',
    ...defaults[d.key],
    ...declared[d.key]
  }));
}

const assuranceState = (matrix, key) => (matrix.find(m => m.dimension === key) || {}).state;

/* ------------------------------------------------------------- corrections */
/* A correction is additive: the record of what was wrong stays on the page
   next to what it now says. Silently repairing a published claim would leave
   a reader unable to tell whether they had seen the wrong version. */
const CORRECTION_SCOPES = ['presentation', 'metadata', 'claim', 'evidence'];

const authorNode = name => ({
  '@type': name === 'Ian Pitchford' ? 'Person' : 'Organization',
  name
});

function publicCorrectionsOf(p) {
  const all = p.corrections || [];
  if (p.publicCorrectionIndexes == null) return all;
  return p.publicCorrectionIndexes.map(index => all[index]);
}

function correctionsHtml(p) {
  const list = publicCorrectionsOf(p);
  if (!list.length) return '';
  const items = list.map(c => `<li>
        <p class="correction-meta">${esc(niceDate(c.date))} · ${esc(c.scope)} correction${c.fixedIn ? ` · fixed in ${esc(c.fixedIn)}` : ''}</p>
        <p>${inline(c.summary)}</p>
        ${c.detail ? `<p class="correction-detail">${inline(c.detail)}</p>` : ''}
      </li>`).join('\n');
  return `<aside class="corrections" aria-labelledby="corrections-heading">
      <h2 id="corrections-heading">Correction${list.length > 1 ? 's' : ''} to this release</h2>
      <ul>
${items}
      </ul>
    </aside>`;
}


/* A one-line reading of the matrix for catalogue cards, so a reader can see the
   assurance state without opening the release. It names what has been checked
   and what has not, in that order. */
function assuranceSummary(p) {
  const matrix = assuranceOf(p);
  const passed = matrix.filter(m => m.state === 'passed').map(m => m.label.toLowerCase());
  const open = matrix.filter(m => m.state === 'not-assessed').length;
  const head = passed.length ? passed.join(' · ') : 'no assurance dimension passed';
  return `${head} · ${open} dimension${open === 1 ? '' : 's'} not assessed`;
}

/* --------------------------------------------------------------- RO-Crate */
/* A community-standard packaging of the same relationships the site already
   models, so consumers need not learn a project-specific object model.
   RO-Crate 1.1: https://w3id.org/ro/crate/1.1 */
function roCrate(p, api = paperApi(p)) {
  const url = urlOf(p);
  return {
    '@context': 'https://w3id.org/ro/crate/1.1/context',
    '@graph': [
      {
        '@id': 'ro-crate-metadata.json',
        '@type': 'CreativeWork',
        conformsTo: { '@id': 'https://w3id.org/ro/crate/1.1' },
        about: { '@id': './' },
        description: 'RO-Crate metadata for one Evidence Press release.'
      },
      {
        '@id': './',
        '@type': 'Dataset',
        name: p.title,
        description: p.abstract,
        datePublished: p.datePublished,
        version: p.version,
        identifier: `https://doi.org/${p.doi}`,
        url,
        license: p.licenseScope ? releaseLicense.jsonld(p) : { '@id': 'https://creativecommons.org/publicdomain/zero/1.0/' },
        author: p.authors.map(a => ({ '@id': `#author-${a.replace(/[^A-Za-z0-9]+/g, '-').toLowerCase()}` })),
        keywords: p.keywords.join(', '),
        hasPart: [
          { '@id': `${url}paper.json` },
          { '@id': `${url}index.md` },
          { '@id': `${url}cite.bib` },
          ...(p.pdfUrl ? [{ '@id': p.pdfUrl }] : []),
          ...(api.audioUrl ? [{ '@id': api.audioUrl }] : [])
        ],
        mentions: [
          { '@id': p.repoUrl }, { '@id': p.zenodoUrl },
          ...(p.operatingModel ? [
            { '@id': `${BASE}/api/method-registry.json` },
            { '@id': `${BASE}/api/ibe-ledger.json` },
            { '@id': `${BASE}/api/work-ledger.json` },
            { '@id': `${BASE}/api/research-metrics-policy.json` }
          ] : [])
        ],
        /* The assurance state travels with the package: a consumer must not
           have to infer verification status from the prose. */
        assessment: [
          ...api.assurance.map(a => `${a.dimension}: ${a.state}`),
          ...(api.operatingModel ? [
            `workId: ${api.operatingModel.workId}`,
            ...api.operatingModel.impactClaims.map(claim => `impact/${claim.aim}: ${claim.status}`),
            `semanticBridge: ${api.operatingModel.semanticBridge.state}`
          ] : [])
        ]
      },
      ...p.authors.map(a => ({
        '@id': `#author-${a.replace(/[^A-Za-z0-9]+/g, '-').toLowerCase()}`,
        '@type': 'Person', name: a
      })),
      { '@id': 'https://creativecommons.org/publicdomain/zero/1.0/', '@type': 'CreativeWork', name: 'CC0 1.0 Universal' },
      { '@id': `${url}paper.json`, '@type': 'File', encodingFormat: 'application/json', name: 'Structured release record' },
      { '@id': `${url}index.md`, '@type': 'File', encodingFormat: 'text/markdown', name: 'Release text in Markdown' },
      { '@id': `${url}cite.bib`, '@type': 'File', encodingFormat: 'application/x-bibtex', name: 'BibTeX citation' },
      ...(p.pdfUrl ? [{ '@id': p.pdfUrl, '@type': 'File', encodingFormat: 'application/pdf', name: 'Manuscript PDF' }] : []),
      ...(api.audioUrl ? [{ '@id': api.audioUrl, '@type': 'File', encodingFormat: 'audio/mpeg', name: 'Narrated briefing' }] : []),
      { '@id': p.repoUrl, '@type': 'SoftwareSourceCode', name: 'Evidence repository' },
      { '@id': p.zenodoUrl, '@type': 'Dataset', name: 'Archived deposit' },
      ...(p.operatingModel ? [
        { '@id': `${BASE}/api/method-registry.json`, '@type': 'File', encodingFormat: 'application/json', name: 'Evidence Press method registry' },
        { '@id': `${BASE}/api/ibe-ledger.json`, '@type': 'File', encodingFormat: 'application/json', name: 'Evidence Press inference-to-the-best-explanation ledger' },
        { '@id': `${BASE}/api/work-ledger.json`, '@type': 'File', encodingFormat: 'application/json', name: 'Evidence Press prospective work ledger' },
        { '@id': `${BASE}/api/research-metrics-policy.json`, '@type': 'File', encodingFormat: 'application/json', name: 'Evidence Press research metrics policy' }
      ] : [])
    ]
  };
}

/* ------------------------------------------------- Signposting link set */
/* FAIR Signposting Level 2: one document that maps the whole scholarly object,
   discoverable from the landing page via rel="linkset".
   Profile: https://signposting.org/FAIR/ */
function linkset(p, api = paperApi(p)) {
  const url = urlOf(p);
  return {
    linkset: [{
      anchor: url,
      'cite-as': [{ href: `https://doi.org/${p.doi}` }],
      author: p.authors.map(a => ({ href: `${url}#author`, title: a })),
      item: [
        ...(p.pdfUrl ? [{ href: p.pdfUrl, type: 'application/pdf' }] : []),
        ...(api.audioUrl ? [{ href: api.audioUrl, type: 'audio/mpeg' }] : []),
        { href: `${url}index.md`, type: 'text/markdown' }
      ],
      describedby: [
        { href: `${url}paper.json`, type: 'application/json' },
        { href: `${url}ro-crate-metadata.json`, type: 'application/ld+json', profile: 'https://w3id.org/ro/crate/1.1' },
        { href: `${url}cite.bib`, type: 'application/x-bibtex' }
      ],
      license: [{ href: p.licenseScope ? `${urlOf(p)}paper.json` : 'https://creativecommons.org/publicdomain/zero/1.0/' }],
      type: [
        { href: 'https://schema.org/ScholarlyArticle' },
        { href: 'https://schema.org/AboutPage' }
      ],
      collection: [{ href: `${BASE}/`, type: 'text/html' }]
    }]
  };
}



validatePapers(papers);
{
  const pdfErrors = checkManuscriptPdf(papers);
  if (pdfErrors.length) {
    console.error(`Manuscript-PDF publication gate refused the build:\n  - ${pdfErrors.join('\n  - ')}`);
    process.exit(1);
  }
}
/* Indexing pen name (data/INDEXING_PEN_NAME.json). Google Scholar includes a
   page only when an author tag gives a name it can read, and "Anonymous" is
   not read as one. A release recorded as Anonymous therefore names the pen
   name in citation_author, unless the register holds it back. The record, the
   JSON-LD, the BibTeX and every visible line keep the authors as published. */
const INDEXING_PEN_NAME = indexingPenName.load();
{
  const penNameErrors = indexingPenName.check(papers, INDEXING_PEN_NAME);
  if (penNameErrors.length) {
    console.error(`Indexing pen name gate refused the build:\n  - ${penNameErrors.join('\n  - ')}`);
    process.exit(1);
  }
}
const indexingAuthors = p => indexingPenName.authorsFor(p, INDEXING_PEN_NAME);

/* Same-site manuscript copies (data/SITE_PDF_COPIES.json). A registered release
   also serves its archived manuscript from its own directory and names that
   copy in citation_pdf_url, which scholarly indexers require to sit beside the
   abstract page. The copy must be byte-identical to the archived manuscript of
   the version the record links; anything else refuses the build. The visible
   page and the public JSON keep linking the archive. */
const SITE_PDF_COPIES = sitePdfCopies.loadCopies();
{
  const copyErrors = sitePdfCopies.checkSitePdfCopies(papers, SITE_PDF_COPIES, ROOT);
  if (copyErrors.length) {
    console.error(`Same-site manuscript copy gate refused the build:\n  - ${copyErrors.join('\n  - ')}`);
    process.exit(1);
  }
}
const sitePdfUrl = p => {
  const copy = sitePdfCopies.currentCopy(p, SITE_PDF_COPIES);
  return copy ? `${BASE}/${sitePdfCopies.publicPath(copy)}` : null;
};
function writeSitePdfCopies(p) {
  for (const copy of sitePdfCopies.copiesFor(p.slug, SITE_PDF_COPIES))
    write(sitePdfCopies.publicPath(copy), fs.readFileSync(sitePdfCopies.sourceFile(ROOT, copy)));
}
validateOperatingModel({ root: ROOT, papers, artifacts: OPERATING_ARTIFACTS });
const CLAIM_ASSURANCE_RESULT = buildClaimAssuranceRegister(loadClaimAssurance(ROOT), { root: ROOT, papers });
if (CLAIM_ASSURANCE_RESULT.errors.length) {
  throw new Error(`Claim assurance records failed validation:\n- ${CLAIM_ASSURANCE_RESULT.errors.join('\n- ')}`);
}
const CLAIM_ASSURANCE = CLAIM_ASSURANCE_RESULT.register;
const IMPLEMENTATION_STATUS_ERRORS = validateImplementationStatus(IMPLEMENTATION_STATUS_ARTIFACTS.status, { root: ROOT });
if (IMPLEMENTATION_STATUS_ERRORS.length) {
  throw new Error(`Implementation-status matrix failed validation:\n- ${IMPLEMENTATION_STATUS_ERRORS.join('\n- ')}`);
}
const BASELINE_RECEIPT_ERRORS = validateBaselineReceipt(BASELINE_RECEIPT);
if (BASELINE_RECEIPT_ERRORS.length) {
  throw new Error(`Frozen baseline receipt failed validation:\n- ${BASELINE_RECEIPT_ERRORS.join('\n- ')}`);
}
const RELATIONSHIP_REGISTRY_ERRORS = validateRelationshipRegistry(RELATIONSHIP_ARTIFACTS.registry);
if (RELATIONSHIP_REGISTRY_ERRORS.length) {
  throw new Error(`Evidence Atlas relationship registry failed validation:\n- ${RELATIONSHIP_REGISTRY_ERRORS.join('\n- ')}`);
}
const RESEARCH_GRAPH = buildResearchGraph({
  papers,
  methodRegistry: OPERATING_ARTIFACTS.registry,
  relationshipRegistry: RELATIONSHIP_ARTIFACTS.registry,
  baseUrl: BASE,
  sourceCommit: BUILD.sourceCommitFull,
  sourceDate: BUILD.sourceDate
});
const RESEARCH_GRAPH_ERRORS = validateResearchGraph(RESEARCH_GRAPH, {
  relationshipRegistry: RELATIONSHIP_ARTIFACTS.registry
});
if (RESEARCH_GRAPH_ERRORS.length) {
  throw new Error(`Evidence Atlas graph failed validation:\n- ${RESEARCH_GRAPH_ERRORS.join('\n- ')}`);
}
const ATLAS_PROPOSAL_ARTIFACTS = loadAtlasProposals(ROOT, RESEARCH_GRAPH);
if (ATLAS_PROPOSAL_ARTIFACTS.errors.length) {
  throw new Error(`Evidence Atlas proposal register failed validation:\n- ${ATLAS_PROPOSAL_ARTIFACTS.errors.join('\n- ')}`);
}
const ATLAS_PROPOSALS = ATLAS_PROPOSAL_ARTIFACTS.register;
const ATLAS_PROPOSAL_REGISTER_ERRORS = validateAtlasProposalRegister(ATLAS_PROPOSALS);
if (ATLAS_PROPOSAL_REGISTER_ERRORS.length) {
  throw new Error(`Evidence Atlas assembled proposal register failed validation:\n- ${ATLAS_PROPOSAL_REGISTER_ERRORS.join('\n- ')}`);
}
let ATLAS_CURRENT_BASELINE_ERRORS = validateAtlasRoadmap(ATLAS_ROADMAP, {
  graph: RESEARCH_GRAPH,
  proposalRegister: ATLAS_PROPOSALS
});
/* Authoring-time refresh (EP_REFRESH_ATLAS_BASELINE=1): a new release always
   moves the derived corpus counts, so rewrite only the derived currentBaseline
   fields in source and continue. The refreshed file is committed with content
   commit A; CI and sealed builds never set the flag, so a stale committed
   baseline still fails closed there. */
if (ATLAS_CURRENT_BASELINE_ERRORS.length && process.env.EP_REFRESH_ATLAS_BASELINE === '1' &&
    ATLAS_CURRENT_BASELINE_ERRORS.every(error => /^currentBaseline\..* is stale/.test(error))) {
  const recorded = ATLAS_ROADMAP.currentBaseline;
  const derived = computeAtlasBaseline(RESEARCH_GRAPH, ATLAS_PROPOSALS,
    (recorded.methodPrevalenceChecks || []).map(item => item.methodId));
  for (const field of ['releaseCount', 'methodCount', 'clusterCount', 'lineageCount', 'acceptedRelationshipCount', 'publishedProposalCount']) recorded[field] = derived[field];
  Object.assign(recorded.relationshipComposition, derived.relationshipComposition);
  derived.methodPrevalenceChecks.forEach((item, index) => { recorded.methodPrevalenceChecks[index].releaseAssignmentCount = item.releaseAssignmentCount; });
  const roadmapFile = path.join(ROOT, 'data', 'ATLAS_ROADMAP.json');
  const onDisk = JSON.parse(fs.readFileSync(roadmapFile, 'utf8'));
  onDisk.currentBaseline = recorded;
  fs.writeFileSync(roadmapFile, JSON.stringify(onDisk, null, 2) + '\n');
  console.log('Atlas roadmap baseline refreshed from the current corpus (commit data/ATLAS_ROADMAP.json with content commit A).');
  ATLAS_CURRENT_BASELINE_ERRORS = validateAtlasRoadmap(ATLAS_ROADMAP, { graph: RESEARCH_GRAPH, proposalRegister: ATLAS_PROPOSALS });
}
if (ATLAS_CURRENT_BASELINE_ERRORS.length) {
  throw new Error(`Evidence Atlas roadmap baseline failed current-corpus validation:\n- ${ATLAS_CURRENT_BASELINE_ERRORS.join('\n- ')}`);
}
if (ATLAS_BASELINE_ONLY) {
  console.log('Atlas roadmap baseline is current (baseline-only mode: no site output written).');
  process.exit(0);
}


/* ---------------------------------------------------------------- bibtex */
function bibtex(p) {
  const key = p.slug.replace(/[^a-z0-9]/g, '') + p.datePublished.slice(0, 4);
  const year = p.datePublished.slice(0, 4);
  return `@misc{${key},
  title        = {${p.title.replace(/[{}]/g, '')}},
  author       = {${p.authors.join(' and ')}},
  year         = {${year}},
  doi          = {${p.doi}},
  url          = {https://doi.org/${p.doi}},
  version      = {${p.version}},
  howpublished = {Zenodo},
  note         = {${releaseStatusText(assuranceState(assuranceOf(p), 'internalReplay'), 'bibtex')} Press page: ${urlOf(p)}}
}
`;
}

/* ------------------------------------------------------------- chrome */
function head({ title, description, canonical, jsonld, metaExtra = '', math = false, extraLinks = '', header = null, stylesheet = CSS_ASSET, robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' }) {
  // Header, current-position marks and breadcrumbs come from tools/site-nav.js,
  // keyed by the page's own path.
  const pagePath = canonical.startsWith(BASE) ? canonical.slice(BASE.length) || '/' : '/';
  // Sharing tags. A page that supplies none of its own gets a card from its title and
  // description, so every page previews sensibly when its link is shared.
  const suffix = ` · ${CONFIG.siteName}`;
  const shareTitle = title.endsWith(suffix) && title.length > suffix.length ? title.slice(0, -suffix.length) : title;
  // A page with no share image of its own shows the site card (assets/og/site.png).
  const ownImage = /property="og:image"/.test(metaExtra);
  const siteCard = `${BASE}/assets/og/site.png`;
  const shareDefaults = [
    ...(/property="og:title"/.test(metaExtra) ? [] : [['property', 'og:type', 'website'], ['property', 'og:site_name', CONFIG.siteName],
      ['property', 'og:title', shareTitle], ['property', 'og:description', description], ['property', 'og:url', canonical]]),
    ...(ownImage ? [] : [['property', 'og:image', siteCard], ['property', 'og:image:width', '1200'], ['property', 'og:image:height', '630'],
      ['property', 'og:image:alt', `${CONFIG.siteName}: books, research and learning`]]),
    ...(/name="twitter:card"/.test(metaExtra) ? [] : [['name', 'twitter:card', 'summary_large_image'],
      ['name', 'twitter:title', shareTitle], ['name', 'twitter:description', description],
      ...(ownImage ? [] : [['name', 'twitter:image', siteCard]])])
  ].map(([attr, key, value]) => `<meta ${attr}="${key}" content="${escAttr(value)}">\n`).join('');
  // A page that asked for the small card because it had no image now has the site card.
  const pageMeta = ownImage ? metaExtra : metaExtra.replace('<meta name="twitter:card" content="summary">',
    `<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="${escAttr(siteCard)}">`);
  return `<!DOCTYPE html>
<html lang="${CONFIG.language}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="${robots}">
<meta http-equiv="Content-Security-Policy" content="${PAGE_CSP}">
<title>${esc(title)}</title>
<meta name="description" content="${escAttr(description)}">
<link rel="canonical" href="${canonical}">
<link rel="alternate" type="application/rss+xml" title="${escAttr(CONFIG.siteName)}" href="${BASE}/feed.xml">
<link rel="alternate" type="application/feed+json" title="${escAttr(CONFIG.siteName)}" href="${BASE}/feed.json">
<link rel="alternate" type="application/rss+xml" title="${escAttr(CONFIG.siteName)} articles" href="${BASE}/articles/feed.xml">
<link rel="alternate" type="application/feed+json" title="${escAttr(CONFIG.siteName)} articles" href="${BASE}/articles/feed.json">
${extraLinks}<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/assets/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/apple-touch-icon.png">
<link rel="stylesheet" href="/assets/${stylesheet}">
${shareDefaults}${pageMeta}${math ? `<link rel="stylesheet" href="/assets/katex/katex.min.css">
<script defer src="/assets/katex/katex.min.js"></script>
<script defer src="/assets/katex/contrib/auto-render.min.js"></script>
<script defer src="/assets/js/math.js?v=${MATH_JS_V}"></script>
` : ''}<script defer src="/assets/js/site.js?v=${JS_V}"></script>
<script type="application/ld+json">
${JSON.stringify(jsonld, null, 1)}
</script>
</head>
<body>
${header ?? SITE_NAV.header(pagePath, { siteName: CONFIG.siteName })}
<main>${SITE_NAV.breadcrumbs(pagePath, title, { siteName: CONFIG.siteName })}`;
}

function siteFoot(stampCommit) { return `</main>
<footer class="site-foot">
  <div class="wrap">
    ${SITE_NAV.footerMap()}
    <p>${esc(CONFIG.siteName)} publishes evidence-attached research releases and a clearly separate collection of essays, commentary and research notes. Each page states its own evidence boundary.</p>
    <p><a href="/support/">Support open knowledge at Evidence Press</a> · <a href="/privacy/">Privacy</a> · <a href="/terms/">Terms</a> · <a href="/feed.xml">RSS</a>.</p>
    <p>Except where a page states otherwise, original site content is dedicated to the public domain under <a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener">CC0 1.0</a>. Machine-readable: <a href="/api/papers.json">papers.json</a> · <a href="/api/math-objects.json">mathematical objects</a> · <a href="/api/claims.json">claims</a> · <a href="/api/assurance-tasks.json">assurance tasks</a> · <a href="/api/citations.json">citation graph</a> · <a href="/api/articles.json">articles.json</a> · <a href="/api/research-graph.json">research graph</a> · <a href="/api/atlas-roadmap.json">Atlas roadmap</a> · <a href="/api/method-registry.json">method registry</a> · <a href="/api/ibe-ledger.json">IBE ledger</a> · <a href="/api/work-ledger.json">work ledger</a> · <a href="/api/research-metrics-policy.json">research metrics</a> · <a href="/api/schema.json">release schema</a> · <a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a> · <a href="/feed.xml">release RSS</a> · <a href="/articles/feed.xml">article RSS</a> · <a href="/sitemap.xml">sitemap</a></p>
    <p class="build-identity">Built by Evidence Press ${esc(BUILD.softwareVersion || 'unversioned')}${stampCommit && BUILD.sourceCommit ? ` · source ${esc(BUILD.sourceCommit)}` : ''}${stampCommit && BUILD.sourceDate ? ` · ${esc(BUILD.sourceDate.slice(0, 10))}` : ''} · metadata schema ${esc(SCHEMA_VERSION)} · <a href="/api/build.json">${stampCommit ? 'build.json' : 'Current site build and source commit'}</a></p>
  </div>
</footer>
</body>
</html>`; }
const foot = siteFoot(true);
// The research version/DOI are on the release; the current deployment identity
// is in build.json. An unrelated site commit must not re-date every paper.
const releaseFoot = siteFoot(false);

/* Copy buttons, audio controls and the release filter are all handled by
   /assets/js/site.js, which is loaded on every page. */

/* ----------------------------------------------------------- JSON-LD */
function websiteNode() {
  return {
    '@type': 'WebSite', '@id': `${BASE}/#website`,
    url: `${BASE}/`, name: CONFIG.siteName, description: CONFIG.description,
    inLanguage: CONFIG.language,
    publisher: {
      '@type': 'Organization', '@id': `${BASE}/#org`, name: CONFIG.publisher, url: `${BASE}/`,
      logo: { '@type': 'ImageObject', url: `${BASE}/assets/icon-512.png`, width: 512, height: 512 },
      ...(CONFIG.sameAs && CONFIG.sameAs.length ? { sameAs: CONFIG.sameAs } : {})
    }
  };
}

function articleJsonld(p) {
  const url = urlOf(p);
  const publicReviews = (p.reviews || []).filter(r => r.status === 'published');
  const graph = [
    websiteNode(),
    {
      '@type': 'ScholarlyArticle', '@id': `${url}#article`,
      headline: p.title, name: p.title, alternativeHeadline: p.shortTitle,
      abstract: p.abstract, description: p.oneLine,
      url, mainEntityOfPage: url,
      ...(p.og ? { image: BASE + p.og, thumbnailUrl: BASE + p.og } : {}),
      datePublished: p.datePublished, dateModified: p.dateModified || p.datePublished,
      version: p.version,
      identifier: [{ '@type': 'PropertyValue', propertyID: 'DOI', value: p.doi }],
      sameAs: [`https://doi.org/${p.doi}`, p.zenodoUrl, p.releaseUrl || p.repoUrl].filter(Boolean),
      author: p.authors.map(authorNode),
      publisher: { '@id': `${BASE}/#org` },
      isPartOf: { '@id': `${BASE}/#website` },
      license: releaseLicense.jsonld(p),
      keywords: p.keywords.join(', '),
      inLanguage: CONFIG.language,
      creativeWorkStatus: releaseStatusText(assuranceState(assuranceOf(p), 'internalReplay'), 'jsonld'),
      ...(p.operatingModel ? {
        additionalProperty: [
          { '@type': 'PropertyValue', propertyID: 'Evidence Press work ID', value: p.operatingModel.workId },
          { '@type': 'PropertyValue', propertyID: 'Evidence Press attempt IDs', value: p.operatingModel.attemptIds.join(', ') },
          { '@type': 'PropertyValue', propertyID: 'Intended acceleration aims', value: p.operatingModel.aims.join(', ') },
          { '@type': 'PropertyValue', propertyID: 'Artifact roles', value: p.operatingModel.artifactRoles.join(', ') },
          { '@type': 'PropertyValue', propertyID: 'Decision object', value: `${p.operatingModel.decisionObject.type}: ${p.operatingModel.decisionObject.description}` },
          { '@type': 'PropertyValue', propertyID: 'Targeted clocks', value: p.operatingModel.bottleneckTargeted.join(', ') },
          ...p.operatingModel.impactClaims.map(claim => ({
            '@type': 'PropertyValue', propertyID: `Impact evidence status: ${claim.aim}`,
            value: `${claim.status}; ${claim.outcome}; ${claim.setting}`
          }))
        ],
        subjectOf: [
          { '@type': 'DataDownload', name: 'Evidence Press method registry', contentUrl: `${BASE}/api/method-registry.json`, encodingFormat: 'application/json' },
          { '@type': 'DataDownload', name: 'Evidence Press IBE ledger', contentUrl: `${BASE}/api/ibe-ledger.json`, encodingFormat: 'application/json' },
          { '@type': 'DataDownload', name: 'Evidence Press work ledger', contentUrl: `${BASE}/api/work-ledger.json`, encodingFormat: 'application/json' },
          { '@type': 'DataDownload', name: 'Evidence Press research metrics policy', contentUrl: `${BASE}/api/research-metrics-policy.json`, encodingFormat: 'application/json' }
        ]
      } : {}),
      about: p.problem ? [{ '@type': 'Thing', name: p.problem.name, ...(p.problem.url ? { sameAs: p.problem.url } : {}) }] : undefined,
      isBasedOn: { '@id': `${url}#code` },
      discussionUrl: p.repoUrl + '/issues',
      encoding: [
        ...(p.pdfUrl ? [{ '@type': 'MediaObject', '@id': `${url}#pdf`, contentUrl: p.pdfUrl, encodingFormat: 'application/pdf', name: `${p.shortTitle} — manuscript PDF` }] : []),
        { '@type': 'MediaObject', contentUrl: `${url}index.md`, encodingFormat: 'text/markdown', name: 'This release as Markdown' },
        { '@type': 'MediaObject', contentUrl: `${url}paper.json`, encodingFormat: 'application/json', name: 'Structured metadata record' }
      ],
      citation: (p.relatedWorks || []).map(w => ({ '@type': 'CreativeWork', name: w.citation, ...(w.url ? { url: w.url } : {}) }))
    },
    {
      '@type': 'SoftwareSourceCode', '@id': `${url}#code`,
      name: `${p.shortTitle} — evidence and replay package`,
      codeRepository: p.repoUrl,
      license: releaseLicense.jsonld(p),
      description: p.evidence,
      ...(p.releaseUrl ? { downloadUrl: p.releaseUrl } : {})
    },
    {
      '@type': 'Dataset', '@id': `${url}#deposit`,
      name: `${p.shortTitle} — archived deposit (Zenodo)`,
      url: p.zenodoUrl,
      identifier: `https://doi.org/${p.doi}`,
      license: releaseLicense.jsonld(p),
      description: `DOI-archived snapshot of the manuscript and evidence package for: ${p.title}`,
      creator: p.authors.map(authorNode),
      includedInDataCatalog: { '@type': 'DataCatalog', name: 'Zenodo', url: 'https://zenodo.org' }
    }
  ];
  if (p.audio) graph.push({
    '@type': 'AudioObject', '@id': `${url}#audio`,
    name: `${p.shortTitle} — audio briefing`,
    contentUrl: BASE + p.audio.url, encodingFormat: 'audio/mpeg',
    contentSize: String(p.audio.bytes),
    description: `Narrated plain-language summary of: ${p.title}`,
    isPartOf: { '@id': `${url}#article` },
    license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  });
  for (const m of p.media || []) {
    if (m.superseded) continue;
    const yt = m.type === 'video' ? youtubeId(m.url) : null;
    graph.push({
      '@type': m.type === 'video' ? 'VideoObject' : 'AudioObject',
      name: m.name, description: m.description || undefined,
      ...(yt ? { url: m.url, embedUrl: `https://www.youtube-nocookie.com/embed/${yt}` } : { contentUrl: m.url }),
      // Google requires thumbnailUrl and uploadDate on a VideoObject; without
      // them the item is reported invalid in Search Console's Videos report.
      ...(m.type === 'video' ? {
        thumbnailUrl: yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : (p.og ? BASE + p.og : undefined),
        uploadDate: p.datePublished
      } : {}),
      isPartOf: { '@id': `${url}#article` }
    });
  }
  for (const r of publicReviews) {
    const reviewUrl = r.publication && r.publication.publicUrl
      ? r.publication.publicUrl
      : `${url}reviews/${r.reviewId}/`;
    graph.push({
      '@type': 'Review', '@id': `${url}#${r.reviewId}`,
      name: r.assessment && r.assessment.title ? r.assessment.title : r.reviewId,
      url: reviewUrl.startsWith('http') ? reviewUrl : `${BASE}${reviewUrl}`,
      datePublished: r.assessment && r.assessment.date,
      reviewBody: r.publication && r.publication.publicSummary,
      additionalProperty: r.assessment && r.assessment.recommendation ? [{
        '@type': 'PropertyValue', propertyID: 'recommendation', value: r.assessment.recommendation
      }] : undefined,
      author: { '@type': 'Person', name: (r.reviewer && r.reviewer.name) || 'Reviewer identity withheld' },
      itemReviewed: { '@id': `${url}#article` }
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph.map(n => JSON.parse(JSON.stringify(n))) };
}

/* content-hashes for cache-busting static asset links */
const assetV = file => fileVersion(path.join(ROOT, 'assets', file));
const CSS_V = assetV('style.css');
const CSS_ASSET = `style-${CSS_V}.css`;
const PRODUCTIVITY_CSS_ASSET = `productivity/banner-${assetV('productivity/banner.css')}.css`;
const HOME_CSS_ASSET = `home-${assetV('home.css')}.css`;
const JS_V = assetV('js/site.js');
const MATH_JS_V = assetV('js/math.js');
const ATLAS_CSS_V = assetV('atlas.css');
const ATLAS_CSS_ASSET = `atlas-${ATLAS_CSS_V}.css`;
const ATLAS_JS_V = assetV('js/atlas.js');

/* YouTube URL -> video id (watch, youtu.be, embed, shorts, live) */
function youtubeId(u) {
  const m = String(u || '').match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  return m ? m[1] : null;
}

/* A YouTube film starts as a still image served from this site (owner
   decision, 24 December 2026). assets/js/site.js swaps in the player when a
   reader presses play, so no page contacts YouTube before then. Without
   JavaScript the still is an ordinary link to the film. */
function videoPlayer(id, title, still) {
  if (!id) throw new Error(`no YouTube id for video: ${title}`);
  return `<div class="video-embed"><a class="video-load" href="https://www.youtube.com/watch?v=${id}" rel="noopener" data-video="${id}" data-title="${escAttr(title)}" aria-label="Play video: ${escAttr(title)}"><img src="${escAttr(still)}" alt="" width="1200" height="630" loading="lazy" decoding="async"><span class="video-play" aria-hidden="true">▶ Play video</span></a></div>`;
}

function sameAssetPath(left, right) {
  try {
    const a = new URL(left, BASE);
    const b = new URL(right, BASE);
    return a.origin === b.origin && a.pathname === b.pathname;
  } catch {
    return false;
  }
}

function citationMeta(p) {
  const lines = [
    ['citation_title', p.title],
    ...indexingAuthors(p).map(a => ['citation_author', a]),
    ['citation_publication_date', p.datePublished.replace(/-/g, '/')],
    ['citation_online_date', p.datePublished.replace(/-/g, '/')],
    ['citation_doi', p.doi],
    ...(p.pdfUrl ? [['citation_pdf_url', sitePdfUrl(p) || p.pdfUrl]] : []),
    ['citation_abstract_html_url', urlOf(p)],
    ['citation_technical_report_institution', CONFIG.publisher],
    ['citation_language', 'en'],
    ...(p.relatedWorks || []).map(work => [
      'citation_reference',
      `${work.citation}${doiOfRelatedWork(work) ? ` DOI: ${doiOfRelatedWork(work)}` : ''}`
    ]),
    ['DC.title', p.title],
    ['DC.identifier', `https://doi.org/${p.doi}`],
    ['DC.date', p.datePublished],
    ['DC.language', 'en'],
    ['DC.rights', releaseLicense.textId(p)],
    ['og:type', 'article'],
    ['og:site_name', CONFIG.siteName],
    ['og:title', p.title],
    ['og:description', p.oneLine],
    ['og:url', urlOf(p)],
    ...(p.og ? [['og:image', BASE + p.og], ['og:image:width', '1200'], ['og:image:height', '630']] : []),
    ['article:published_time', iso(p.datePublished)],
    ['twitter:card', p.og ? 'summary_large_image' : 'summary'],
    ['twitter:title', p.title],
    ['twitter:description', p.oneLine],
    ...(p.og ? [['twitter:image', BASE + p.og]] : []),
    ['keywords', p.keywords.join(', ')]
  ];
  return lines.map(([k, v]) =>
    k.startsWith('og:') || k.startsWith('article:')
      ? `<meta property="${k}" content="${escAttr(v)}">`
      : `<meta name="${k}" content="${escAttr(v)}">`).join('\n') + '\n';
}

function doiOfRelatedWork(work) {
  const raw = String((work && work.url) || '').trim();
  const doiMatch = raw.match(/^https:\/\/doi\.org\/(10\.\d{4,9}\/\S+)$/i);
  if (doiMatch) return decodeURIComponent(doiMatch[1]).replace(/[).,;]+$/, '');
  const arxivMatch = raw.match(/^https:\/\/arxiv\.org\/abs\/(\d{4}\.\d{4,5})(?:v\d+)?\/?$/i);
  return arxivMatch ? `10.48550/arXiv.${arxivMatch[1]}` : null;
}

function normalizedRelatedWorks(p) {
  return (p.relatedWorks || []).map(work => ({
    citation: work.citation,
    ...(work.url ? { url: work.url } : {}),
    doi: doiOfRelatedWork(work)
  }));
}

function mathObjectsHtml(p) {
  const objects = p.mathObjects || [];
  if (!objects.length) return '';
  const items = objects.map(object => `<article class="math-object" id="math-object-${escAttr(object.id)}">
      <h3>${esc(object.label)}</h3>
      <dl>
        <dt>Exact searchable text</dt><dd><code>${esc(object.plainText)}</code></dd>
        ${object.latex ? `<dt>LaTeX</dt><dd><code>${esc(object.latex)}</code></dd>` : ''}
        ${object.sequenceTerms && object.sequenceTerms.length ? `<dt>Initial terms</dt><dd><code>${esc(object.sequenceTerms.join(', '))}</code></dd>` : ''}
        ${object.oeisId ? `<dt>OEIS</dt><dd><a href="https://oeis.org/${escAttr(object.oeisId)}" rel="noopener">${esc(object.oeisId)}</a></dd>` : ''}
        <dt>Object type</dt><dd>${esc(object.kind)}</dd>
        <dt>Relation to release</dt><dd>${esc(object.status)}</dd>
        <dt>Scope</dt><dd>${esc(object.scope)}</dd>
      </dl>
    </article>`).join('\n');
  return `<section class="mathematical-objects" aria-labelledby="searchable-mathematical-objects">
      <h2 id="searchable-mathematical-objects">Searchable mathematical objects</h2>
      <p class="note">Exact text is provided alongside typeset mathematics so people and automated research tools can find and compare the objects without inferring a stronger assurance state.</p>
      ${items}
    </section>`;
}

function mathObjectsMarkdown(p) {
  const objects = p.mathObjects || [];
  if (!objects.length) return '';
  return `## Searchable mathematical objects\n\n${objects.map(object => [
    `### ${object.label}`,
    `- Exact searchable text: \`${object.plainText}\``,
    ...(object.latex ? [`- LaTeX: \`${object.latex}\``] : []),
    ...(object.sequenceTerms && object.sequenceTerms.length ? [`- Initial terms: \`${object.sequenceTerms.join(', ')}\``] : []),
    ...(object.oeisId ? [`- OEIS: https://oeis.org/${object.oeisId}`] : []),
    `- Object type: ${object.kind}`,
    `- Relation to release: ${object.status}`,
    `- Scope: ${object.scope}`
  ].join('\n')).join('\n\n')}\n\n`;
}

/* Signposting (FAIR) link relations */
function signposting(p) {
  const url = urlOf(p);
  return [
    `<link rel="linkset" type="application/linkset+json" href="${url}linkset.json">`,
    `<link rel="cite-as" href="https://doi.org/${p.doi}">`,
    `<link rel="describedby" type="application/json" href="${url}paper.json">`,
    `<link rel="describedby" type="application/x-bibtex" href="${url}cite.bib">`,
    ...(p.pdfUrl ? [`<link rel="item" type="application/pdf" href="${escAttr(p.pdfUrl)}">`] : []),
    `<link rel="alternate" type="text/markdown" href="${url}index.md">`,
    `<link rel="license" href="${p.licenseScope ? `${url}paper.json` : 'https://creativecommons.org/publicdomain/zero/1.0/'}">`
  ].join('\n') + '\n';
}

/* Reader-value correction (23 September 2026): a release shows either its authored next-work section or the
   generated "Open directions" list, never both. openProblems always remain in paper.json for agents. */
const AUTHORED_NEXT_WORK = /^##[ \t]+(?:[^\n]*\bnext\b[^\n]*|what would (?:most )?improve[^\n]*|[^\n]*\bremains? open\b[^\n]*|executable remaining gates)[ \t]*$/im;
function hasAuthoredNextWork(p) { return AUTHORED_NEXT_WORK.test(p.body || ''); }

function supportInvitation() {
  return `<aside class="support-invitation" aria-label="Support open knowledge">
    <p class="support-invitation-title">Knowledge travels further when everyone can use it.</p>
    <p>Help keep research, evidence and explanations freely available.</p>
    <a class="support-invitation-link" href="/support/">Keep knowledge open</a>
  </aside>`;
}

/* Process metadata (operating model, research metrics) is machine-only: it
   ships in paper.json and the API ledgers, never in release HTML or Markdown
   (reader-value correction, 23 September 2026). */
/* --------------------------------------------------------- paper pages */
function paperPage(p, api = paperApi(p)) {
  const url = urlOf(p);
  const publicReviews = (p.reviews || []).filter(r => r.status === 'published');
  const reviews = publicReviews.map(r => {
    const a = r.assessment || {};
    const summary = r.publication && r.publication.publicSummary;
    const href = r.publication && r.publication.publicUrl;
    return `<article class="review-card"><h3>${esc(a.title || r.reviewId)}</h3>
      <p class="review-meta">${esc(r.reviewClass || 'review')} · ${esc(a.date || 'undated')}${a.recommendation ? ` · recommendation: <strong>${esc(a.recommendation)}</strong>` : ''}${typeof a.confidence === 'number' ? ` · confidence: ${esc(String(a.confidence))}` : ''}</p>
      ${summary ? `<p>${inline(summary)}</p>` : ''}
      ${href ? `<p><a href="${escAttr(href)}" rel="noopener">Read the structured review</a></p>` : ''}
    </article>`;
  }).join('\n');
  const related = (p.relatedWorks || []).map(w =>
    `<li>${w.url ? `<a href="${escAttr(w.url)}" rel="noopener">${esc(w.citation)}</a>` : esc(w.citation)}</li>`).join('');
  const open = hasAuthoredNextWork(p) ? '' : (p.openProblems || []).map(o => `<li>${inline(o)}</li>`).join('');
  const media = (p.media || []).map(m => {
    if (m.superseded) {
      const note = `<p class="media-note"><strong>Superseded briefing:</strong> <a href="${escAttr(m.url)}" rel="noopener">${esc(m.name)}</a>. ${inline(m.description || 'Retained as part of the correction history; do not use as the current summary.')}</p>`;
      const yt = m.type === 'video' && youtubeId(m.url);
      if (yt) {
        return `${note}<figure class="media superseded-media">${videoPlayer(yt, `Superseded historical briefing: ${m.name}`, `/assets/og/${p.slug}.png`)}<figcaption>Historical predecessor briefing · <a href="${escAttr(m.url)}" rel="noopener">Watch on YouTube</a> · not the current release summary</figcaption></figure>`;
      }
      return note;
    }
    const duplicateHeaderAudio = m.type === 'audio' && p.audio && p.audio.url &&
      sameAssetPath(m.url, p.audio.url);
    if (duplicateHeaderAudio) {
      return `<p class="media-note">The audio briefing is provided in the header above. <a href="${escAttr(p.audio.url)}" rel="noopener">Download the MP3 briefing</a>${m.transcriptUrl ? ` · <a href="${escAttr(m.transcriptUrl)}" rel="noopener">read the transcript</a>` : ''}.</p>`;
    }
    if (m.type === 'video') {
      const yt = youtubeId(m.url);
      if (yt) return `<figure class="media">${videoPlayer(yt, m.name, `/assets/og/${p.slug}.png`)}<figcaption>${esc(m.name)} · <a href="${escAttr(m.url)}" rel="noopener">Watch on YouTube</a></figcaption></figure>`;
      return `<figure class="media"><video controls preload="metadata" src="${escAttr(m.url)}"></video><figcaption>${esc(m.name)}</figcaption></figure>`;
    }
    return `<figure class="media"><audio controls preload="metadata" src="${escAttr(m.url)}"></audio><figcaption>${esc(m.name)}</figcaption></figure>`;
  }).join('\n');
  const ytVideo = (p.media || []).find(m => !m.superseded && m.type === 'video' && youtubeId(m.url));

  const html = `${head({
    title: `${p.shortTitle} · ${CONFIG.siteName}`,
    description: p.oneLine,
    canonical: url,
    jsonld: articleJsonld(p),
    metaExtra: citationMeta(p),
    math: !!p.math,
    extraLinks: signposting(p)
  })}
<article class="release">
  <div class="wrap">
    ${p.art ? `<div class="cover"><img src="${p.art}" alt="" loading="eager"></div>` : ''}
    <p class="kicker">Press release · ${niceDate(p.datePublished)} · version ${esc(p.version.split(' ')[0])}</p>
    <h1>${esc(p.title)}</h1>
    <p class="standfirst">${inline(p.oneLine)}</p>
    ${p.audio || ytVideo ? `<div class="briefings">
    ${p.audio ? `<div class="listen">
      <button class="play" aria-label="Play audio briefing" data-audio="briefing-audio">▶</button>
      <div class="listen-meta"><strong>Listen to this briefing</strong><span>Narrated summary · ${esc(p.audioVoiceLabel || 'AI-generated voice')} · MP3 · <a href="${p.audio.url}" download>download</a></span>
      <audio id="briefing-audio" preload="metadata" src="${p.audio.url}"></audio></div>
    </div>` : ''}
    ${ytVideo ? `<div class="listen watch">
      <a class="play" href="${escAttr(ytVideo.url)}" rel="noopener" aria-label="Watch the video briefing">▶</a>
      <div class="listen-meta"><strong>Watch this briefing</strong><span>Video summary · YouTube · <a href="${escAttr(ytVideo.url)}" rel="noopener">watch</a> · <a href="#media">play on this page</a></span></div>
    </div>` : ''}
    </div>` : ''}

    <div class="release-grid">
      <div class="body">
${markdown(p.body)}
        ${mathObjectsHtml(p)}
${media ? `<section class="media-section"><h2 id="media">Media</h2>${media}</section>` : ''}
        ${open ? `<section class="followups"><h2 id="open-directions">Open directions for follow-up research</h2>
        <p class="note">Also available in <a href="${url}paper.json">machine-readable form</a> for research agents and follow-up projects.</p>
        <ol>${open}</ol></section>` : ''}

        <section class="verify"><h2 id="verification-status">Verification status</h2>
        <p>${inline(p.statusDetail)}</p></section>

        ${supportInvitation()}

        ${reviews ? `<section class="reviews"><h2 id="reviews">Reviews and assessments</h2>${reviews}</section>` : ''}

        ${related ? `<section class="related" aria-labelledby="references"><h2 id="references">References</h2><ol>${related}</ol></section>` : ''}

        <section class="cite"><h2 id="cite">Cite</h2>
          <div class="cite-card">
            <div class="cite-row"><span id="cite-apa">${esc(p.citeText)}</span><button class="copy" data-copy="cite-apa">Copy</button></div>
            <details><summary>BibTeX</summary>
              <div class="cite-row"><pre class="bib" id="cite-bib" tabindex="0">${esc(bibtex(p).trim())}</pre><button class="copy" data-copy="cite-bib">Copy</button></div>
            </details>
            <p class="note">Also: <a href="${url}cite.bib">cite.bib</a> · <a href="${url}paper.json">paper.json</a> · <a href="${url}index.md">this page as Markdown</a></p>
          </div>
        </section>

        ${correctionsHtml(p)}
      </div>

      <aside class="factbox" aria-label="Key facts and downloads">
        ${p.pdfUrl ? `<a class="btn-pdf" href="${escAttr(p.pdfUrl)}" rel="noopener">Read the paper (PDF)</a>` : ''}
        ${p.altPdfUrl && p.altPdfLabel ? `<a class="btn-pdf" href="${escAttr(p.altPdfUrl)}" rel="noopener">${esc(p.altPdfLabel)}</a>` : ''}
        <dl>
          <dt>DOI</dt><dd><a href="https://doi.org/${escAttr(p.doi)}" rel="noopener">${esc(p.doi)}</a></dd>
          <dt>Archive</dt><dd><a href="${escAttr(p.zenodoUrl)}" rel="noopener">Zenodo deposit</a></dd>
          <dt>Code &amp; evidence</dt><dd><a href="${escAttr(p.repoUrl)}" rel="noopener">GitHub repository</a>${p.releaseUrl ? ` · <a href="${escAttr(p.releaseUrl)}" rel="noopener">release</a>` : ''}</dd>
          ${p.problem ? `<dt>Problem</dt><dd>${p.problem.url ? `<a href="${escAttr(p.problem.url)}" rel="noopener">${esc(p.problem.name)}</a>` : esc(p.problem.name)}</dd>` : ''}
          <dt>Version</dt><dd>${esc(p.version)}</dd>
          <dt>Licence</dt><dd>${releaseLicense.html(p, esc)}</dd>
          <dt>Status</dt><dd>${releaseStatusText(assuranceState(assuranceOf(p), 'internalReplay'), 'html')}</dd>
          <dt>Machine-readable</dt><dd><a href="${url}paper.json">JSON</a> · <a href="${url}index.md">Markdown</a> · <a href="${url}cite.bib">BibTeX</a></dd>
        </dl>
      </aside>
    </div>
  </div>
</article>
${releaseFoot}`;
  write(`releases/${p.slug}/index.html`, html);
  write(`releases/${p.slug}/paper.json`, JSON.stringify(api, null, 2));
  write(`releases/${p.slug}/cite.bib`, bibtex(p));
  write(`releases/${p.slug}/index.md`, releaseMarkdown(p));
  write(`releases/${p.slug}/ro-crate-metadata.json`, JSON.stringify(roCrate(p, api), null, 2) + '\n');
  write(`releases/${p.slug}/linkset.json`, JSON.stringify(linkset(p, api), null, 2) + '\n');
}

function releaseMarkdown(p) {
  return `---
title: "${p.title.replace(/"/g, '\\"')}"
date: ${p.datePublished}
version: "${p.version}"
doi: ${p.doi}
pdf: ${p.pdfUrl || ''}
repository: ${p.repoUrl}
archive: ${p.zenodoUrl}
${releaseLicense.yaml(p)}
status: ${releaseStatusText(assuranceState(assuranceOf(p), 'internalReplay'))}
---

# ${p.title}

${p.body}

${mathObjectsMarkdown(p)}

${!hasAuthoredNextWork(p) && (p.openProblems || []).length ? `## Open directions for follow-up research

${p.openProblems.map(o => `- ${o}`).join('\n')}

` : ''}## Verification status

${p.statusDetail}

## References

${(p.relatedWorks || []).map((w, index) => `${index + 1}. ${w.citation}${w.url ? ` <${w.url}>` : ''}`).join('\n')}
`;
}

function claimAssuranceOf(p) {
  const claim = CLAIM_ASSURANCE.claims.find(item => item.release.slug === p.slug);
  if (!claim) return null;
  const tasks = CLAIM_ASSURANCE.tasks.filter(task => task.claimId === claim.claimId);
  const taskByKey = new Map(tasks.map(task => [task.taskKey, task]));
  const openProblemTasks = ((p.claimAssurance || {}).openProblemBindings || []).map(binding => ({
    openProblemIndex: binding.openProblemIndex,
    taskIds: binding.taskKeys.map(key => taskByKey.get(key).taskId)
  }));
  return {
    claimId: claim.claimId,
    claimKey: claim.claimKey,
    claimVersion: claim.claimVersion,
    statementFingerprint: claim.statementFingerprint,
    apiUrl: `${BASE}/api/claims/${claim.claimKey}.json`,
    eventsUrl: `${BASE}/api/claims/${claim.claimKey}/events.jsonl`,
    taskIds: tasks.map(task => task.taskId),
    openProblemTasks,
    claimCeiling: CLAIM_ASSURANCE.claimCeiling
  };
}

function researchMetricsForPaper(p) {
  if (!p.operatingModel) return null;
  return {
    schemaVersion: OPERATING_ARTIFACTS.metricsPolicy.schemaVersion,
    policyUrl: `${BASE}/api/research-metrics-policy.json`,
    outcomePolicyUrl: `${BASE}/api/v2/research-metrics-policy.json`,
    workLedgerUrl: `${BASE}/api/work-ledger.json`,
    claimCeiling: OPERATING_ARTIFACTS.metricsPolicy.claimCeiling,
    attempts: p.operatingModel.attemptIds.map(attemptId => {
      const attempt = WORK_ATTEMPT_BY_ID.get(attemptId);
      if (!attempt) return { attemptId, status: 'unresolved', resultClass: null, metrics: null, missingnessReason: 'The linked attempt did not resolve; the build validator should reject this release.' };
      return {
        attemptId,
        status: attempt.status,
        resultClass: attempt.resultClass,
        metrics: attempt.metrics || null,
        missingnessReason: attempt.metrics ? null : 'Research metrics were not recorded under the prospective policy effective 28 August 2026; historical unknowns were not reconstructed.'
      };
    })
  };
}

function paperApi(p) {
  const publicReviews = (p.reviews || []).filter(r => r.status === 'published');
  const assurance = assuranceOf(p);
  return {
    schemaVersion: SCHEMA_VERSION,
    slug: p.slug, title: p.title, shortTitle: p.shortTitle,
    url: urlOf(p), oneLine: p.oneLine, abstract: p.abstract,
    datePublished: p.datePublished, dateModified: p.dateModified || p.datePublished,
    version: p.version, doi: p.doi, doiUrl: `https://doi.org/${p.doi}`,
    conceptDoi: p.conceptDoi || null,
    pdfUrl: p.pdfUrl || null, altPdfUrl: p.altPdfUrl || null,
    altPdfLabel: p.altPdfLabel || null,
    zenodoUrl: p.zenodoUrl, repoUrl: p.repoUrl, releaseUrl: p.releaseUrl || null,
    markdownUrl: `${urlOf(p)}index.md`, bibtexUrl: `${urlOf(p)}cite.bib`,
    audioUrl: p.audio ? BASE + p.audio.url : null,
    imageUrl: p.og ? BASE + p.og : null,
    coverArtUrl: p.art ? BASE + p.art : null,
    media: withBriefingAudio(p.media, p.audio ? BASE + p.audio.url : null,
      fs.existsSync(path.join(ROOT, 'assets', 'audio', p.slug + '.txt'))
        ? `${BASE}/assets/audio/${p.slug}.txt` : null),
    authors: p.authors, ...releaseLicense.fields(p),
    status: p.status || 'unrefereed-candidate',
    /* Derived from the assurance matrix, never asserted separately, so the
       coarse booleans and the scoped matrix cannot drift apart. A dimension
       counts as satisfied only when it fully passed. */
    verification: {
      peerReviewed: assuranceState(assurance, 'editorialPeerReview') === 'passed',
      independentlyReproduced: assuranceState(assurance, 'independentReimplementation') === 'passed'
        || assuranceState(assurance, 'independentRerun') === 'passed',
      formallyVerified: assuranceState(assurance, 'formalVerification') === 'passed',
      internallyReplayed: assuranceState(assurance, 'internalReplay') === 'passed',
      detail: p.statusDetail
    },
    assurance,
    provenance: p.provenance || {
      aiGenerated: true,
      aiAssisted: true,
      generatedBy: p.authors,
      humanRole: 'problem selection, mediation, and publication management',
      disclosure: 'The mathematics/research in this release was generated by AI systems as credited; see the Zenodo record for full attribution.'
    },
    attributionBoundary: p.attributionBoundary || null,
    problem: p.problem || null,
    orderedProductAverage: p.orderedProductAverage || null,
    corrections: p.corrections || [],
    publicCorrections: publicCorrectionsOf(p),
    publicCorrectionIndexes: p.publicCorrectionIndexes == null ? null : p.publicCorrectionIndexes,
    pageStructureVersion: p.pageStructureVersion,
    pageStructureVariant: p.pageStructureVariant,
    pageStructureWaivers: p.pageStructureWaivers,
    recordMaturity: p.recordMaturity,
    metadataProvenance: p.metadataProvenance,
    grandfatheredAtSchemaVersion: p.grandfatheredAtSchemaVersion,
    keywords: p.keywords,
    keyResults: p.keyResults || [],
    reviews: publicReviews,
    evidencePackage: p.evidence,
    openProblems: p.openProblems || [],
    mathObjects: p.mathObjects || [],
    relatedWorks: normalizedRelatedWorks(p),
    claimAssurance: claimAssuranceOf(p),
    ...(p.operatingModel ? { operatingModel: p.operatingModel, researchMetrics: researchMetricsForPaper(p) } : {})
  };
}

/* --------------------------------------------------------------- index */
function homePage() {
  const description = 'Books from Evidence Press, original research with its evidence attached, university teaching collections and practical guides.';
  const cards = ['connected-history', 'why-minds-break', 'think-again'].map(slug => {
    const book = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', slug + '.json'), 'utf8'));
    const { category, summary, companion } = book.homepage;
    const order = ['Paperback', 'Kindle', 'Hardback'];
    const editions = book.editions.filter(e => e.url).sort((a, b) => order.indexOf(a.format) - order.indexOf(b.format));
    const buy = editions.map(e => `<a href="${escAttr(e.url)}" rel="sponsored noopener" aria-label="${escAttr(book.title + ' — ' + e.format + ' on Amazon')}">${esc(e.format)}</a>`).join(' ');
    return `<article class="book ${slug}">
      <a class="stage" href="/${slug}/" aria-label="About ${escAttr(book.title)}"><span class="volume"><img src="${escAttr(book.cover.jpg)}" alt="" width="${book.cover.width}" height="${book.cover.height}"></span></a>
      <div class="bookbody"><span class="category">${esc(category)}</span><h2><a href="/${slug}/">${esc(book.title)}</a></h2><p>${esc(summary)}</p></div>
      <div class="actions"><span class="buylabel">Buy on Amazon <small>Ad</small></span><div class="editions">${buy}</div><a class="companion" href="/${slug}/">${esc(companion)}</a></div>
    </article>`;
  });
  const header = `<a class="skip" href="#books">Skip to books</a><header id="top"><div class="wrap bar">
    <a class="brand" href="/"><span class="mark" aria-hidden="true">E</span>Evidence Press</a>
    <nav aria-label="Page navigation"><a href="#books">Books</a><a href="#directory">Explore the press</a><a href="/support/">Support <span aria-hidden="true">↗</span></a></nav>
  </div></header>`;
  const directory = fs.readFileSync(path.join(ROOT, 'pages', 'home-directory.html'), 'utf8');
  const title = 'Evidence Press · Books, research and learning';
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'WebPage', '@id': `${BASE}/#home`, url: `${BASE}/`, name: title, description, isPartOf: { '@id': `${BASE}/#website` }
  }] };
  write('index.html', `${head({ title, description, canonical: BASE + '/', jsonld, header, stylesheet: HOME_CSS_ASSET })}
<section id="books" class="wrap">
  <div class="sectionhead"><h1>Our books</h1><p>As an Amazon Associate, Evidence Press earns from qualifying purchases.</p></div>
  <div class="shelf">${cards.join('\n')}</div>
</section>
<section class="directory" id="directory"><div class="wrap"><h2>Explore the press</h2><div class="groups">${directory}</div></div></section>
</main><footer><div class="wrap foot"><a class="brand" href="#top">Evidence Press</a>
  <nav aria-label="Site information"><a href="/privacy/">Privacy</a><a href="/terms/">Terms</a><a href="/feed.xml">Research RSS</a><a href="/articles/feed.xml">Article RSS</a><a href="/sitemap.xml">Sitemap</a></nav>
</div></footer></body></html>`);
}

function releaseCataloguePage() {
  const cards = papers.map(p => `
  <article class="card" data-keywords="${escAttr(p.keywords.join(' ').toLowerCase())}">
    ${p.art ? `<a class="card-art" href="/releases/${p.slug}/" tabindex="-1" aria-hidden="true"><img src="${p.art}" alt="" loading="lazy"></a>` : ''}
    <div class="card-inner">
      <p class="card-date">${niceDate(p.datePublished)}</p>
      <h2><a href="/releases/${p.slug}/">${esc(p.shortTitle)}</a></h2>
      <p>${inline(p.oneLine)}</p>
      <p class="card-assurance">${esc(assuranceSummary(p))}</p>
      <p class="card-links">
        <a href="/releases/${p.slug}/">Release</a>
        ${p.pdfUrl ? `<a href="${escAttr(p.pdfUrl)}" rel="noopener">PDF</a>` : ''}
        <a href="https://doi.org/${escAttr(p.doi)}" rel="noopener">DOI</a>
        <a href="${escAttr(p.repoUrl)}" rel="noopener">Code</a>
        ${p.audio ? `<span class="has-audio" title="Audio briefing available">♪ audio</span>` : ''}
        ${(p.media || []).some(m => m.type === 'video') ? `<span class="has-audio" title="Video briefing available">▸ video</span>` : ''}
      </p>
    </div>
  </article>`).join('\n');

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      websiteNode(),
      {
        '@type': 'CollectionPage', '@id': `${BASE}/releases/#index`,
        url: `${BASE}/releases/`, name: `${CONFIG.siteName} — releases`,
        isPartOf: { '@id': `${BASE}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: papers.map((p, i) => ({
            '@type': 'ListItem', position: i + 1, url: urlOf(p), name: p.title
          }))
        }
      }
    ]
  };

  const heroArt = `<svg viewBox="0 0 1200 260" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0d3330"/><stop offset="1" stop-color="#134e4a"/></linearGradient></defs>
<rect width="1200" height="260" fill="url(#hg)"/>
${Array.from({ length: 9 }, (_, k) => {
    let d = `M -20 ${40 + k * 28}`;
    for (let x = 0; x <= 1220; x += 40) d += ` Q ${x + 20} ${40 + k * 28 + (k % 2 ? 18 : -18)} ${x + 40} ${40 + k * 28}`;
    return `<path d="${d}" fill="none" stroke="#2dd4bf" stroke-width="1" opacity="${(0.05 + k * 0.02).toFixed(2)}"/>`;
  }).join('')}
</svg>`;

  const html = `${head({
    title: `All releases · ${CONFIG.siteName}`,
    description: CONFIG.description, canonical: `${BASE}/releases/`, jsonld,
    extraLinks: `<link rel="alternate" type="text/markdown" href="${BASE}/llms.txt">\n`
  })}
<section class="hero">
  <div class="hero-art">${heroArt}</div>
  <div class="wrap hero-inner">
    <h1>All releases</h1>
    <p class="standfirst">${esc(CONFIG.tagline)}. Each release explains one paper twice — once for curious readers, once for specialists — with the paper, code, data, and checks one click away.</p>
  </div>
</section>
<section class="wrap" aria-label="Releases">
  <div class="listhead">
    <input id="filter" class="catalogue-filter" data-card-selector=".card" data-noun="release" type="search" placeholder="Filter by topic — e.g. Ramsey, SAT, affine, reshuffling" aria-label="Filter releases">
    <p class="listhead-note">What could each release be used for in practice? See <a href="/applications/">Applications</a>, a plain-English note per release.</p>
  </div>
  <div class="cards">${cards}</div>
</section>
${foot}`;
  write('releases/index.html', html);
}

/* --------------------------------------------------------- group hubs */
/* /research/, /learn/ and /practice/ list their sections from tools/site-nav.js,
   so a section added to the navigation appears on its hub automatically. */
function hubPages() {
  const me = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'minds-explored', 'manifest.json'), 'utf8'));
  const science = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'science-explored', 'manifest.json'), 'utf8'));
  const thousands = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  const plural = (n, noun) => `${thousands(n)} ${noun}${n === 1 ? '' : 's'}`;
  const counts = {
    '/releases/': plural(papers.length, 'release'),
    '/articles/': plural(articles.length, 'article'),
    '/science-explored/': `${thousands(science.cataloguedVideos)} catalogued videos · ${science.counts.completedGuides} topic guides · ${science.counts.completedPaths} learning paths`,
    '/minds-explored/': `${thousands(me.cataloguedVideos)} catalogued videos · ${me.counts.completedGuides} topic guides · ${me.counts.completedPaths} learning paths`
  };
  for (const group of SITE_NAV.GROUPS.filter(g => g.hub)) {
    const url = `${BASE}${group.href}`;
    const name = group.label;
    const description = group.standfirst;
    const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
      '@type': 'CollectionPage', '@id': `${url}#page`, url, name, description,
      inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` },
      license: 'https://creativecommons.org/publicdomain/zero/1.0/',
      hasPart: group.sections.map(s => ({ '@type': 'WebPage', url: `${BASE}${s.href}`, name: s.title || s.label }))
    }] };
    const cardsHtml = group.sections.map(s => `
    <a class="programme-card hub-card" href="${s.href}">
      ${counts[s.href] ? `<p class="card-date">${esc(counts[s.href])}</p>` : ''}
      <h2>${esc(s.title || s.label)}</h2>
      <p>${esc(s.detail)}</p>
    </a>`).join('');
    const html = `${head({
      title: `${name} · ${CONFIG.siteName}`, description, canonical: url, jsonld,
      metaExtra: [['og:type', 'website'], ['og:site_name', CONFIG.siteName], ['og:title', name], ['og:description', description], ['og:url', url]]
        .map(([k, v]) => `<meta property="${k}" content="${escAttr(v)}">`).join('\n') + '\n',
      extraLinks: `<link rel="alternate" type="text/markdown" href="${url}index.md">\n<link rel="license" href="https://creativecommons.org/publicdomain/zero/1.0/">\n`
    })}
<article class="hub"><div class="wrap">
  <p class="kicker">${esc(CONFIG.siteName)}</p>
  <h1>${esc(name)}</h1>
  <p class="standfirst">${esc(description)}</p>
  <div class="hub-cards">${cardsHtml}
  </div>
</div></article>
${foot}`;
    write(`${group.href.slice(1)}index.html`, html);
    write(`${group.href.slice(1)}index.md`, `---\ntitle: "${name}"\nurl: ${url}\nlicense: CC0-1.0\n---\n\n# ${name}\n\n${description}\n\n${
      group.sections.map(s => `- [${s.title || s.label}](${BASE}${s.href}): ${s.detail}`).join('\n')}\n`);
  }
}

/* ------------------------------------------------------------ articles */
/* Articles are a communication layer. Their records intentionally omit DOI,
   replay and release-assurance fields so agents cannot confuse exposition
   with an Evidence Press evidence package. */
function articleRecord(article) {
  const url = articleUrl(article);
  return {
    schemaVersion: ARTICLE_SCHEMA_VERSION,
    slug: article.slug,
    title: article.title,
    url,
    standfirst: article.standfirst,
    summary: article.summary,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    articleClass: article.articleClass,
    status: article.status,
    // The public v1 schema requires a non-empty string here.
    byline: article.byline || 'No byline',
    ...(article.bylineType ? { bylineType: article.bylineType } : {}),
    ...(article.banner ? { banner: { ...article.banner } } : {}),
    ...(article.audio ? { audio: { ...article.audio } } : {}),
    ...(article.video ? { video: { ...article.video } } : {}),
    topics: article.topics,
    readingMinutes: article.readingMinutes,
    wordCount: article.wordCount,
    newResearchClaims: article.newResearchClaims,
    claimBoundary: article.claimBoundary,
    sources: article.sources,
    relatedReleases: article.relatedReleases || [],
    relatedArticles: article.relatedArticles || [],
    corrections: article.corrections || [],
    license: article.license,
    markdownUrl: `${url}index.md`,
    sourceUrl: githubPath('blob', article.sourcePath),
    editUrl: githubPath('edit', article.sourcePath),
    metadataEditUrl: githubPath('edit', article.metaPath)
  };
}

function articleJsonldNode(article) {
  const record = articleRecord(article);
  return {
    '@type': 'Article',
    '@id': `${record.url}#article`,
    headline: article.title,
    description: article.summary,
    abstract: article.standfirst,
    ...(article.banner ? { image: `${BASE}${article.banner.src}` } : {}),
    ...(article.audio ? { associatedMedia: {
      '@type': 'AudioObject', name: 'Full article narration',
      contentUrl: `${BASE}${article.audio.src}`, encodingFormat: 'audio/mpeg',
      duration: `PT${Math.round(article.audio.durationSeconds)}S`,
      description: `Main article text, excluding bibliography. ${article.audio.voiceLabel}.`,
      isBasedOn: record.url
    } } : {}),
    ...(article.video ? { video: {
      '@type': 'VideoObject', name: article.video.title,
      description: `Evidence Press film of the article: ${article.title}`,
      url: article.video.url, embedUrl: `https://www.youtube-nocookie.com/embed/${youtubeId(article.video.url)}`,
      thumbnailUrl: `https://i.ytimg.com/vi/${youtubeId(article.video.url)}/hqdefault.jpg`,
      uploadDate: article.video.uploadDate, isBasedOn: record.url
    } } : {}),
    url: record.url,
    mainEntityOfPage: record.url,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    ...articleAttribution(article, CONFIG.publisher, BASE),
    publisher: { '@id': `${BASE}/#org` },
    inLanguage: CONFIG.language,
    license: 'https://creativecommons.org/publicdomain/zero/1.0/',
    keywords: article.topics,
    wordCount: article.wordCount,
    timeRequired: `PT${article.readingMinutes}M`,
    isPartOf: { '@id': `${BASE}/articles/#collection` },
    citation: article.sources.map(source => source.url),
    about: (article.relatedReleases || []).map(relation => ({
      '@type': 'ScholarlyArticle',
      '@id': `${urlOf(paperBySlug.get(relation.slug))}#article`,
      name: paperBySlug.get(relation.slug).title
    }))
  };
}

function articleBoundaryHtml(article) {
  return `<aside class="article-boundary" aria-labelledby="article-boundary-title">
    <strong id="article-boundary-title">What kind of publication is this?</strong>
    <p>${inline(article.claimBoundary)}</p>
  </aside>`;
}

function articleCorrectionsHtml(article) {
  if (!(article.corrections || []).length) return '';
  return `<aside class="corrections" aria-labelledby="article-corrections-heading">
    <h2 id="article-corrections-heading">Corrections to this article</h2>
    <ul>${article.corrections.map(correction => `<li><p class="correction-meta">${esc(niceDate(correction.date))}</p><p>${inline(correction.summary)}</p>${correction.detail ? `<p class="correction-detail">${inline(correction.detail)}</p>` : ''}</li>`).join('')}</ul>
  </aside>`;
}

function articleReferencesHtml(article) {
  const sources = article.sources.length ? `<section class="article-sources" aria-labelledby="article-sources-heading">
    <h2 id="article-sources-heading">Selected source anchors</h2>
    <p class="note">These structured links aid discovery; citations embedded in the article remain part of its source record.</p>
    <ul>${article.sources.map(source => `<li><a href="${escAttr(source.url)}" rel="noopener">${esc(source.citation)}</a></li>`).join('')}</ul>
  </section>` : '';
  const releases = (article.relatedReleases || []).length ? `<section class="related" aria-labelledby="article-releases-heading">
    <h2 id="article-releases-heading">Related Evidence Press releases</h2>
    <ul>${article.relatedReleases.map(relation => {
      const paper = paperBySlug.get(relation.slug);
      return `<li><a href="/releases/${escAttr(paper.slug)}/">${esc(paper.title)}</a> — ${esc(relation.relation)}${relation.note ? `. ${inline(relation.note)}` : ''}</li>`;
    }).join('')}</ul>
  </section>` : '';
  const related = (article.relatedArticles || []).length ? `<section class="related" aria-labelledby="related-articles-heading">
    <h2 id="related-articles-heading">Related articles</h2>
    <ul>${article.relatedArticles.map(relation => {
      const target = articleBySlug.get(relation.slug);
      return `<li><a href="${escAttr(target.canonicalPath)}">${esc(target.title)}</a> — ${esc(relation.relation)}${relation.note ? `. ${inline(relation.note)}` : ''}</li>`;
    }).join('')}</ul>
  </section>` : '';
  return sources + releases + related;
}

function articleEditHtml(article) {
  const record = articleRecord(article);
  return `<section class="article-edit" aria-labelledby="article-edit-title">
    <h2 id="article-edit-title">Suggest or make an edit</h2>
    <p>These links open the article’s version-controlled source in GitHub. Sign in, edit the text, preview the change and propose it for publication.</p>
    <p><a class="button secondary" href="${escAttr(record.editUrl)}" rel="noopener">Edit article</a> <a href="${escAttr(record.metadataEditUrl)}" rel="noopener">Edit title, dates or sources</a></p>
  </section>`;
}

/* Assets are cached for a week. Bind the player and download links to the exact
   bytes, so a re-recorded narration cannot play its predecessor. Records and
   structured data keep the stable address. */
function articleMediaUrl(src) {
  const file = path.join(ROOT, src.replace(/^\//, ''));
  return fs.existsSync(file) ? `${src}?v=${fileVersion(file)}` : src;
}

function generatedArticlePage(article) {
  const record = articleRecord(article);
  const social = [
    ['og:type', 'article'], ['og:site_name', CONFIG.siteName], ['og:title', article.title],
    ['og:description', article.summary], ['og:url', record.url],
    ['article:published_time', iso(article.datePublished)],
    ['article:modified_time', iso(article.dateModified)],
    ...(article.banner ? [['og:image', BASE + article.banner.src], ['og:image:alt', article.banner.alt],
      ['twitter:image', BASE + article.banner.src], ['twitter:image:alt', article.banner.alt]] : []),
    ['twitter:card', article.banner ? 'summary_large_image' : 'summary'], ['twitter:title', article.title], ['twitter:description', article.summary]
  ].map(([key, value]) => key.startsWith('og:') || key.startsWith('article:')
    ? `<meta property="${key}" content="${escAttr(value)}">`
    : `<meta name="${key}" content="${escAttr(value)}">`).join('\n') + '\n';
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), articleJsonldNode(article)] };
  const editFacts = `<aside class="factbox article-factbox" aria-label="Article details">
    <h2>Article details</h2><dl>
      <dt>Type</dt><dd>${esc(article.articleClass)}</dd>
      <dt>Published</dt><dd>${esc(niceDate(article.datePublished))}</dd>
      <dt>Reading time</dt><dd>About ${article.readingMinutes} minute${article.readingMinutes === 1 ? '' : 's'}</dd>
${article.byline ? `      <dt>Byline</dt><dd>${esc(article.byline)}</dd>\n` : ''}      <dt>Status</dt><dd>${esc(article.status)}</dd>
      <dt>Machine-readable</dt><dd><a href="${record.url}article.json">article.json</a> · <a href="${record.url}index.md">Markdown</a></dd>
      <dt>Edit</dt><dd><a href="${escAttr(record.editUrl)}" rel="noopener">Article text</a> · <a href="${escAttr(record.metadataEditUrl)}" rel="noopener">Details</a></dd>
      <dt>Licence</dt><dd><a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener">CC0 1.0</a></dd>
    </dl></aside>`;
  const html = `${head({
    title: `${article.title} · ${CONFIG.siteName}`,
    description: article.summary,
    canonical: record.url,
    jsonld,
    metaExtra: social,
    math: /(?:\$\$|\\\(|\\\[|\$(?!\s))/.test(article.body),
    extraLinks: `<link rel="alternate" type="text/markdown" href="${record.markdownUrl}">\n<link rel="describedby" type="application/json" href="${record.url}article.json">\n<link rel="license" href="https://creativecommons.org/publicdomain/zero/1.0/">\n`
  })}
<article class="release article-page"><div class="wrap">
  ${article.banner ? `<figure class="article-banner">
    <img src="${escAttr(article.banner.src)}" alt="${escAttr(article.banner.alt)}" loading="eager" decoding="async" fetchpriority="high">
    <figcaption>${esc(article.banner.caption)}</figcaption>
  </figure>` : ''}
  <p class="kicker">Article · ${esc(article.articleClass)} · ${esc(niceDate(article.datePublished))}</p>
  <h1>${esc(article.title)}</h1>
  <p class="standfirst">${inline(article.standfirst)}</p>
  ${article.slug === 'second-hand-mathematics' ? '<p><a href="/mathematics/">Explore the mathematics chronology</a> for announcements, source documents, corrections and verification updates since July 2026.</p>' : ''}
${article.byline ? `  <p class="note">By ${esc(article.byline)}</p>\n` : ''}  ${articleBoundaryHtml(article)}
  <div class="release-grid"><div class="body">
    ${article.audio ? `<section class="article-audio" aria-labelledby="article-audio-title">
      <h2 id="article-audio-title">Listen to the article</h2>
      <p>Full main text · ${Math.round(article.audio.durationSeconds / 60)} minutes · ${esc(article.audio.voiceLabel)}</p>
      <audio controls preload="metadata" src="${escAttr(articleMediaUrl(article.audio.src))}" aria-label="Full article narration"><a href="${escAttr(articleMediaUrl(article.audio.src))}">Download the MP3</a></audio>
      <p class="note"><a href="${escAttr(articleMediaUrl(article.audio.src))}" download>Download MP3</a> · <a href="${escAttr(articleMediaUrl(article.audio.transcript))}">Transcript</a> · <a href="${escAttr(articleMediaUrl(article.audio.provenance))}">Recording details</a></p>
      <p class="note">References remain in the article below. The synthetic narration is a reading, not additional evidence.</p>
    </section>` : ''}
    ${article.video ? `<section class="article-video" aria-labelledby="article-video-title">
      <h2 id="article-video-title">Watch the film</h2>
      <figure class="media">${videoPlayer(youtubeId(article.video.url), article.video.title, '/assets/og/site.png')}<figcaption>${esc(article.video.title)} · <a href="${escAttr(article.video.url)}" rel="noopener">Watch on YouTube</a></figcaption></figure>
      <p class="note">A narrated explainer of this article. The film is a presentation, not additional evidence.</p>
    </section>` : ''}
    ${articleCorrectionsHtml(article)}
    ${markdown(article.body)}
    ${supportInvitation()}
    ${articleReferencesHtml(article)}
    ${articleEditHtml(article)}
  </div>${editFacts}</div>
</div></article>
${foot}`;
  write(`${article.canonicalPath.slice(1)}index.html`, html);
  write(`${article.canonicalPath.slice(1)}index.md`, articleMarkdown(article));
}

function articleMarkdown(article) {
  const banner = article.banner ? `![${article.banner.alt.replace(/[\\\[\]]/g, '\\$&').replace(/[\r\n]+/g, ' ')}](${BASE}${article.banner.src})\n\n${article.banner.caption.replace(/[\\`*_{}\[\]()#+.!<>|~-]/g, '\\$&').replace(/[\r\n]+/g, ' ')}\n\n` : '';
  return `---\ntitle: "${article.title.replace(/"/g, '\\"')}"\nurl: ${articleUrl(article)}\ndate: ${article.datePublished}\nmodified: ${article.dateModified}\ntype: ${article.articleClass}${article.byline ? `\nbyline: ${article.byline}` : ''}\nlicense: CC0-1.0\nstatus: ${article.status}\nclaim_boundary: "${article.claimBoundary.replace(/"/g, '\\"')}"\n---\n\n${banner}# ${article.title}\n\n${article.standfirst}\n\n> Publication boundary: ${article.claimBoundary}\n\n${article.video ? `Watch the film: [${article.video.title.replace(/[\[\]]/g, '')}](${article.video.url})\n\n` : ''}${article.body.trim()}\n\n## Selected source anchors\n\n${article.sources.map(source => `- ${source.citation} <${source.url}>`).join('\n')}\n`;
}

function writeArticleRecord(article) {
  const rel = `${article.canonicalPath.slice(1)}article.json`;
  write(rel, JSON.stringify(articleRecord(article), null, 2) + '\n');
  if (article.renderMode === 'generated') generatedArticlePage(article);
}

function articlesIndexPage() {
  const url = `${BASE}/articles/`;
  const cards = articles.map(article => `<article class="article-card" data-keywords="${escAttr(article.topics.join(' ').toLowerCase())}">
    <p class="card-date">${esc(article.articleClass)} · ${esc(niceDate(article.datePublished))} · ${article.readingMinutes} min</p>
    <h2><a href="${escAttr(article.canonicalPath)}">${esc(article.title)}</a></h2>
    <p>${inline(article.summary)}</p>
    <p class="article-card-boundary">${article.newResearchClaims ? 'Contains bounded research claims' : 'Exposition; no new research claim'} · ${esc(article.status)}</p>
    <p class="card-links"><a href="${escAttr(article.canonicalPath)}">Read article</a><a href="${escAttr(articleUrl(article))}article.json">JSON</a></p>
  </article>`).join('\n');
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'CollectionPage', '@id': `${url}#collection`, url, name: 'Evidence Press articles',
    description: 'Essays, commentary, syntheses and research notes, kept distinct from evidence-attached research releases.',
    isPartOf: { '@id': `${BASE}/#website` },
    mainEntity: { '@type': 'ItemList', itemListElement: articles.map((article, index) => ({
      '@type': 'ListItem', position: index + 1, url: articleUrl(article), name: article.title
    })) }
  }] };
  const html = `${head({
    title: `Articles · ${CONFIG.siteName}`,
    description: 'High-quality essays, commentary, syntheses and research notes from Evidence Press, with explicit sources, scope and correction history.',
    canonical: url,
    jsonld,
    extraLinks: `<link rel="alternate" type="application/rss+xml" href="${url}feed.xml" title="Evidence Press articles">\n<link rel="alternate" type="application/feed+json" href="${url}feed.json" title="Evidence Press articles">\n`
  })}
<section class="article-index-hero"><div class="wrap">
  <p class="kicker">Essays · commentary · synthesis · research notes</p>
  <h1>Articles</h1>
  <p class="standfirst">Long-form writing with explicit sources, scope and correction history. Articles may explain or develop research, but they are not certificate-backed Evidence Press releases.</p>
</div></section>
<section class="wrap article-index" aria-label="Articles">
  <div class="listhead"><input id="article-filter" class="catalogue-filter" data-card-selector=".article-card" data-noun="article" type="search" placeholder="Filter articles by topic" aria-label="Filter articles"></div>
  <div class="article-cards">${cards}</div>
</section>
${foot}`;
  write('articles/index.html', html);
  write('articles/index.md', `---\ntitle: "Evidence Press articles"\nurl: ${url}\nlicense: CC0-1.0\n---\n\n# Articles\n\nEssays, commentary, syntheses and research notes. These are communication-layer publications, not certificate-backed research releases.\n\n${articles.map(article => `- [${article.title}](${articleUrl(article)}) — ${article.summary}`).join('\n')}\n`);
}

/* ------------------------------------------------------ Evidence Atlas */
function atlasPage() {
  const url = `${BASE}/atlas/`;
  const nodeById = new Map(RESEARCH_GRAPH.nodes.map(node => [node.id, node]));
  const publicNodeLabel = node => node.publicLabel || node.label;
  const publicKnowledgeStatus = status => status === 'asserted' ? 'source-declared' : status;
  const proposalIntakeById = new Map(ATLAS_PROPOSALS.policy.intakeRoutes.map(route => [route.id, route]));
  const githubProposalIntake = proposalIntakeById.get('github-issue-form');
  const emailProposalIntake = proposalIntakeById.get('agentmail-email');
  const relationshipRows = RESEARCH_GRAPH.edges.map(edge => {
    const source = nodeById.get(edge.source);
    const target = nodeById.get(edge.target);
    const predicate = RESEARCH_GRAPH.predicates.find(item => item.id === edge.predicate);
    return `<tr data-atlas-edge-row="${escAttr(edge.id)}">
      <td><a href="${escAttr(source.url)}">${esc(publicNodeLabel(source))}</a></td>
      <td>${esc(predicate ? predicate.label : edge.predicate)}</td>
      <td><a href="${escAttr(target.url)}">${esc(publicNodeLabel(target))}</a></td>
      <td>${esc(edge.basis)}</td>
      <td><span class="atlas-status">${esc(publicKnowledgeStatus(edge.knowledgeStatus))}</span></td>
      <td><a href="${escAttr(edge.sourceRefs[0])}">source record</a></td>
    </tr>`;
  }).join('\n');
  const proposalRows = ATLAS_PROPOSALS.proposals.map(proposal => {
    const anchorLinks = proposal.atlasAnchors.map(anchor => {
      const node = nodeById.get(anchor.nodeId);
      const label = node ? publicNodeLabel(node) : anchor.nodeId;
      return `<a href="${BASE}/atlas/?view=proposals&amp;proposal=${encodeURIComponent(proposal.proposalId)}">${esc(label)}</a>`;
    }).join(' · ');
    return `<tr data-atlas-proposal-row="${escAttr(proposal.proposalId)}">
      <td><a href="${BASE}/atlas/?view=proposals&amp;proposal=${encodeURIComponent(proposal.proposalId)}">${esc(proposal.title)}</a></td>
      <td>${esc(proposal.kind.replace(/-/g, ' '))}</td>
      <td><span class="atlas-status atlas-status-proposed">${esc(proposal.currentState.replace(/-/g, ' '))}</span></td>
      <td>${anchorLinks}</td>
      <td>${esc(proposal.cheapFalsifier)}</td>
      <td>${esc(proposal.assessments.novelty)}</td>
    </tr>`;
  }).join('\n');
  const proseSource = fs.readFileSync(path.join(ROOT, 'pages', 'atlas.md'), 'utf8');
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      websiteNode(),
      {
        '@type': 'CollectionPage', '@id': `${url}#page`, url,
        name: 'Evidence Atlas',
        description: 'An interactive, source-driven map of Evidence Press releases, methods, clusters, lineages, dependencies and internal citations.',
        isPartOf: { '@id': `${BASE}/#website` },
        mainEntity: { '@id': `${url}#graph` },
        inLanguage: CONFIG.language,
        license: 'https://creativecommons.org/publicdomain/zero/1.0/'
      },
      {
        '@type': 'Dataset', '@id': `${url}#graph`, name: RESEARCH_GRAPH.title,
        description: RESEARCH_GRAPH.description, url: `${BASE}/api/research-graph.json`,
        distribution: [{
          '@type': 'DataDownload', contentUrl: `${BASE}/api/research-graph.json`,
          encodingFormat: 'application/json'
        }],
        identifier: RESEARCH_GRAPH.graphId,
        dateModified: RELATIONSHIP_ARTIFACTS.registry.updated,
        isPartOf: { '@id': `${BASE}/#website` },
        license: 'https://creativecommons.org/publicdomain/zero/1.0/'
      },
      {
        '@type': 'Dataset', '@id': `${url}#proposals`, name: 'Evidence Atlas proposal register',
        description: ATLAS_PROPOSALS.claimCeiling, url: `${BASE}/api/atlas-proposals.json`,
        distribution: [{
          '@type': 'DataDownload', contentUrl: `${BASE}/api/atlas-proposals.json`,
          encodingFormat: 'application/json'
        }],
        identifier: ATLAS_PROPOSALS.registerId,
        dateModified: ATLAS_PROPOSALS.policy.updated,
        isPartOf: { '@id': `${BASE}/#website` },
        license: 'https://creativecommons.org/publicdomain/zero/1.0/'
      }
    ]
  };
  const extraHead = `<link rel="stylesheet" href="/assets/${ATLAS_CSS_ASSET}">
<link rel="describedby" type="application/json" href="${BASE}/api/research-graph.json">
<link rel="describedby" type="application/json" href="${BASE}/api/atlas-proposals.json">
<link rel="alternate" type="text/markdown" href="${url}index.md">
<script defer src="/assets/js/atlas.js?v=${ATLAS_JS_V}"></script>
<script defer src="/assets/js/atlas-route-core.js?v=${assetV('js/atlas-route-core.js')}"></script>
<script defer src="/assets/js/atlas-research-ui.js?v=${assetV('js/atlas-research-ui.js')}"></script>
`;
  const html = `${head({
    title: `Evidence Atlas · ${CONFIG.siteName}`,
    description: 'Explore how Evidence Press releases connect through declared methods, clusters, lineages, dependencies and citations, with inspectable provenance for every edge.',
    canonical: url,
    jsonld,
    metaExtra: extraHead
  })}
<article class="atlas-page">
  <header class="atlas-hero">
    <div class="wrap">
      <p class="atlas-kicker">Research instrument · source-driven · no inferred links</p>
      <h1>Evidence Atlas</h1>
      <p class="standfirst">Develop a checkable research route, then explore the evidence behind it.</p>
      <div class="atlas-counts" role="list" aria-label="Atlas contents">
        <span role="listitem">${RESEARCH_GRAPH.stats.releaseCount} releases</span>
        <span role="listitem">${RESEARCH_GRAPH.stats.methodCount} reusable methods</span>
        <span role="listitem">${RESEARCH_GRAPH.stats.clusterCount} broad clusters</span>
        <span role="listitem">${RESEARCH_GRAPH.stats.lineageCount} evidence-backed lineages</span>
        <span role="listitem">${RESEARCH_GRAPH.stats.edgeCount} accepted relationships</span>
        <span role="listitem">${ATLAS_PROPOSALS.stats.total} quarantined research proposal${ATLAS_PROPOSALS.stats.total === 1 ? '' : 's'}</span>
      </div>
    </div>
  </header>
  <div class="wrap">
    <p class="atlas-composition"><strong>${RESEARCH_GRAPH.stats.edgeCount} recorded relationships:</strong> ${RESEARCH_GRAPH.stats.directInterReleaseEdgeCount} direct · ${RESEARCH_GRAPH.stats['member-of-lineageEdgeCount']} lineage · ${RESEARCH_GRAPH.stats['member-of-clusterEdgeCount']} cluster · ${RESEARCH_GRAPH.stats['uses-methodEdgeCount']} method</p>
    <aside class="atlas-boundary" aria-label="Atlas evidence boundary">
      <strong>What a line means—and does not mean.</strong>
      ${esc(RESEARCH_GRAPH.claimCeiling)} Geometry, proximity and node size are navigation choices, not evidence.
    </aside>
    <section class="atlas-workbench" aria-labelledby="atlas-instrument-title">
      <h2 id="atlas-instrument-title" class="sr-only">Interactive research relationship instrument</h2>
      <div class="atlas-toolbar">
        <div class="atlas-search">
          <label for="atlas-search">Find a release, method, research structure or proposal</label>
          <input id="atlas-search" type="search" placeholder="Try Jacobian, identification, Ramsey…" autocomplete="off">
          <ul id="atlas-search-results" aria-label="Matching nodes" hidden></ul>
        </div>
        <div>
          <span class="atlas-view-label">View</span>
          <div class="atlas-view-buttons" role="group" aria-label="Choose relationship view">
            <button type="button" data-atlas-mode="direct" aria-pressed="true">Direct links</button>
            <button type="button" data-atlas-mode="structure" aria-pressed="false">Research structure</button>
            <button type="button" data-atlas-mode="methods" aria-pressed="false">Methods</button>
            <button type="button" data-atlas-mode="all" aria-pressed="false">All accepted</button>
            <button type="button" data-atlas-mode="proposals" aria-pressed="false">Agent proposals (${ATLAS_PROPOSALS.stats.total})</button>
          </div>
        </div>
        <button class="atlas-reset" id="atlas-reset" type="button">Reset focus</button>
        <div id="atlas-proposal-filter" hidden>
          <label for="atlas-proposal-state">Proposal state</label>
          <select id="atlas-proposal-state"><option value="all">All states</option>${['awaiting-review', 'accepted-for-investigation', 'deferred', 'rejected', 'merged', 'superseded', 'completed', 'withdrawn', 'expired'].map(s => `<option value="${s}">${s.replace(/-/g, ' ')}</option>`).join('')}</select>
        </div>
        <p class="atlas-toolbar-status" id="atlas-status" role="status" aria-live="polite">Loading the source graph…</p>
      </div>
      <div class="atlas-display">
        <div class="atlas-stage-head"><strong id="atlas-stage-title">Accepted relationship projection</strong><span id="atlas-stage-note">Equal-sized release nodes · stable layout · select to inspect</span></div>
        <div class="atlas-stage-scroll" tabindex="0" role="region" aria-label="Scrollable graph area">
          <svg id="atlas-graph" viewBox="0 0 1200 720" role="group" aria-labelledby="atlas-svg-title atlas-svg-desc">
            <title id="atlas-svg-title">Evidence Atlas relationship map</title>
            <desc id="atlas-svg-desc">The interactive map is loading. The complete relationship register follows this instrument.</desc>
          </svg>
        </div>
        <div class="atlas-legend" role="list" aria-label="Node legend">
          <span role="listitem"><i class="atlas-swatch" aria-hidden="true"></i> R · release</span>
          <span role="listitem"><i class="atlas-swatch method" aria-hidden="true"></i> M · method</span>
          <span role="listitem"><i class="atlas-swatch cluster" aria-hidden="true"></i> C · broad cluster or cluster seed</span>
          <span role="listitem"><i class="atlas-swatch lineage" aria-hidden="true"></i> L · evidence-backed lineage</span>
          <span role="listitem"><i class="atlas-swatch proposal" aria-hidden="true"></i> P · quarantined proposal</span>
        </div>
      </div>
      <aside class="atlas-inspector" id="atlas-inspector" aria-live="polite">
        <p class="eyebrow">How to use the instrument</p>
        <h2>Select a node or connection</h2>
        <p>Choose a coded node to inspect its full title and accepted relationships. Choose a line to see the exact recorded basis, inference limit and source pointer.</p>
        <p class="atlas-limit"><strong>Boundary.</strong> Geometry is navigation, not evidence. Position and node size do not express correctness, novelty, priority or impact.</p>
      </aside>
    </section>
    <section id="atlas-agents" class="atlas-research" aria-labelledby="atlas-agents-title">
      <p class="atlas-kicker">For research agents · local computation · static downloads</p>
      <h2 id="atlas-agents-title">Ask the archive what to try next</h2>
      <p>Retrieve source-linked research moves, necessary hypotheses, counterexamples and decisive next tests. A packet is a starting point for investigation, not a proof or a novelty verdict. Unknown conditions stay unknown.</p>
      <p><a href="/atlas/agents.md">Agent quickstart and commands</a> · <a href="/api/atlas-memory.json">Download the source-bound index</a> · <a href="/atlas/evaluation.md">Record and compare research attempts</a></p>
      <ul>
        <li>Find the exact assumptions that make a transfer possible—or invalidate it.</li>
        <li>Compare two index versions to revisit only changed sources and affected cards.</li>
        <li>Retain unsuccessful and budget-limited attempts alongside successful ones, without inventing missing measurements.</li>
      </ul>
      <p>The catalogue is indexed automatically; detailed research cards cover selected cases only. No match does not mean no prior art. These tools run on your machine, do not send your question to a server, and make no automatic model calls.</p>
    </section>
    ${atlasResearchView(assetV('js/atlas-route-core.js'))}
    <section class="atlas-missingness" aria-labelledby="atlas-missingness-title">
      <div class="atlas-missingness-copy">
        <p class="eyebrow">Registry missingness</p>
        <h2 id="atlas-missingness-title">What is not yet connected</h2>
        <p><strong>No edge means that no relationship is currently accepted in the registry; it does not establish that no relationship exists.</strong> A bounded discovery pilot ran on 14 October 2026. Its retrieval candidates remain separate from accepted relationships; it does not exhaustively identify unsearched areas. See the <a href="https://github.com/ipitchford/evidence-press-site/blob/main/docs/ATLAS_DISCOVERY_PILOT.md">pilot scope and limitations</a>.</p>
      </div>
      <dl>
        <div><dt>${RESEARCH_GRAPH.stats.releasesWithoutDirectInterReleaseEdgeCount}</dt><dd>releases with no direct link</dd></div>
        <div><dt>${RESEARCH_GRAPH.stats.singleReleaseMethodCount}</dt><dd>methods represented by one release</dd></div>
        <div><dt>${RESEARCH_GRAPH.stats.clusterSeedCount}</dt><dd>singleton cluster seeds</dd></div>
        <div><dt>${RESEARCH_GRAPH.stats.lineageRootWithoutSuccessorCount}</dt><dd>lineage roots with no successor</dd></div>
        <div><dt>${ATLAS_PROPOSALS.stats.byState['awaiting-review']}</dt><dd>research proposals awaiting review</dd></div>
      </dl>
    </section>
    <details class="atlas-register">
      <summary>Accepted relationship register (${RESEARCH_GRAPH.stats.edgeCount})</summary>
      <p class="atlas-register-note">This complete nonvisual representation is generated from the same source graph as the map. Expand it to browse every accepted edge; interactive filters may hide rows, while the unfiltered HTML retains them all.</p>
      <div class="atlas-table-wrap">
        <table class="atlas-table">
          <thead><tr><th>Source</th><th>Relationship</th><th>Target</th><th>Recorded basis</th><th>Status</th><th>Provenance</th></tr></thead>
          <tbody>${relationshipRows}</tbody>
        </table>
      </div>
    </details>
    <details class="atlas-register atlas-proposal-register" open>
      <summary>Quarantined research proposal register (${ATLAS_PROPOSALS.stats.total})</summary>
      <p class="atlas-register-note"><strong>These are suggestions, not accepted relationships or endorsed research priorities.</strong> Each record keeps novelty, importance and tractability separate; an accepted investigation still requires a review receipt and does not enter the accepted graph.</p>
      <div class="atlas-table-wrap">
        <table class="atlas-table atlas-proposal-table">
          <thead><tr><th>Proposal</th><th>Kind</th><th>State</th><th>Atlas anchors</th><th>Cheapest falsifier</th><th>Novelty</th></tr></thead>
          <tbody>${proposalRows}</tbody>
        </table>
      </div>
    </details>
    <div class="atlas-prose">${markdown(proseSource)}</div>
    <aside class="atlas-discovery">
      <strong>Submit a research tip without adding it to the accepted graph.</strong>
      People and agents may use the <a href="${escAttr(githubProposalIntake.url)}">structured GitHub issue form</a> (GitHub sign-in required) or <a href="${escAttr(emailProposalIntake.url)}">email the Evidence Press Research Agent</a> (no GitHub account required). Both routes create untrusted intake; canonical publication requires manual normalization, deterministic validation and an additive review record. <a href="${BASE}/api/atlas-proposals.json">Retrieve the proposal register</a> or <a href="${BASE}/api/schemas/atlas-proposal.schema.json">validate the proposal format</a>.
    </aside>
  </div>
</article>
${foot}`;
  write('atlas/index.html', html);
  write('atlas/index.md', `---\ntitle: "Evidence Atlas"\nurl: ${url}\nlicense: CC0-1.0\nstatus: source-driven relationship map with quarantined proposal layer\ngraph: ${BASE}/api/research-graph.json\nproposal_register: ${BASE}/api/atlas-proposals.json\nschema: ${BASE}/api/schemas/research-graph.schema.json\n---\n\n# Evidence Atlas\n\n${RESEARCH_GRAPH.description}\n\n- Graph identity: ${RESEARCH_GRAPH.graphId}\n- Releases: ${RESEARCH_GRAPH.stats.releaseCount}\n- Accepted relationships: ${RESEARCH_GRAPH.stats.edgeCount} (${RESEARCH_GRAPH.stats.directInterReleaseEdgeCount} direct; ${RESEARCH_GRAPH.stats['member-of-lineageEdgeCount']} lineage; ${RESEARCH_GRAPH.stats['member-of-clusterEdgeCount']} cluster; ${RESEARCH_GRAPH.stats['uses-methodEdgeCount']} method)\n- Quarantined research proposals: ${ATLAS_PROPOSALS.stats.total}\n- Proposal register identity: ${ATLAS_PROPOSALS.registerId}\n\n${proseSource}`);
  write('atlas/index.json', JSON.stringify(RESEARCH_GRAPH, null, 2) + '\n');
}

/* --------------------------------------------------------------- pages */
function supportPage() {
  const url = `${BASE}/support/`;
  const title = 'Support Evidence Press';
  const description = 'Knowledge should belong to everyone. Help sustain open AI-assisted research, its evidence and its explanations.';
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description,
    inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` },
    license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }] };
  const metaExtra = [
    ['og:type', 'website'], ['og:site_name', CONFIG.siteName],
    ['og:title', title], ['og:description', description], ['og:url', url]
  ].map(([name, value]) => `<meta property="${name}" content="${escAttr(value)}">`).join('\n') + '\n';
  const body = fs.readFileSync(path.join(ROOT, 'pages', 'support.html'), 'utf8');
  write('support/index.html', `${head({ title, description, canonical: url, jsonld, metaExtra })}\n${body}\n${foot}`);
}

/* /shop/: Fourthwall poster gallery plus Amazon picks, from pages/shop.json.
   Every Amazon link sits under the "Ad" heading and gets rel="sponsored". */
function shopPage() {
  const SHOP = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'shop.json'), 'utf8'));
  const url = `${BASE}/shop/`;
  const title = 'Shop';
  const description = SHOP.description;
  const posters = SHOP.gallery.posters;
  const posterBySlug = Object.fromEntries(posters.map(p => [p.slug, p]));
  const amazon = SHOP.picks.shelves.flatMap(s => s.items.map(i => i.url));
  if (!amazon.every(u => /^https:\/\/www\.amazon\.com\/.*[?&]tag=aphonicdrift-20(&|$)/.test(u)))
    throw new Error('pages/shop.json: every pick must be a tagged https://www.amazon.com/ link');
  for (const p of posters) {
    if (!fs.existsSync(path.join(ROOT, p.image.replace(/^\//, ''))))
      throw new Error(`pages/shop.json: missing poster image ${p.image}`);
    if (!/^https:\/\/evidencepress-shop\.fourthwall\.com\/products\//.test(p.url))
      throw new Error(`pages/shop.json: ${p.slug} must link to a Fourthwall product`);
  }
  for (const b of SHOP.books.items) {
    if (!fs.existsSync(path.join(ROOT, b.cover.image.replace(/^\//, ''))))
      throw new Error(`pages/shop.json: missing book cover ${b.cover.image}`);
    if (!b.buy.every(x => /^https:\/\/www\.amazon\.com\/dp\/[A-Z0-9]{10}\?tag=aphonicdrift-20$/.test(x.url)))
      throw new Error(`pages/shop.json: ${b.title} must use tagged https://www.amazon.com/dp/ links`);
  }
  for (const s of SHOP.picks.shelves)
    if (!posterBySlug[s.banner]) throw new Error(`pages/shop.json: unknown banner ${s.banner}`);
  const itemHtml = i => `<a href="${escAttr(i.url)}"${linkRel(i.url)}>${i.author ? `${esc(i.author)}, <i>${esc(i.title)}</i>` : esc(i.label)}</a>`;
  const itemMd = i => `[${i.author ? `${i.author}, *${i.title}*` : i.label}](${i.url})`;
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'WebPage', '@id': `${url}#page`, url, name: title, description,
    inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` },
    license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }] };
  const metaExtra = [
    ['og:type', 'website'], ['og:site_name', CONFIG.siteName],
    ['og:title', title], ['og:description', description], ['og:url', url],
    ['twitter:card', 'summary'], ['twitter:title', title], ['twitter:description', description]
  ].map(([k, v]) => k.startsWith('og:')
    ? `<meta property="${k}" content="${escAttr(v)}">`
    : `<meta name="${k}" content="${escAttr(v)}">`).join('\n') + '\n';
  const extraLinks = `<link rel="alternate" type="text/markdown" href="${url}index.md">
<link rel="license" href="https://creativecommons.org/publicdomain/zero/1.0/">
`;
  const g = SHOP.gallery, k = SHOP.picks;
  const body = `<article class="shop-page"><div class="wrap">
<section class="shop-hero" aria-labelledby="shop-title"><h1 id="shop-title">${esc(title)}</h1>
<p class="lede">${esc(SHOP.lede)}</p></section>
<section aria-labelledby="shop-gallery-title"><h2 id="shop-gallery-title">${esc(g.heading)}</h2>
<p>${esc(g.intro)}</p>
<ul class="shop-gallery">
${posters.map(p => `<li><a href="${escAttr(p.url)}" rel="noopener"><img src="${escAttr(p.image)}" alt="${escAttr(p.alt)}" width="600" height="900" loading="lazy" decoding="async"><span class="shop-poster-title">${esc(p.title)}</span><span class="shop-poster-topic">${esc(p.topic)}</span></a></li>`).join('\n')}
</ul>
<p><a class="shop-cta" href="${escAttr(g.shopUrl)}" rel="noopener">${esc(g.shopLabel)} →</a></p>
</section>
<section aria-labelledby="shop-book-title"><h2 id="shop-book-title">${esc(SHOP.books.heading)}</h2>
${SHOP.books.items.map(b => `<div class="shop-book"><a class="shop-book-cover" href="${escAttr(b.url)}"><img src="${escAttr(b.cover.image)}" alt="${escAttr(b.cover.alt)}" width="${b.cover.width}" height="${b.cover.height}" loading="lazy" decoding="async"></a><div class="shop-book-body">
<p><i>${esc(b.title)}</i> ${esc(b.text)}</p>
<p><span class="shop-adtag">${esc(SHOP.books.buyTag)}</span> ${b.buy.map(x => `<a href="${escAttr(x.url)}"${linkRel(x.url)}>${esc(x.label)}</a>`).join(' · ')}</p>
<p><a class="shop-cta" href="${escAttr(b.url)}">${esc(b.label)}<span class="sr-only">: ${esc(b.title)}</span> →</a></p>
</div></div>`).join('\n')}
<p class="shop-disclose">${esc(SHOP.picks.statement)}</p>
</section>
<section class="shop-picks" aria-labelledby="shop-picks-title"><h2 id="shop-picks-title">${esc(k.heading)} <span class="shop-adtag">${esc(k.tag)}</span></h2>
<p class="shop-disclose">${esc(k.statement)} ${esc(k.note)}</p>
<div class="shop-shelves">
${k.shelves.map(s => `<section class="shop-shelf"><img class="shop-band" src="${escAttr(posterBySlug[s.banner].image)}" alt="" width="600" height="900" loading="lazy" decoding="async"><div class="shop-shelf-body">
<h3>${esc(s.title)}</h3><p class="shop-why">${esc(s.why)}</p>
<ul>${s.items.map(i => `<li>${itemHtml(i)}</li>`).join('')}</ul>
${s.film ? `<p class="shop-film"><a href="${escAttr(s.film.url)}" rel="noopener"><span aria-hidden="true">▶ </span>${esc(s.film.label)}</a></p>` : ''}
</div></section>`).join('\n')}
</div>
</section>
<p class="shop-disclose shop-closing">${esc(SHOP.closing).replace('Donate', '<a href="/support/">Donate</a>')}</p>
</div></article>`;
  write('shop/index.html', `${head({ title: `${title} · ${CONFIG.siteName}`, description, canonical: url, jsonld, metaExtra, extraLinks })}
${body}
${foot}`);
  const md = `---\ntitle: "${title}"\nurl: ${url}\nlicense: CC0-1.0\n---\n\n# ${title}\n\n${SHOP.lede}\n\n## ${g.heading}\n\n${g.intro}\n\n${
    posters.map(p => `- [${p.title}](${p.url}) (${p.topic})`).join('\n')}\n\n[${g.shopLabel}](${g.shopUrl})\n\n## ${SHOP.books.heading} (${SHOP.books.buyTag})\n\n${SHOP.books.items.map(b => `*${b.title}* ${b.text} ${b.buy.map(x => `[${x.label}](${x.url})`).join(' · ')} · [${b.label}](${b.url})`).join('\n\n')}\n\n${SHOP.picks.statement}\n\n## ${k.heading} (${k.tag})\n\n${k.statement} ${k.note}\n\n${
    k.shelves.map(s => `### ${s.title}\n\n${s.why}\n\n${s.items.map(i => `- ${itemMd(i)}`).join('\n')}\n${s.film ? `\nFilm: [${s.film.label}](${s.film.url})\n` : ''}`).join('\n')}\n${SHOP.closing.replace('Donate', '[Donate](/support/)')}\n`;
  write('shop/index.md', md);
}

/* /applications/: one plain-English application note per release, from
   pages/applications.json. Order, numbering and titles come from the release
   catalogue, so the build fails until every release has exactly one entry. */
function applicationsPage() {
  const APPS = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'applications.json'), 'utf8'));
  const url = `${BASE}/applications/`;
  const names = APPS.categories.map(c => c.name);
  const slugs = new Set(papers.map(p => p.slug));
  const missing = papers.filter(p => !APPS.entries[p.slug]).map(p => p.slug);
  if (missing.length) throw new Error(`pages/applications.json: add an application entry for ${missing.join(', ')}`);
  for (const [slug, e] of Object.entries(APPS.entries)) {
    if (!slugs.has(slug)) throw new Error(`pages/applications.json: ${slug} is not a release`);
    if (!names.includes(e.classification)) throw new Error(`pages/applications.json: ${slug} has unknown classification ${e.classification}`);
    if (!e.application || !e.application.trim()) throw new Error(`pages/applications.json: ${slug} needs an application note`);
  }
  const counts = names.map(n => `${n}: ${papers.filter(p => APPS.entries[p.slug].classification === n).length}`).join(' · ');
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'WebPage', '@id': `${url}#page`, url, name: APPS.heading, description: APPS.description,
    inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` },
    license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }] };
  const metaExtra = [
    ['og:type', 'website'], ['og:site_name', CONFIG.siteName],
    ['og:title', APPS.heading], ['og:description', APPS.description], ['og:url', url],
    ['twitter:card', 'summary'], ['twitter:title', APPS.heading], ['twitter:description', APPS.description]
  ].map(([k, v]) => k.startsWith('og:')
    ? `<meta property="${k}" content="${escAttr(v)}">`
    : `<meta name="${k}" content="${escAttr(v)}">`).join('\n') + '\n';
  const extraLinks = `<link rel="alternate" type="text/markdown" href="${url}index.md">
<link rel="license" href="https://creativecommons.org/publicdomain/zero/1.0/">
`;
  /* Number releases in publication order: the oldest is 1, the newest is N. */
  const num = i => papers.length - i;
  /* Banner: one square per release, grouped by label, drawn from the same entries
     so it updates with every release. */
  const BW = 1500, CELL = 16, GAP = 5, X0 = 600, PER_ROW = Math.floor((BW - X0 - 60) / (CELL + GAP));
  const shades = { 'Practical method': '#fbbf24', 'Potential application': '#2dd4bf', 'Research use': '#e7e0d8', 'No clear application': '#8a837c' };
  let y = 175;
  const groups = APPS.categories.map(c => {
    const n = papers.filter(p => APPS.entries[p.slug].classification === c.name).length;
    const rows = Math.max(1, Math.ceil(n / PER_ROW));
    const top = y; y += rows * (CELL + GAP) + 34;
    const cells = Array.from({ length: n }, (_, k) => `<rect x="${X0 + (k % PER_ROW) * (CELL + GAP)}" y="${top + Math.floor(k / PER_ROW) * (CELL + GAP)}" width="${CELL}" height="${CELL}" rx="2.5" fill="${shades[c.name]}"/>`).join('');
    return `<text x="${X0 - 30}" y="${top + 17}" text-anchor="end" font-size="36" fill="${shades[c.name]}" font-weight="700">${n}</text><text x="${X0 - 105}" y="${top + 16}" text-anchor="end" font-size="31" fill="#f0fdfa">${esc(c.name)}</text>${cells}`;
  }).join('\n');
  const BH = Math.max(500, y + 16);
  const bannerSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${BW} ${BH}" width="${BW}" height="${BH}" font-family="system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#102b30"/><stop offset="1" stop-color="#245057"/></linearGradient></defs>
<rect width="${BW}" height="${BH}" fill="url(#bg)"/>
<text x="60" y="92" font-family="'Iowan Old Style', Palatino, Georgia, serif" font-size="52" fill="#f0fdfa" font-weight="700">${papers.length} releases, by what they could be used for</text>
<text x="60" y="134" font-size="28" fill="#b9d6d2">One square per release</text>
${groups}
</svg>
`;
  write('assets/applications-banner.svg', bannerSvg);
  const bannerSrc = `/assets/applications-banner.svg?v=${crypto.createHash('sha256').update(bannerSvg).digest('hex').slice(0, 10)}`;
  const bannerAlt = `${papers.length} squares, one per release, grouped by label: ${APPS.categories.map(c => `${c.name} ${papers.filter(p => APPS.entries[p.slug].classification === c.name).length}`).join(', ')}.`;
  const cards = papers.map((p, i) => {
    const e = APPS.entries[p.slug];
    return `<article class="app-card" data-keywords="${escAttr(p.keywords.join(' ').toLowerCase())}">
<h2><span class="app-num">${num(i)}.</span> <a href="/releases/${p.slug}/">${esc(p.shortTitle)}</a></h2>
<p class="app-tag">${esc(e.classification)}</p>
<p>${esc(e.application)}</p>
</article>`;
  }).join('\n');
  const body = `<article class="applications-page"><div class="wrap">
<figure class="article-banner applications-banner">
<img src="${escAttr(bannerSrc)}" alt="${escAttr(bannerAlt)}" width="${BW}" height="${BH}" loading="eager" decoding="async" fetchpriority="high">
<figcaption>Each square is one release, grouped by the label below. The picture is drawn from the same entries as the list, so it changes as releases are added.</figcaption>
</figure>
<h1>${esc(APPS.heading)}</h1>
<p class="lede">${esc(APPS.lede)}</p>
<p>${esc(APPS.boundary)}</p>
<details class="app-key"><summary>How to read the labels</summary>
<ul>${APPS.categories.map(c => `<li><strong>${esc(c.name)}</strong>: ${esc(c.definition)}</li>`).join('')}</ul>
<p>${esc(APPS.categoryNote)}</p>
<p>${esc(counts)}</p>
</details>
<div class="listhead">
<input id="app-filter" class="catalogue-filter" data-card-selector=".app-card" data-noun="release" type="search" placeholder="Filter by topic or label — e.g. epidemic, Practical method" aria-label="Filter applications">
</div>
${cards}
</div></article>`;
  write('applications/index.html', `${head({ title: `${APPS.title} · ${CONFIG.siteName}`, description: APPS.description, canonical: url, jsonld, metaExtra, extraLinks })}
${body}
${foot}`);
  const md = `---\ntitle: "${APPS.heading}"\nurl: ${url}\nlicense: CC0-1.0\n---\n\n# ${APPS.heading}\n\n${APPS.lede}\n\n${APPS.boundary}\n\n${
    APPS.categories.map(c => `- **${c.name}**: ${c.definition}`).join('\n')}\n\n${APPS.categoryNote}\n\n${counts}\n\n${
    papers.map((p, i) => `### ${num(i)}. [${p.shortTitle}](${BASE}/releases/${p.slug}/)\n\n**${APPS.entries[p.slug].classification}.** ${APPS.entries[p.slug].application}\n`).join('\n')}`;
  write('applications/index.md', md);
}

/* /think-again/: the book page and its puzzle-by-puzzle source list. The
   book's copyright page sends readers here ("The sources for the facts are
   listed at evidencepress.org"), so the URL is permanent. Metadata lives in
   pages/think-again.json (amazonUrl is the release-day edit); the source list
   in pages/think-again-sources.json was converted from the book project's
   fact-check tables (claim, how it was checked, source). */
function thinkAgainPage() {
  const BOOK = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'think-again.json'), 'utf8'));
  const SOURCES = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'think-again-sources.json'), 'utf8'));
  const url = `${BASE}/think-again/`;
  const puzzles = SOURCES.sections.flatMap(s => s.puzzles);
  if (puzzles.length !== 100 || puzzles.some((p, i) => p.n !== i + 1))
    throw new Error('pages/think-again-sources.json: expected puzzles 1-100 in book order');
  if (puzzles.some(p => !p.rows.length))
    throw new Error('pages/think-again-sources.json: every puzzle needs at least one sourced claim');
  if (!/^97[89]\d{10}$/.test(BOOK.isbn)) throw new Error('pages/think-again.json: isbn must be ISBN-13 digits');
  const EDITIONS = (BOOK.editions || []).filter(e => e.url);
  for (const e of EDITIONS)
    if (!/^https:\/\/www\.amazon\.com\/dp\/[A-Z0-9]{10}\?tag=aphonicdrift-20$/.test(e.url))
      throw new Error(`pages/think-again.json: ${e.format} url must be an amazon.com /dp/ link carrying the Associates tag`);
  for (const e of BOOK.editions || [])
    if (e.isbn && !/^97[89]\d{10}$/.test(e.isbn)) throw new Error(`pages/think-again.json: ${e.format} isbn must be ISBN-13 digits`);
  for (const f of [BOOK.cover.webp, BOOK.cover.jpg, BOOK.og])
    if (!fs.existsSync(path.join(ROOT, f.replace(/^\//, '')))) throw new Error(`pages/think-again.json: missing ${f}`);
  const fullTitle = `${BOOK.title}: ${BOOK.subtitle}`;
  const description = BOOK.description;
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'WebPage', '@id': `${url}#page`, url, name: `${BOOK.title}: sources and fact checks`, description,
    inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` }, about: { '@id': `${url}#book` },
    datePublished: BOOK.datePublished, dateModified: BOOK.dateModified,
    image: BASE + BOOK.og, license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }, {
    '@type': 'Book', '@id': `${url}#book`, name: BOOK.title, alternativeHeadline: BOOK.subtitle,
    author: { '@id': `${BASE}/#org` }, publisher: { '@id': `${BASE}/#org` },
    isbn: BOOK.isbn, bookFormat: 'https://schema.org/Paperback', numberOfPages: 212,
    inLanguage: CONFIG.language, image: BASE + BOOK.cover.jpg, url,
    copyrightYear: 2026, copyrightHolder: { '@id': `${BASE}/#org` },
    workExample: (BOOK.editions || []).map(e => Object.assign({ '@type': 'Book',
      bookFormat: e.format === 'Kindle' ? 'https://schema.org/EBook' : e.format === 'Hardback' ? 'https://schema.org/Hardcover' : 'https://schema.org/Paperback',
      name: BOOK.title }, e.isbn ? { isbn: e.isbn } : {}))
  }] };
  const metaExtra = [
    ['og:type', 'book'], ['og:site_name', CONFIG.siteName],
    ['og:title', fullTitle], ['og:description', description], ['og:url', url],
    ['og:image', BASE + BOOK.og], ['og:image:width', '1200'], ['og:image:height', '630'],
    ['og:image:alt', BOOK.cover.alt], ['book:isbn', BOOK.isbn],
    ['twitter:card', 'summary_large_image'], ['twitter:title', fullTitle], ['twitter:description', description],
    ['twitter:image', BASE + BOOK.og]
  ].map(([k, v]) => /^(og|book):/.test(k)
    ? `<meta property="${k}" content="${escAttr(v)}">`
    : `<meta name="${k}" content="${escAttr(v)}">`).join('\n') + '\n';
  const extraLinks = `<link rel="alternate" type="text/markdown" href="${url}index.md">
<link rel="license" href="https://creativecommons.org/publicdomain/zero/1.0/">
`;
  /* Edition links are Amazon Associates links: labelled "Ad", disclosed and rel="sponsored". */
  const buy = EDITIONS.length
    ? `${esc(BOOK.availability)}<br><span class="shop-adtag">${esc(BOOK.buyTag)}</span> ${esc(BOOK.buyHeading)}: ${EDITIONS.map(e => `<a href="${escAttr(e.url)}" rel="sponsored noopener">${esc(e.format)}</a>`).join(' · ')}<br><small>${esc(BOOK.buyStatement)}</small>`
    : esc(BOOK.availability);
  const editionIsbns = (BOOK.editions || []).filter(e => e.isbnDisplay).map(e => `${e.format} ISBN ${e.isbnDisplay}`).join(' · ');
  const buyMd = EDITIONS.length
    ? `${BOOK.availability} ${BOOK.buyHeading} (${BOOK.buyTag}): ${EDITIONS.map(e => `[${e.format}](${e.url})`).join(' · ')}. ${BOOK.buyStatement}`
    : BOOK.availability;
  const rowHtml = r => `<li><span class="ta-claim">${inline(r.claim)}</span> <span class="ta-source">${inline(r.source)}</span> <span class="ta-check">${inline(r.check)}</span></li>`;
  const puzzleHtml = p => `<section class="ta-puzzle" id="puzzle-${p.n}" aria-labelledby="puzzle-${p.n}-title">
<h3 id="puzzle-${p.n}-title">${p.n}. ${esc(p.title)}</h3>
<ul class="ta-sources">${p.rows.map(rowHtml).join('')}</ul>
${p.health.length ? `<h4>Health check</h4>
<ul class="ta-sources">${p.health.map(rowHtml).join('')}</ul>` : ''}
</section>`;
  const body = `<article class="release think-again"><div class="wrap"><div class="prose">
<p class="kicker">${esc(BOOK.kicker)}</p>
<div class="ta-head">
<picture class="ta-cover"><source srcset="${escAttr(BOOK.cover.webp)}" type="image/webp"><img src="${escAttr(BOOK.cover.jpg)}" alt="${escAttr(BOOK.cover.alt)}" width="${BOOK.cover.width}" height="${BOOK.cover.height}" loading="eager" decoding="async"></picture>
<div>
<h1>${esc(BOOK.title)}</h1>
<p class="standfirst">${esc(BOOK.subtitle)}</p>
${BOOK.summary.map(t => `<p>${inline(t)}</p>`).join('\n')}
<p class="ta-facts">${esc(editionIsbns || 'ISBN ' + BOOK.isbnDisplay)} · ${esc(BOOK.format)} · Evidence Press, 2026<br>${buy}</p>
</div>
</div>
<div class="body">
<h2 id="how-the-facts-were-checked">${esc(BOOK.methodHeading)}</h2>
${BOOK.method.map(t => `<p>${inline(t)}</p>`).join('\n')}
<h2 id="reading-the-source-list">${esc(BOOK.keyHeading)}</h2>
${BOOK.key.map(t => `<p>${inline(t)}</p>`).join('\n')}
<h2 id="sources">${esc(BOOK.sourcesHeading)}</h2>
${SOURCES.sections.map(s => `<details class="companion-essay ta-section" id="section-${s.letter.toLowerCase()}"><summary>${esc(s.letter)}. ${esc(s.name)}<span class="companion-note">Puzzles ${s.first}–${s.last}</span></summary>
<div class="companion-body">
${s.puzzles.map(puzzleHtml).join('\n')}
</div></details>`).join('\n')}
<p class="note">${inline(BOOK.rights)}</p>
</div>
</div></div></article>`;
  write('think-again/index.html', `${head({ title: `${fullTitle} · ${CONFIG.siteName}`, description, canonical: url, jsonld, metaExtra, extraLinks })}
${body}
${foot}`);
  const rowMd = r => `- ${r.claim}. Source: ${r.source}. (${r.check})`;
  const md = `---\ntitle: "${fullTitle}"\nurl: ${url}\nisbn: ${BOOK.isbn}\nlicense: CC0-1.0 (this source list; the book itself is all rights reserved)\n---\n\n# ${fullTitle}\n\n${
    BOOK.summary.join('\n\n')}\n\n${editionIsbns || 'ISBN ' + BOOK.isbnDisplay} · ${BOOK.format} · Evidence Press, 2026. ${buyMd}\n\n## ${BOOK.methodHeading}\n\n${
    BOOK.method.join('\n\n')}\n\n## ${BOOK.keyHeading}\n\n${BOOK.key.join('\n\n')}\n\n## ${BOOK.sourcesHeading}\n\n${
    SOURCES.sections.map(s => `### ${s.letter}. ${s.name} (puzzles ${s.first}–${s.last})\n\n${
      s.puzzles.map(p => `#### ${p.n}. ${p.title}\n\n${p.rows.map(rowMd).join('\n')}\n${p.health.length ? `\nHealth check:\n\n${p.health.map(rowMd).join('\n')}\n` : ''}`).join('\n')}`).join('\n')}\n${BOOK.rights}\n`;
  write('think-again/index.md', md);
}

/* /connected-history/: the book page for A Connected History of Science and
   Technology (edited by Ian Pitchford). The book is all rights reserved and in
   KDP Select, so this page carries no free text of the book and no CC0 licence.
   Metadata lives in pages/connected-history.json (edition URLs and ISBNs are the
   release-day edits). */
function connectedHistoryPage() {
  const BOOK = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'connected-history.json'), 'utf8'));
  const url = `${BASE}/connected-history/`;
  const EDITIONS = (BOOK.editions || []).filter(e => e.url);
  for (const e of EDITIONS)
    if (!/^https:\/\/www\.amazon\.com\/dp\/[A-Z0-9]{10}\?tag=aphonicdrift-20$/.test(e.url))
      throw new Error(`pages/connected-history.json: ${e.format} url must be an amazon.com /dp/ link carrying the Associates tag`);
  for (const e of BOOK.editions || [])
    if (e.isbn && !/^97[89]\d{10}$/.test(e.isbn)) throw new Error(`pages/connected-history.json: ${e.format} isbn must be ISBN-13 digits`);
  for (const f of [BOOK.cover.webp, BOOK.cover.jpg, BOOK.og])
    if (!fs.existsSync(path.join(ROOT, f.replace(/^\//, '')))) throw new Error(`pages/connected-history.json: missing ${f}`);
  if (!Array.isArray(BOOK.parts) || BOOK.parts.length !== 12) throw new Error('pages/connected-history.json: expected twelve parts');
  const fullTitle = `${BOOK.title}: ${BOOK.subtitle}`;
  const description = BOOK.description;
  const editor = { '@type': 'Person', name: BOOK.editor };
  const jsonld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'WebPage', '@id': `${url}#page`, url, name: fullTitle, description,
    inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` }, about: { '@id': `${url}#book` },
    datePublished: BOOK.datePublished, dateModified: BOOK.dateModified, image: BASE + BOOK.og
  }, {
    '@type': 'Book', '@id': `${url}#book`, name: BOOK.title, alternativeHeadline: BOOK.subtitle,
    editor, publisher: { '@id': `${BASE}/#org` }, inLanguage: CONFIG.language, image: BASE + BOOK.cover.jpg, url,
    copyrightYear: 2026, copyrightHolder: editor,
    workExample: (BOOK.editions || []).map(e => Object.assign({ '@type': 'Book',
      bookFormat: e.format === 'Kindle' ? 'https://schema.org/EBook' : e.format === 'Hardback' ? 'https://schema.org/Hardcover' : 'https://schema.org/Paperback',
      name: BOOK.title }, e.isbn ? { isbn: e.isbn } : {}))
  }] };
  const metaExtra = [
    ['og:type', 'book'], ['og:site_name', CONFIG.siteName],
    ['og:title', fullTitle], ['og:description', description], ['og:url', url],
    ['og:image', BASE + BOOK.og], ['og:image:width', '1200'], ['og:image:height', '630'],
    ['og:image:alt', BOOK.cover.alt],
    ['twitter:card', 'summary_large_image'], ['twitter:title', fullTitle], ['twitter:description', description],
    ['twitter:image', BASE + BOOK.og]
  ].map(([k, v]) => /^(og|book):/.test(k)
    ? `<meta property="${k}" content="${escAttr(v)}">`
    : `<meta name="${k}" content="${escAttr(v)}">`).join('\n') + '\n';
  const extraLinks = `<link rel="alternate" type="text/markdown" href="${url}index.md">
`;
  /* Edition links are Amazon Associates links: labelled "Ad", disclosed and rel="sponsored". */
  const buy = EDITIONS.length
    ? `${esc(BOOK.availability)}<br><span class="shop-adtag">${esc(BOOK.buyTag)}</span> ${esc(BOOK.buyHeading)}: ${EDITIONS.map(e => `<a href="${escAttr(e.url)}" rel="sponsored noopener">${esc(e.format)}</a>`).join(' · ')}<br><small>${esc(BOOK.buyStatement)}</small>`
    : esc(BOOK.availability);
  const audio = BOOK.audiobook ? `<br><a href="${escAttr(BOOK.audiobook.url)}" rel="noopener">${esc(BOOK.audiobook.label)}</a><br><small>${esc(BOOK.audiobook.note)}</small>` : '';
  const editionIsbns = (BOOK.editions || []).filter(e => e.isbnDisplay).map(e => `${e.format} ISBN ${e.isbnDisplay}`).join(' · ');
  const facts = [editionIsbns, BOOK.format, 'Evidence Press, 2026'].filter(Boolean).join(' · ');
  const body = `<article class="release think-again connected-history"><div class="wrap"><div class="prose">
<p class="kicker">${esc(BOOK.kicker)}</p>
<div class="ta-head">
<picture class="ta-cover"><source srcset="${escAttr(BOOK.cover.webp)}" type="image/webp"><img src="${escAttr(BOOK.cover.jpg)}" alt="${escAttr(BOOK.cover.alt)}" width="${BOOK.cover.width}" height="${BOOK.cover.height}" loading="eager" decoding="async"></picture>
<div>
<h1>${esc(BOOK.title)}</h1>
<p class="standfirst">${esc(BOOK.subtitle)}</p>
<p>Edited by ${esc(BOOK.editor)}</p>
${BOOK.summary.map(t => `<p>${inline(t)}</p>`).join('\n')}
<p class="ta-facts">${esc(facts)}<br>${buy}${audio}</p>
</div>
</div>
<div class="body">
<h2 id="periods">${esc(BOOK.partsHeading)}</h2>
<p>${inline(BOOK.partsIntro)}</p>
<ol class="ch-parts">${BOOK.parts.map(p => `<li><span class="ch-dates">${esc(p.dates)}</span> · ${esc(p.title)}</li>`).join('')}</ol>
<h2 id="evidence">${esc(BOOK.methodHeading)}</h2>
${BOOK.method.map(t => `<p>${inline(t)}</p>`).join('\n')}
<h2 id="lectures">${esc(BOOK.exploreHeading)}</h2>
<p>${inline(BOOK.explore)}</p>
<p class="note">${inline(BOOK.rights)}</p>
</div>
</div></div></article>`;
  write('connected-history/index.html', `${head({ title: `${fullTitle} · ${CONFIG.siteName}`, description, canonical: url, jsonld, metaExtra, extraLinks })}
${body}
${foot}`);
  const buyMd = EDITIONS.length
    ? `${BOOK.availability} ${BOOK.buyHeading} (${BOOK.buyTag}): ${EDITIONS.map(e => `[${e.format}](${e.url})`).join(' · ')}. ${BOOK.buyStatement}`
    : BOOK.availability;
  const audioMd = BOOK.audiobook ? ` [${BOOK.audiobook.label}](${BOOK.audiobook.url}). ${BOOK.audiobook.note}` : '';
  write('connected-history/index.md', `---\ntitle: "${fullTitle}"\neditor: ${BOOK.editor}\nurl: ${url}\n---\n\n# ${fullTitle}\n\nEdited by ${BOOK.editor}\n\n${
    BOOK.summary.join('\n\n')}\n\n${facts}. ${buyMd}${audioMd}\n\n## ${BOOK.partsHeading}\n\n${BOOK.partsIntro}\n\n${
    BOOK.parts.map((p, i) => `${i + 1}. ${p.dates} · ${p.title}`).join('\n')}\n\n## ${BOOK.methodHeading}\n\n${
    BOOK.method.join('\n\n')}\n\n## ${BOOK.exploreHeading}\n\n${BOOK.explore}\n\n${BOOK.rights}\n`);
}
/* /why-minds-break/: the book page for Ian Pitchford's Why Minds Break, with
   one summary page per chapter at /why-minds-break/chapter-N/. The summaries
   are written for the site, not extracted from the book: the Kindle edition is
   in KDP Select, which forbids the book's text being online. Metadata lives in
   pages/why-minds-break.json (edition URLs and ISBNs are the release-day
   edit); the summaries in pages/why-minds-break-chapters.json. */
function whyMindsBreakPages() {
  const BOOK = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'why-minds-break.json'), 'utf8'));
  const { chapters } = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', 'why-minds-break-chapters.json'), 'utf8'));
  const root = `${BASE}/why-minds-break/`;
  if (chapters.length !== 10 || chapters.some((c, i) => c.n !== i + 1))
    throw new Error('pages/why-minds-break-chapters.json: expected chapters 1-10 in order');
  for (const c of chapters)
    if (!c.dek || c.summary.length < 3 || c.questions.length !== 3)
      throw new Error(`pages/why-minds-break-chapters.json: chapter ${c.n} needs a dek, a summary and three questions`);
  const EDITIONS = BOOK.editions.filter(e => e.url);
  for (const e of EDITIONS)
    if (!/^https:\/\/www\.amazon\.com\/dp\/[A-Z0-9]{10}\?tag=aphonicdrift-20$/.test(e.url))
      throw new Error(`pages/why-minds-break.json: ${e.format} url must be an amazon.com /dp/ link carrying the Associates tag`);
  for (const e of BOOK.editions)
    if (e.isbn && !/^97[89]\d{10}$/.test(e.isbn)) throw new Error(`pages/why-minds-break.json: ${e.format} isbn must be ISBN-13 digits`);
  for (const f of [BOOK.cover.webp, BOOK.cover.jpg, BOOK.og])
    if (!fs.existsSync(path.join(ROOT, f.replace(/^\//, '')))) throw new Error(`pages/why-minds-break.json: missing ${f}`);
  /* Optional film about the book: a YouTube watch URL, embedded privacy-enhanced like article films. */
  const FILM = BOOK.film || null, filmId = FILM && youtubeId(FILM.url);
  if (FILM && (!filmId || !FILM.heading || !FILM.title || !FILM.description || !/^\d{4}-\d{2}-\d{2}$/.test(FILM.uploadDate) || !/^PT(\d+M)?\d+S$/.test(FILM.duration)))
    throw new Error('pages/why-minds-break.json: film needs a YouTube url, heading, title, description, uploadDate (YYYY-MM-DD) and duration (PT…S)');
  const fullTitle = `${BOOK.title}: ${BOOK.subtitle}`;
  const chapterUrl = c => `${root}chapter-${c.n}/`;
  const person = { '@type': 'Person', '@id': `${root}#author`, name: BOOK.author };
  const bookNode = {
    '@type': 'Book', '@id': `${root}#book`, name: BOOK.title, alternativeHeadline: BOOK.subtitle,
    author: person, inLanguage: CONFIG.language, image: BASE + BOOK.cover.jpg, url: root,
    numberOfPages: 303, copyrightYear: 2026, copyrightHolder: { '@id': `${root}#author` },
    hasPart: chapters.map(c => ({ '@type': 'Chapter', position: c.n, name: c.title, url: chapterUrl(c) })),
    workExample: BOOK.editions.map(e => Object.assign({ '@type': 'Book', name: BOOK.title,
      bookFormat: e.format === 'Kindle' ? 'https://schema.org/EBook' : e.format === 'Hardback' ? 'https://schema.org/Hardcover' : 'https://schema.org/Paperback' },
      e.isbn ? { isbn: e.isbn } : {}, e.url ? { url: e.url } : {}))
  };
  const meta = (title, description, url) => [
    ['og:type', 'book'], ['og:site_name', CONFIG.siteName], ['og:title', title], ['og:description', description],
    ['og:url', url], ['og:image', BASE + BOOK.og], ['og:image:width', '1200'], ['og:image:height', '630'],
    ['og:image:alt', BOOK.cover.alt], ['twitter:card', 'summary_large_image'], ['twitter:title', title],
    ['twitter:description', description], ['twitter:image', BASE + BOOK.og]
  ].map(([k, v]) => /^og:/.test(k) ? `<meta property="${k}" content="${escAttr(v)}">` : `<meta name="${k}" content="${escAttr(v)}">`).join('\n') + '\n';
  const links = url => `<link rel="alternate" type="text/markdown" href="${url}index.md">\n`;
  /* Edition links are Amazon Associates links: labelled "Ad", disclosed and rel="sponsored". */
  const buy = EDITIONS.length
    ? `${esc(BOOK.availability)}<br><span class="shop-adtag">${esc(BOOK.buyTag)}</span> ${esc(BOOK.buyHeading)}: ${EDITIONS.map(e => `<a href="${escAttr(e.url)}" rel="sponsored noopener">${esc(e.format)}</a>`).join(' · ')}<br><small>${esc(BOOK.buyStatement)}</small>`
    : esc(BOOK.availability);
  const buyMd = EDITIONS.length
    ? `${BOOK.availability} ${BOOK.buyHeading} (${BOOK.buyTag}): ${EDITIONS.map(e => `[${e.format}](${e.url})`).join(' · ')}. ${BOOK.buyStatement}`
    : BOOK.availability;
  const isbns = BOOK.editions.filter(e => e.isbnDisplay).map(e => `${e.format} ISBN ${e.isbnDisplay}`).join(' · ');
  const facts = [isbns, BOOK.format, '2026'].filter(Boolean).join(' · ');
  const cover = (eager) => `<picture class="ta-cover"><source srcset="${escAttr(BOOK.cover.webp)}" type="image/webp"><img src="${escAttr(BOOK.cover.jpg)}" alt="${escAttr(BOOK.cover.alt)}" width="${BOOK.cover.width}" height="${BOOK.cover.height}" loading="${eager ? 'eager' : 'lazy'}" decoding="async"></picture>`;

  /* The book page. */
  const contents = chapters.map(c => `<li><a href="${chapterUrl(c)}"><strong>${c.n}. ${esc(c.title)}</strong></a><br>${inline(c.dek)}</li>`).join('\n');
  const bookBody = `<article class="release think-again why-minds-break"><div class="wrap"><div class="prose">
<p class="kicker">${esc(BOOK.kicker)}</p>
<div class="ta-head">
${cover(true)}
<div>
<h1>${esc(BOOK.title)}</h1>
<p class="standfirst">${esc(BOOK.subtitle)}</p>
<p><strong>${esc(BOOK.author)}</strong></p>
${BOOK.summary.map(t => `<p>${inline(t)}</p>`).join('\n')}
<p class="ta-facts">${esc(facts)}<br>${buy}</p>
</div>
</div>
<div class="body">
${FILM ? `<h2 id="the-film">${esc(FILM.heading)}</h2>
<figure class="media">${videoPlayer(filmId, FILM.title, '/assets/og/why-minds-break.png')}<figcaption>${esc(FILM.title)} · <a href="${escAttr(FILM.url)}" rel="noopener">Watch on YouTube</a>${FILM.note ? `<br>${esc(FILM.note)}` : ''}</figcaption></figure>
<p>${inline(FILM.description)}</p>
` : ''}<h2 id="films-and-essays">${esc(BOOK.companion.heading)}</h2>
<p>${esc(BOOK.companion.description)}</p>
<p><a href="${escAttr(BOOK.companion.url)}"><strong>${esc(BOOK.companion.linkLabel)}</strong></a></p>
<h2 id="minds-explored">Explore the wider science</h2>
<p><a href="/minds-explored/"><strong>Minds Explored</strong></a> connects university lectures with original guides and learning paths across psychology, neuroscience and human behaviour. Follow a question from the book, explore related fields and save a reading or viewing list.</p>
<h2 id="the-chapters">${esc(BOOK.chaptersHeading)}</h2>
<p>${inline(BOOK.chaptersIntro)}</p>
<ol class="wmb-contents">
${contents}
</ol>
<h2 id="the-author">About the author</h2>
<p>${inline(BOOK.bio)}</p>
<h2 id="challenging-the-book">${esc(BOOK.challengeHeading)}</h2>
<p>${inline(BOOK.challenge)}</p>
<p class="note">${inline(BOOK.rights)}</p>
</div>
</div></div></article>`;
  const bookLd = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
    '@type': 'WebPage', '@id': `${root}#page`, url: root, name: fullTitle, description: BOOK.description,
    inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` }, about: { '@id': `${root}#book` },
    datePublished: BOOK.datePublished, dateModified: BOOK.dateModified, image: BASE + BOOK.og
  }, bookNode, ...(FILM ? [{
    '@type': 'VideoObject', '@id': `${root}#film`, name: FILM.title, description: FILM.description,
    url: FILM.url, embedUrl: `https://www.youtube-nocookie.com/embed/${filmId}`, thumbnailUrl: `https://i.ytimg.com/vi/${filmId}/hqdefault.jpg`,
    uploadDate: FILM.uploadDate, duration: FILM.duration, inLanguage: CONFIG.language, about: { '@id': `${root}#book` }
  }] : [])] };
  /* Cloudflare's Email Obfuscation rewrites literal addresses and every mailto:
     link in served HTML, so the live page would never equal the build and the
     post-deploy readback would refuse it. The address is therefore plain text
     (no mailto: link) with its @ written as a character reference, which
     browsers show unchanged and Cloudflare leaves byte-identical. */
  const noObfuscate = html => html.replace(/([A-Za-z0-9._%+-]+)@(evidencepress\.org)/g, '$1&#64;$2');
  write('why-minds-break/index.html', `${head({ title: `${fullTitle} · ${CONFIG.siteName}`, description: BOOK.description, canonical: root, jsonld: bookLd, metaExtra: meta(fullTitle, BOOK.description, root), extraLinks: links(root) })}
${noObfuscate(bookBody)}
${foot}`);
  write('why-minds-break/index.md', `---\ntitle: "${fullTitle}"\nauthor: ${BOOK.author}\nurl: ${root}\n---\n\n# ${fullTitle}\n\n${BOOK.author}\n\n${
    BOOK.summary.join('\n\n')}\n\n${facts}. ${buyMd}\n\n${FILM ? `## ${FILM.heading}\n\n[${FILM.title}](${FILM.url}): ${FILM.description}${FILM.note ? ` ${FILM.note}` : ''}\n\n` : ''}## ${BOOK.companion.heading}\n\n${BOOK.companion.description}\n\n[${BOOK.companion.linkLabel}](${BASE}${BOOK.companion.url})\n\n## Explore the wider science\n\n[Minds Explored](${BASE}/minds-explored/) connects university lectures, original guides and learning paths across psychology, neuroscience and human behaviour.\n\n## ${BOOK.chaptersHeading}\n\n${BOOK.chaptersIntro}\n\n${
    chapters.map(c => `${c.n}. [${c.title}](${chapterUrl(c)}): ${c.dek}`).join('\n')}\n\n## About the author\n\n${BOOK.bio}\n\n## ${BOOK.challengeHeading}\n\n${BOOK.challenge}\n\n${BOOK.rights}\n`);

  /* One page per chapter. */
  for (const c of chapters) {
    const url = chapterUrl(c);
    const prev = chapters[c.n - 2], next = chapters[c.n];
    const title = `Chapter ${c.n}. ${c.title}`;
    const description = `${BOOK.title}, chapter ${c.n}: ${c.dek}`;
    const nav = `<nav class="wmb-nav" aria-label="Chapters">${prev ? `<a href="${chapterUrl(prev)}" rel="prev">← ${prev.n}. ${esc(prev.title)}</a>` : '<span></span>'}<a href="${root}">All chapters</a>${next ? `<a href="${chapterUrl(next)}" rel="next">${next.n}. ${esc(next.title)} →</a>` : '<span></span>'}</nav>`;
    const body = `<article class="release think-again why-minds-break"><div class="wrap"><div class="prose">
<p class="kicker"><a href="${root}">${esc(BOOK.title)}</a> · ${esc(BOOK.author)} · Chapter ${c.n} of ${chapters.length}</p>
<h1>${esc(c.title)}</h1>
<p class="standfirst">${inline(c.dek)}</p>
<div class="body">
${c.summary.map(t => `<p>${inline(t)}</p>`).join('\n')}
<h2 id="questions">Questions the chapter asks</h2>
<ul>${c.questions.map(q => `<li>${inline(q)}</li>`).join('')}</ul>
<p class="note">This is a summary of the chapter, written for this site; it is not an extract from the book. ${esc(BOOK.availability)}</p>
${nav}
<p class="note">${inline(BOOK.rights)}</p>
</div>
</div></div></article>`;
    const ld = { '@context': 'https://schema.org', '@graph': [websiteNode(), {
      '@type': 'WebPage', '@id': `${url}#page`, url, name: `${title} · ${BOOK.title}`, description,
      inLanguage: CONFIG.language, isPartOf: { '@id': `${BASE}/#website` },
      about: { '@type': 'Chapter', position: c.n, name: c.title, isPartOf: { '@id': `${root}#book` } },
      datePublished: BOOK.datePublished, dateModified: BOOK.dateModified, image: BASE + BOOK.og
    }, bookNode] };
    write(`why-minds-break/chapter-${c.n}/index.html`, `${head({ title: `${title} · ${BOOK.title} · ${CONFIG.siteName}`, description, canonical: url, jsonld: ld, metaExtra: meta(`${title} · ${BOOK.title}`, description, url), extraLinks: links(url) })}
${body}
${foot}`);
    write(`why-minds-break/chapter-${c.n}/index.md`, `---\ntitle: "${title}"\nbook: "${fullTitle}"\nauthor: ${BOOK.author}\nurl: ${url}\n---\n\n# ${title}\n\n${c.dek}\n\n${
      c.summary.join('\n\n')}\n\n## Questions the chapter asks\n\n${c.questions.map(q => `- ${q}`).join('\n')}\n\nThis is a summary of the chapter, written for this site; it is not an extract from the book. ${BOOK.availability}\n\n${BOOK.rights}\n`);
  }
}

/* ------------------------------------------ plain-English companion essay */
function companionParts(companion) {
  const raw = fs.readFileSync(path.join(ROOT, 'pages', companion.mdFile), 'utf8');
  const body = raw.replace(/^# .*\n+/, '').replace(/^## /gm, '### ');
  const html = `<details class="companion-essay">
<summary>${esc(companion.summaryTitle)}<span class="companion-note">${esc(companion.summaryNote)}</span></summary>
<div class="companion-body">${markdown(body).replace(/ id="/g, ' id="plain-')}</div>
</details>`;
  const md = `## ${companion.mdHeading}\n\n${body.trim()}\n\n`;
  return { html, md };
}

function simplePage(rel, title, description, mdFile, type, opts = {}) {
  const url = `${BASE}/${rel}`;
  const pageId = `${url}#page`;
  const associatedMedia = [
    ...(opts.audio ? [{ '@id': `${url}#audio` }] : []),
    ...(opts.video ? [{ '@id': `${url}#video` }] : [])
  ];
  const pageNode = {
    '@type': type, '@id': pageId, url, name: title, description,
    ...(opts.og ? { image: BASE + opts.og, thumbnailUrl: BASE + opts.og } : {}),
    ...(opts.datePublished ? { datePublished: opts.datePublished, dateModified: opts.dateModified || opts.datePublished } : {}),
    ...(opts.sameAs && opts.sameAs.length ? { sameAs: opts.sameAs } : {}),
    ...(opts.identifier ? { identifier: opts.identifier } : {}),
    ...(associatedMedia.length ? { associatedMedia } : {}),
    inLanguage: CONFIG.language,
    ...(opts.allRightsReserved ? {} : { license: 'https://creativecommons.org/publicdomain/zero/1.0/' }),
    isPartOf: opts.article ? { '@id': `${BASE}/articles/#collection` } : { '@id': `${BASE}/#website` },
    ...(opts.article ? {
      headline: opts.article.title,
      ...articleAttribution(opts.article, CONFIG.publisher, BASE),
      publisher: { '@id': `${BASE}/#org` },
      keywords: opts.article.topics,
      wordCount: opts.article.wordCount,
      timeRequired: `PT${opts.article.readingMinutes}M`,
      citation: opts.article.sources.map(source => source.url)
    } : {})
  };
  const audioNode = opts.audio ? [{
    '@type': 'AudioObject', '@id': `${url}#audio`,
    name: opts.audio.name,
    description: opts.audio.description,
    contentUrl: BASE + opts.audio.url,
    encodingFormat: 'audio/mpeg',
    contentSize: String(opts.audio.bytes),
    duration: opts.audio.duration,
    uploadDate: opts.datePublished,
    inLanguage: CONFIG.language,
    transcript: opts.audio.transcript,
    identifier: { '@type': 'PropertyValue', propertyID: 'sha256', value: opts.audio.sha256 },
    isPartOf: { '@id': pageId },
    license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }] : [];
  const videoNode = opts.video ? [{
    '@type': 'VideoObject', '@id': `${url}#video`,
    name: opts.video.name,
    description: opts.video.description,
    url: opts.video.url,
    embedUrl: opts.video.embedUrl,
    thumbnailUrl: opts.video.thumbnailUrl,
    uploadDate: opts.datePublished,
    inLanguage: CONFIG.language,
    publisher: { '@id': `${BASE}/#org` },
    isPartOf: { '@id': pageId }
  }] : [];
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    websiteNode(), pageNode, ...(opts.extraNodes || []), ...audioNode, ...videoNode
  ] };
  const social = [
    ['og:type', opts.datePublished ? 'article' : 'website'],
    ['og:site_name', CONFIG.siteName],
    ['og:title', title], ['og:description', description], ['og:url', url],
    ...(opts.og ? [['og:image', BASE + opts.og], ['og:image:width', '1200'], ['og:image:height', '630']] : []),
    ...(opts.datePublished ? [['article:published_time', iso(opts.datePublished)]] : []),
    ['twitter:card', opts.og ? 'summary_large_image' : 'summary'],
    ['twitter:title', title], ['twitter:description', description],
    ...(opts.og ? [['twitter:image', BASE + opts.og]] : [])
  ].map(([k, v]) => k.startsWith('og:') || k.startsWith('article:')
    ? `<meta property="${k}" content="${escAttr(v)}">`
    : `<meta name="${k}" content="${escAttr(v)}">`).join('\n') + '\n';
  const extraLinks = [
    `<link rel="alternate" type="text/markdown" href="${url}index.md">`,
    ...(opts.machineRecord ? [`<link rel="describedby" type="application/json" href="${url}index.json">`] : []),
    ...(opts.audio ? [
      `<link rel="item" type="audio/mpeg" href="${BASE + opts.audio.url}">`,
      `<link rel="alternate" type="text/plain" href="${BASE + opts.audio.transcriptUrl}" title="Audio transcript">`
    ] : []),
    ...(opts.video ? [`<link rel="item" type="text/html" href="${escAttr(opts.video.url)}" title="Video overview">`] : []),
    ...(opts.citeAs ? [`<link rel="cite-as" href="${escAttr(opts.citeAs)}">`] : []),
    ...(opts.article ? [`<link rel="describedby" type="application/json" href="${url}article.json">`] : []),
    ...(opts.allRightsReserved ? [] : [`<link rel="license" href="https://creativecommons.org/publicdomain/zero/1.0/">`])
  ].join('\n') + '\n';
  const audioHtml = opts.audio ? `<section class="standalone-audio" aria-labelledby="standalone-audio-title">
    <div class="standalone-audio-copy">
      <strong id="standalone-audio-title">Audio overview</strong>
      <span>${esc(opts.audio.durationLabel)} · AI-generated voice · transcript is the source text</span>
    </div>
    <audio controls preload="metadata" src="${escAttr(opts.audio.url)}">
      <a href="${escAttr(opts.audio.url)}" download>Download the MP3 briefing</a>
    </audio>
    <p class="audio-links"><a href="${escAttr(opts.audio.url)}" download>Download MP3</a> · <a href="${escAttr(opts.audio.transcriptUrl)}">Plain-text transcript</a></p>
    <details class="audio-transcript"><summary>Read the transcript on this page</summary><div>${markdown(opts.audio.transcript)}</div></details>
  </section>` : '';
  const briefingsHtml = opts.releaseLayout && (opts.audio || opts.video) ? `<div class="briefings">
    ${opts.audio ? `<div class="listen">
      <button class="play" aria-label="Play audio briefing" data-audio="standalone-briefing-audio">▶</button>
      <div class="listen-meta"><strong>Listen to this briefing</strong><span>${esc(opts.audio.durationLabel)} · AI-generated voice · <a href="${escAttr(opts.audio.url)}" download>download</a> · <a href="${escAttr(opts.audio.transcriptUrl)}">transcript</a></span>
      <audio id="standalone-briefing-audio" preload="metadata" src="${escAttr(opts.audio.url)}"></audio></div>
    </div>` : ''}
    ${opts.video ? `<div class="listen watch">
      <a class="play" href="${escAttr(opts.video.url)}" rel="noopener" aria-label="Watch the video briefing">▶</a>
      <div class="listen-meta"><strong>Watch this briefing</strong><span>Video overview · YouTube · <a href="${escAttr(opts.video.url)}" rel="noopener">watch</a> · <a href="#media">play on this page</a></span></div>
    </div>` : ''}
  </div>` : '';
  const videoHtml = opts.video ? `<section class="media-section"><h2 id="media">Media</h2>
    <figure class="media">${videoPlayer(youtubeId(opts.video.url), opts.video.name, opts.og || '/assets/og/site.png')}
    <figcaption>${esc(opts.video.name)} · <a href="${escAttr(opts.video.url)}" rel="noopener">Watch on YouTube</a></figcaption></figure>
  </section>` : '';
  const resourcesHtml = opts.resources && opts.resources.length ? `<section class="page-resources" aria-labelledby="page-resources-title">
    <h2 id="page-resources-title">Use the public materials</h2>
    <div class="page-resource-grid">${opts.resources.map(resource => `<div class="page-resource">
      <strong>${esc(resource.label)}</strong>
      ${resource.url ? `<a href="${escAttr(resource.url)}" rel="noopener">${esc(resource.linkText || resource.url)}</a>` : '<span class="pending-link">Pending final publication metadata</span>'}
      ${resource.detail ? `<small>${esc(resource.detail)}</small>` : ''}
    </div>`).join('')}</div>
  </section>` : '';
  const resourcesAside = opts.resources && opts.resources.length ? `<aside class="factbox standalone-factbox" aria-label="Key facts and public materials">
    <h2>Use the public materials</h2>
    <dl>${opts.resources.map(resource => `<dt>${esc(resource.label)}</dt><dd>${resource.url ? `<a href="${escAttr(resource.url)}" rel="noopener">${esc(resource.linkText || resource.url)}</a>` : '<span class="pending-link">Pending final publication metadata</span>'}${resource.detail ? `<small class="fact-detail">${esc(resource.detail)}</small>` : ''}</dd>`).join('')}
      <dt>Licence</dt><dd><a href="https://creativecommons.org/publicdomain/zero/1.0/" rel="noopener">CC0 1.0</a></dd>
      ${opts.sidebarStatus ? `<dt>Status</dt><dd>${esc(opts.sidebarStatus)}</dd>` : ''}
      ${opts.article ? `<dt>Article details</dt><dd>${esc(opts.article.articleClass)} · about ${opts.article.readingMinutes} minutes${opts.article.byline ? ` · by ${esc(opts.article.byline)}` : ''}</dd><dt>Edit</dt><dd><a href="${escAttr(articleRecord(opts.article).editUrl)}" rel="noopener">Article text</a> · <a href="${escAttr(articleRecord(opts.article).metadataEditUrl)}" rel="noopener">Title, dates or sources</a></dd><dt>Article record</dt><dd><a href="${url}article.json">article.json</a></dd>` : ''}
    </dl>
  </aside>` : '';
  const sourceRel = opts.sourcePath || path.join('pages', mdFile);
  const sourcePath = path.resolve(ROOT, sourceRel);
  if (sourcePath !== ROOT && !sourcePath.startsWith(ROOT + path.sep))
    throw new Error(`refusing to read page source outside repository: ${sourceRel}`);
  const sourceText = fs.readFileSync(sourcePath, 'utf8');
  let bodySource = opts.sourceIncludesTitle
    ? sourceText.replace(/^#\s+.*(?:\r?\n)+/, '')
    : sourceText;
  for (const [from, to] of opts.sourceLinkReplacements || [])
    bodySource = bodySource.split(from).join(to);
  const bodyHtml = `${opts.programmeLayout ? sectionedMarkdown(bodySource, 'productivity') : markdown(bodySource)}${videoHtml}${opts.article || opts.video ? supportInvitation() : ''}`;
  const programmeNavHtml = opts.programmeNav && opts.programmeNav.length ? `<nav class="productivity-map" aria-label="Productivity programme sections">
    ${opts.programmeNav.map(item => `<a href="${escAttr(item.url)}"><strong>${esc(item.label)}</strong><span>${esc(item.detail)}</span></a>`).join('')}
  </nav>` : '';
  const companion = opts.companion ? companionParts(opts.companion) : { html: '', md: '' };
  const coverHtml = opts.art ? `<div class="cover"><img src="${opts.art}" alt="" loading="eager"></div>` : '';
  const headingHtml = `${opts.kicker ? `<p class="kicker">${esc(opts.kicker)}</p>` : ''}
    <h1>${esc(title)}</h1>
    ${opts.standfirst ? `<p class="standfirst">${inline(opts.standfirst)}</p>` : ''}`;
  const pageHtml = opts.programmeLayout ? `<article class="productivity-landing"><div class="wrap">
    <section class="productivity-lead" aria-labelledby="productivity-title">
      ${opts.art ? `<img class="release-wall" src="${escAttr(opts.art)}" alt="" width="2400" height="834">` : ''}
      <div class="introduction">
        ${opts.kicker ? `<p class="kicker">${esc(opts.kicker)}</p>` : ''}
        <h1 id="productivity-title">${esc(title)}</h1>
        ${opts.standfirst ? `<p class="standfirst">${inline(opts.standfirst)}</p>` : ''}
        ${opts.primaryAction ? `<p class="productivity-action"><a href="${escAttr(opts.primaryAction.url)}">${esc(opts.primaryAction.label)}</a></p>` : ''}
      </div>
    </section>
    ${opts.evidenceBoundary ? `<p class="productivity-note">${inline(opts.evidenceBoundary)}</p>` : ''}
    ${programmeNavHtml}
    <div class="productivity-sections">${bodyHtml}</div>
  </div></article>` : opts.releaseLayout ? `<article class="release standalone-release"><div class="wrap">
    ${coverHtml}
    ${headingHtml}
    ${opts.article ? articleBoundaryHtml(opts.article) : ''}
    ${briefingsHtml}
    <div class="release-grid"><div class="body">${articleCorrectionsHtml(opts.article || { corrections: [] })}${companion.html}${bodyHtml}${opts.article ? articleReferencesHtml(opts.article) + articleEditHtml(opts.article) : ''}</div>${resourcesAside}</div>
  </div></article>` : `<article class="release"><div class="wrap"><div class="prose">
    ${coverHtml}
    ${headingHtml}
    ${audioHtml}
    ${resourcesHtml}
    <div class="body">${companion.html}${bodyHtml}</div>
  </div></div></article>`;

  const programmeStyle = opts.programmeLayout ? `<link rel="stylesheet" href="/assets/${PRODUCTIVITY_CSS_ASSET}">\n` : '';
  const html = `${head({ title: `${title} · ${CONFIG.siteName}`, description, canonical: url, jsonld, metaExtra: social + programmeStyle, extraLinks })}
${pageHtml}
${foot}`;
  write(rel + 'index.html', html);
  const resourceMarkdown = opts.resources && opts.resources.length
    ? `## Use the public materials\n\n${opts.resources.map(resource => `- ${resource.label}: ${resource.url || 'pending final publication metadata'}${resource.detail ? ` — ${resource.detail}` : ''}`).join('\n')}\n\n`
    : '';
  const audioMarkdown = opts.audio
    ? `## Audio overview\n\n- MP3: ${BASE + opts.audio.url}\n- Plain-text transcript: ${BASE + opts.audio.transcriptUrl}\n- Duration: ${opts.audio.durationLabel}\n- Voice: AI-generated; the transcript is the source text\n\n`
    : '';
  const videoMarkdown = opts.video
    ? `## Video overview\n\n- YouTube: ${opts.video.url}\n- Embedded player: ${url}#media\n\n`
    : '';
  write(rel + 'index.md', `---\ntitle: "${title.replace(/"/g, '\\"')}"\nurl: ${url}\nrepository: ${opts.repository || ''}\nrelease: ${opts.release || ''}\ndoi: ${opts.doi || ''}\nlicense: ${opts.allRightsReserved ? 'all rights reserved' : 'CC0-1.0'}\nstatus: ${opts.status || ''}\n---\n\n# ${title}\n\n${
    opts.standfirst ? opts.standfirst + '\n\n' : ''}${audioMarkdown}${videoMarkdown}${resourceMarkdown}${companion.md}${bodySource}`);
  if (opts.machineRecord) write(rel + 'index.json', JSON.stringify(opts.machineRecord, null, 2) + '\n');
}

/* --------------------------------------------------------- feeds etc. */
function feeds() {
  const items = papers.map(p => `  <item>
    <title>${esc(p.title)}</title>
    <link>${urlOf(p)}</link>
    <guid isPermaLink="true">${urlOf(p)}</guid>
    <pubDate>${rfc822(p.datePublished)}</pubDate>
    <description>${esc(p.abstract)}</description>${p.audio ? `
    <enclosure url="${BASE + p.audio.url}" length="${p.audio.bytes}" type="audio/mpeg"/>` : ''}
  </item>`).join('\n');
  write('feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${esc(CONFIG.siteName)}</title>
  <link>${BASE}/releases/</link>
  <description>${esc(CONFIG.tagline)}</description>
  <language>en-gb</language>
  <lastBuildDate>${rfc822(papers[0].datePublished)}</lastBuildDate>
${items}
</channel>
</rss>
`);
  write('feed.json', JSON.stringify({
    version: 'https://jsonfeed.org/version/1.1',
    title: CONFIG.siteName, home_page_url: `${BASE}/releases/`, feed_url: `${BASE}/feed.json`,
    description: CONFIG.tagline,
    items: papers.map(p => ({
      id: urlOf(p), url: urlOf(p), title: p.title,
      content_text: p.abstract, date_published: iso(p.datePublished),
      external_url: `https://doi.org/${p.doi}`, tags: p.keywords,
      ...(p.og ? { image: BASE + p.og } : {}),
      ...(p.audio ? { attachments: [{ url: BASE + p.audio.url, mime_type: 'audio/mpeg', size_in_bytes: p.audio.bytes }] } : {})
    }))
  }, null, 2));

  const articleItems = articles.map(article => `  <item>
    <title>${esc(article.title)}</title>
    <link>${articleUrl(article)}</link>
    <guid isPermaLink="true">${articleUrl(article)}</guid>
    <pubDate>${rfc822(article.datePublished)}</pubDate>
    <description>${esc(article.summary)}</description>
  </item>`).join('\n');
  write('articles/feed.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>${esc(CONFIG.siteName)} articles</title>
  <link>${BASE}/articles/</link>
  <description>Essays, commentary, syntheses and research notes from Evidence Press.</description>
  <language>en-gb</language>
  <lastBuildDate>${rfc822(articles[0].dateModified)}</lastBuildDate>
${articleItems}
</channel>
</rss>
`);
  write('articles/feed.json', JSON.stringify({
    version: 'https://jsonfeed.org/version/1.1',
    title: `${CONFIG.siteName} articles`,
    home_page_url: `${BASE}/articles/`,
    feed_url: `${BASE}/articles/feed.json`,
    description: 'Essays, commentary, syntheses and research notes from Evidence Press.',
    items: articles.map(article => ({
      id: articleUrl(article), url: articleUrl(article), title: article.title,
      content_text: article.summary, date_published: iso(article.datePublished),
      date_modified: iso(article.dateModified), tags: article.topics
    }))
  }, null, 2));
}

/* A direct-link reading copy, deliberately absent from catalogue/discovery
   lists. Keep the downloadable research package byte-identical to its source;
   only the hosted page gets absolute download links and the site's CSP. */
function interpsychShareMeta() {
  const title = 'InterPsych: a recovered history';
  const description = 'The history of InterPsych, founded in 1994 as one of the first international online networks for mental health professionals.';
  const image = `${BASE}/assets/og/interpsych.png?v=2`;
  return `<meta name="description" content="${escAttr(description)}">` + [
    ['og:type', 'article'], ['og:site_name', CONFIG.siteName], ['og:title', title], ['og:description', description],
    ['og:url', `${BASE}/interpsych/`], ['og:image', image], ['og:image:width', '1200'], ['og:image:height', '630']
  ].map(([name, value]) => `<meta property="${name}" content="${escAttr(value)}">`).join('') +
    `<meta name="twitter:card" content="summary_large_image">`;
}

function mathematicsPage() {
  const dir = path.join(ROOT, 'pages/mathematics');
  const source = fs.readFileSync(path.join(dir, 'Mathematics-timeline.html'), 'utf8');
  const script = source.match(/<script>([\s\S]*?)<\/script>/);
  if (!script) throw Error('Missing chronology script');
  write('mathematics/app.js', script[1].replaceAll("one('nav')", "one('#find')"));
  const groups = new Set();
  // Match the HTTPS links served by the edge for legacy DOI references.
  const hosted = source.replaceAll('href="http://', 'href="https://').replace(script[0], '<script src="/mathematics/app.js"></script>')
    .replace('</head>', '<link rel="canonical" href="' + BASE + '/mathematics/"><meta name="description" content="A searchable chronology of mathematical discoveries, claims, corrections and verification records since July 2026."><meta http-equiv="Content-Security-Policy" content="' + PAGE_CSP + '"><link rel="stylesheet" href="/assets/ep-bar.css?v=' + assetV('ep-bar.css') + '"></head>')
    .replace(/<article [^>]*data-result="(R[0-9]+)"[^>]*>/g, (tag, group) => {
      if (groups.has(group)) return tag;
      groups.add(group);
      return '<span id="' + group + '"></span>' + tag;
    })
    .replace('<body>', '<body>' + SITE_NAV.bar('/mathematics/', { siteName: CONFIG.siteName }))
    .replace('<footer>', '<footer><a href="Mathematics-chronology.zip" download>Download the offline edition</a> · ');
  write('mathematics/index.html', hosted);
  for (const name of fs.readdirSync(dir).filter(n => /\.(csv|pdf|md|zip)$/.test(n))) {
    fs.copyFileSync(path.join(dir, name), path.join(DIST, 'mathematics', name));
  }
}

function interpsychPage() {
  const original = fs.readFileSync(path.join(ROOT, 'assets/interpsych/interpsych-history.html'), 'utf8');
  const scripts = [...original.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  if (scripts.length !== 1) throw new Error('InterPsych reading copy must have exactly one script');
  write('interpsych/app.js', scripts[0][1]);
  if (original.split('<body>').length !== 2) throw new Error('InterPsych reading copy must have exactly one <body> tag');
  // The reading copy keeps its own design; the slim Evidence Press bar above it
  // is the way back into the rest of the site.
  const hosted = original
    .replace(scripts[0][0], '<script src="/interpsych/app.js"></script>')
    .replace('</head>', `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"><link rel="canonical" href="${BASE}/interpsych/"><meta http-equiv="Content-Security-Policy" content="${PAGE_CSP}">${interpsychShareMeta()}<link rel="stylesheet" href="/assets/ep-bar.css?v=${assetV('ep-bar.css')}"></head>`)
    .replace('<body>', `<body>${SITE_NAV.bar('/interpsych/', { siteName: CONFIG.siteName })}`)
    .replace(/href="(?!https?:|#|data:|mailto:|\/)([^"]+)"/g, 'href="/assets/interpsych/$1"')
    .replace('This reading copy works offline.', 'The <a href="/assets/interpsych/interpsych-research-package.zip" download>research package</a> includes an offline reading copy.');
  write('interpsych/index.html', hosted);
}

/* A learning atlas is imported whole, so each of its pages last changed on the edition date:
   the build time its manifest records or, failing that, the one fixed date its source
   archive is stamped with at import (the DOS date of the archive's first entry). */
function atlasEditionDate(edition) {
  const { builtAt } = JSON.parse(fs.readFileSync(path.join(ROOT, 'pages', edition, 'manifest.json'), 'utf8'));
  let date = typeof builtAt === 'string' ? builtAt.slice(0, 10) : null;
  if (!date) {
    const head = Buffer.alloc(14), fd = fs.openSync(path.join(ROOT, 'tools', `${edition}-source.zip`), 'r');
    try { fs.readSync(fd, head, 0, 14, 0); } finally { fs.closeSync(fd); }
    if (head.readUInt32LE(0) !== 0x04034b50) throw new Error(`${edition} source archive has no leading entry to date the edition`);
    const stamp = head.readUInt16LE(12), two = n => String(n).padStart(2, '0');
    date = `${1980 + (stamp >> 9)}-${two((stamp >> 5) & 15)}-${two(stamp & 31)}`;
  }
  if (!/^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(date)) throw new Error(`${edition} edition date is not a calendar date: ${date}`);
  return date;
}
const datedAtlasRoutes = (edition, routes) => { const lastmod = atlasEditionDate(edition); return routes.map(route => ({ ...route, lastmod })); };

function sitemap(learningAtlasRoutes = ['minds-explored', 'science-explored']
  .flatMap(edition => datedAtlasRoutes(edition, require('./tools/minds-explored').routes(ROOT, edition)))) {
  const candidates = [
    { loc: `${BASE}/`, lastmod: [papers[0].dateModified || papers[0].datePublished, articles[0].dateModified].sort().pop() },
    { loc: `${BASE}/releases/`, lastmod: papers[0].dateModified || papers[0].datePublished },
    { loc: `${BASE}/articles/`, lastmod: articles[0].dateModified },
    { loc: `${BASE}/about/` }, { loc: `${BASE}/support/` }, { loc: `${BASE}/shop/` }, { loc: `${BASE}/applications/` },{ loc: `${BASE}/think-again/`, lastmod: '2026-10-17' }, { loc: `${BASE}/connected-history/`, lastmod: '2026-11-26' }, { loc: `${BASE}/why-minds-break/`, lastmod: '2026-11-13' }, ...Array.from({ length: 10 }, (_, i) => ({ loc: `${BASE}/why-minds-break/chapter-${i + 1}/`, lastmod: '2026-11-02' })), { loc: `${BASE}/privacy/` }, { loc: `${BASE}/terms/` }, { loc: `${BASE}/thesis/`, lastmod: '2026-11-04' }, { loc: `${BASE}/origins-of-violence/`, lastmod: '2026-11-04' }, { loc: `${BASE}/atlas/`, lastmod: RELATIONSHIP_ARTIFACTS.registry.updated }, { loc: `${BASE}/operating-model/`, lastmod: OPERATING_ARTIFACTS.contract.effectiveDate }, { loc: `${BASE}/research-metrics/`, lastmod: OPERATING_ARTIFACTS.metricsPolicy.effectiveAt.slice(0, 10) }, { loc: `${BASE}/observatory/`, lastmod: '2026-08-02' }, { loc: `${BASE}/observatory/assurance/`, lastmod: '2026-11-04' }, { loc: `${BASE}/productivity/`, lastmod: '2026-10-20' }, { loc: `${BASE}/productivity/case-study/`, lastmod: '2026-10-20' }, { loc: `${BASE}/productivity/measure/`, lastmod: '2026-10-20' }, { loc: `${BASE}/productivity/how-we-test/`, lastmod: '2026-10-20' }, { loc: `${BASE}/ai/` },
    ...SITE_NAV.GROUPS.filter(g => g.hub).map(g => ({ loc: `${BASE}${g.href}` })),
    { loc: `${BASE}/mathematics/`, lastmod: '2027-01-02' },
    { loc: `${BASE}/interpsych/` },
    ...papers.map(p => ({ loc: urlOf(p), lastmod: p.dateModified || p.datePublished })),
    ...articles.map(article => ({ loc: articleUrl(article), lastmod: article.dateModified })),
    ...require('./tools/why-minds-break-films').routes(ROOT, BASE),
    ...learningAtlasRoutes
  ];
  const urls = [...new Map(candidates.map(item => [item.loc, item])).values()];
  write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${u.loc}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
  const bots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-User', 'Claude-SearchBot', 'Google-Extended', 'PerplexityBot', 'Perplexity-User', 'CCBot', 'Amazonbot', 'Applebot-Extended', 'meta-externalagent', 'Bytespider', 'DuckAssistBot', 'cohere-ai'];
  /* Query-string views of a page that has its own address: an Atlas node, a pre-filled
     search, the correction form opened for one lecture. Each already names the plain page
     as canonical. Asking crawlers not to fetch them keeps crawling on pages that can be
     listed; several thousand such addresses were otherwise crawled for nothing. */
  const views = ['/atlas/?', '/minds-explored/corrections/?', '/minds-explored/search/?', '/science-explored/search/?']
    .map(prefix => `Disallow: ${prefix}`).join('\n');
  write('robots.txt', `# ${CONFIG.siteName} — all crawlers and AI agents are welcome.
# Machine-readable index: ${BASE}/llms.txt  ·  Full data: ${BASE}/api/papers.json
# The Disallow lines cover only query-string views of pages that are open at their plain address.

User-agent: *
Allow: /
${views}

${bots.map(b => `User-agent: ${b}\nAllow: /\n${views}`).join('\n\n')}

Sitemap: ${BASE}/sitemap.xml
`);
  /* IndexNow ownership key: a fixed value from site.config.json, served at the
     domain root so Bing/Yandex/etc. accept push submissions of new URLs. The
     content is the key itself; keeping it fixed (not generated) preserves the
     byte-identical-rebuild guarantee. */
  if (CONFIG.indexNowKey) write(`${CONFIG.indexNowKey}.txt`, CONFIG.indexNowKey);
  // Bing Webmaster Tools reads this file to confirm who runs the site; removing it ends the verification.
  if (CONFIG.bingSiteVerification) write('BingSiteAuth.xml', `<?xml version="1.0"?>\n<users>\n\t<user>${CONFIG.bingSiteVerification}</user>\n</users>\n`);
}

function llms() {
  const lines = [
    `# ${CONFIG.siteName}`, '',
    `> ${CONFIG.tagline}. Every release describes an unrefereed research result with an open, replayable evidence package (code, data, exact certificates, pinned environments, SHA-256 manifests) archived with a DOI. Nothing on this site is peer reviewed; each page states exactly what has and has not been verified, and lists open follow-up problems in machine-readable form.`, '',
    `Key endpoints: full research-release index at /api/papers.json (JSON Schema at /api/schema.json); exact searchable mathematical objects at /api/math-objects.json; claim-level assurance pilot at /api/claims.json with bounded tasks at /api/assurance-tasks.json, replay profiles at /api/replay-profiles.json, receipts at /api/assurance-receipts.json and append-only events at /api/assurance-events.jsonl; DOI-to-DOI citation synchronization plan at /api/citations.json; separate article index at /api/articles.json (item schema at /api/schemas/article.schema.json); source-driven research graph at /api/research-graph.json (schema at /api/schemas/research-graph.schema.json); quarantined research-tip register at /api/atlas-proposals.json (schemas at /api/schemas/atlas-proposal.schema.json and /api/schemas/atlas-proposal-register.schema.json); relationship vocabulary at /api/relationship-registry.json; Atlas priorities and review log at /api/atlas-roadmap.json; reader-first page contract at /api/page-structure-policy.json; non-scholarly maintenance history at /api/presentation-events.json; release-audio provenance status at /api/audio-provenance-status.json; operating contract at /api/operating-model.json; reusable method registry at /api/method-registry.json; defeasible inference ledger at /api/ibe-ledger.json; prospective attempt ledger at /api/work-ledger.json; prospective research-metrics policy at /api/research-metrics-policy.json; implementation scope at /api/implementation-status.json; per-release JSON at /releases/<slug>/paper.json; per-article JSON at the canonical article URL plus article.json; release RSS at /feed.xml; article RSS at /articles/feed.xml. Direct paper PDFs are in each release's metadata (pdfUrl).`, '',
    '## Releases', '',
    ...papers.map(p => `- [${p.shortTitle}](${urlOf(p)}): ${p.oneLine} (PDF: ${p.pdfUrl || 'n/a'}; DOI: https://doi.org/${p.doi}; code: ${p.repoUrl}; status: unrefereed)`),
    '',
    '## Articles', '',
    'Articles are communication-layer objects, not certificate-backed research releases. Read each claimBoundary before reuse.',
    ...articles.map(article => `- [${article.title}](${articleUrl(article)}): ${article.summary} (type: ${article.articleClass}; status: ${article.status}; boundary: ${article.claimBoundary}; JSON: ${articleUrl(article)}article.json)`),
    '',
    '## Machine-readable', '',
    `- [papers.json](${BASE}/api/papers.json): full structured index — titles, DOIs, PDF links, verification status, provenance, key results, keywords, media, and open follow-up problems for every release`,
    `- [math-objects.json](${BASE}/api/math-objects.json): exact plain-text and LaTeX statements, formulas, bounds, recurrences and sequences with release DOI, version, scope and candidate status preserved`,
    `- [claims.json](${BASE}/api/claims.json): exact content-derived claim identities, natural-language and LaTeX statements, non-claims, six separately scoped obligations and independent status dimensions; the first pilot is z(20)=6`,
    `- [atlas-research-routes.json](${BASE}/api/atlas-research-routes.json): source-linked conditional lemma cards for the bounded graph-to-SAT workbench; execute locally at /atlas/#atlas-research, not a general theorem prover`,
    `- [Atlas agent quickstart](${BASE}/atlas/agents.md): local research packets, source-hashed changes, obstructions and prospective attempt recording; use before developing an archive-linked extension`,
    `- [atlas-memory.json](${BASE}/api/atlas-memory.json): deterministic release index and selected research cards; condition matching is not theorem verification or novelty clearance`,
    `- [assurance-tasks.json](${BASE}/api/assurance-tasks.json): bounded zero-required-cash-cost integrity, replay, review, clean-room reproduction and formalisation tasks with explicit acceptance and rejection criteria`,
    `- [assurance-receipts.json](${BASE}/api/assurance-receipts.json): artifact-bound replay evidence with mandatory independence disclosure; a receipt does not silently promote the claim`,
    `- [assurance-events.jsonl](${BASE}/api/assurance-events.jsonl): append-only claim history in sequence- and predecessor-bound JSON Lines`,
    `- [citations.json](${BASE}/api/citations.json): deduplicated DOI-to-DOI Cites relationships derived from canonical doi.org references; a synchronization plan, not a claim that DataCite has accepted them`,
    `- [articles.json](${BASE}/api/articles.json): distinct communication-layer index — titles, dates, topics, source anchors, scope boundaries, correction history and edit links`,
    `- [research-graph.json](${BASE}/api/research-graph.json): releases, methods, broad clusters, evidence-backed lineages, dependencies and internal citations, with content-derived identities, source pointers and inference limits`,
    `- [atlas-proposals.json](${BASE}/api/atlas-proposals.json): quarantined human and agent research tips with content-derived identities, provenance, cheap falsifiers, separate assessments, expiry and append-only review receipts; suggestions are not accepted relationships`,
    `- [relationship-registry.json](${BASE}/api/relationship-registry.json): predicate meanings, knowledge-status boundaries and the additive proposal-review policy`,
    `- [atlas-roadmap.json](${BASE}/api/atlas-roadmap.json): prioritized next steps, dependencies, acceptance criteria, stop conditions, review triggers and append-only review log`,
    `- [schema.json](${BASE}/api/schema.json): JSON Schema for the index`,
    `- [operating-model.json](${BASE}/api/operating-model.json): versioned institutional contract and frozen legacy boundary`,
    `- [method-registry.json](${BASE}/api/method-registry.json): reusable methods, failure modes, broad method clusters, evidence-backed lineages and release assignments; inclusion is not validation`,
    `- [ibe-ledger.json](${BASE}/api/ibe-ledger.json): rival explanations, predictions and potential falsifiers for the acceleration hypotheses`,
    `- [work-ledger.json](${BASE}/api/work-ledger.json): registered attempts, with explicit missingness, resources, clocks, comparators and assurance endpoints; entries since November 2026 cover only the publication stage of releases`,
    `- [research-metrics-policy.json](${BASE}/api/research-metrics-policy.json): prospective Fermi forecasts, terminal metric receipts, field-specific missingness and per-release calibration`,
    `- [page-structure-policy.json](${BASE}/api/page-structure-policy.json): versioned reader-first page functions, variants, fixtures and grandfathering rule`,
    `- [presentation-events.json](${BASE}/api/presentation-events.json): routine media and deployment maintenance kept separate from scholarly corrections`,
    `- [audio-provenance-status.json](${BASE}/api/audio-provenance-status.json): per-release transcript and provider/model/voice provenance status without guessing missing legacy facts`,
    `- [implementation-status.json](${BASE}/api/implementation-status.json): honest pilot, partial and deferred status for the seven next-iteration infrastructure initiatives, including the zero-required-cash-cost boundary`,
    `- [llms-full.txt](${BASE}/llms-full.txt): complete text of every release and article in one Markdown file`,
    '',
    '## About', '',
    `- [About](${BASE}/about/): what these releases are, the assurance matrix, and how to independently verify or refute one`,
    `- [Evidence Atlas](${BASE}/atlas/): interactive and accessible map of recorded research relationships plus a visibly quarantined proposal projection; geometry is navigation, not evidence (Markdown: ${BASE}/atlas/index.md; accepted graph: ${BASE}/api/research-graph.json; proposals: ${BASE}/api/atlas-proposals.json)`,
    `- [Operating model](${BASE}/operating-model/): the prospective doctrine for accelerating checkable work, stopping non-identified work, and publishing reusable handoffs (Markdown: ${BASE}/operating-model/index.md; JSON: ${BASE}/operating-model/index.json)`,
    `- [Research metrics](${BASE}/research-metrics/): the prospective attempt-level forecast, measurement and release-publication contract (Markdown: ${BASE}/research-metrics/index.md; JSON: ${BASE}/research-metrics/index.json)`,
    `- [Policy Identification Observatory](${BASE}/observatory/): the standing agent-native audit programme — case protocol, terminal statuses, identification and partial-identification outputs, robust-decision analysis, and how to refute or reproduce a case (JSON: ${BASE}/observatory/index.json; Markdown: ${BASE}/observatory/index.md; audio: ${BASE + OBSERVATORY.audio.url}; transcript: ${BASE + OBSERVATORY.audio.transcriptUrl}; video: ${OBSERVATORY.video.url}; repository: ${OBSERVATORY_PUBLIC.repositoryUrl || 'pending final publication metadata'}; versioned release: ${OBSERVATORY_PUBLIC.releaseUrl || 'pending final publication metadata'}; DOI: ${OBSERVATORY_PUBLIC.doiUrl || 'pending final publication metadata'})`,
    `- [Articles](${BASE}/articles/): essays, commentary, syntheses and research notes, explicitly separate from certificate-backed releases (RSS: ${BASE}/articles/feed.xml; JSON: ${BASE}/api/articles.json)`,
    `- [Productivity Protocols](${BASE}/productivity/): six working habits for getting more done with AI, each with a starter prompt; an Evidence Press case study (${BASE}/productivity/case-study/); a two-week self-test and open results ledger (${BASE}/productivity/measure/, ${BASE}/assets/productivity/results.json). Effects on people's working time are not yet measured. Registry: ${BASE}/protocols/ (machine-readable index: ${BASE}/protocols/api/protocols.json)`,
    `- [For AI agents](${BASE}/ai/): metadata conventions and suggested uses (verification, formalisation, follow-up research)`
  ];
  /* One of this site's addresses followed directly by ';' or ',' is read by plain-text
     crawlers with the punctuation attached, and then reported as a missing page. Markdown
     autolink brackets end the address unambiguously. */
  const own = BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const delimited = lines.map(line => line.replace(new RegExp(`(^|[\\s(])(${own}/[^\\s<>()]*?)(?=[;,](?:\\s|$))`, 'g'), '$1<$2>'));
  write('llms.txt', delimited.join('\n') + '\n');

  const full = [`# ${CONFIG.siteName} — full text`, '',
    ...papers.flatMap(p => [
      `---`, '', `# ${p.title}`, '',
      `- URL: ${urlOf(p)}`, `- PDF: ${p.pdfUrl || 'n/a'}`, `- DOI: https://doi.org/${p.doi}`, `- Code: ${p.repoUrl}`,
      `- Published: ${p.datePublished} · Version: ${p.version} · Licence: ${p.licenseScope ? `component-specific — ${p.licenseScope}` : 'CC0-1.0'}`,
      `- Status: ${releaseStatusText(assuranceState(assuranceOf(p), 'internalReplay'))}`, '',
      p.body, '',
      ...(p.mathObjects && p.mathObjects.length ? [mathObjectsMarkdown(p).trim(), ''] : []),
      ...(hasAuthoredNextWork(p)
        ? [`- Open directions (machine-readable): ${urlOf(p)}paper.json`, '']
        : [`## Open directions (machine-readable copy at ${urlOf(p)}paper.json)`, '', ...(p.openProblems || []).map(o => `- ${o}`), '']),
      ...(p.operatingModel ? [`- Process metadata (operating model and research metrics): ${urlOf(p)}paper.json`, ''] : [])
    ]),
    ...articles.flatMap(article => [
      '---', '', `# ${article.title}`, '',
      `- URL: ${articleUrl(article)}`,
      `- Type: ${article.articleClass}`,
      `- Published: ${article.datePublished} · Modified: ${article.dateModified} · Licence: CC0-1.0`,
      `- Status: ${article.status}`,
      `- Publication boundary: ${article.claimBoundary}`, '',
      article.body, ''
    ]),
    '---', '', `# ${OBSERVATORY.title}`, '',
    `- URL: ${BASE}/observatory/`,
    `- Machine record: ${BASE}/observatory/index.json`,
    `- Repository: ${OBSERVATORY_PUBLIC.repositoryUrl || 'pending final publication metadata'}`,
    `- Versioned release: ${OBSERVATORY_PUBLIC.releaseUrl || 'pending final publication metadata'}`,
    `- DOI: ${OBSERVATORY_PUBLIC.doiUrl || 'pending final publication metadata'}`,
    `- Audio: ${BASE + OBSERVATORY.audio.url}`,
    `- Transcript: ${BASE + OBSERVATORY.audio.transcriptUrl}`,
    `- Status: ${OBSERVATORY.status}`,
    `- Included case terminal status: ${OBSERVATORY.includedCase.terminalStatus}; truth certified: ${OBSERVATORY.includedCase.truthCertified}`, '',
    OBSERVATORY_BODY, '',
    '---', '', '# Evidence Atlas', '',
    `- URL: ${BASE}/atlas/`,
    `- Graph: ${BASE}/api/research-graph.json`,
    `- Schema: ${BASE}/api/schemas/research-graph.schema.json`,
    `- Graph identity: ${RESEARCH_GRAPH.graphId}`,
    `- Accepted relationships: ${RESEARCH_GRAPH.stats.edgeCount}`,
    `- Published proposals: ${RESEARCH_GRAPH.stats.proposedEdgeCount}`, '',
    fs.readFileSync(path.join(ROOT, 'pages', 'atlas.md'), 'utf8'), '',
    '---', '', '# Evidence Press operating model', '',
    `- URL: ${BASE}/operating-model/`,
    `- Machine contract: ${BASE}/api/operating-model.json`,
    `- Method registry: ${BASE}/api/method-registry.json`,
    `- IBE ledger: ${BASE}/api/ibe-ledger.json`,
    `- Work ledger: ${BASE}/api/work-ledger.json`, '',
    fs.readFileSync(path.join(ROOT, OPERATING_ARTIFACTS.contract.doctrine), 'utf8').replace(/^#\s+.*(?:\r?\n)+/, ''), '',
    '---', '', '# Evidence Press research metrics', '',
    `- URL: ${BASE}/research-metrics/`,
    `- Machine policy: ${BASE}/api/research-metrics-policy.json`,
    `- Work ledger: ${BASE}/api/work-ledger.json`, '',
    fs.readFileSync(path.join(ROOT, 'docs', 'RESEARCH_METRICS.md'), 'utf8').replace(/^#\s+.*(?:\r?\n)+/, ''), ''
  ];
  write('llms-full.txt', full.join('\n'));
}

/* What a consumer may rely on, and what it may not. Published as data so an
   agent can check compatibility without parsing prose. */
function apiStability() {
  return {
    schemaVersion: SCHEMA_VERSION,
    currentMajor: 'v1',
    versionedBase: `${BASE}/api/v1/`,
    unversionedAliases: {
      note: 'Unversioned paths are stable aliases kept indefinitely; they currently serve the same content as v1.',
      paths: [
        `${BASE}/api/papers.json`, `${BASE}/api/schema.json`, `${BASE}/api/math-objects.json`, `${BASE}/api/citations.json`, `${BASE}/api/articles.json`, `${BASE}/api/schemas/article.schema.json`,
        `${BASE}/api/research-graph.json`, `${BASE}/api/relationship-registry.json`, `${BASE}/api/atlas-roadmap.json`,
        `${BASE}/api/operating-model.json`, `${BASE}/api/method-registry.json`, `${BASE}/api/ibe-ledger.json`, `${BASE}/api/work-ledger.json`, `${BASE}/api/research-metrics-policy.json`,
        `${BASE}/api/page-structure-policy.json`, `${BASE}/api/presentation-events.json`, `${BASE}/api/audio-provenance-status.json`,
        `${BASE}/api/claims.json`, `${BASE}/api/assurance-tasks.json`, `${BASE}/api/replay-profiles.json`,
        `${BASE}/api/assurance-receipts.json`, `${BASE}/api/assurance-events.jsonl`, `${BASE}/api/implementation-status.json`,
        `${BASE}/api/baselines/evidence-press-stage0-2026-08-29.json`
      ]
    },
    guarantees: [
      'Within a major version, fields are added but never removed or retyped.',
      'A field documented as stable keeps its meaning; a correction to a value is recorded in the release history, not by redefining the field.',
      'Removing a field or changing its type requires a new major version under a new path.',
      'A published URL is never withdrawn; the deployment gate refuses any build that would drop one.'
    ],
    fieldStability: {
      stable: ['slug', 'title', 'url', 'doi', 'doiUrl', 'datePublished', 'version', 'authors', 'license', 'status', 'keywords', 'verification', 'zenodoUrl', 'repoUrl'],
      extensible: ['assurance', 'claimAssurance', 'media', 'provenance', 'reviews', 'relatedWorks', 'mathObjects', 'openProblems', 'keyResults', 'operatingModel', 'researchMetrics', 'publicCorrections', 'pageStructureVersion', 'pageStructureVariant', 'pageStructureWaivers', 'recordMaturity', 'metadataProvenance', 'grandfatheredAtSchemaVersion'],
      experimental: ['assurance[].question', 'assurance[].evidenceUrl', 'researchGraph.proposalRegister']
    },
    articleApi: {
      boundary: 'Articles are communication-layer publications. Their presence in the API does not imply a DOI, evidence package, replay, formal proof, independent reproduction, peer review, novelty or impact.',
      stable: ['slug', 'title', 'url', 'datePublished', 'dateModified', 'articleClass', 'status', 'byline', 'topics', 'newResearchClaims', 'claimBoundary', 'license'],
      extensible: ['sources', 'relatedReleases', 'relatedArticles', 'corrections', 'readingMinutes', 'wordCount', 'markdownUrl', 'sourceUrl', 'editUrl', 'metadataEditUrl']
    },
    deprecation: {
      procedure: 'A field to be retired is first marked deprecated here with a date, kept for at least twelve months, and only then removed in a new major version.',
      deprecated: []
    },
    contact: CONFIG.softwareRepo || CONFIG.contactRepo
  };
}

/* Cloudflare Pages serves this file, with a genuine 404 status, for any path it
   cannot match. Without it every missing URL returns 200 and the site's own
   home page — so an agent asking for a release that does not exist receives
   HTML, a success status, and no way to tell absence from presence. For a
   catalogue whose point is machine-actionability that is a correctness bug,
   not a cosmetic one. */
function notFoundPage() {
  const html = `${head({
    title: `Page not found · ${CONFIG.siteName}`,
    description: 'No page exists at this address.',
    canonical: `${BASE}/404.html`,
    jsonld: { '@context': 'https://schema.org', '@graph': [websiteNode()] },
    robots: 'noindex'
  })}
<article class="release"><div class="wrap"><div class="prose">
  <p class="kicker">404 · not found</p>
  <h1>No page exists at this address</h1>
  <p class="standfirst">The address may be mistyped, or it may never have existed. Nothing that has been published here is ever removed: every URL this site has published is recorded in a ledger, and a build that would drop one is refused.</p>
  <p>If you followed a link from elsewhere and expected a release, it may help to search the catalogue.</p>
  <ul>
    <li><a href="/releases/">All releases</a> — the full catalogue, filterable by topic</li>
    <li><a href="/api/papers.json">papers.json</a> — every release as structured data</li>
    <li><a href="/articles/">Articles</a> — essays, commentary, syntheses and research notes</li>
    <li><a href="/api/articles.json">articles.json</a> — articles as a separate communication-layer index</li>
    <li><a href="/atlas/">Evidence Atlas</a> — the interactive and accessible relationship map</li>
    <li><a href="/about/">About</a> — what this site publishes, and what its assurance states mean</li>
    <li><a href="/operating-model/">Operating model</a> — the prospective doctrine, reusable method registry and defeasible inference ledger</li>
    <li><a href="/productivity/">Productivity</a> — six working habits for getting more done with AI, and a way to measure the gain</li>
    <li><a href="/ai/">For AI agents</a> — machine-readable endpoints and conventions</li>
  </ul>
  <p>Automated clients: this response carries HTTP status 404. A release that exists always serves <code>paper.json</code> at <code>/releases/&lt;slug&gt;/paper.json</code> with a matching <code>slug</code> field.</p>
</div></div></article>
${foot}`;
  write('404.html', html);
}

function api() {
  const papersDoc = {
    schemaVersion: SCHEMA_VERSION,
    site: CONFIG.siteName, baseUrl: BASE,
    description: CONFIG.description,
    schema: `${BASE}/api/schema.json`,
    stability: `${BASE}/api/stability.json`,
    count: papers.length,
    papers: papers.map(paperApi)
  };
  const articlesDoc = {
    schemaVersion: ARTICLE_SCHEMA_VERSION,
    site: CONFIG.siteName,
    baseUrl: BASE,
    description: 'Communication-layer articles. Inclusion does not imply a certificate-backed research release or any release assurance state.',
    itemSchema: `${BASE}/api/schemas/article.schema.json`,
    stability: `${BASE}/api/stability.json`,
    count: articles.length,
    articles: articles.map(articleRecord)
  };
  const mathematicalObjects = papers.flatMap(p => {
    const binding = claimAssuranceOf(p);
    const boundObjectIds = new Set(((p.claimAssurance || {}).mathObjectIds || []));
    return (p.mathObjects || []).map(object => ({
      schemaVersion: MATH_OBJECT_SCHEMA_VERSION,
      releaseSlug: p.slug,
      releaseTitle: p.title,
      releaseUrl: urlOf(p),
      releaseDoi: p.doi,
      releaseVersion: p.version,
      releaseStatus: p.status || 'unrefereed-candidate',
      ...object,
      id: `ep-math:${p.slug}:${object.id}`,
      sequenceTerms: object.sequenceTerms || [],
      oeisId: object.oeisId || null,
      claimId: binding && boundObjectIds.has(object.id) ? binding.claimId : null,
      claimUrl: binding && boundObjectIds.has(object.id) ? binding.apiUrl : null,
      assuranceTaskIds: binding && boundObjectIds.has(object.id) ? binding.taskIds : []
    }));
  });
  const mathObjectsDoc = {
    schemaVersion: MATH_OBJECT_SCHEMA_VERSION,
    site: CONFIG.siteName,
    baseUrl: BASE,
    description: 'Exact searchable mathematical objects transcribed from release metadata. Inclusion preserves the release claim and assurance boundary; it does not independently verify the object.',
    itemSchema: `${BASE}/api/schemas/math-object.schema.json`,
    count: mathematicalObjects.length,
    objects: mathematicalObjects
  };
  const citations = papers.flatMap(p => {
    const seen = new Set();
    return normalizedRelatedWorks(p).flatMap((work, index) => {
      if (!work.doi || work.doi.toLowerCase() === p.doi.toLowerCase()) return [];
      const key = work.doi.toLowerCase();
      if (seen.has(key)) return [];
      seen.add(key);
      return [{
        id: `ep-citation:${p.slug}:${index + 1}`,
        relationType: 'Cites',
        citingReleaseSlug: p.slug,
        citingDoi: p.doi,
        citingUrl: urlOf(p),
        citedDoi: work.doi,
        citedUrl: `https://doi.org/${work.doi}`,
        citation: work.citation
      }];
    });
  });
  const citationsDoc = {
    schemaVersion: '1.0',
    site: CONFIG.siteName,
    description: 'DOI-to-DOI citation relationships derived only from authored related-work URLs that use the canonical doi.org form. This is a synchronization plan, not evidence that an external DOI registry has accepted the relationships.',
    relationType: 'Cites',
    count: citations.length,
    citations
  };
  const assuranceRegister = (recordType, itemSchema, field, items) => ({
    schemaVersion: '1.0',
    recordType,
    site: CONFIG.siteName,
    claimCeiling: CLAIM_ASSURANCE.claimCeiling,
    itemSchema: `${BASE}/api/schemas/${itemSchema}`,
    count: items.length,
    [field]: items
  });
  const claimDocs = {
    'claim-assurance.json': CLAIM_ASSURANCE,
    'claims.json': assuranceRegister('claim-register', 'claim.schema.json', 'claims', CLAIM_ASSURANCE.claims),
    'assurance-tasks.json': assuranceRegister('assurance-task-register', 'assurance-task.schema.json', 'tasks', CLAIM_ASSURANCE.tasks),
    'replay-profiles.json': assuranceRegister('replay-profile-register', 'replay-profile.schema.json', 'replayProfiles', CLAIM_ASSURANCE.replayProfiles),
    'assurance-receipts.json': assuranceRegister('assurance-receipt-register', 'assurance-receipt.schema.json', 'receipts', CLAIM_ASSURANCE.receipts)
  };
  write('api/build.json', JSON.stringify(BUILD, null, 2) + '\n');
  write('api/stability.json', JSON.stringify(apiStability(), null, 2) + '\n');
  const governanceArtifacts = [
    ['operating-model.json', OPERATING_ARTIFACTS.contract],
    ['method-registry.json', OPERATING_ARTIFACTS.registry],
    ['ibe-ledger.json', OPERATING_ARTIFACTS.ledger],
    ['work-ledger.json', OPERATING_ARTIFACTS.workLedger],
    ['research-metrics-policy.json', OPERATING_ARTIFACTS.metricsPolicy],
    ['relationship-registry.json', RELATIONSHIP_ARTIFACTS.registry],
    ['atlas-roadmap.json', ATLAS_ROADMAP],
    ['atlas-proposals.json', ATLAS_PROPOSALS],
    ['atlas-research-routes.json', ATLAS_ROUTE_LIBRARY],
    ['atlas-memory.json', ATLAS_MEMORY],
    ['research-graph.json', RESEARCH_GRAPH],
    ['implementation-status.json', IMPLEMENTATION_STATUS_ARTIFACTS.status],
    ['baselines/evidence-press-stage0-2026-08-29.json', BASELINE_RECEIPT],
    ['page-structure-policy.json', PAGE_STRUCTURE_POLICY],
    ['presentation-events.json', PRESENTATION_EVENTS],
    ['audio-provenance-status.json', AUDIO_PROVENANCE_STATUS]
  ];
  for (const [name, artifact] of governanceArtifacts) {
    const payload = JSON.stringify(artifact, null, 2) + '\n';
    write(`api/${name}`, payload);
    write(`api/v1/${name}`, payload);
  }
  for (const file of fs.readdirSync(path.join(ROOT, 'data/atlas-research')).filter(f => f.endsWith('.json'))) {
    write(`assets/atlas-research/${file}`, fs.readFileSync(path.join(ROOT, 'data/atlas-research', file), 'utf8'));
  }
  write('atlas/agents.md', fs.readFileSync(path.join(ROOT, 'docs/ATLAS_AGENTS.md'), 'utf8'));
  write('atlas/evaluation.md', fs.readFileSync(path.join(ROOT, 'docs/ATLAS_EVALUATION.md'), 'utf8'));
  write('atlas/cases.md', fs.readFileSync(path.join(ROOT, 'docs/ATLAS_MEMORY_CASES.md'), 'utf8'));
  for (const name of ['atlas-agent.js', 'atlas-memory.js', 'atlas-campaign.js']) {
    write(`atlas/tools/${name}`, fs.readFileSync(path.join(ROOT, 'tools', name), 'utf8'));
  }
  write('api/v2/research-metrics-policy.json', JSON.stringify(OPERATING_ARTIFACTS.metricsPolicyV2, null, 2) + '\n');
  const governanceSchemas = [
    ['operating-model.schema.json', OPERATING_ARTIFACTS.schemas.contract],
    ['method-registry.schema.json', OPERATING_ARTIFACTS.schemas.registry],
    ['ibe-ledger.schema.json', OPERATING_ARTIFACTS.schemas.ledger],
    ['work-ledger.schema.json', OPERATING_ARTIFACTS.schemas.workLedger],
    ['research-metrics-policy.schema.json', OPERATING_ARTIFACTS.schemas.metricsPolicy],
    ['release-operating-model.schema.json', OPERATING_ARTIFACTS.schemas.release],
    ['relationship-registry.schema.json', RELATIONSHIP_ARTIFACTS.registrySchema],
    ['atlas-roadmap.schema.json', ATLAS_ROADMAP_SCHEMA],
    ['atlas-proposal.schema.json', ATLAS_PROPOSAL_SCHEMA],
    ['atlas-proposal-register.schema.json', ATLAS_PROPOSAL_REGISTER_SCHEMA],
    ['research-graph.schema.json', RELATIONSHIP_ARTIFACTS.schema],
    ['implementation-status.schema.json', IMPLEMENTATION_STATUS_ARTIFACTS.schema],
    ['baseline-receipt.schema.json', BASELINE_RECEIPT_SCHEMA],
    ...Object.entries(CLAIM_ASSURANCE_SCHEMAS)
  ];
  for (const [name, artifact] of governanceSchemas) {
    const payload = JSON.stringify(artifact, null, 2) + '\n';
    write(`api/schemas/${name}`, payload);
    write(`api/v1/schemas/${name}`, payload);
  }
  for (const [name, artifact] of Object.entries(claimDocs)) {
    const payload = JSON.stringify(artifact, null, 2) + '\n';
    write(`api/${name}`, payload);
    write(`api/v1/${name}`, payload);
  }
  const assuranceEventsPayload = CLAIM_ASSURANCE.events.map(event => JSON.stringify(event)).join('\n') + '\n';
  write('api/assurance-events.jsonl', assuranceEventsPayload);
  write('api/v1/assurance-events.jsonl', assuranceEventsPayload);
  for (const claim of CLAIM_ASSURANCE.claims) {
    const claimPayload = JSON.stringify(claim, null, 2) + '\n';
    const events = CLAIM_ASSURANCE.events.filter(event => event.claimId === claim.claimId);
    const eventPayload = events.map(event => JSON.stringify(event)).join('\n') + '\n';
    write(`api/claims/${claim.claimKey}.json`, claimPayload);
    write(`api/v1/claims/${claim.claimKey}.json`, claimPayload);
    write(`api/claims/${claim.claimKey}/events.jsonl`, eventPayload);
    write(`api/v1/claims/${claim.claimKey}/events.jsonl`, eventPayload);
  }
  /* Versioned routes carry the same content; the unversioned paths remain
     because they are already published and must never disappear. */
  const papersPayload = JSON.stringify(papersDoc, null, 2);
  write('api/v1/papers.json', papersPayload);
  write('api/papers.json', papersPayload);
  const articlesPayload = JSON.stringify(articlesDoc, null, 2) + '\n';
  write('api/v1/articles.json', articlesPayload);
  write('api/articles.json', articlesPayload);
  const mathObjectsPayload = JSON.stringify(mathObjectsDoc, null, 2) + '\n';
  write('api/math-objects.json', mathObjectsPayload);
  write('api/v1/math-objects.json', mathObjectsPayload);
  const citationsPayload = JSON.stringify(citationsDoc, null, 2) + '\n';
  write('api/citations.json', citationsPayload);
  write('api/v1/citations.json', citationsPayload);
  const mathObjectSchema = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: `${BASE}/api/schemas/math-object.schema.json`,
    title: 'Evidence Press searchable mathematical object',
    type: 'object',
    required: ['schemaVersion', 'id', 'releaseSlug', 'releaseTitle', 'releaseUrl', 'releaseDoi', 'releaseVersion', 'releaseStatus', 'kind', 'label', 'plainText', 'status', 'scope', 'sequenceTerms', 'oeisId', 'claimId', 'claimUrl', 'assuranceTaskIds'],
    additionalProperties: false,
    properties: {
      schemaVersion: { const: MATH_OBJECT_SCHEMA_VERSION },
      id: { type: 'string', pattern: '^ep-math:[a-z0-9-]+:[a-z0-9-]+$' },
      releaseSlug: { type: 'string', pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' },
      releaseTitle: { type: 'string', minLength: 1 },
      releaseUrl: { type: 'string', format: 'uri' },
      releaseDoi: { type: 'string', pattern: '^10\\.\\d{4,9}/\\S+$' },
      releaseVersion: { type: 'string', minLength: 1 },
      releaseStatus: { enum: STATUSES },
      kind: { enum: MATH_OBJECT_KINDS },
      label: { type: 'string', minLength: 1 },
      plainText: { type: 'string', minLength: 1 },
      latex: { type: 'string', minLength: 1 },
      status: { enum: MATH_OBJECT_STATUSES },
      scope: { type: 'string', minLength: 1 },
      sequenceTerms: { type: 'array', items: { type: 'string', minLength: 1 } },
      oeisId: { type: ['string', 'null'], pattern: '^A\\d{6}$' },
      claimId: { type: ['string', 'null'], pattern: '^ep-claim:sha256:[0-9a-f]{64}$' },
      claimUrl: { type: ['string', 'null'], format: 'uri' },
      assuranceTaskIds: { type: 'array', items: { type: 'string', pattern: '^ep-task:' } }
    }
  };
  const mathObjectSchemaPayload = JSON.stringify(mathObjectSchema, null, 2) + '\n';
  write('api/schemas/math-object.schema.json', mathObjectSchemaPayload);
  write('api/v1/schemas/math-object.schema.json', mathObjectSchemaPayload);
  const articleSchemaPayload = JSON.stringify(ARTICLE_SCHEMA, null, 2) + '\n';
  write('api/schemas/article.schema.json', articleSchemaPayload);
  write('api/v1/schemas/article.schema.json', articleSchemaPayload);
  /* Reuse the authored prospective-release schema inside the public papers
     schema. Its local definitions are rebound to the public document's $defs
     so the two contracts cannot drift while remaining valid JSON Schema. */
  let releaseOperatingModel = JSON.parse(JSON.stringify(OPERATING_ARTIFACTS.schemas.release));
  const authoredOperatingDefs = releaseOperatingModel.$defs || {};
  const embeddedName = name => `operatingModel${name.charAt(0).toUpperCase()}${name.slice(1)}`;
  const rewriteOperatingRefs = value => {
    if (Array.isArray(value)) return value.map(rewriteOperatingRefs);
    if (!value || typeof value !== 'object') return value;
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      if (key === '$ref' && typeof item === 'string' && item.startsWith('#/$defs/')) {
        const sourceName = item.slice('#/$defs/'.length);
        if (!(sourceName in authoredOperatingDefs)) throw new Error(`release operating schema has an unresolved local definition: ${item}`);
        out[key] = `#/$defs/${embeddedName(sourceName)}`;
      } else out[key] = rewriteOperatingRefs(item);
    }
    return out;
  };
  const embeddedOperatingDefs = Object.fromEntries(Object.entries(authoredOperatingDefs)
    .map(([name, definition]) => [embeddedName(name), rewriteOperatingRefs(definition)]));
  delete releaseOperatingModel.$schema;
  delete releaseOperatingModel.$id;
  delete releaseOperatingModel.title;
  delete releaseOperatingModel.description;
  delete releaseOperatingModel.$defs;
  releaseOperatingModel = rewriteOperatingRefs(releaseOperatingModel);
  const schema = {
    $schema: 'https://json-schema.org/draft/2020-12/schema',
    $id: `${BASE}/api/schema.json`,
    title: `${CONFIG.siteName} papers index`,
    type: 'object',
    required: ['schemaVersion', 'count', 'papers'],
    additionalProperties: false,
    properties: {
      schemaVersion: { type: 'string', pattern: '^\\d+\\.\\d+$' }, site: { type: 'string' },
      baseUrl: { type: 'string', format: 'uri' },
      description: { type: 'string' }, schema: { type: 'string', format: 'uri' },
      stability: { type: 'string', format: 'uri' }, count: { type: 'integer', minimum: 0 },
      papers: { type: 'array', items: { $ref: '#/$defs/paper' } }
    },
    $defs: {
      ...embeddedOperatingDefs,
      releaseOperatingModel,
      assuranceRecord: {
        type: 'object',
        required: ['dimension', 'state'],
        additionalProperties: false,
        description: 'One assurance dimension for one release. Dimensions are independent: none ranks above another, and an unassessed dimension is not a negative finding.',
        properties: {
          dimension: { enum: ASSURANCE_DIMENSIONS.map(d => d.key) },
          label: { type: 'string' },
          question: { type: 'string' },
          state: { enum: ASSURANCE_STATES },
          date: { type: 'string', format: 'date' },
          actor: { type: 'string' },
          evidenceUrl: { type: 'string', format: 'uri' },
          note: { type: 'string' }
        }
      },
      correctionRecord: {
        type: 'object',
        required: ['date', 'scope', 'summary'],
        additionalProperties: false,
        properties: {
          date: { type: 'string', format: 'date', pattern: '^\\d{4}-\\d{2}-\\d{2}$' },
          scope: { enum: CORRECTION_SCOPES },
          summary: { type: 'string', minLength: 1 },
          detail: { type: 'string' },
          fixedIn: { type: 'string' }
        }
      },
      paper: {
        type: 'object',
        required: ['slug', 'title', 'url', 'doi', 'datePublished', 'version', 'authors', 'license', 'status', 'verification', 'assurance', 'keywords', 'publicCorrections', 'pageStructureVersion', 'pageStructureVariant', 'pageStructureWaivers', 'recordMaturity', 'metadataProvenance', 'grandfatheredAtSchemaVersion'],
        properties: {
          schemaVersion: { type: 'string' },
          slug: { type: 'string', pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' },
          title: { type: 'string', minLength: 1 },
          shortTitle: { type: 'string' }, url: { type: 'string', format: 'uri' },
          oneLine: { type: 'string' }, abstract: { type: 'string' },
          datePublished: { type: 'string', format: 'date', pattern: '^\\d{4}-\\d{2}-\\d{2}$' },
          dateModified: { type: 'string', format: 'date', pattern: '^\\d{4}-\\d{2}-\\d{2}$' },
          version: { type: 'string', minLength: 1 },
          doi: { type: 'string', pattern: '^10\\.\\d{4,9}/\\S+$' },
          doiUrl: { type: 'string', format: 'uri' },
          assurance: { type: 'array', items: { $ref: '#/$defs/assuranceRecord' }, minItems: 1 },
          conceptDoi: { type: ['string', 'null'], pattern: '^10\\.\\d{4,9}/\\S+$' },
          pdfUrl: { type: ['string', 'null'], format: 'uri', description: 'Direct link to the manuscript PDF' },
          altPdfUrl: { type: ['string', 'null'], format: 'uri' },
          altPdfLabel: { type: ['string', 'null'] },
          zenodoUrl: { type: 'string', format: 'uri' }, repoUrl: { type: 'string', format: 'uri' },
          releaseUrl: { type: ['string', 'null'], format: 'uri' },
          markdownUrl: { type: 'string', format: 'uri' }, bibtexUrl: { type: 'string', format: 'uri' },
          audioUrl: { type: ['string', 'null'], format: 'uri', description: 'Narrated plain-language briefing (MP3)' },
          imageUrl: { type: ['string', 'null'], format: 'uri' }, coverArtUrl: { type: ['string', 'null'], format: 'uri' },
          media: { type: 'array', items: { type: 'object', required: ['type', 'url'], additionalProperties: false, properties: { type: { enum: ['audio', 'video'] }, url: { type: 'string', format: 'uri' }, name: { type: 'string' }, description: { type: 'string' }, embedUrl: { type: 'string', format: 'uri' }, durationLabel: { type: 'string' }, transcriptUrl: { type: 'string', format: 'uri' }, superseded: { type: 'boolean' } } } },
          authors: { type: 'array', items: { type: 'string', minLength: 1 }, minItems: 1 },
          license: { const: 'CC0-1.0', description: 'Licence of the Evidence Press page and this record. It also covers the release\'s own text and data unless textLicense is present.' },
          textLicense: { enum: Object.keys(releaseLicense.TEXT_LICENSES).filter(id => id !== 'CC0-1.0'), description: 'Licence of the release\'s own text and data, given only when it is not CC0-1.0. licenseScope has the details.' },
          licenseAppliesTo: { const: 'original prose, data and diagrams only' },
          archiveLicense: { const: 'LicenseRef-Component-Specific' },
          licenseScope: { type: 'string', minLength: 1, maxLength: 2000 },
          status: { enum: ['unrefereed-candidate', 'unrefereed-preprint'] },
          verification: {
            type: 'object',
            required: ['peerReviewed', 'independentlyReproduced', 'formallyVerified', 'internallyReplayed'],
            properties: {
              peerReviewed: { type: 'boolean' }, independentlyReproduced: { type: 'boolean' },
              formallyVerified: { type: 'boolean' }, internallyReplayed: { type: 'boolean' },
              detail: { type: 'string' }
            }
          },
          provenance: { type: 'object', properties: { aiGenerated: { type: 'boolean' }, aiAssisted: { type: 'boolean' }, generatedBy: { type: 'array', items: { type: 'string' } }, humanRole: { type: 'string' }, disclosure: { type: 'string' } } },
          attributionBoundary: { type: ['string', 'null'] },
          problem: { type: ['object', 'null'], properties: { name: { type: 'string' }, url: { type: 'string' } } },
          orderedProductAverage: {
            type: ['object', 'null'],
            description: 'Machine-readable definition used to render an ordered distinct-product average.',
            additionalProperties: false,
            properties: {
              indexing: { const: 'ordered-distinct-tuples' },
              termCount: { const: '(n)_m' },
              normalizationDenominator: { const: '(n)_m' },
              termCountIdentity: { const: '(n)_m = n(n-1)...(n-m+1) = m! binomial(n,m)' }
            }
          },
          keywords: { type: 'array', items: { type: 'string', minLength: 1 }, minItems: 1 },
          corrections: {
            type: 'array',
            description: 'Dated corrections to this release. Additive: a correction records what was wrong as well as what the release now says.',
            items: {
              type: 'object',
              required: ['date', 'scope', 'summary'],
              additionalProperties: false,
              properties: {
                date: { type: 'string', format: 'date', pattern: '^\\d{4}-\\d{2}-\\d{2}$' },
                scope: { enum: CORRECTION_SCOPES },
                summary: { type: 'string', minLength: 1 },
                detail: { type: 'string' },
                fixedIn: { type: 'string' }
              }
            }
          },
          publicCorrections: {
            type: 'array',
            description: 'Material corrections selected for the reader-facing panel. The complete immutable history remains in corrections.',
            items: { $ref: '#/$defs/correctionRecord' }
          },
          publicCorrectionIndexes: {
            type: ['array', 'null'],
            items: { type: 'integer', minimum: 0 }
          },
          pageStructureVersion: { type: 'string', minLength: 1 },
          pageStructureVariant: { type: 'string', minLength: 1 },
          pageStructureWaivers: { type: 'array', items: { type: 'string' } },
          recordMaturity: { type: 'string', minLength: 1 },
          metadataProvenance: { type: 'string', minLength: 1 },
          grandfatheredAtSchemaVersion: { type: ['string', 'null'] },
          keyResults: { type: 'array', items: { type: 'string' } },
          mathObjects: { type: 'array', items: { type: 'object' } },
          claimAssurance: {
            type: ['object', 'null'],
            additionalProperties: false,
            required: ['claimId', 'claimKey', 'claimVersion', 'statementFingerprint', 'apiUrl', 'eventsUrl', 'taskIds', 'openProblemTasks', 'claimCeiling'],
            properties: {
              claimId: { type: 'string', pattern: '^ep-claim:sha256:[0-9a-f]{64}$' },
              claimKey: { type: 'string', pattern: '^[a-z0-9]+(?:-[a-z0-9]+)*$' },
              claimVersion: { type: 'string', pattern: '^\\d+\\.\\d+\\.\\d+$' },
              statementFingerprint: { type: 'string', pattern: '^sha256:[0-9a-f]{64}$' },
              apiUrl: { type: 'string', format: 'uri' },
              eventsUrl: { type: 'string', format: 'uri' },
              taskIds: { type: 'array', items: { type: 'string', pattern: '^ep-task:' } },
              openProblemTasks: {
                type: 'array',
                items: {
                  type: 'object',
                  additionalProperties: false,
                  required: ['openProblemIndex', 'taskIds'],
                  properties: {
                    openProblemIndex: { type: 'integer', minimum: 0 },
                    taskIds: { type: 'array', minItems: 1, items: { type: 'string', pattern: '^ep-task:' } }
                  }
                }
              },
              claimCeiling: { type: 'string', minLength: 1 }
            }
          },
          evidencePackage: { type: 'string' },
          operatingModel: { $ref: '#/$defs/releaseOperatingModel' },
          researchMetrics: {
            type: 'object',
            required: ['schemaVersion', 'policyUrl', 'workLedgerUrl', 'claimCeiling', 'attempts'],
            additionalProperties: false,
            properties: {
              schemaVersion: { type: 'string', minLength: 1 },
              policyUrl: { type: 'string', format: 'uri' },
              outcomePolicyUrl: { type: 'string', const: `${BASE}/api/v2/research-metrics-policy.json` },
              workLedgerUrl: { type: 'string', format: 'uri' },
              claimCeiling: { type: 'string', minLength: 1 },
              attempts: {
                type: 'array',
                minItems: 1,
                items: {
                  type: 'object',
                  required: ['attemptId', 'status', 'resultClass', 'metrics', 'missingnessReason'],
                  additionalProperties: false,
                  properties: {
                    attemptId: { type: 'string', minLength: 1 },
                    status: { type: 'string', minLength: 1 },
                    resultClass: { type: ['string', 'null'] },
                    metrics: { type: ['object', 'null'] },
                    missingnessReason: { type: ['string', 'null'] }
                  }
                }
              }
            }
          },
          openProblems: { type: 'array', items: { type: 'string' }, description: 'Concrete follow-up research problems, well-posed enough to start on' },
          relatedWorks: { type: 'array', items: { type: 'object', properties: { citation: { type: 'string' }, url: { type: 'string' }, doi: { type: ['string', 'null'] } } } },
          reviews: {
            type: 'array',
            description: 'Published reviews and assessments; draft or private records are excluded from public output.',
            items: {
              type: 'object',
              required: ['schemaVersion', 'reviewId', 'reviewClass', 'status', 'subject', 'assessment', 'assuranceImpact'],
              properties: {
                schemaVersion: { type: 'string' }, reviewId: { type: 'string' },
                reviewClass: { enum: ['editorial-assessment', 'external-review', 'independent-reproduction', 'formal-verification-report', 'research-assessment', 'correction-or-refutation'] },
                status: { enum: ['published', 'superseded', 'withdrawn', 'disputed'] },
                subject: { type: 'object', required: ['canonicalUrl', 'version', 'title'], properties: { canonicalUrl: { type: 'string', format: 'uri' }, doi: { type: ['string', 'null'] }, version: { type: 'string' }, releaseTag: { type: ['string', 'null'] }, title: { type: 'string' } } },
                reviewer: { type: 'object' }, assessment: { type: 'object' }, scope: { type: 'object' }, evidenceAssessment: { type: 'object' },
                findings: { type: 'array', items: { type: 'object' } }, requiredRevisions: { type: 'array', items: { type: 'object' } },
                limitationsAndNonClaims: { type: 'array', items: { type: 'string' } }, refCalibration: { type: 'object' }, editorialHandling: { type: 'object' }, provenance: { type: 'object' },
                assuranceImpact: { type: 'object', required: ['changesVerificationStatus', 'changesPeerReviewedFlag', 'changesIndependentReproductionFlag', 'changesFormalVerificationFlag'], properties: { changesVerificationStatus: { type: 'boolean' }, changesPeerReviewedFlag: { type: 'boolean' }, changesIndependentReproductionFlag: { type: 'boolean' }, changesFormalVerificationFlag: { type: 'boolean' }, explanation: { type: 'string' } } },
                publication: { type: 'object' }
              }
            }
          }
        }
      }
    }
  };
  const schemaPayload = JSON.stringify(schema, null, 2);
  write('api/schema.json', schemaPayload);
  write('api/v1/schema.json', schemaPayload);
}

const OBSERVATORY_URL = `${BASE}/observatory/`;
const OBSERVATORY_VIDEO_ID = youtubeId(OBSERVATORY.video && OBSERVATORY.video.url);
if (!OBSERVATORY_VIDEO_ID) throw new Error('pages/observatory.json: video.url is not a supported YouTube URL');
if (OBSERVATORY.video.embedUrl !== `https://www.youtube-nocookie.com/embed/${OBSERVATORY_VIDEO_ID}?rel=0`) {
  throw new Error('pages/observatory.json: video.embedUrl must use the privacy-enhanced YouTube embed URL');
}
const OBSERVATORY_RESOURCES = [
  {
    label: 'Repository', url: OBSERVATORY_PUBLIC.repositoryUrl,
    linkText: 'GitHub repository', detail: 'Schemas, case records, validators, replay commands and tests.'
  },
  {
    label: 'Versioned release', url: OBSERVATORY_PUBLIC.releaseUrl,
    linkText: OBSERVATORY.releaseVersion, detail: 'Immutable release assets bound to the candidate version.'
  },
  {
    label: 'DOI archive', url: OBSERVATORY_PUBLIC.doiUrl,
    linkText: OBSERVATORY_PUBLIC.doi || 'Zenodo DOI', detail: 'Citable archived snapshot of the release.'
  },
  {
    label: 'Machine-readable record', url: `${OBSERVATORY_URL}index.json`,
    linkText: 'Observatory JSON', detail: 'Status, trust boundary, public links, audio metadata and hashes.'
  }
];
const OBSERVATORY_RECORD = {
  schemaVersion: OBSERVATORY.schemaVersion,
  recordType: 'research-infrastructure',
  title: OBSERVATORY.title,
  url: OBSERVATORY_URL,
  markdownUrl: `${OBSERVATORY_URL}index.md`,
  metadataUrl: `${OBSERVATORY_URL}index.json`,
  datePublished: OBSERVATORY.datePublished,
  dateModified: OBSERVATORY.dateModified,
  version: OBSERVATORY.releaseVersion,
  license: OBSERVATORY.license,
  status: OBSERVATORY.status,
  repositoryUrl: OBSERVATORY_PUBLIC.repositoryUrl,
  releaseUrl: OBSERVATORY_PUBLIC.releaseUrl,
  doi: OBSERVATORY_PUBLIC.doi,
  doiUrl: OBSERVATORY_PUBLIC.doiUrl,
  zenodoUrl: OBSERVATORY_PUBLIC.zenodoUrl,
  claimCeiling: OBSERVATORY.claimCeiling,
  includedCase: OBSERVATORY.includedCase,
  verification: OBSERVATORY.verification,
  releaseReadiness: {
    publicLinksFinal: OBSERVATORY_UNRESOLVED.length === 0,
    unresolvedFields: OBSERVATORY_UNRESOLVED
  },
  audio: {
    url: BASE + OBSERVATORY.audio.url,
    transcriptUrl: BASE + OBSERVATORY.audio.transcriptUrl,
    duration: OBSERVATORY.audio.duration,
    durationLabel: OBSERVATORY.audio.durationLabel,
    encodingFormat: 'audio/mpeg',
    bytes: OBSERVATORY_AUDIO_BYTES,
    sha256: OBSERVATORY.audio.sha256,
    transcriptSha256: OBSERVATORY.audio.transcriptSha256,
    voiceDisclosure: OBSERVATORY.audio.voiceDisclosure
  },
  video: {
    id: OBSERVATORY_VIDEO_ID,
    url: OBSERVATORY.video.url,
    embedUrl: OBSERVATORY.video.embedUrl,
    thumbnailUrl: OBSERVATORY.video.thumbnailUrl,
    name: OBSERVATORY.video.name,
    description: OBSERVATORY.video.description,
    publisher: OBSERVATORY.video.publisher,
    provider: OBSERVATORY.video.provider
  },
  artwork: {
    pipelineUrl: `${BASE}/assets/art/observatory-pipeline.png`,
    pipelineSha256: OBSERVATORY_PIPELINE_PROVENANCE.sha256,
    provenanceUrl: `${BASE}/assets/art/observatory-pipeline.provenance.json`
  },
  agentUse: [
    'Read this record and the repository AI index before using an included case.',
    'Inspect the terminal status, evidence boundary, claim ceiling and unresolved objections.',
    'Run the pinned replay commands; do not treat deterministic replay as independent reproduction or claim truth.',
    'Preserve identifiers, qualifications, provenance and supersession when reusing an output.'
  ]
};

/* ---------------------------------------------------------------- main */
if (!PAGE_FIX) fs.rmSync(DIST, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 });
fs.mkdirSync(DIST, { recursive: true });
/* Copy assets, but never operating-system metadata: .DS_Store and friends are
   invisible locally and end up publicly served, and they differ between
   machines, which breaks byte-identical rebuilds of a tagged release. */
const JUNK = /^(\.DS_Store|\._.*|Thumbs\.db|desktop\.ini|\.localized)$/i;
if (!PAGE_FIX) fs.cpSync(path.join(ROOT, 'assets'), path.join(DIST, 'assets'), {
  recursive: true,
  // Separate files, not hard links. On a supporting filesystem the source
  // and build share data blocks only until one of them changes.
  mode: fs.constants.COPYFILE_FICLONE,
  filter: src => !JUNK.test(path.basename(src))
});
/* /favicon.ico at the root, where browsers and crawlers ask for it unprompted. The page
   head also links /assets/favicon.svg; both are the same mark. */
if (!PAGE_FIX) fs.copyFileSync(path.join(ROOT, 'assets', 'favicon.ico'), path.join(DIST, 'favicon.ico'));
/* Cloudflare's custom-domain cache may ignore query strings for static assets.
   Emit fingerprinted CSS filenames so each stylesheet revision has a distinct
   cache key while preserving the stable source-named copies above. */
if (!PAGE_FIX) fs.copyFileSync(path.join(ROOT, 'assets', 'style.css'), path.join(DIST, 'assets', CSS_ASSET));
if (!PAGE_FIX) fs.copyFileSync(path.join(ROOT, 'assets/productivity/banner.css'), path.join(DIST, 'assets', PRODUCTIVITY_CSS_ASSET));
if (!PAGE_FIX) fs.copyFileSync(path.join(ROOT, 'assets', 'home.css'), path.join(DIST, 'assets', HOME_CSS_ASSET));
if (!PAGE_FIX) fs.copyFileSync(path.join(ROOT, 'assets', 'atlas.css'), path.join(DIST, 'assets', ATLAS_CSS_ASSET));
/* YouTube authoring thumbnails normally stay outside deployed assets. These
   current Productivity illustrations and the superseded two-item illustration
   use stable public URLs, so publish a narrow allowlist instead of exposing the
   whole authoring directory. */
const PRODUCTIVITY_VIDEO_THUMBNAILS = [
  'certified-commitment-horizons.jpg',
  'certified-two-item-jrp.jpg',
  'certified-three-item-jrp-gap.jpg'
];
const productivityThumbDir = path.join(DIST, 'assets', 'video-thumbs');
if (!PAGE_FIX) fs.mkdirSync(productivityThumbDir, { recursive: true });
for (const filename of PAGE_FIX ? [] : PRODUCTIVITY_VIDEO_THUMBNAILS) {
  const source = path.join(ROOT, 'thumbs', filename);
  if (!fs.existsSync(source)) throw new Error(`missing Productivity video thumbnail: thumbs/${filename}`);
  fs.copyFileSync(source, path.join(productivityThumbDir, filename));
}
/* The strict policy is delivered per document, in a <meta> tag emitted by
   head(), rather than as a blanket header. Two reasons, both load-bearing:
   it applies to exactly the pages this build generates, so the self-contained
   comic bundle under /assets/comics/ — which legitimately needs inline and
   eval'd script — is not caught by it; and it does not depend on how a host
   resolves overlapping _headers rules. frame-ancestors is omitted because it
   is ignored in meta; X-Frame-Options: DENY below covers framing.
   Browsers enforce every policy they receive, so the header baseline and this
   meta policy compose: generated pages get the intersection, i.e. the strict
   policy. */
const PAGE_CSP = [
  "default-src 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "form-action 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "media-src 'self'",
  "connect-src 'self'",
  "frame-src https://www.youtube-nocookie.com",
  "manifest-src 'self'"
].join('; ');

/* Applied to everything the site serves, assets included. Restricted to
   directives no page or asset here needs to relax. */
const BASELINE_CSP = [
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'"
].join('; ');

/* Only features nothing on the site uses are switched off. Anything the video
   embeds rely on (encrypted-media, picture-in-picture, fullscreen, web-share)
   is left at its default so the iframe allow= attributes keep working. */
const PERMISSIONS_POLICY = [
  // Lets the film a reader has just asked for start without a second press.
  'autoplay=(self "https://www.youtube-nocookie.com")',
  'accelerometer=()', 'ambient-light-sensor=()', 'battery=()',
  'camera=()', 'display-capture=()', 'geolocation=()', 'gyroscope=()',
  'magnetometer=()', 'microphone=()', 'midi=()', 'payment=()',
  'usb=()', 'serial=()', 'bluetooth=()', 'browsing-topics=()'
].join(', ');

if (!PAGE_FIX) write('_headers', `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  X-Frame-Options: DENY
  Content-Security-Policy: ${BASELINE_CSP}
  Permissions-Policy: ${PERMISSIONS_POLICY}
  Link: <${BASE}/llms.txt>; rel="alternate"; type="text/markdown"
  Strict-Transport-Security: max-age=31536000

https://evidence-press.pages.dev/*
  X-Robots-Tag: noindex

/assets/*
  Cache-Control: public, max-age=604800

/minds-explored/*
  Cache-Control: public, max-age=0, must-revalidate

/science-explored/*
  Cache-Control: public, max-age=0, must-revalidate

/interpsych
  Cache-Control: public, max-age=0, must-revalidate, no-transform

/interpsych/*
  Cache-Control: public, max-age=0, must-revalidate, no-transform

/assets/interpsych/*
  X-Robots-Tag: noindex, nofollow, noarchive
  ! Cache-Control
  Cache-Control: public, max-age=0, must-revalidate, no-transform

/releases/*/paper.json
  Access-Control-Allow-Origin: *
  X-Robots-Tag: noindex

/releases/*/index.md
  X-Robots-Tag: noindex

/releases/*/cite.bib
  X-Robots-Tag: noindex

/releases/*/linkset.json
  X-Robots-Tag: noindex

/releases/*/ro-crate-metadata.json
  X-Robots-Tag: noindex

/articles/*/article.json
  Access-Control-Allow-Origin: *
  X-Robots-Tag: noindex

/articles/*/index.md
  X-Robots-Tag: noindex

/observatory/index.json
  Access-Control-Allow-Origin: *

/observatory/assurance/article.json
  Access-Control-Allow-Origin: *

/atlas/index.json
  Access-Control-Allow-Origin: *

/operating-model/index.json
  Access-Control-Allow-Origin: *

/research-metrics/index.json
  Access-Control-Allow-Origin: *

/assets/audio/*
  Access-Control-Allow-Origin: *

/api/*
  Access-Control-Allow-Origin: *
`);
/* The unit of reuse is six generated files, never an entire old release
   directory (it might contain extra or stale files). All source validation
   above still runs. Articles, the graph (including backlinks), API ledgers,
   feeds and other corpus-dependent surfaces below are always regenerated.
   paperPage consumes the materialized metadata/body, paperApi's exact scoped
   ledger/assurance views, and the shared chrome/renderers below. When adding
   a render dependency project its VALUE into this key; never use mtimes.
   Use the ordinary JSON property order, not sorted fields (public JSON byte
   order matters). No runtime versions or absolute paths enter public bytes. */
const releaseCache = require('./tools/release-render-cache');
const releaseLeaves = releaseCache.FILES;
const renderDigest = value => crypto.createHash('sha256').update(JSON.stringify(value)).digest('hex');
const renderModules = new Set([__filename]);
function collectReleaseModule(mod) {
  if (renderModules.has(mod.filename)) return;
  renderModules.add(mod.filename);
  for (const child of mod.children) collectReleaseModule(child);
}
for (const name of ['site-nav', 'license-scope', 'release-status', 'audio-media', 'release-render-cache']) {
  collectReleaseModule(require.cache[require.resolve('./tools/' + name)]);
}
const renderCode = [...renderModules].map(file => [path.relative(ROOT, file).split(path.sep).join('/'), sha256File(file)])
  .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0);
const releaseSharedKey = renderDigest([1, renderCode, CONFIG, SCHEMA_VERSION, CSS_ASSET, JS_V, MATH_JS_V, PAGE_CSP, releaseFoot, releaseLeaves]);
const releaseApis = new Map(papers.map(p => [p.slug, paperApi(p)]));
const keysBySlug = Object.fromEntries(papers.map(p => [p.slug, renderDigest([
  releaseSharedKey, p, releaseApis.get(p.slug),
  niceDate(p.datePublished), publicCorrectionsOf(p).map(c => niceDate(c.date)),
  sitePdfUrl(p)
])]));
// A fresh page-fix --out may use macOS's /var -> /private/var alias.
releaseCache.writeInputManifest(fs.realpathSync(DIST), keysBySlug);
if (PAGE_FIX) {
  /* The release-data dependency set: every generator that reads `papers`,
     the research graph or other release-derived registers (paperPage for this
     slug, releaseCataloguePage, atlasPage, applicationsPage, feeds, sitemap, llms, api).
     Everything else is copied unchanged from the verified live baseline by
     tools/page-fix.js, which also proves the result against live bytes. */
  const target = papers.find(p => p.slug === PAGE_FIX.slug);
  if (!target) throw new Error(`page-fix: unknown release slug ${PAGE_FIX.slug}`);
  fs.mkdirSync(DIST, { recursive: true });
  paperPage(target, releaseApis.get(target.slug));
  writeSitePdfCopies(target);
  releaseCataloguePage();
  // hubPages() is deliberately absent: hubs read only the release count, which
  // a text correction to one existing release cannot change.
  atlasPage();
  applicationsPage();
  feeds();
  sitemap();
  llms();
  api();
  console.log(`page-fix: regenerated ${PAGE_FIX.slug} and shared release outputs -> ${DIST}`);
  return;
}
const selectedBaseline = require('./tools/active-release-baseline').selection(ROOT);
const renderBaseline = selectedBaseline ? releaseCache.openBaseline(selectedBaseline) : null;
let reusedReleases = 0;
for (const p of papers) {
  if (renderBaseline && renderBaseline.restore({ slug: p.slug, inputKey: keysBySlug[p.slug], outDir: DIST, files: releaseLeaves })) {
    reusedReleases++;
  } else {
    paperPage(p, releaseApis.get(p.slug));
  }
  // After the page: a restored release directory must not exist beforehand.
  writeSitePdfCopies(p);
}
console.log(`Release rendering: ${papers.length - reusedReleases} rendered, ${reusedReleases} reused (verified baseline).`);
articles.forEach(writeArticleRecord);
homePage();
releaseCataloguePage();
hubPages();
articlesIndexPage();
atlasPage();
simplePage('about/', 'About this site', `What ${CONFIG.siteName} is, what these releases are, and how to verify or refute one.`, 'about.md', 'AboutPage');
supportPage();
simplePage('operating-model/', 'Evidence Press operating model', 'A prospective, machine-enforced doctrine for accelerating checkable work, stopping non-identified work, and publishing reusable research handoffs while retaining rival explanations and falsifiers.', null, 'WebPage', {
  sourcePath: OPERATING_ARTIFACTS.contract.doctrine,
  sourceIncludesTitle: true,
  sourceLinkReplacements: [
    ['../data/OPERATING_MODEL.json', '/api/operating-model.json'],
    ['../data/METHOD_REGISTRY.json', '/api/method-registry.json'],
    ['../data/IBE_LEDGER.json', '/api/ibe-ledger.json'],
    ['../data/WORK_LEDGER.json', '/api/work-ledger.json']
  ],
  kicker: 'Institutional contract · version 1.0 · 10 August 2026',
  standfirst: 'Accelerate what can be checked. Stop what cannot be identified. Publish the handoff, not merely the conclusion.',
  datePublished: OPERATING_ARTIFACTS.contract.effectiveDate,
  dateModified: OPERATING_ARTIFACTS.contract.effectiveDate,
  status: OPERATING_ARTIFACTS.contract.status,
  machineRecord: OPERATING_ARTIFACTS.contract,
  resources: [
    { label: 'Machine contract', url: `${BASE}/api/operating-model.json`, linkText: 'operating-model.json', detail: 'The prospective authoring rule and frozen legacy baseline.' },
    { label: 'Reusable methods', url: `${BASE}/api/method-registry.json`, linkText: 'method-registry.json', detail: 'Methods, failure modes, broad method clusters, evidence-backed lineages and release assignments; registration is not validation.' },
    { label: 'Defeasible explanations', url: `${BASE}/api/ibe-ledger.json`, linkText: 'ibe-ledger.json', detail: 'Observations, rivals, predictions and potential falsifiers for the acceleration hypotheses.' },
    { label: 'Prospective attempts', url: `${BASE}/api/work-ledger.json`, linkText: 'work-ledger.json', detail: 'Registered attempts, with explicit clocks, resources, comparators, assurance endpoints and missingness. Entries since November 2026 cover only the publication stage of releases.' },
    { label: 'Research metrics', url: `${BASE}/api/research-metrics-policy.json`, linkText: 'research-metrics-policy.json', detail: 'Prospective Fermi forecasts, terminal outcome metrics, calibration and field-specific missingness required from 29 August 2026.' },
    { label: 'Prospective release schema', url: `${BASE}/api/schemas/release-operating-model.schema.json`, linkText: 'release-operating-model.schema.json', detail: 'Required process and handoff metadata for every future release.' }
  ]
});
simplePage('research-metrics/', 'Evidence Press research metrics', 'The prospective attempt-level forecast, measurement and release-publication contract used to calibrate tractability without reconstructing history or mistaking throughput for correctness.', null, 'WebPage', {
  sourcePath: 'docs/RESEARCH_METRICS.md',
  sourceIncludesTitle: true,
  kicker: 'Measured-release supplement · v1 preserved · v2 missingness extension',
  standfirst: 'Freeze the estimate. Count the failed routes. Publish the outcome.',
  datePublished: OPERATING_ARTIFACTS.metricsPolicy.effectiveAt.slice(0, 10),
  dateModified: OPERATING_ARTIFACTS.metricsPolicyV2.effectiveDate,
  status: OPERATING_ARTIFACTS.metricsPolicy.status,
  machineRecord: OPERATING_ARTIFACTS.metricsPolicy,
  resources: [
    { label: 'Preserved v1 policy', url: `${BASE}/api/research-metrics-policy.json`, linkText: 'research-metrics-policy.json', detail: 'Original definitions, effective boundary, required terminal fields and publication rules.' },
    { label: 'Version 2 missingness policy', url: `${BASE}/api/v2/research-metrics-policy.json`, linkText: 'v2/research-metrics-policy.json', detail: 'Explicit unavailable telemetry without invented clocks or calibration, separate from verified delivery.' },
    { label: 'Policy schema', url: `${BASE}/api/schemas/research-metrics-policy.schema.json`, linkText: 'research-metrics-policy.schema.json', detail: 'Machine-readable shape of the metrics policy.' },
    { label: 'Prospective attempts', url: `${BASE}/api/work-ledger.json`, linkText: 'work-ledger.json', detail: 'Registered attempts with their forecasts and outcomes. Entries since November 2026 cover only the publication stage of releases.' },
    { label: 'Release index', url: `${BASE}/api/papers.json`, linkText: 'papers.json', detail: 'Each prospective release embeds its linked researchMetrics receipt.' }
  ]
});
simplePage('productivity/', 'Productivity Protocols', 'Six working habits that multiply what one person can do with AI, each with a starter to copy, plus the Evidence Press case study and a two-week self-test.', 'productivity.md', 'WebPage', {
  og: fs.existsSync(path.join(ROOT, 'assets', 'og', 'productivity.png')) ? '/assets/og/productivity.png' : null,
  kicker: 'Working with AI',
  standfirst: 'Six habits behind the work at Evidence Press, each with a prompt you can copy and try on a job of your own.',
  programmeLayout: true,
  art: '/assets/productivity/release-wall.webp',
  primaryAction: { url: '#six-habits-that-multiply-what-one-person-can-do', label: 'Start with the six habits →' },
  programmeNav: [
    { label: 'Six habits', detail: 'What works, with starters to copy', url: '#six-habits-that-multiply-what-one-person-can-do' },
    { label: 'Case study', detail: 'One person, a whole press', url: '/productivity/case-study/' },
    { label: 'Measure', detail: 'The two-week self-test', url: '/productivity/measure/' },
    { label: 'Protocol library', detail: 'Bounded methods for company trials', url: '/protocols/' }
  ],
  evidenceBoundary: 'The habits are free to use with any capable AI assistant. Their effect depends on the task. Use the [two-week self-test](/productivity/measure/) to compare time, rework and quality, and share your results in the open ledger.'
});
simplePage('productivity/case-study/', 'One Person, a Whole Press', 'Evidence Press as a live benchmark of what one person can do with AI: the work, how it compares, its trajectory, what it means for productivity growth, and six habits anyone can borrow.', 'productivity-case-study.md', 'WebPage', {
  kicker: 'Productivity Protocols · case study',
  standfirst: 'A publisher, a research group and a film studio with one person behind it: a running benchmark of what is becoming possible with AI.'
});
simplePage('productivity/measure/', 'Measure Your Own Gains', 'A two-week self-test for whether an AI method raises productivity on recurring tasks, with a record sheet and an open, anonymised results ledger.', 'productivity-measure.md', 'WebPage', {
  kicker: 'Productivity Protocols · self-test',
  standfirst: 'Compare the same recurring tasks with and without an AI method for two weeks, and share the result, whatever it shows.'
});
simplePage('productivity/how-we-test/', 'How the Methods Are Tested', 'The Productivity Protocols testing record, the staged evaluation design for organisations, and the exact logistics research relevant to operational planning.', 'productivity-how-we-test.md', 'WebPage', {
  kicker: 'Productivity Protocols · testing record',
  standfirst: 'What has been measured so far, how organisations can evaluate a method in stages, and the research that bears on operational planning.'
});
simplePage('observatory/', 'Policy Identification Observatory', 'A standing agent-native research programme that determines what policy evidence supports, what it does not support, and which decisions remain defensible under uncertainty.', 'observatory.md', 'WebPage', {
  releaseLayout: true,
  art: '/assets/art/observatory.svg',
  og: fs.existsSync(path.join(ROOT, 'assets', 'og', 'observatory.png')) ? '/assets/og/observatory.png' : null,
  kicker: 'Research programme · first live audit published · 11 August 2026',
  standfirst: 'A standing agent-native research programme for determining what policy evidence supports, what it does not support, and which decisions remain defensible under uncertainty.',
  datePublished: OBSERVATORY.datePublished,
  dateModified: OBSERVATORY.dateModified,
  sameAs: [OBSERVATORY_PUBLIC.repositoryUrl, OBSERVATORY_PUBLIC.releaseUrl, OBSERVATORY_PUBLIC.doiUrl, OBSERVATORY_PUBLIC.zenodoUrl].filter(Boolean),
  identifier: OBSERVATORY_PUBLIC.doi ? { '@type': 'PropertyValue', propertyID: 'DOI', value: OBSERVATORY_PUBLIC.doi } : OBSERVATORY.releaseVersion,
  citeAs: OBSERVATORY_PUBLIC.doiUrl,
  repository: OBSERVATORY_PUBLIC.repositoryUrl,
  release: OBSERVATORY_PUBLIC.releaseUrl,
  doi: OBSERVATORY_PUBLIC.doi,
  status: OBSERVATORY.status,
  sidebarStatus: 'Candidate research infrastructure; founding exemplar rejected for insufficient rigour; one live audit published.',
  resources: OBSERVATORY_RESOURCES,
  machineRecord: OBSERVATORY_RECORD,
  audio: {
    name: 'Policy Identification Observatory — audio overview',
    description: 'An accessible narrated introduction to the Observatory, its materials, trust boundary and safe reuse by people and research agents.',
    ...OBSERVATORY.audio,
    transcript: OBSERVATORY_TRANSCRIPT
  },
  video: OBSERVATORY.video,
  extraNodes: [{
    '@type': 'ResearchProject', '@id': `${BASE}/observatory/#programme`,
    name: 'Policy Identification Observatory',
    alternateName: 'PIO',
    url: `${BASE}/observatory/`,
    description: 'A standing agent-native research programme that determines what policy evidence supports, what it does not support, and which decisions remain defensible under uncertainty.',
    version: OBSERVATORY.releaseVersion,
    creativeWorkStatus: 'Candidate research infrastructure; included founding case is REJECTED_INSUFFICIENT_RIGOUR and is not truth-certified',
    sameAs: [OBSERVATORY_PUBLIC.repositoryUrl, OBSERVATORY_PUBLIC.releaseUrl, OBSERVATORY_PUBLIC.doiUrl, OBSERVATORY_PUBLIC.zenodoUrl].filter(Boolean),
    parentOrganization: { '@id': `${BASE}/#org` },
    knowsAbout: ['causal identification', 'partial identification', 'measurement and accounting audit', 'robust decision-making under model ambiguity', 'adversarial verification', 'agent-native research infrastructure'],
    subjectOf: [{ '@id': `${BASE}/observatory/#page` }, { '@id': `${BASE}/observatory/#audio` }, { '@id': `${BASE}/observatory/#video` }]
  },
  ...(OBSERVATORY_PUBLIC.repositoryUrl ? [{
    '@type': 'SoftwareSourceCode', '@id': `${BASE}/observatory/#software`,
    name: 'Policy Identification Observatory',
    codeRepository: OBSERVATORY_PUBLIC.repositoryUrl,
    ...(OBSERVATORY_PUBLIC.releaseUrl ? { downloadUrl: OBSERVATORY_PUBLIC.releaseUrl } : {}),
    version: OBSERVATORY.releaseVersion,
    license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }] : []),
  ...(OBSERVATORY_PUBLIC.zenodoUrl ? [{
    '@type': 'Dataset', '@id': `${BASE}/observatory/#deposit`,
    name: 'Policy Identification Observatory — archived candidate release',
    url: OBSERVATORY_PUBLIC.zenodoUrl,
    identifier: OBSERVATORY_PUBLIC.doiUrl,
    version: OBSERVATORY.releaseVersion,
    license: 'https://creativecommons.org/publicdomain/zero/1.0/'
  }] : [])]
});
simplePage('observatory/assurance/', 'The Case for Assurance Infrastructure', 'Why verification, not generation, binds government use of AI agents: four quantitative bounds, the verification cost evidence, research avenues that make assurance cheaper and more capable, and sixteen ranked projects.', 'assurance.md', 'Article', {
  article: articleBySlug.get('assurance-infrastructure'),
  releaseLayout: true,
  art: '/assets/art/assurance.svg',
  og: fs.existsSync(path.join(ROOT, 'assets', 'og', 'assurance.png')) ? '/assets/og/assurance.png' : null,
  kicker: 'Observatory essay \u00b7 4 August 2026',
  standfirst: 'The technical argument that checking AI-generated evidence, not producing it, is the binding constraint on government analysis; the research avenues that would relax it; and sixteen tractable projects, ranked by probability of delivery.',
  datePublished: ASSURANCE.datePublished,
  dateModified: ASSURANCE.dateModified,
  companion: {
    mdFile: 'assurance-plain.md',
    summaryTitle: 'Plain-English version: Who Checks the Machines?',
    summaryNote: 'The same argument without the technical machinery · about a 15-minute read · select to expand',
    mdHeading: 'Plain-English companion: Who Checks the Machines?'
  },
  sidebarStatus: 'Observatory essay. Every derived number independently recomputed and the argument adversarially reviewed before publication; probabilities are structured expert judgements, not measurements, and they expire.',
  machineRecord: ASSURANCE_RECORD,
  resources: [
    { label: 'Read as Markdown', url: `${BASE}/observatory/assurance/index.md`, linkText: 'index.md', detail: 'The full essay in plain Markdown, for people and research agents.' },
    { label: 'Project record', url: `${BASE}/observatory/assurance/index.json`, linkText: 'index.json', detail: 'All 21 projects: full resolution criteria, per-judge scores, scoring definitions.' },
    { label: 'Audio briefing', url: `${BASE}/assets/audio/assurance.mp3`, linkText: 'assurance.mp3', detail: `${ASSURANCE.audio.durationLabel} \u00b7 AI-narrated \u00b7 SHA-256 receipt in pages/assurance.json.` },
    { label: 'Transcript', url: `${BASE}/assets/audio/assurance-transcript.txt`, linkText: 'assurance-transcript.txt', detail: 'The narration source text.' },
    { label: 'Comic', url: `${BASE}/assets/comics/who-checks-the-machines`, linkText: 'who-checks-the-machines', detail: 'The plain-English companion essay retold as a one-page comic. Every number in it is real.' },
    { label: 'Parent programme', url: `${BASE}/observatory/`, linkText: 'Policy Identification Observatory', detail: 'The standing agent-native audit programme this essay supports.' }
  ],
  audio: {
    name: 'The Case for Assurance Infrastructure \u2014 audio briefing',
    description: 'A narrated overview of the essay: the four bounds, the verification cost evidence, and the ranked research programme.',
    ...ASSURANCE.audio,
    transcript: ASSURANCE_TRANSCRIPT
  },
  video: ASSURANCE.video
});
simplePage('ai/', 'For AI agents and automated research tools', 'Machine-readable endpoints, metadata conventions, and follow-up problem lists for research agents.', 'ai.md', 'WebPage');
simplePage('privacy/', 'Privacy policy', `How ${CONFIG.siteName} handles data: no accounts, cookies or analytics on this site, and the private YouTube channel tool that uses YouTube API Services.`, 'privacy.md', 'WebPage');
simplePage('terms/', 'Terms of service', `Licences, status and limits of the material published by ${CONFIG.siteName}, including its YouTube channel.`, 'terms.md', 'WebPage');
simplePage('thesis/', 'Evolutionary Developmental Psychopathology: the 2001 thesis', 'Ian Pitchford\'s 2001 University of Sheffield doctoral thesis and Patrick Bateson\'s examiner\'s report, as archival PDFs.', 'thesis.md', 'WebPage', { allRightsReserved: true });
simplePage('origins-of-violence/', 'The Origins of Violence: Is Psychopathy an Adaptation?', 'Ian Pitchford\'s 2001 paper on psychopathy and frequency-dependent selection, first published in The Human Nature Review, in a corrected edition with the original PDF.', 'origins-of-violence.md', 'ScholarlyArticle', { allRightsReserved: true, og: '/assets/og/origins-of-violence.png' });
shopPage();
applicationsPage();
thinkAgainPage();
connectedHistoryPage();
const learningAtlasRoutes = ['minds-explored', 'science-explored']
  .flatMap(edition => datedAtlasRoutes(edition, require('./tools/minds-explored').build(ROOT, DIST, edition)));
whyMindsBreakPages();
require('./tools/why-minds-break-films').build({ root: ROOT, base: BASE, head, write, markdown, esc, escAttr });
interpsychPage();
mathematicsPage();
feeds();
sitemap(learningAtlasRoutes);
llms();
notFoundPage();
api();
require('./tools/check-public-text').check(ROOT, 'built');
console.log(`Built ${papers.length} releases, ${articles.length} article${articles.length === 1 ? '' : 's'}, Evidence Atlas and Observatory → dist/  (graph: ${RESEARCH_GRAPH.stats.nodeCount} nodes / ${RESEARCH_GRAPH.stats.edgeCount} accepted edges; paper audio: ${papers.filter(p => p.audio).length}; Observatory audio: 1; art: ${papers.filter(p => p.art).length}; og: ${papers.filter(p => p.og).length})`);
