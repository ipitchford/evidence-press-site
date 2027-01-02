#!/usr/bin/env node
'use strict';

/* Evidence Press article authoring contract.
 *
 * Articles are communication objects, not research-release evidence packages.
 * This loader deliberately uses a separate schema, URL space and API so an
 * essay cannot inherit a DOI, replay state or assurance claim by accident.
 */
const fs = require('fs');
const path = require('path');
const { ARTICLE_VOICES, voiceLabel } = require('./audio-recipe');

const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ARTICLE_CLASSES = ['essay', 'commentary', 'synthesis', 'research-note', 'institutional-update'];
const STATUSES = ['published', 'corrected', 'superseded', 'withdrawn'];
const RENDER_MODES = ['generated', 'existing-page'];
const BANNER_SRC_RE = /^\/assets\/articles\/[a-zA-Z0-9][a-zA-Z0-9_-]*\.(?:png|jpg|jpeg|webp|svg)$/;
const META_FIELDS = new Set([
  'schemaVersion', 'slug', 'title', 'standfirst', 'summary', 'datePublished',
  'dateModified', 'articleClass', 'status', 'byline', 'bylineType', 'topics',
  'newResearchClaims', 'claimBoundary', 'sources', 'relatedReleases',
  'relatedArticles', 'corrections', 'license', 'renderMode', 'canonicalPath',
  'sourcePath', 'banner', 'audio', 'video'
]);

function isRealDate(value) {
  return DATE_RE.test(String(value || '')) &&
    new Date(`${value}T12:00:00Z`).toISOString().slice(0, 10) === value;
}

function isHttpsUrl(value) {
  try { return new URL(value).protocol === 'https:'; } catch { return false; }
}

function contained(root, candidate) {
  const base = path.resolve(root);
  const target = path.resolve(root, candidate);
  return target === base || target.startsWith(base + path.sep);
}

function validateMeta(meta, context) {
  const errors = [];
  const bad = message => errors.push(`${context}: ${message}`);
  const requiredText = ['title', 'standfirst', 'summary', 'claimBoundary'];

  for (const field of Object.keys(meta)) if (!META_FIELDS.has(field)) bad(`unknown field ${field}`);
  if (meta.schemaVersion !== '1.0') bad('schemaVersion must be 1.0');
  if (!SLUG_RE.test(String(meta.slug || ''))) bad(`slug "${meta.slug}" must be lower-case words joined by single hyphens`);
  requiredText.forEach(field => {
    if (typeof meta[field] !== 'string' || !meta[field].trim()) bad(`${field} must be a non-empty string`);
  });
  // An explicit empty string publishes without a byline; omission is an error.
  if (typeof meta.byline !== 'string' || (meta.byline !== '' && !meta.byline.trim()))
    bad('byline must be a string (use "" to publish without one)');
  if (meta.byline === '' && meta.bylineType != null) bad('bylineType requires a byline');
  if (!ARTICLE_CLASSES.includes(meta.articleClass)) bad(`articleClass must be one of ${ARTICLE_CLASSES.join(', ')}`);
  if (!STATUSES.includes(meta.status)) bad(`status must be one of ${STATUSES.join(', ')}`);
  if (meta.bylineType != null && !['person', 'organization', 'ai-systems'].includes(meta.bylineType))
    bad('bylineType must be person, organization or ai-systems');
  if (Object.hasOwn(meta, 'banner')) {
    const banner = meta.banner;
    if (!banner || typeof banner !== 'object' || Array.isArray(banner)) {
      bad('banner must be an object containing src, alt and caption');
    } else {
      if (typeof banner.src !== 'string' || !BANNER_SRC_RE.test(banner.src))
        bad('banner.src must be a safe /assets/articles/ image path (png, jpg, jpeg, webp or svg)');
      for (const field of ['alt', 'caption']) {
        if (typeof banner[field] !== 'string' || !banner[field].trim())
          bad(`banner.${field} must be a non-empty string`);
      }
      if (Object.keys(banner).some(field => !['src', 'alt', 'caption'].includes(field)))
        bad('banner contains an unknown field');
    }
  }
  if (Object.hasOwn(meta, 'audio')) {
    const audio = meta.audio;
    if (!audio || typeof audio !== 'object' || Array.isArray(audio)) {
      bad('audio must be an object');
    } else {
      for (const [field, extension] of Object.entries({ src: 'mp3', transcript: 'txt', provenance: 'provenance.json' })) {
        if (audio[field] !== `/assets/audio/${meta.slug}.${extension}`)
          bad(`audio.${field} must name the local article ${extension} asset`);
      }
      if (!Number.isFinite(audio.durationSeconds) || audio.durationSeconds < 0.001)
        bad('audio.durationSeconds must be a positive number');
      if (!ARTICLE_VOICES.some(voice => audio.voiceLabel === voiceLabel(voice)))
        bad('audio.voiceLabel must disclose an approved synthetic voice');
      if (Object.keys(audio).some(field => !['src', 'transcript', 'provenance', 'durationSeconds', 'voiceLabel'].includes(field)))
        bad('audio contains an unknown field');
    }
  }
  if (Object.hasOwn(meta, 'video')) {
    // An Evidence Press film of the article: one YouTube watch URL, shown in a
    // privacy-enhanced embed. Presentation only; it is not additional evidence.
    const video = meta.video;
    if (!video || typeof video !== 'object' || Array.isArray(video)) {
      bad('video must be an object containing url, title and uploadDate');
    } else {
      if (typeof video.url !== 'string' || !/^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(video.url))
        bad('video.url must be a https://www.youtube.com/watch?v=<11-character id> URL');
      if (typeof video.title !== 'string' || !video.title.trim()) bad('video.title must be a non-empty string');
      if (!isRealDate(video.uploadDate)) bad('video.uploadDate must be a real YYYY-MM-DD date');
      if (Object.keys(video).some(field => !['url', 'title', 'uploadDate'].includes(field)))
        bad('video contains an unknown field');
    }
  }
  if (!RENDER_MODES.includes(meta.renderMode || 'generated')) bad(`renderMode must be one of ${RENDER_MODES.join(', ')}`);
  if (!isRealDate(meta.datePublished)) bad('datePublished must be a real YYYY-MM-DD date');
  if (!isRealDate(meta.dateModified)) bad('dateModified must be a real YYYY-MM-DD date');
  if (isRealDate(meta.datePublished) && isRealDate(meta.dateModified) && meta.dateModified < meta.datePublished)
    bad('dateModified cannot precede datePublished');
  if (meta.license !== 'CC0-1.0') bad('license must be CC0-1.0');
  if (typeof meta.newResearchClaims !== 'boolean') bad('newResearchClaims must be a boolean');
  if (!Array.isArray(meta.topics) || !meta.topics.length || meta.topics.some(topic => typeof topic !== 'string' || !topic.trim()))
    bad('topics must be a non-empty array of strings');
  if (!Array.isArray(meta.sources)) bad('sources must be an array');
  for (const [index, source] of (meta.sources || []).entries()) {
    if (!source || typeof source.citation !== 'string' || !source.citation.trim()) bad(`sources[${index}].citation must be non-empty`);
    if (!source || !isHttpsUrl(source.url)) bad(`sources[${index}].url must be an https URL`);
    if (source && Object.keys(source).some(key => !['citation', 'url'].includes(key))) bad(`sources[${index}] contains an unknown field`);
  }
  for (const field of ['relatedReleases', 'relatedArticles', 'corrections']) {
    if (!Array.isArray(meta[field] || [])) bad(`${field} must be an array when supplied`);
  }
  for (const [index, correction] of (meta.corrections || []).entries()) {
    if (!isRealDate(correction.date)) bad(`corrections[${index}].date must be a real YYYY-MM-DD date`);
    if (typeof correction.summary !== 'string' || !correction.summary.trim()) bad(`corrections[${index}].summary must be non-empty`);
    if (correction && Object.keys(correction).some(key => !['date', 'summary', 'detail'].includes(key))) bad(`corrections[${index}] contains an unknown field`);
  }
  if ((meta.renderMode || 'generated') === 'existing-page') {
    if (!/^\/[a-z0-9/-]+\/$/.test(String(meta.canonicalPath || '')) || String(meta.canonicalPath).includes('..'))
      bad('existing-page canonicalPath must be a safe root-relative directory URL');
    if (typeof meta.sourcePath !== 'string' || !meta.sourcePath.trim()) bad('existing-page sourcePath is required');
  } else if (meta.canonicalPath != null || meta.sourcePath != null) {
    bad('generated articles derive their canonical and source paths; omit canonicalPath and sourcePath');
  }
  return errors;
}

function loadArticles(root, options = {}) {
  const articlesDir = path.join(root, 'articles');
  if (!fs.existsSync(articlesDir)) return [];
  const releaseSlugs = new Set(options.releaseSlugs || []);
  const errors = [];
  const articles = fs.readdirSync(articlesDir, { withFileTypes: true })
    .filter(entry => entry.isDirectory() && !entry.name.startsWith('_') &&
      fs.existsSync(path.join(articlesDir, entry.name, 'meta.json')))
    .map(entry => {
      const metaRel = path.join('articles', entry.name, 'meta.json');
      let meta;
      try { meta = JSON.parse(fs.readFileSync(path.join(root, metaRel), 'utf8')); }
      catch (error) { errors.push(`${metaRel}: invalid JSON (${error.message})`); return null; }
      if (!meta.slug) meta.slug = entry.name;
      errors.push(...validateMeta(meta, metaRel));
      if (meta.slug !== entry.name) errors.push(`${metaRel}: slug must match its directory name`);

      const renderMode = meta.renderMode || 'generated';
      const sourceRel = renderMode === 'existing-page'
        ? meta.sourcePath
        : path.join('articles', entry.name, 'body.md');
      if (!sourceRel || !contained(root, sourceRel)) {
        errors.push(`${metaRel}: source path escapes the repository`);
        return null;
      }
      const sourceAbs = path.join(root, sourceRel);
      if (!fs.existsSync(sourceAbs)) {
        errors.push(`${metaRel}: missing source ${sourceRel}`);
        return null;
      }
      const body = fs.readFileSync(sourceAbs, 'utf8');
      if (!body.trim()) errors.push(`${sourceRel}: article body cannot be empty`);
      if (meta.audio) {
        try {
          const receipt = require('./make-article-audio').verifyArticleAudio(meta.slug, root);
          if (Math.abs(receipt.durationSeconds - meta.audio.durationSeconds) > 0.01)
            errors.push(`${metaRel}: audio duration differs from its receipt`);
        } catch (error) { errors.push(`${metaRel}: ${error.message}`); }
      }
      for (const [index, relation] of (meta.relatedReleases || []).entries()) {
        if (!relation || !SLUG_RE.test(String(relation.slug || '')))
          errors.push(`${metaRel}: relatedReleases[${index}].slug is invalid`);
        else if (releaseSlugs.size && !releaseSlugs.has(relation.slug))
          errors.push(`${metaRel}: relatedReleases[${index}] names unknown release ${relation.slug}`);
        if (!relation || typeof relation.relation !== 'string' || !relation.relation.trim())
          errors.push(`${metaRel}: relatedReleases[${index}].relation must be non-empty`);
        if (relation && Object.keys(relation).some(key => !['slug', 'relation', 'note'].includes(key)))
          errors.push(`${metaRel}: relatedReleases[${index}] contains an unknown field`);
      }
      const wordCount = (body.match(/\b[\p{L}\p{N}][\p{L}\p{N}'’-]*\b/gu) || []).length;
      const canonicalPath = renderMode === 'existing-page' ? meta.canonicalPath : `/articles/${meta.slug}/`;
      return {
        ...meta,
        renderMode,
        body,
        sourcePath: sourceRel.split(path.sep).join('/'),
        metaPath: metaRel.split(path.sep).join('/'),
        canonicalPath,
        wordCount,
        readingMinutes: Math.max(1, Math.ceil(wordCount / 220))
      };
    }).filter(Boolean);

  const slugs = new Map();
  const paths = new Map();
  for (const article of articles) {
    if (slugs.has(article.slug)) errors.push(`duplicate article slug ${article.slug}`);
    else slugs.set(article.slug, article.metaPath);
    if (paths.has(article.canonicalPath)) errors.push(`duplicate article canonical path ${article.canonicalPath}`);
    else paths.set(article.canonicalPath, article.metaPath);
  }
  for (const article of articles) {
    for (const [index, relation] of (article.relatedArticles || []).entries()) {
      if (!relation || !slugs.has(relation.slug)) errors.push(`${article.metaPath}: relatedArticles[${index}] names unknown article ${relation && relation.slug}`);
      if (!relation || typeof relation.relation !== 'string' || !relation.relation.trim())
        errors.push(`${article.metaPath}: relatedArticles[${index}].relation must be non-empty`);
      if (relation && Object.keys(relation).some(key => !['slug', 'relation', 'note'].includes(key)))
        errors.push(`${article.metaPath}: relatedArticles[${index}] contains an unknown field`);
    }
  }
  if (errors.length) throw new Error(`article authoring contract failed (${errors.length} problem${errors.length === 1 ? '' : 's'}):\n  - ${errors.join('\n  - ')}`);
  return articles.sort((a, b) => b.datePublished.localeCompare(a.datePublished) || a.slug.localeCompare(b.slug));
}

function articleAttribution(article, publisher, baseUrl) {
  if (!article.byline) return {};
  // Schema.org's author range is Person/Organization. A named model is neither:
  // preserve the agreed authorship as creditText, not a fictional human author.
  if (article.bylineType === 'ai-systems') return { creditText: article.byline };
  const organization = article.bylineType === 'organization' ||
    (!article.bylineType && article.byline === publisher);
  return { author: organization
    ? { '@type': 'Organization', ...(article.byline === publisher ? { '@id': `${baseUrl}/#org` } : {}), name: article.byline }
    : { '@type': 'Person', name: article.byline } };
}

module.exports = { ARTICLE_CLASSES, STATUSES, RENDER_MODES, BANNER_SRC_RE, loadArticles, validateMeta, articleAttribution };
