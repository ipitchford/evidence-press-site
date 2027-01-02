#!/usr/bin/env node
'use strict';
// Offline contract tests: no API key, network, ffmpeg or billable requests.
const fs = require('fs');
const os = require('os');
const path = require('path');
const assert = require('assert');
const { MAX_CHARS, TTS, TRANSFORM, sha256, chunkTranscript, isHeading, sourceFor, chunkMeta, LEGACY_SCHEMA, ENDING_ATTEMPTS,
  prepareArticleAudio, verifyArticleAudio } = require('./make-article-audio');
let passed = 0;
function check(name, fn) {
  try { fn(); passed++; console.log(`ok      ${name}`); }
  catch (error) { console.error(`FAIL    ${name}\n  ${error.stack}`); process.exitCode = 1; }
}
const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'ep-article-audio-test-'));
const root = path.join(temporary, 'site');
const slug = 'fixture';
fs.mkdirSync(path.join(root, 'articles', slug), { recursive: true });
fs.mkdirSync(path.join(root, 'assets/audio'), { recursive: true });
const bodyPath = path.join(root, 'articles', slug, 'body.md');
const transcriptPath = path.join(root, 'assets/audio', `${slug}.txt`);
const audioPath = path.join(root, 'assets/audio', `${slug}.mp3`);
const receiptPath = path.join(root, 'assets/audio', `${slug}.provenance.json`);
const metaPath = path.join(root, 'articles', slug, 'meta.json');
fs.writeFileSync(bodyPath, '# Exact body\n\nAn article, not a release.\n');
fs.writeFileSync(transcriptPath, 'An article narration.\n\nSecond paragraph.\n');

const passedEnding = { status: 'passed', expectedEnding: 'x', heardEnding: 'x', matchedWords: 8, requiredWords: 6, asrModelSha256: 'c'.repeat(64) };
function fixtureReceipt(schemaVersion) {
  const source = sourceFor(slug, root, temporary, schemaVersion);
  const legacy = schemaVersion === LEGACY_SCHEMA;
  // These opaque test bytes test hash binding only, not MP3 decoding/playback.
  const bytes = Buffer.from('offline final audio hash fixture');
  fs.writeFileSync(audioPath, bytes);
  return { ...source.base, assembledAt: '2026-09-09T12:00:00.000Z',
    generator: 'bundled speech skill text_to_speech.py speak-batch', requestId: null,
    chunks: source.chunks.map(chunk => ({ ...chunkMeta(chunk), requestId: null,
      audioSha256: sha256('offline segment fixture'), audioBytes: 123, durationSeconds: 2,
      ...(legacy ? {} : { endingCheck: { ...passedEnding, attempt: 1 } }) })),
    transform: { ...TRANSFORM }, audioSha256: sha256(bytes), audioBytes: bytes.length,
    durationSeconds: source.chunks.length * 2, ...(legacy ? {} : { endingCheck: passedEnding }) };
}
function saveReceipt(receipt) { fs.writeFileSync(receiptPath, JSON.stringify(receipt)); }

try {
  check('paragraph chunks cover the exact transcript and preserve all words', () => {
    const text = `  Opening.\n\n${'Long paragraph with words and equations. '.repeat(210)}\n\nFinal paragraph.\n`;
    const chunks = chunkTranscript(text);
    assert.ok(chunks.length > 2);
    assert.strictEqual(chunks.map(chunk => text.slice(chunk.start, chunk.end)).join(''), text);
    let end = 0;
    for (const chunk of chunks) {
      assert.strictEqual(chunk.start, end);
      assert.ok(chunk.input.length > 0 && chunk.input.length <= MAX_CHARS);
      assert.strictEqual(chunk.input, text.slice(chunk.start, chunk.end).trim());
      assert.strictEqual(chunk.inputSha256, sha256(chunk.input));
      assert.strictEqual(chunk.sourceTextSha256, sha256(text.slice(chunk.start, chunk.end)));
      end = chunk.end;
    }
    assert.strictEqual(end, text.length);
  });

  check('a long paragraph is chunked at sentence ends, not mid-sentence', () => {
    const text = 'A sentence with e.g. an abbreviation and 3.5 units ends here. '.repeat(120) + '\n';
    const chunks = chunkTranscript(text);
    assert.ok(chunks.length > 1);
    for (const chunk of chunks) assert.match(chunk.input, /here\.$/);
    assert.strictEqual(chunks.map(chunk => text.slice(chunk.start, chunk.end)).join(''), text);
  });

  check('a chunk never ends on a heading; the heading stays with its paragraph', () => {
    const body = 'A full sentence of article text that runs on. '.repeat(25);
    const text = `${body}\n\n${body}\n\nWhat it cost\n\n${body}\n\nWhere things stand\n\n${body}\n`;
    assert.ok(isHeading('What it cost') && !isHeading('A sentence.') && !isHeading('Is this a question?'));
    const chunks = chunkTranscript(text);
    assert.ok(chunks.length >= 2);
    for (const chunk of chunks.slice(0, -1)) assert.ok(!isHeading(chunk.input.split('\n\n').pop()), chunk.input.slice(-40));
    assert.ok(chunks.some(chunk => chunk.input.startsWith('What it cost')));
    assert.strictEqual(chunks.map(chunk => text.slice(chunk.start, chunk.end)).join(''), text);
    const legacy = chunkTranscript(text, 3000, { headingAware: false });
    assert.ok(legacy.some(chunk => isHeading(chunk.input.split('\n\n').pop())), 'fixture exercises the old heading-final defect');
  });

  check('legacy 1.0 receipts verify with their original chunking and need no ending check', () => {
    const receipt = fixtureReceipt(LEGACY_SCHEMA);
    saveReceipt(receipt);
    assert.deepStrictEqual(verifyArticleAudio(slug, root), receipt);
  });

  check('1.1 receipts verify with their original 3,000-character segments', () => {
    const original = fs.readFileSync(transcriptPath);
    fs.writeFileSync(transcriptPath, 'A sentence of narration that runs on. '.repeat(100) + '\n');
    const receipt = fixtureReceipt('article-audio-1.1');
    assert.ok(receipt.maximumChunkCharacters === 3000 && receipt.chunks.some(chunk => chunk.inputCharacters > MAX_CHARS));
    saveReceipt(receipt);
    assert.deepStrictEqual(verifyArticleAudio(slug, root), receipt);
    assert.ok(sourceFor(slug, root, temporary).chunks.length > receipt.chunks.length);
    assert.throws(() => sourceFor(slug, root, temporary, 'article-audio-9'), /Unknown article audio schema/);
    fs.writeFileSync(transcriptPath, original);
  });

  check('new receipts require a passed spoken-ending check per chunk and for the final file', () => {
    const receipt = fixtureReceipt();
    for (const mutate of [r => { delete r.chunks[0].endingCheck; }, r => { r.chunks[0].endingCheck.status = 'failed'; },
      r => { delete r.endingCheck; }, r => { r.endingCheck = { ...r.endingCheck, status: 'failed' }; }]) {
      const copy = JSON.parse(JSON.stringify(receipt)); mutate(copy); saveReceipt(copy);
      assert.throws(() => verifyArticleAudio(slug, root), /spoken-ending/);
    }
  });

  check('bounded chunks do not split Unicode surrogate pairs', () => {
    const text = 'a'.repeat(MAX_CHARS - 1) + '🌊' + 'b'.repeat(4000) + '\n';
    const chunks = chunkTranscript(text);
    for (const chunk of chunks) {
      assert.ok(!/^[\uDC00-\uDFFF]/.test(chunk.input));
      assert.ok(!/[\uD800-\uDBFF]$/.test(chunk.input));
    }
    assert.strictEqual(chunks.map(chunk => text.slice(chunk.start, chunk.end)).join(''), text);
    assert.throws(() => chunkTranscript(' \n\t'), /spoken text/);
  });

  check('preparation is local, profile-pinned and deterministic with a private resume cache', () => {
    const first = prepareArticleAudio(slug, root, temporary);
    const second = prepareArticleAudio(slug, root, temporary);
    assert.deepStrictEqual(second, first);
    assert.ok(!first.cache.startsWith(root));
    const jobs = fs.readFileSync(first.jobsPath, 'utf8').trim().split('\n').map(JSON.parse);
    const source = sourceFor(slug, root, temporary);
    assert.strictEqual(jobs.length, source.chunks.length);
    assert.strictEqual(jobs[0].input, source.chunks[0].input);
    assert.strictEqual(jobs[0].out, '0001.mp3');
    assert.strictEqual(fs.readFileSync(first.instructionsPath, 'utf8'), TTS.instructions);
    assert.ok(fs.readFileSync(path.join(first.cache, 'prepare.json'), 'utf8').includes('gpt-4o-mini-tts'));
    assert.throws(() => sourceFor('../secrets', root), /Unsafe article slug/);
  });

  check('source or transcript changes select a new cache; edited prepared input is rejected', () => {
    const before = sourceFor(slug, root, temporary);
    const original = fs.readFileSync(bodyPath);
    fs.appendFileSync(bodyPath, '\nA correction.\n');
    assert.notStrictEqual(sourceFor(slug, root, temporary).cache, before.cache);
    fs.writeFileSync(bodyPath, original);
    const preparedInput = path.join(before.cache, '0001.txt');
    const input = fs.readFileSync(preparedInput);
    fs.writeFileSync(preparedInput, 'Wrong input');
    assert.throws(() => prepareArticleAudio(slug, root, temporary), /Prepared input changed/);
    fs.writeFileSync(preparedInput, input);
  });

  check('a chunk is re-queued after a rejected ending take, then refused after the bounded attempts', () => {
    const source = sourceFor(slug, root, temporary);
    const segments = path.join(source.cache, 'segments');
    for (let take = 1; take < ENDING_ATTEMPTS; take++) {
      fs.writeFileSync(path.join(segments, `0001.mp3.rejected-ending-${take}`), 'rejected');
      const prepared = prepareArticleAudio(slug, root, temporary);
      assert.ok(fs.readFileSync(prepared.jobsPath, 'utf8').includes('"out":"0001.mp3"'));
    }
    fs.writeFileSync(path.join(segments, `0001.mp3.rejected-ending-${ENDING_ATTEMPTS}`), 'rejected');
    assert.throws(() => prepareArticleAudio(slug, root, temporary), /lost its spoken ending/);
    for (let take = 1; take <= ENDING_ATTEMPTS; take++) fs.unlinkSync(path.join(segments, `0001.mp3.rejected-ending-${take}`));
  });

  check('offline receipt validation needs no API credential or media executable', () => {
    const receipt = fixtureReceipt();
    saveReceipt(receipt);
    assert.deepStrictEqual(verifyArticleAudio(slug, root), receipt);
    assert.ok(receipt.limitations.includes('bundled CLI does not expose API request IDs'));
    assert.ok(!JSON.stringify(receipt).includes(temporary));
    assert.strictEqual(receipt.transform.bitrate, '64k');
    assert.strictEqual(receipt.transform.channels, 1);
  });

  check('receipt rejects stale sources, changed final bytes and invented provider IDs', () => {
    const receipt = fixtureReceipt();
    saveReceipt(receipt);
    const original = fs.readFileSync(bodyPath);
    fs.appendFileSync(bodyPath, '\nChanged.\n');
    assert.throws(() => verifyArticleAudio(slug, root), /sourceBodySha256/);
    fs.writeFileSync(bodyPath, original);
    fs.appendFileSync(audioPath, 'changed bytes');
    assert.throws(() => verifyArticleAudio(slug, root), /byte count mismatch/);
    fixtureReceipt();
    saveReceipt({ ...receipt, requestId: 'fabricated' });
    assert.throws(() => verifyArticleAudio(slug, root), /does not provide a request ID/);
  });

  check('receipt rejects malformed chunk boundaries, missing fields and private-path leaks', () => {
    const original = fixtureReceipt();
    const mutations = [
      r => { r.chunks[0].start = 1; },
      r => { delete r.chunks[0].audioSha256; },
      r => { r.chunks[0].inputSha256 = sha256('wrong text'); },
      r => { r.chunks[0].privateCache = temporary; },
      r => { r.cache = temporary; },
      r => { r.voice = 'some-other-voice'; },
      r => { delete r.voice; },
      r => { r.transform.bitrate = '128k'; },
      r => { r.limitations = []; }
    ];
    for (const mutate of mutations) {
      const receipt = JSON.parse(JSON.stringify(original));
      mutate(receipt);
      saveReceipt(receipt);
      assert.throws(() => verifyArticleAudio(slug, root));
    }
  });

  check('optional article metadata is checked without a circular metadata hash', () => {
    const receipt = fixtureReceipt();
    saveReceipt(receipt);
    const audio = { src: `/${receipt.audioPath}`, transcript: `/${receipt.transcriptPath}`,
      provenance: `/assets/audio/${slug}.provenance.json`, durationSeconds: receipt.durationSeconds,
      voiceLabel: 'OpenAI API synthetic voice (fable)' };
    fs.writeFileSync(metaPath, JSON.stringify({ byline: 'GPT-6 Astra Ultra and Anthropic Fable 5.1 High', audio }));
    assert.strictEqual(verifyArticleAudio(slug, root).durationSeconds, receipt.durationSeconds);
    fs.writeFileSync(metaPath, JSON.stringify({ audio: { ...audio, durationSeconds: 999 } }));
    assert.throws(() => verifyArticleAudio(slug, root), /metadata duration mismatch/);
  });

  check('a second approved voice has its own cache, receipt and label; the label must name the recorded voice', () => {
    const house = sourceFor(slug, root, temporary);
    const other = sourceFor(slug, root, temporary, undefined, 'ballad');
    assert.strictEqual(house.base.voice, 'fable');
    assert.strictEqual(other.base.voice, 'ballad');
    assert.notStrictEqual(other.cache, house.cache);
    assert.throws(() => sourceFor(slug, root, temporary, undefined, 'unknown'), /Article voice must be one of/);
    const receipt = { ...fixtureReceipt(), voice: 'ballad' };
    saveReceipt(receipt);
    const audio = { src: `/${receipt.audioPath}`, transcript: `/${receipt.transcriptPath}`,
      provenance: `/assets/audio/${slug}.provenance.json`, durationSeconds: receipt.durationSeconds,
      voiceLabel: 'OpenAI API synthetic voice (ballad)' };
    fs.writeFileSync(metaPath, JSON.stringify({ audio }));
    assert.strictEqual(verifyArticleAudio(slug, root).voice, 'ballad');
    fs.writeFileSync(metaPath, JSON.stringify({ audio: { ...audio, voiceLabel: 'OpenAI API synthetic voice (fable)' } }));
    assert.throws(() => verifyArticleAudio(slug, root), /synthetic disclosure mismatch/);
  });
} finally {
  // Only this test's validated mkdtemp directory is disposable.
  fs.rmSync(temporary, { recursive: true, force: true });
}
console.log(`${passed} article audio tests passed`);
