'use strict';
/* A release's follow-up problems, for the openProblems field of paper.json.
 * meta.json's own list wins. Otherwise the list is read from the paper page's
 * section headed "The most valuable next projects": one entry per list item,
 * or one per paragraph where that section has no list (owner decision,
 * 24 December 2026). Later releases write the section and leave meta.json's
 * list empty, so without this the data file showed no problems at all. */
const HEADING = /^##[ \t]+(?:the[ \t]+)?(?:most[ \t]+valuable[ \t]+)?next[ \t]+(?:research[ \t]+)?projects[ \t]*$/im;
const ITEM = /^(?:[-*]|\d+[.)])[ \t]+/;

/* Plain text, like the hand-written lists; formulas stay as LaTeX. */
function plain(text) {
  return text
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '$1 ($2)')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/(^|[\s(])\*([^*\s][^*]*)\*(?=[\s).,;:?!]|$)/g, '$1$2')
    .replace(/\s+/g, ' ')
    .trim();
}

function nextProjects(body) {
  const text = String(body || '');
  const heading = HEADING.exec(text);
  if (!heading) return [];
  const rest = text.slice(heading.index + heading[0].length);
  const end = rest.search(/^##[ \t]/m);
  const section = end === -1 ? rest : rest.slice(0, end);
  const items = [];
  const paragraphs = [];
  let open = null;
  for (const line of section.split('\n')) {
    if (!line.trim()) { open = null; continue; }
    if (ITEM.test(line)) {
      open = [line.replace(ITEM, '')];
      items.push(open);
    } else if (open) {
      open.push(line.trim());
    } else {
      open = [line];
      paragraphs.push(open);
    }
  }
  return (items.length ? items : paragraphs).map(lines => plain(lines.join(' '))).filter(Boolean);
}

function openProblems(meta, body) {
  const authored = Array.isArray(meta.openProblems) ? meta.openProblems : [];
  return authored.length ? authored : nextProjects(body);
}

module.exports = { HEADING, nextProjects, openProblems };
