#!/usr/bin/env node
/* Evidence Press — publication safety and live-readback gate.
 *
 * Nothing that has been published should ever vanish because a build was made
 * from a branch that did not contain it. This script keeps a ledger of every
 * URL the site has published (PUBLISHED.json) and refuses a deploy whose dist/
 * would drop any of them.
 *
 *   node tools/check-published.js            verify dist/ covers the ledger
 *   node tools/check-published.js --live     also reconcile the ledger against
 *                                            the deployed site before checking
 *   node tools/check-published.js --record   after a successful deploy, add
 *                                            anything new in dist/ to the ledger
 *   node tools/check-published.js --live --post-deploy
 *                                            require and record candidate URLs
 *                                            only after exact live readback
 *
 * Exit code 0 = safe to deploy. Exit code 1 = something would be lost.
 * Requires only Node >= 18 (uses the built-in fetch). No packages.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { checkHtmlIdentity, checkRecordIdentity } = require('./institutional-page-identity');

const ROOT = path.join(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const LEDGER = path.join(ROOT, 'PUBLISHED.json');
const CONFIG = JSON.parse(fs.readFileSync(path.join(ROOT, 'site.config.json'), 'utf8'));
const BASE = CONFIG.baseUrl.replace(/\/$/, '');

const args = new Set(process.argv.slice(2));
const LIVE = args.has('--live');
const RECORD = args.has('--record');
const POST_DEPLOY = args.has('--post-deploy');
if (POST_DEPLOY && !LIVE) {
  console.error('--post-deploy requires --live');
  process.exit(1);
}
const INSTITUTIONAL_ARTIFACTS = [
  '/api/papers.json',
  '/api/articles.json',
  '/api/schema.json',
  '/api/operating-model.json',
  '/api/method-registry.json',
  '/api/ibe-ledger.json',
  '/api/work-ledger.json',
  '/api/research-metrics-policy.json',
  '/api/schemas/operating-model.schema.json',
  '/api/schemas/method-registry.schema.json',
  '/api/schemas/ibe-ledger.schema.json',
  '/api/schemas/release-operating-model.schema.json',
  '/api/schemas/work-ledger.schema.json',
  '/api/schemas/research-metrics-policy.schema.json',
  '/api/schemas/article.schema.json',
  '/api/v1/operating-model.json',
  '/api/v1/papers.json',
  '/api/v1/articles.json',
  '/api/v1/schema.json',
  '/api/v1/method-registry.json',
  '/api/v1/ibe-ledger.json',
  '/api/v1/work-ledger.json',
  '/api/v1/research-metrics-policy.json',
  '/api/v1/schemas/operating-model.schema.json',
  '/api/v1/schemas/method-registry.schema.json',
  '/api/v1/schemas/ibe-ledger.schema.json',
  '/api/v1/schemas/release-operating-model.schema.json',
  '/api/v1/schemas/work-ledger.schema.json',
  '/api/v1/schemas/research-metrics-policy.schema.json',
  '/api/v1/schemas/article.schema.json'
];
const INSTITUTIONAL_PAGES = ['/operating-model/', '/research-metrics/'];

const red = s => `\x1b[31m${s}\x1b[0m`;
const green = s => `\x1b[32m${s}\x1b[0m`;
const amber = s => `\x1b[33m${s}\x1b[0m`;

function cacheBusted(url) {
  const separator = url.includes('?') ? '&' : '?';
  return `${url}${separator}publication_check=${Date.now()}`;
}

async function confirmCandidateBytes(urlPath, candidateRel, expectedContentType) {
  const candidateFile = path.join(DIST, candidateRel);
  if (!fs.existsSync(candidateFile)) return { ok: false, reason: `candidate omitted dist/${candidateRel}` };
  try {
    const response = await fetch(cacheBusted(`${BASE}${urlPath}`), {
      redirect: 'manual',
      headers: { 'cache-control': 'no-cache', pragma: 'no-cache' }
    });
    if (response.status !== 200) return { ok: false, reason: `returned ${response.status}` };
    if (expectedContentType && !String(response.headers.get('content-type') || '').toLowerCase().includes(expectedContentType.toLowerCase())) {
      return { ok: false, reason: `content-type is not ${expectedContentType}` };
    }
    const live = Buffer.from(await response.arrayBuffer());
    const candidate = fs.readFileSync(candidateFile);
    if (!live.equals(candidate)) return { ok: false, reason: `live bytes differ from dist/${candidateRel}` };
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error.message };
  }
}

async function confirmLiveJson(urlPath) {
  try {
    const response = await fetch(cacheBusted(`${BASE}${urlPath}`), {
      redirect: 'manual',
      headers: { 'cache-control': 'no-cache', pragma: 'no-cache' }
    });
    if (response.status !== 200) return { ok: false, reason: `returned ${response.status}` };
    if (!String(response.headers.get('content-type') || '').toLowerCase().includes('json')) {
      return { ok: false, reason: 'content-type is not JSON' };
    }
    await response.json();
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error.message };
  }
}

/* ------------------------------------------------------------------ ledger */
function readLedger() {
  if (!fs.existsSync(LEDGER)) return { note: '', releases: [], pages: [], artifacts: [] };
  const ledger = JSON.parse(fs.readFileSync(LEDGER, 'utf8'));
  if (!Array.isArray(ledger.artifacts)) ledger.artifacts = [];
  return ledger;
}
function writeLedger(l) {
  l.releases.sort((a, b) => a.slug < b.slug ? -1 : 1);
  l.pages.sort((a, b) => a.path < b.path ? -1 : 1);
  l.artifacts.sort((a, b) => a.path < b.path ? -1 : 1);
  fs.writeFileSync(LEDGER, JSON.stringify(l, null, 2) + '\n');
}

/* -------------------------------------------------------------- what is in dist */
function distContents() {
  if (!fs.existsSync(DIST)) {
    console.error(red('dist/ does not exist. Run `node build.js` first.'));
    process.exit(1);
  }
  const releases = fs.existsSync(path.join(DIST, 'releases'))
    ? fs.readdirSync(path.join(DIST, 'releases'))
      .filter(d => fs.existsSync(path.join(DIST, 'releases', d, 'index.html')))
    : [];
  const pages = fs.existsSync(path.join(DIST, 'releases/index.html')) ? ['/releases/'] : [];
  const walkPages = rel => {
    for (const e of fs.readdirSync(path.join(DIST, rel), { withFileTypes: true })) {
      if (!e.isDirectory()) continue;
      if (rel === '' && (e.name === 'releases' || e.name === 'assets' || e.name === 'api')) continue;
      const child = rel ? `${rel}/${e.name}` : e.name;
      if (fs.existsSync(path.join(DIST, child, 'index.html'))) pages.push(`/${child}/`);
      walkPages(child);
    }
  };
  walkPages('');
  const articleRecords = [];
  const collectArticleRecords = rel => {
    const dir = path.join(DIST, rel);
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const child = rel ? `${rel}/${entry.name}` : entry.name;
      if (entry.isDirectory()) collectArticleRecords(child);
      else if (entry.name === 'article.json') articleRecords.push(`/${child}`);
    }
  };
  collectArticleRecords('');
  const artifacts = [...new Set([...INSTITUTIONAL_ARTIFACTS, ...articleRecords])].filter(urlPath =>
    fs.existsSync(path.join(DIST, urlPath.replace(/^\//, ''))));
  return { releases, pages, artifacts };
}

/* --------------------------------------------------- what the live site has */
async function liveSlugs() {
  const found = new Set();
  const tried = [];
  const unreadable = [];
  /* The JSON Feed and the sitemap are the two surfaces that enumerate releases.
     Read both: an index can go stale, and disagreement is itself worth seeing.
     Fail closed: a release that is live but not yet in the committed ledger is
     protected only by these indexes, so an index that cannot be read leaves the
     check unable to prove nothing would be dropped. Retry briefly, then refuse. */
  async function readIndex(name, parse) {
    let last = '';
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const r = await fetch(cacheBusted(`${BASE}/${name}`), { headers: { 'cache-control': 'no-cache' } });
        if (!r.ok) { last = `HTTP ${r.status}`; }
        else { tried.push(parse(await r.text())); return; }
      } catch (e) { last = e.message; }
      if (attempt < 3) await new Promise(res => setTimeout(res, 1000 * attempt));
    }
    tried.push(`${name}: unreadable (${last})`);
    unreadable.push(`${name} (${last})`);
  }
  await readIndex('feed.json', text => {
    const j = JSON.parse(text);
    for (const it of j.items || []) {
      const m = String(it.url || it.id || '').match(/\/releases\/([^/]+)\//);
      if (m) found.add(m[1]);
    }
    return `feed.json: ${j.items ? j.items.length : 0} items`;
  });
  await readIndex('sitemap.xml', x => {
    let n = 0;
    for (const m of x.matchAll(/\/releases\/([^/<]+)\//g)) { found.add(m[1]); n++; }
    return `sitemap.xml: ${n} release URLs`;
  });
  return { found: [...found], tried, unreadable };
}

/* Confirm a slug really resolves on the live site rather than hitting the
   404 fallback — a release page always ships a paper.json beside it. */
/* Run fn over items with at most EP_READBACK_CONCURRENCY requests in flight,
   returning results in input order (so ledger writes stay deterministic). */
async function pool(items, fn, limit = Math.max(1, Number(process.env.EP_READBACK_CONCURRENCY) || 16)) {
  const results = new Array(items.length);
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) { const i = next++; results[i] = await fn(items[i], i); }
  }));
  return results;
}

async function isLive(slug) {
  try {
    const r = await fetch(cacheBusted(`${BASE}/releases/${slug}/paper.json`), {
      redirect: 'manual',
      headers: { 'cache-control': 'no-cache', pragma: 'no-cache' }
    });
    if (!r.ok) return false;
    const j = await r.json();
    return j && j.slug === slug;
  } catch { return false; }
}

/* A generic 200 is not enough: an old Pages fallback could serve unrelated
   HTML at this URL. Confirm both the canonical human page and its distinctive
   machine record before adding the URL to the permanent publication ledger. */
async function confirmInstitutionalPage(pagePath, requireCandidateEquality = false) {
  const pageUrl = `${BASE}${pagePath}`;
  if (requireCandidateEquality) {
    const rel = pagePath.replace(/^\//, '');
    const html = await confirmCandidateBytes(pagePath, `${rel}index.html`, 'text/html');
    if (!html.ok) return { ok: false, reason: `HTML ${html.reason}` };
    const record = await confirmCandidateBytes(`${pagePath}index.json`, `${rel}index.json`, 'json');
    if (!record.ok) return { ok: false, reason: `index.json ${record.reason}` };
    return { ok: true };
  }
  try {
    const response = await fetch(cacheBusted(pageUrl), {
      redirect: 'manual',
      headers: { 'cache-control': 'no-cache', pragma: 'no-cache' }
    });
    if (response.status !== 200) return { ok: false, reason: `HTML returned ${response.status}` };
    if (!String(response.headers.get('content-type') || '').toLowerCase().includes('text/html')) {
      return { ok: false, reason: 'HTML route did not return text/html' };
    }
    const html = await response.text();
    const htmlFailure = checkHtmlIdentity(pagePath, pageUrl, html);
    if (htmlFailure) return { ok: false, reason: htmlFailure };

    const recordResponse = await fetch(cacheBusted(`${pageUrl}index.json`), {
      redirect: 'manual',
      headers: { 'cache-control': 'no-cache', pragma: 'no-cache' }
    });
    if (recordResponse.status !== 200) return { ok: false, reason: `index.json returned ${recordResponse.status}` };
    if (!String(recordResponse.headers.get('content-type') || '').toLowerCase().includes('json')) {
      return { ok: false, reason: 'index.json did not return JSON' };
    }
    const record = await recordResponse.json();
    const recordFailure = checkRecordIdentity(pagePath, record);
    if (recordFailure) return { ok: false, reason: recordFailure };
    return { ok: true };
  } catch (error) {
    return { ok: false, reason: error.message };
  }
}

/* ------------------------------------------------------------------- main */
(async () => {
  const ledger = readLedger();
  const dist = distContents();
  const today = new Date().toISOString().slice(0, 10);
  const liveFailures = [];

  if (LIVE) {
    console.log('Reconciling the ledger against the deployed site…');
    const { found, tried, unreadable } = await liveSlugs();
    tried.forEach(t => console.log('  ' + t));
    for (const index of unreadable) {
      liveFailures.push(`live release index unreadable: ${BASE}/${index}; cannot prove no live release would be dropped`);
    }
    /* Index surfaces can under-report. Probe every slug we know of from any
       source, so a release that is live but missing from the index is caught. */
    const candidates = new Set([...found, ...dist.releases, ...ledger.releases.map(r => r.slug)]);
    const confirmed = [];
    /* Same probes, bounded concurrency: the readback guarantee is unchanged but
       ~300 sequential round trips no longer dominate the deploy. */
    const liveFlags = await pool([...candidates], isLive);
    [...candidates].forEach((slug, i) => { if (liveFlags[i]) confirmed.push(slug); });
    console.log(`  probed ${candidates.size} candidate slugs — ${confirmed.length} confirmed live`);
    const unindexed = confirmed.filter(s => !found.includes(s));
    if (unindexed.length) {
      console.log(amber(`  note: live but absent from the site's own index: ${unindexed.join(', ')}`));
    }
    for (const slug of confirmed) {
      /* Candidate releases are ledgered in post-deploy mode only after exact
         paper.json equality below. A merely slug-shaped stale response is not
         evidence that this candidate was published. */
      const deferCandidate = POST_DEPLOY && dist.releases.includes(slug);
      if (!deferCandidate && !ledger.releases.some(r => r.slug === slug)) {
        ledger.releases.push({ slug, firstSeen: today, source: 'confirmed live' });
        console.log(green(`  + added to ledger: ${slug}`));
      }
    }
    if (POST_DEPLOY) {
      let exactReleases = 0;
      const releaseResults = await pool(dist.releases, slug => confirmCandidateBytes(
        `/releases/${slug}/paper.json`, `releases/${slug}/paper.json`, 'json'));
      for (const [index, slug] of dist.releases.entries()) {
        const result = releaseResults[index];
        if (!result.ok) {
          liveFailures.push(`post-deploy release does not equal candidate: ${BASE}/releases/${slug}/paper.json (${result.reason})`);
          continue;
        }
        exactReleases++;
        if (!ledger.releases.some(release => release.slug === slug)) {
          ledger.releases.push({ slug, firstSeen: today, source: 'confirmed live candidate' });
          console.log(green(`  + added exact live candidate to ledger: ${slug}`));
        }
      }
      console.log(`  exact candidate readback — ${exactReleases}/${dist.releases.length} release records matched`);
    }
    for (const pagePath of INSTITUTIONAL_PAGES) {
      const result = await confirmInstitutionalPage(pagePath, POST_DEPLOY);
      if (result.ok) {
        if (!ledger.pages.some(page => page.path === pagePath)) {
          ledger.pages.push({ path: pagePath, firstSeen: today, source: POST_DEPLOY ? 'confirmed live candidate' : 'confirmed live' });
          console.log(green(`  + added institutional page to ledger: ${pagePath}`));
        }
      } else {
        console.log(amber(`  institutional page not confirmed: ${pagePath} (${result.reason})`));
        if (POST_DEPLOY) {
          liveFailures.push(`post-deploy page not confirmed live: ${BASE}${pagePath} (${result.reason})`);
        }
      }
    }
    /* New general pages are accepted into the permanent ledger only when the
       canonical host serves the exact candidate HTML. This keeps future
       article pages immutable without teaching the gate each article title. */
    if (POST_DEPLOY) {
      for (const pagePath of dist.pages) {
        if (ledger.pages.some(page => page.path === pagePath) || INSTITUTIONAL_PAGES.includes(pagePath)) continue;
        const rel = pagePath.replace(/^\//, '');
        const result = await confirmCandidateBytes(pagePath, `${rel}index.html`, 'text/html');
        if (result.ok) {
          ledger.pages.push({ path: pagePath, firstSeen: today, source: 'confirmed live candidate' });
          console.log(green(`  + added exact live candidate page to ledger: ${pagePath}`));
        } else {
          liveFailures.push(`post-deploy page does not equal candidate: ${BASE}${pagePath} (${result.reason})`);
        }
      }
    }
    let confirmedArtifacts = 0;
    for (const artifactPath of dist.artifacts) {
      const result = POST_DEPLOY
        ? await confirmCandidateBytes(artifactPath, artifactPath.replace(/^\//, ''), 'json')
        : await confirmLiveJson(artifactPath);
      if (result.ok) {
        confirmedArtifacts++;
        if (!ledger.artifacts.some(artifact => artifact.path === artifactPath)) {
          ledger.artifacts.push({ path: artifactPath, firstSeen: today, source: POST_DEPLOY ? 'confirmed live candidate' : 'confirmed live' });
          console.log(green(`  + added institutional artifact to ledger: ${artifactPath}`));
        }
      } else if (POST_DEPLOY) {
        liveFailures.push(`post-deploy artifact does not equal candidate: ${BASE}${artifactPath} (${result.reason})`);
      }
    }
    console.log(`  probed ${dist.artifacts.length} institutional artifact URLs — ${confirmedArtifacts} confirmed live`);
    writeLedger(ledger);
  }

  const missingReleases = ledger.releases.map(r => r.slug).filter(s => !dist.releases.includes(s));
  const missingPages = ledger.pages.map(p => p.path).filter(p => !dist.pages.includes(p));
  const missingArtifacts = ledger.artifacts.map(a => a.path).filter(p => !dist.artifacts.includes(p));
  const newReleases = dist.releases.filter(s => !ledger.releases.some(r => r.slug === s));
  const newPages = dist.pages.filter(p => !ledger.pages.some(l => l.path === p));
  const newArtifacts = dist.artifacts.filter(p => !ledger.artifacts.some(l => l.path === p));

  console.log(`\ndist/ contains ${dist.releases.length} releases, ${dist.pages.length} standalone pages and ${dist.artifacts.length} institutional artifacts.`);
  console.log(`Ledger records ${ledger.releases.length} releases, ${ledger.pages.length} standalone pages and ${ledger.artifacts.length} institutional artifacts.`);
  if (newReleases.length) console.log(green(`New in this build: ${newReleases.join(', ')}`));
  if (newPages.length) console.log(green(`New pages in this build: ${newPages.join(', ')}`));
  if (newArtifacts.length) console.log(green(`New institutional artifacts in this build: ${newArtifacts.join(', ')}`));

  if (liveFailures.length || missingReleases.length || missingPages.length || missingArtifacts.length) {
    console.error(red('\nREFUSING: publication preservation or live candidate readback failed.'));
    for (const failure of liveFailures) console.error(red(`  ${failure}`));
    for (const s of missingReleases) console.error(red(`  missing release: ${BASE}/releases/${s}/`));
    for (const p of missingPages) console.error(red(`  missing page:    ${BASE}${p}`));
    for (const p of missingArtifacts) console.error(red(`  missing artifact: ${BASE}${p}`));
    if (liveFailures.length) {
      console.error('\nThe canonical site may still be serving stale or mixed deployment objects.');
      console.error('Wait for exact convergence and rerun the guarded readback; never weaken the ledger to match stale output.');
    }
    if (missingReleases.length || missingPages.length || missingArtifacts.length) {
      console.error('\nThe build was probably made from a branch that does not contain published material.');
      console.error('Merge the missing work in and rebuild before deploying. Do not deploy this dist/.');
    }
    process.exit(1);
  }

  if (RECORD) {
    for (const s of newReleases) ledger.releases.push({ slug: s, firstSeen: today, source: 'deployed from this repository' });
    for (const p of newPages) ledger.pages.push({ path: p, firstSeen: today, source: 'deployed from this repository' });
    for (const p of newArtifacts) ledger.artifacts.push({ path: p, firstSeen: today, source: 'deployed from this repository' });
    writeLedger(ledger);
    console.log(green('\nLedger updated with everything in this build.'));
  }

  console.log(green('\nOK — every published URL is present in dist/. Safe to deploy.'));
})().catch(e => { console.error(red(e.stack || e.message)); process.exit(1); });
