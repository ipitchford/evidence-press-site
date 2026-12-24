#!/usr/bin/env node
'use strict';
/* Closes work-ledger entries whose release is already public (owner decision,
 * 24 December 2026). An entry is opened before its release is published, so it
 * can be closed only at a later site update.
 *
 *   node tools/close-work-ledger.js --check   list overdue entries, exit 1 if any
 *   node tools/close-work-ledger.js --write   read each live release, then close it
 *
 * Closing appends a dated status event; it never rewrites an earlier one, and it
 * records nothing about time, effort or cost that was not measured. */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const LEDGER = path.join(ROOT, 'data', 'WORK_LEDGER.json');
const TERMINAL = new Set(['published', 'stopped', 'abandoned', 'superseded']);
const BASE = 'https://evidencepress.org';
const NOT_MEASURED = 'Not recorded; unknown is not zero.';
const FIELD_REASONS = {
  calendarElapsedMinutes: 'The closing time is when the live release was checked, not when it was published, so no elapsed time is given.',
  resultState: 'Publication is recorded in statusHistory; missing measurements do not undo it.',
  positiveSignalObserved: 'No calibrated signal was recorded.',
  targetReached: 'Publication is recorded in statusHistory; no calibrated target measure was recorded.',
  forecastErrorMinutes: 'Active effort was not fully recorded, so the forecast cannot be scored.',
  forecastRatio: 'Active effort was not fully recorded, so the forecast cannot be scored.',
  withinForecastInterval: 'Active effort was not fully recorded, so the forecast cannot be scored.'
};

function overdue(ledger, publishedSlugs) {
  const live = new Set(publishedSlugs);
  return ledger.attempts.filter(a => !TERMINAL.has(a.status) && a.releaseSlug && live.has(a.releaseSlug));
}

function close(attempt, { at, metricsPolicy, meta }) {
  const day = at.slice(0, 10);
  const page = `${BASE}/releases/${attempt.releaseSlug}/`;
  const next = structuredClone(attempt);
  const resultClass = attempt.resultClass === 'pending' ? 'positive' : attempt.resultClass;
  next.status = 'published';
  next.statusAt = at;
  next.resultClass = resultClass;
  next.statusHistory.push({
    at, status: 'published', resultClass,
    reason: `Closed on ${day}, after the live release page and its paper.json were read and matched to this entry's release and DOI. The release is dated ${meta.datePublished}; this entry had stayed open since then.` +
      (attempt.resultClass === 'pending' ? ' Positive means that the scoped, unrefereed candidate was delivered. It does not mean independent confirmation, peer review, priority or impact.' : ' The result class recorded earlier is unchanged.'),
    evidenceRefs: [page, `${page}paper.json`, `https://doi.org/${meta.doi}`]
  });
  if (next.metrics && next.metrics.outcome === null) {
    if (next.measurement.status === 'not-recorded') next.measurement.status = 'measured-partial';
    if (!next.measurement.milestones.some(m => m.event === 'public-release')) next.measurement.milestones.push({
      event: 'public-release', at,
      basis: `The time at which the live release was checked, on ${day}. The release was already public and is dated ${meta.datePublished}; the time of publication was not recorded here and is not reconstructed.`
    });
    next.measurement.missingnessReason = `${String(next.measurement.missingnessReason || '').replace(/public-release readback is pending|public delivery pending/, 'public release was not recorded when it happened')} Closed on ${day} from a live check of the release; effort, waiting time and cost were not fully recorded.`.trim();
    next.metrics.outcome = {
      status: 'unavailable', policyVersion: '2.0', recordedAt: at,
      reason: 'Effort, waiting time, compute and cost were not fully recorded for this publication stage. The entry was closed later from a live check of the release, and no missing value is reconstructed.',
      missingFields: [...metricsPolicy.minimumPublishableOutcomeFields, ...metricsPolicy.optionalTelemetryFields]
        .map(field => ({ field, reason: FIELD_REASONS[field] || NOT_MEASURED })),
      calibration: null
    };
  }
  next.revisions.push({ date: day, summary: 'Closed as published after a live check of the release; earlier status events, forecasts and assurance records are unchanged.' });
  return next;
}

async function readLive(slug, meta) {
  const page = `${BASE}/releases/${slug}/`;
  const [html, record] = await Promise.all([fetch(page), fetch(`${page}paper.json`)]);
  if (!html.ok || !record.ok) throw new Error(`${slug}: live page ${html.status}, paper.json ${record.status}`);
  const [text, live] = [await html.text(), await record.json()];
  if (live.slug !== slug || live.doi !== meta.doi || !text.includes(meta.doi))
    throw new Error(`${slug}: the live release does not match papers/${slug}/meta.json`);
}

const readJson = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
const publishedSlugs = () => readJson('PUBLISHED.json').releases.map(r => r.slug);

async function write() {
  const ledger = readJson('data/WORK_LEDGER.json');
  const due = overdue(ledger, publishedSlugs());
  if (!due.length) return console.log('Work ledger: no overdue entries.');
  const metas = new Map(due.map(a => [a.releaseSlug, readJson(`papers/${a.releaseSlug}/meta.json`)]));
  const queue = [...metas];
  await Promise.all(Array.from({ length: 8 }, async () => {
    for (let item = queue.shift(); item; item = queue.shift()) await readLive(...item);
  }));
  const at = new Date().toISOString().replace(/\.\d+Z$/, 'Z');
  const metricsPolicy = readJson('data/RESEARCH_METRICS_POLICY.json');
  const ids = new Set(due.map(a => a.attemptId));
  ledger.attempts = ledger.attempts.map(a => ids.has(a.attemptId) ? close(a, { at, metricsPolicy, meta: metas.get(a.releaseSlug) }) : a);
  const opened = due.map(a => a.registeredAt.slice(0, 10)).sort();
  const range = opened[0] === opened.at(-1) ? `on ${opened[0]}` : `between ${opened[0]} and ${opened.at(-1)}`;
  ledger.changeLog.push({
    date: at.slice(0, 10),
    summary: `Closed ${due.length} ${due.length === 1 ? 'entry' : 'entries'} opened ${range} as published, after reading each release live. Publication times, effort and costs that were not recorded then are not reconstructed.`
  });
  fs.writeFileSync(LEDGER, JSON.stringify(ledger, null, 2) + '\n');
  console.log(`Work ledger: read ${metas.size} live releases and closed ${due.length} entries.`);
}

function check() {
  const due = overdue(readJson('data/WORK_LEDGER.json'), publishedSlugs());
  if (!due.length) return console.log('Work ledger: no overdue entries.');
  console.error(`Work ledger: ${due.length} entries are still open although their release is public. Run: node tools/close-work-ledger.js --write`);
  for (const a of due.slice(0, 10)) console.error(`  ${a.attemptId}`);
  process.exitCode = 1;
}

module.exports = { overdue, close };
if (require.main === module) {
  if (process.argv[2] === '--write') write().catch(error => { console.error(error.message); process.exitCode = 1; });
  else if (process.argv[2] === '--check') check();
  else { console.error('Usage: node tools/close-work-ledger.js --check | --write'); process.exitCode = 2; }
}
