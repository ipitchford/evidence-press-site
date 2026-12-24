# Evidence Press — research press-release site

A dependency-free static site for press releases about new research published with complete, replayable evidence — designed for popular audiences, specialists, and AI research agents.

The site also has a deliberately separate **Articles** collection for essays,
commentary, syntheses and research notes. Articles carry sources, scope and
correction history, but do not inherit the evidentiary status of a research
release.

Live site: https://evidencepress.org

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.21817379.svg)](https://doi.org/10.5281/zenodo.21817379)

Archived on Zenodo: concept DOI [10.5281/zenodo.21817379](https://doi.org/10.5281/zenodo.21817379) always resolves to the latest archived version; each release also has its own version DOI (v1.1.3 is [10.5281/zenodo.21817380](https://doi.org/10.5281/zenodo.21817380)). Cite the software with these; cite a research release with that release's own DOI.

## Build

```
REQUIRE_COMMITTED_MANIFESTS=1 ./protocols/deploy/integrate.sh
                     # writes the complete site, including /protocols/, to ./dist
node build.js        # focused host-site build only; useful while editing the renderer
```

Requires only Node ≥ 18 (`tools/check-published.js` uses the built-in fetch). No packages, no framework. KaTeX is vendored in `assets/katex/`.

The build is deterministic: the build timestamp comes from the commit, not the clock, so the same source always produces byte-identical output and a third party can rebuild a tag and compare.

## Verify

```
node tools/test-render.js      # renderer regression + property tests
node tools/test-articles.js    # article schema + hostile authoring controls
node tools/test-release-pages.js --report # reader functions, attribution and correction materiality
node tools/build-audio-provenance-status.js --check # audio/transcript/provenance snapshot
node tools/test-operating-model.js # doctrine, method/IBE/work ledgers, prospective contract + hostile controls
node tools/test-metadata.js    # schema conformance + cross-surface consistency
node tools/check-links.js      # every internal link and asset resolves
node tools/check-published.js  # publication-preservation gate (never lose a URL)
```

CI runs these checks on Node 18, 20 and 22, plus protocol integrity, a byte-identical-rebuild check, an inline-script check (the pages ship a CSP with `script-src 'self'`), and an automated accessibility pass (`.pa11yci.json`). See `docs/ACCESSIBILITY.md` for what is and is not covered by automation.

Release metadata is validated against strict authoring contracts *before* any file is written: an invalid record fails the build rather than being published. Slugs must match `^[a-z0-9]+(-[a-z0-9]+)*$`, DOIs and canonical URLs must be unique, and only `http:`, `https:` and `mailto:` may reach an `href` or `src`. The operating-model contract additionally enforces reciprocal attempt receipts, method references, evidence-backed lineage, semantic-bridge status, assurance targets, human judgement gates and aim-scoped impact-evidence boundaries for every post-baseline release.

## Add a new release

1. Before substantive work, register an `attemptId` and `workId` in `data/WORK_LEDGER.json`. Retain stopped, null, failed and unreleased attempts; use explicit missingness rather than reconstructed clocks.
2. Copy an existing folder in `papers/` (e.g. `papers/z20-equals-6/`) to `papers/<new-slug>/`.
3. Edit `meta.json` — title, one-line summary, abstract, date (`YYYY-MM-DD`), version, DOI, **pdfUrl** (direct link to the manuscript PDF), Zenodo/GitHub URLs, authors as listed on the archive record, keywords, key results, evidence description, verification status, open follow-up problems, related works (each with a URL), citation text, the page-structure fields defined in `data/PAGE_STRUCTURE_POLICY.json`, and a complete `operatingModel` record conforming to `schemas/release-operating-model.schema.json`. Its attempt IDs must reciprocate the work-ledger release link, and its artifact roles must distinguish research outputs from assessments, method demonstrations and communications. Set `"math": true` if the page uses LaTeX (`$...$` / `$$...$$`). Optionally add `"narration"` (plain-spoken text for the audio briefing) and `"media": [{"type":"video","url":"...","name":"..."}]` for additional audio/video.
4. Add the slug to one or more appropriate method assignments and exactly one broad method cluster in `data/METHOD_REGISTRY.json`. Add it to a lineage only when a published dependency supplies the evidence. Update `data/IBE_LEDGER.json` only when the release materially bears on a recorded explanation. Registry inclusion is not a correctness or impact claim.
5. Edit `body.md` — the press release. Template sections: `## Summary` (popular), `## Summary for specialists`, `## Technical summary`, `## Who should care, and why` (audience table), `## The most valuable next projects`, `## Specialist audience candidates`, `## What is in the evidence package`. Use audience-respectful plain language; do not add headings framed as “Explain it like I’m five”, ELI5, or a five-year-old account. The release-page policy test rejects these labels across the complete corpus.
6. Add the slug to `pages/applications.json` with a `classification` (one of the four labels defined there) and a two-to-four-sentence plain-English `application` note: who could use the result, for what, and the main limit. The build fails until every release has exactly one entry; the `/applications/` page takes its order, numbering and title from the catalogue.
7. Run the asset generators (outputs are committed):
   - `node tools/make-art.js` — regenerate SVG cover art (add a motif function for the new slug, or copy an existing one).
   - `node tools/make-og.js` — regenerate Open Graph card PNGs (needs Playwright + Chromium).
   - `node tools/make-thumb.js <slug>` — automatically generate the 2560×1440 YouTube thumbnail. Bespoke slug specifications take precedence; otherwise release metadata supplies a safe default. Backgrounds rotate deterministically through the Evidence Press palette. The command writes the committed `thumbs/<slug>.jpg` and an exact upload-ready mirror at `/Users/admin/thumbs/<slug>.jpg` (or `$EVIDENCE_PRESS_THUMBNAIL_DIR`).
   - `node tools/make-thumb.js --check` — require one valid sub-2-MB thumbnail for every release and, on the maintainer Mac, an exact central mirror. This gate also runs in the composite build.
   - `node tools/make-audio.js --force <slug>` — generate the narrated audio briefing through the OpenAI API house profile (`gpt-4o-mini-tts`, British `fable` voice; requires `OPENAI_API_KEY`). The command writes the MP3, exact transcript and a byte-binding provenance receipt. It never falls back to an operating-system voice.
   - `node tools/make-audio.js --check <slug>` — verify the committed provider/model/voice declaration and the transcript and MP3 hashes without an API key.
8. Run `node tools/test-operating-model.js`, then `REQUIRE_COMMITTED_MANIFESTS=1 ./protocols/deploy/integrate.sh`, and check `dist/` locally (`python3 -m http.server -d dist 8000`).
9. Commit the candidate. Publication remains a separate, explicitly authorised action and must use `./tools/deploy.sh`. See *Before you deploy* below.

The index page, feeds, sitemap, `llms.txt`, `api/papers.json`, per-release RO-Crate packages and Signposting link sets all regenerate automatically from the `papers/` folder — nothing else to update.

## Write or edit an article

Every article page includes **Edit article** and **Edit title, dates or sources**
links. They open the version-controlled source in GitHub's browser editor, so a
routine change needs no local development environment or separate content
management system. Choose a new branch and pull request when saving; the public
update still passes the ordinary automated checks and guarded deployment.

To create an article locally:

```sh
node tools/new-article.js a-short-url-slug "The article title"
```

This creates `articles/<slug>/body.md` and `meta.json`. See
[`docs/EDITING_ARTICLES.md`](docs/EDITING_ARTICLES.md) for the short editing
guide and the boundary between an article and an evidence-attached release.

### Assurance and corrections

Each release carries an **assurance matrix** rather than a single verification level: eight independent dimensions (availability, internal replay, independent rerun, independent reimplementation, formal verification, specialist review, editorial peer review, data and environment reproducibility), each with a state of `passed`, `partial`, `failed`, `not-assessed` or `not-applicable`. Declare any of them in `meta.json` under `assurance`; anything undeclared is reported as *not assessed*, which is a statement about what nobody has done yet, not a finding against the work. The legacy `verification` booleans are derived from this matrix, so they cannot disagree with it.

Prospective workflow receipts use those eight release-object dimensions plus three explicitly epistemic targets: semantic validation, novelty assessment and priority assessment. This 11-dimension target does not retrospectively upgrade the public matrix or collapse it to a score. The release matrix describes the published object; the dated work-ledger endpoint records which assurance boundary a prospective attempt actually reached, with evidence and a claim ceiling.

If a published page turns out to be wrong, add an entry to that release's `corrections` array (`date`, `scope` — one of `presentation`, `metadata`, `claim`, `evidence` — `summary`, optional `detail` and `fixedIn`). Corrections are additive: the record of the error stays in JSON. `publicCorrectionIndexes` selects the material subset displayed to readers. Routine audio, video, art, cache and deployment work belongs in `data/PRESENTATION_EVENTS.json`, not the scholarly correction panel. A displayed formula or numerical correction remains material even when its scope is `presentation`.

## What the build emits

- `/` — index of all releases (newest first), cover art, client-side topic filter
- `/articles/` — distinct index of essays, commentary, syntheses and research notes
- article canonical URL + `article.json` + `index.md` — human, machine and Markdown representations
- `/api/articles.json` + `/api/schemas/article.schema.json` — structured article index and item contract
- `/articles/feed.xml` + `/articles/feed.json` — dedicated article feeds, kept separate from release feeds
- `/releases/<slug>/` — one page per release: audio briefing player, PDF button, popular/specialist/technical layers, audience table, open follow-up problems, verification status, fully linked sources, copyable APA + BibTeX
- `/releases/<slug>/paper.json` · `index.md` · `cite.bib` — structured record, Markdown version, BibTeX (CORS-enabled JSON)
- `/api/papers.json` + `/api/schema.json` — full structured index with JSON Schema
- `/api/v1/papers.json` + `/api/v1/schema.json` — the same content under a versioned route
- `/operating-model/` — the human-readable doctrine, plus Markdown and JSON representations
- `/api/operating-model.json` — the institutional contract and frozen adoption baseline
- `/api/method-registry.json` — reusable methods, failure modes, broad method clusters, evidence-backed lineages and release assignments
- `/api/ibe-ledger.json` — observations, rival explanations, predictions and potential falsifiers
- `/api/work-ledger.json` — prospective attempts, including stopped and unreleased work, clocks, resources, comparisons, assurance endpoints and explicit missingness
- `/api/page-structure-policy.json` — reader-first page functions, variants, positive fixtures and grandfathering rule
- `/api/presentation-events.json` — routine communication and deployment history kept separate from scholarly corrections
- `/api/audio-provenance-status.json` — transcript and provider/model/voice provenance status without inferred legacy facts
- `/api/atlas-proposals.json` — quarantined research tips from people and agents, with content-derived IDs, cheap falsifiers, separate assessments, expiry and append-only review receipts
- `/api/claims.json`, `/api/assurance-tasks.json`, `/api/replay-profiles.json`, `/api/assurance-receipts.json` and `/api/assurance-events.jsonl` — the static claim-level assurance pilot, with exact statements, non-claims, bounded zero-required-cash tasks, artifact-bound receipts and append-only history
- `/api/implementation-status.json` — honest pilot, partial and deferred status for the seven next-iteration infrastructure initiatives
- `/api/baselines/evidence-press-stage0-2026-08-29.json` — content-derived frozen receipt for the pre-implementation corpus baseline
- `/api/schemas/*.schema.json` — schemas for operating artifacts, prospective release records and claim-level assurance records
- `/api/stability.json` — field stability, compatibility guarantees and deprecation procedure
- `/api/build.json` — software version, source commit and schema version for this build
- `/releases/<slug>/ro-crate-metadata.json` — RO-Crate 1.1 package
- `/releases/<slug>/linkset.json` — FAIR Signposting Level 2 link set
- `/llms.txt`, `/llms-full.txt` — AI-agent index and full text
- `/feed.xml` (RSS with audio enclosures), `/feed.json` (JSON Feed)
- `/sitemap.xml` (with lastmod), `/robots.txt` (AI crawlers explicitly welcomed), `/_headers`

Every release page embeds Schema.org JSON-LD (ScholarlyArticle + SoftwareSourceCode + Dataset + AudioObject), Highwire `citation_*` tags including `citation_pdf_url` (Google Scholar), Dublin Core, Open Graph images, and Signposting link relations (`cite-as`, `describedby`, `item`, `alternate`, `license`).

## Before you deploy: the published-URL gate

**Never deploy a `dist/` you have not checked against `PUBLISHED.json`.** More than one
agent works on this site, and releases are prepared on their own branches and worktrees.
A build made from a branch that lacks another branch's release will silently delete that
release from the live site, breaking a DOI-bearing page and its Zenodo cross-reference.

```
./tools/deploy.sh # build → preservation gate → deploy → live readback/ledger → IndexNow push
```

The wrapper now preserves a content-addressed composite build outside the
checkout and uploads those exact bytes. To build and inspect once before
deploying the same clean final commit:

```sh
node tools/build-artifact.js prepare --receipt /absolute/outside-checkout/build.json
./tools/deploy.sh --build-receipt /absolute/outside-checkout/build.json --branch main
```

Reuse binds actual source files, the Git and protocol-source identities, runtime,
normalized environment, central thumbnails and every output file. A changed
input, missing output or tampered copy prevents reuse. Keep the review checkout
and its build receipt through deployment. On a clean merge of the reviewed
branch, run `./tools/deploy.sh --branch main` **without** a receipt argument:
the wrapper can promote the reviewed bytes if the merge tree, inputs, runtime
and frozen outputs match. The public build record identifies the content
revision; the deployment receipt identifies the production merge commit.
An explicit receipt remains valid only at its original Git revision.

When publishing a release, the builder can restore the six generated files for
each unaffected paper from the last locally recorded production deployment.
It checks the render inputs and file hashes. A new or changed release renders
normally, as does any release whose prior files cannot be verified. The graph,
catalogue, feeds and other shared pages are regenerated. Clearing the private
cache costs a cold build, not a missing page. Hosted CI, accessibility, protocol
sealing, site preservation and live readback remain mandatory. None of these
checks constitutes scientific validation or independent reproduction.

Browser coverage is tracked separately from release rendering. The first hosted
run checks the whole corpus. A later run may reuse a passing desktop, mobile or
banner result only from a successful workflow for the exact base tree, with a
matching browser environment, test inputs and observed page dependencies.
New or changed cases run in the browser; missing evidence, changed shared
inputs or an unfamiliar environment trigger the full check. The fixed
accessibility and cross-site regression cases run in either mode. A reused
result is not reported as a fresh browser visit.

To assess publication overhead, use the timings and selections from actual
release runs. Distinguish local machine work, hosted runner time and the time
before the release is live: parallel job durations cannot simply be added.
There is no need to build or publish a dummy release to collect these figures.

After canonical readback the wrapper writes a separate operational deployment
receipt alongside the build receipt, outside the site's self-hash. An IndexNow
failure is recorded as a discovery failure and can be retried without another
deployment; upload, preservation and readback failures still fail closed.

`tools/deploy.sh` is the only supported deployment path. After production
readback it compares the published sitemap and page bytes with the last
acknowledged discovery state. Only added, changed or removed page URLs go
to IndexNow. An unchanged site sends no request; a preview never sends one.
HTTP acceptance is not proof that a search engine indexed a page.

On migration, run `node tools/indexnow-submit.js --seed-accepted /absolute/path/to/prior-deployment.json`
**before** replacing the previous production baseline. It requires an authentic
receipt for the old full-sitemap sender and its preserved artifact. It sends
nothing. Missing or corrupt local state is not permission to resubmit the
whole site. Restore the private discovery state from backup if necessary.

If submission fails, retry only `node tools/indexnow-submit.js --receipt /absolute/path/to/published-build.json`.
The retry verifies the live build and sitemap, skips acknowledged batches, and
retries a batch whose outcome is unknown; such a batch can be received twice.
No new site deployment is needed. Do not invoke `wrangler pages deploy` directly: that
would bypass the exact protocol source, operating-contract checks, live
preservation gate and post-deploy readback.

IndexNow ownership is proved by the fixed `indexNowKey` in `site.config.json`,
which `build.js` serves as `/<key>.txt` at the domain root.

`PUBLISHED.json` is the ledger of every URL the site has published. The gate is offline
and takes no arguments; `--live` additionally reconciles the ledger against the deployed
site, probing each candidate slug's `paper.json` directly, because the site's own index
endpoints have been observed to under-report what is actually live.

If the gate refuses, the build is wrong, not the ledger. Merge the missing release in and
rebuild. The supported deploy wrapper performs post-deploy readback and records only
URLs it can confirm live; do not run record mode before publication.

## Configuration

`site.config.json` holds the site name, tagline, description, and `baseUrl`. If you attach a custom domain, change `baseUrl` and rebuild — canonical URLs, feeds, sitemap, and JSON-LD all follow it.

## Cloudflare Pages settings

- Build command: `REQUIRE_COMMITTED_MANIFESTS=1 ./protocols/deploy/integrate.sh`
- Build output directory: `dist`
- No environment variables required (audio/og/art generation happens at authoring time, not deploy time).

## Licensing

The publishing software — `build.js`, `tools/`, `assets/style.css` and `assets/js/` — is MIT licensed (see `LICENSE`). The published research, article and institutional content — `papers/`, `articles/`, `pages/`, `docs/OPERATING_MODEL.md`, `data/` and everything rendered from them — is dedicated to the public domain under CC0 1.0, as stated on every page of the site, apart from the works listed in `LICENSING.md`. Third-party sources retain their own rights. Vendored KaTeX keeps its own MIT licence.

Cite the software with `CITATION.cff`; cite a research release with its own DOI.
