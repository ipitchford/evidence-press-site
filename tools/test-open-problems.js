'use strict';
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const { HEADING, nextProjects, openProblems } = require('./open-problems');

const page = '## Limits\n\nNone.\n\n## The most valuable next projects\n\nIntro.\n\n- **Sharpen** the bound\n  for $n\\le 3$.\n- Read [the paper](https://example.org/a) *again*.\n\n## Files\n\n- Not a project.\n';
assert.deepEqual(nextProjects(page), ['Sharpen the bound for $n\\le 3$.', 'Read the paper (https://example.org/a) again.']);
assert.deepEqual(nextProjects('## Next research projects\n\n1. First.\n2. Second.\n'), ['First.', 'Second.']);
assert.deepEqual(nextProjects('## Most valuable next projects\n\nOne task,\nover two lines.\n\nAnother.\n'), ['One task, over two lines.', 'Another.']);
assert.deepEqual(nextProjects('## What happens next\n\n- No.\n'), []);
assert.deepEqual(openProblems({ openProblems: ['Authored.'] }, page), ['Authored.']);
assert.equal(openProblems({ openProblems: [] }, page).length, 2);
assert.equal(openProblems({}, '').length, 0);

const papers = path.join(__dirname, '..', 'papers');
const empty = [];
let releases = 0, derived = 0;
for (const slug of fs.readdirSync(papers)) {
  const metaFile = path.join(papers, slug, 'meta.json');
  if (slug.startsWith('_') || !fs.existsSync(metaFile)) continue;
  releases++;
  const meta = JSON.parse(fs.readFileSync(metaFile, 'utf8'));
  const body = fs.readFileSync(path.join(papers, slug, 'body.md'), 'utf8');
  if (!(meta.openProblems || []).length && nextProjects(body).length) derived++;
  if (HEADING.test(body) && !openProblems(meta, body).length) empty.push(slug);
  for (const problem of openProblems(meta, body)) assert.ok(!/\*\*|\]\(/.test(problem), `${slug}: markup left in "${problem}"`);
}
assert.deepEqual(empty, [], 'releases with a next-projects section but no openProblems');
console.log(`Open-problem tests passed: ${releases} releases, ${derived} lists read from the paper page.`);
