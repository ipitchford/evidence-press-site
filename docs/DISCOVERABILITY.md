# Research-object discoverability

Evidence Press publishes exact mathematical objects and formal references in addition to reader-facing release prose. This layer is for discovery and citation; it does not raise any release's assurance status.

## Source fields

`papers/<slug>/meta.json` is authoritative. Do not edit generated HTML or API files.

### `mathObjects`

Add an object only when the exact expression and its scope can be transcribed from the release evidence without strengthening the claim.

Required fields:

- `id`: stable lower-case slug, unique inside the release;
- `kind`: `statement`, `identity`, `formula`, `bound`, `recurrence`, `generating-function`, `sequence`, `counterexample`, or `obstruction`;
- `label`: short reader-facing name;
- `plainText`: exact ASCII-searchable statement;
- `status`: `claimed-result`, `supporting-result`, `computed-finite`, `definition`, `conjecture`, `open-problem`, or `counterexample`;
- `scope`: precise assurance boundary.

Optional fields are `latex`, `sequenceTerms` (strings, so arbitrarily large integers remain exact), and `oeisId`.

The build publishes these records visibly on the release page and at:

- `/api/math-objects.json`;
- `/api/v1/math-objects.json`;
- `/api/schemas/math-object.schema.json`.

Inclusion means “this object is recorded by this versioned release,” not “Evidence Press independently verified it.”

### `relatedWorks`

Each reference must contain a complete human-readable `citation` and, where available, a canonical public `url`. Prefer `https://doi.org/<DOI>` for DOI-bearing works and `https://arxiv.org/abs/<identifier>` for arXiv-only works. Put evaluative commentary in release prose rather than inside a bibliographic citation when a clean citation is available.

The renderer produces an ordered **References** section and one Highwire `citation_reference` element per source. Canonical DOI and arXiv URLs also feed `/api/citations.json`. That file is a synchronization plan; it never asserts that Zenodo, DataCite, Google Scholar, or another provider has accepted or indexed a relationship.

## Zenodo reference synchronization

Build first, then inspect the public provider state:

```sh
node build.js
node tools/audit-reference-discoverability.js
node tools/sync-zenodo-references.js --plan <release-slug>
```

Authenticated application is intentionally limited to one named release:

```sh
ZENODO_ACCESS_TOKEN=... node tools/sync-zenodo-references.js --apply <release-slug>
```

The updater reads the token from the environment, removes it immediately, never prints it, opens the published record for metadata editing, appends only missing references and DOI `Cites` relations, verifies that unrelated metadata is unchanged, republishes, and performs a public readback. It attempts to discard the draft if verification fails.

Provider acceptance is recorded only after public readback. Never infer delivery or indexing from a successful local plan.

## OEIS gate

OEIS submissions remain human-gated. Before proposing a new entry or edit:

1. fetch the current entry and revision;
2. determine whether the sequence is new, an existing sequence needing a comment, or an existing conjecture needing a proof-status update;
3. publish a stable proof source with replay material and an immutable identifier;
4. verify offsets, indexing, definitions, formulas, recurrence ranges, and initial terms independently;
5. preserve unresolved conjectures as unresolved;
6. prepare the exact OEIS edit for the maintainer to understand, approve, and submit.

Do not bulk-submit or let an agent represent an unreviewed candidate as an accepted OEIS theorem.

## Google Scholar boundary

Evidence Press emits standard article and reference metadata, indexable HTML, stable canonical URLs, and direct PDF links. Indexing and citation-alert behavior remain decisions of external crawlers. A successful build or Zenodo update is not evidence of Google Scholar inclusion.

### Same-site manuscript copies (pilot, 12 December 2026)

Google Scholar's inclusion guidelines ask that `citation_pdf_url` name a file in the same directory as the abstract page. For the releases listed in `data/SITE_PDF_COPIES.json`, the build therefore also serves the archived manuscript at `/releases/<slug>/<file>` and names that copy in `citation_pdf_url`. Nothing else changes: the button on the page, `pdfUrl` in the machine records and the JSON-LD still point to the archive, which remains the version of record. Every other release keeps its archive address in `citation_pdf_url`.

- **Bytes.** A copy is the archived file, unchanged. `node tools/site-pdf-copies.js add <slug>` downloads it from the GitHub release and from Zenodo, refuses unless the two are identical, stores it under `manuscripts/<slug>/` and records its size and SHA-256. The build stops if a stored file differs from the register, is absent from it, or is larger than the 5 MB that Scholar indexes.
- **New versions.** When a record's `pdfUrl` moves to a new version, the build stops until `add` is run for that release, so the tag never names a superseded manuscript. A copy of an earlier version stays served at its own address.
- **Preservation.** `tools/check-publication-integrity.js` refuses a deploy that drops a copy the live page names.
- **Status.** Ten releases carry a copy, to test whether the same-directory address changes coverage. No effect is claimed. Whether and when Google Scholar lists a page remains its decision.

### Author name in indexing metadata (12 December 2026)

Google Scholar's guidelines ask for "the full name of at least the first author" and treat a page without one as having no meta tags at all. On 12 December 2026 Scholar listed 7 of 386 releases. They were exactly the releases whose `citation_author` held a string Scholar reads as a name and which also had a `citation_pdf_url`: it showed `OpenAI Codex` as "OAI Codex", `Claude Opus 4.8 / 5` as "C Opus" and `Anthropic Fable 5` as "A Fable", kept the readable tag of a pair and dropped the other. No release tagged `Anonymous` was listed (375 releases), nor any tagged `Anonymous author(s)`, `Anonymous agentic research candidate` or `Release contributors`. Eight exact-title searches the same day agreed. This is a pattern across pages; no page had its tag changed and was then read again.

A release whose recorded authors are exactly `["Anonymous"]` therefore names the pen name of `data/INDEXING_PEN_NAME.json` (Aphonic Drift) in `citation_author`. Nothing else changes: `meta.json`, `paper.json`, the JSON-LD, `cite.bib`, the manuscript and the archive keep the authors as published, and a release with any other author string keeps its own tags. The About page states the pen name.

- **Rule and gate.** `tools/indexing-pen-name.js` holds the rule; `build.js` refuses a build whose register is malformed or holds back a release that is not recorded as Anonymous. `tools/test-metadata.js` reads the author tags of every built release page, checks that the pen name appears nowhere else on a page, and replays the gate with hostile controls.
- **Held back.** The ten releases of the manuscript pilot above and eight untouched releases of the same age keep the tag `Anonymous` until the pilot is read in January 2027, so that the two effects can be told apart. Removing a slug from `heldBack.slugs` gives that release the pen name.
- **Other readers of the tag.** Reference managers that read Highwire tags record the pen name as the author; the BibTeX file and the DOI record give Anonymous.
- **Status.** No effect is claimed. Whether and when Google Scholar lists a page remains its decision.

## Search and sharing surface (12 December 2026)

These parts of the build serve general search engines and link previews. None of them changes a release's content or assurance status.

- **Icons.** `assets/favicon.svg` is the site mark; `assets/favicon.ico`, `icon-512.png` and `apple-touch-icon.png` are renderings of the same mark. The build copies `favicon.ico` to the site root and `head()` links the files. An icon given only as a `data:` address works in a browser tab but cannot be fetched by a search engine.
- **Summary cards.** `head()` adds Open Graph and Twitter tags, from the page's title and description, to any page that supplies none of its own. A page with no share image of its own shows the site card, `assets/og/site.png` (1200 by 630, the house card style with the site mark), as a large summary card. Release, article and book pages keep their own art.
- **Publisher logo.** The `Organization` record in every page's JSON-LD names `assets/icon-512.png`.
- **Crawl rules.** `robots.txt` asks crawlers not to fetch four query-string views (`/atlas/?`, `/minds-explored/corrections/?`, `/minds-explored/search/?`, `/science-explored/search/?`). Each is the same page as its plain address and already names that address as canonical. No page that can be listed is excluded.
- **Deployment host.** `_headers` marks `evidence-press.pages.dev` as `noindex`, so that only the canonical host is listed. The rule is scoped to that host by its absolute address.
- **`llms.txt`.** One of the site's own addresses followed directly by `;` or `,` is written as a Markdown autolink (`<https://…>`). Plain-text crawlers otherwise read the punctuation as part of the address and report a missing page.
- **Sitemap dates.** Releases and articles carry their own dates, and the home page carries the latest of them. Every learning-atlas page carries its edition date: the build time in the atlas manifest or, where the manifest records none, the fixed date its source archive is stamped with at import. A page with no recorded date carries none, because a search engine that meets invented dates learns to ignore the field.
- **Response headers.** Every response carries `Strict-Transport-Security`. The machine-readable companions of releases and articles (`paper.json`, `index.md`, `cite.bib`, `linkset.json`, `ro-crate-metadata.json`, `article.json`) carry `X-Robots-Tag: noindex`, so that a search engine lists the page and not a copy of its text. They stay open to every crawler and agent. The InterPsych page, listed since 12 November 2026, no longer carries the `noindex` header left from its unlisted period; the package files under `/assets/interpsych/` keep theirs. `tools/test-metadata.js` pins the complete list of rules that carry a `noindex` header. The files under `/assets/interpsych/` are replaced in place under fixed names, so their rule asks for revalidation on every request. In a `_headers` file a narrower rule adds its value to a broader one; the rule therefore detaches the week-long `Cache-Control` of `/assets/*` (`! Cache-Control`) before setting its own, and follows that rule in the file. Without this, an updated PDF, CSV or ZIP stayed a week behind at the public address.
- **Footer links.** Each site-map link in the footer is at least 24 pixels tall, the minimum touch target on a phone.
- **Link rot.** A release record keeps the address it cited at publication. When a cited page is retired, `data/LINK_SUCCESSORS.json` records the address to link in its place (an Internet Archive capture confirmed to be the document, the publisher's new address, or a stated replacement), and the build uses it for the problem link, the reference links and any link to that address in the page text. Every entry must still be cited by a release record, or the build stops. The machine provenance fields keep the original address.

  `tools/check-outbound-links.py` finds the retired addresses. It reads a built `dist/`, collects the outbound links on the host site's pages (the two learning atlases only with `--include-atlases`) and asks each address whether it still answers: one request at a time to each host, spaced, with the headers a browser sends. A `doi.org` link is checked against the handle system, so no publisher's page is asked. Each link ends in one class:

  - **ok**: the address answered, or the DOI is registered. A page that answers with the text of an error page still counts as ok; the check does not read pages.
  - **blocked**: the server refused the check (403, 429 and similar). This says nothing about the page. A host that answers 429 to three links in a row, after the waits it asked for, is left alone: its remaining links are reported as blocked without being requested.
  - **dead**: 404, 410, an unregistered DOI or a host name that does not exist. Two attempts must agree, and so must a third, at least ten minutes after the link was found dead.
  - **unverified**: anything else, such as a time-out, a certificate failure, a server error or a name lookup that failed.

  The third attempt is there because failures come in runs. A resolver remembers a lookup that failed, and an archive's playback answers 404 for a minute, so a retry a few seconds later proves little. The first monthly run (12 December 2026), which did not yet have that attempt, called twelve links dead; ten of those verdicts did not hold when the links were asked again within the hour. A name lookup that fails on the machine is not evidence either: the same error covers a name that does not exist and a resolver that did not answer in time. The name counts as gone only when a public resolver, asked over HTTPS (`dns.google`, then `cloudflare-dns.com`), answers that it does not exist.

  A retired address that already has a successor is not requested and not counted as dead; the summary lists it apart if a page still carries it. `--report` writes every result as JSON; `--summary` writes the counts and each dead link with the pages that carry it.

  `--suggest` looks for an Internet Archive capture of each dead address, fetches the capture's original bytes to confirm that they are a document and not an archived error page, and prints an entry for `data/LINK_SUCCESSORS.json`. It never writes the file: someone reads the capture before it replaces a citation. Where no release cites the dead address as its problem link, a reference link or a link in its page text, the list does not apply, and `--suggest` says so; that link is repaired where the page is written (`pages/think-again-sources.json`, the InterPsych package or an article). `--suggest --from-report FILE` works from an earlier report without checking again.

  The check depends on other people's servers, so it is not a CI gate and no deployment step runs it. `tools/test-check-outbound-links.py` tests the classification offline, and CI runs that test. A scheduled job on the maintainer's machine runs the check on the first day of each month against a fresh build of `main` and keeps the dated report; the job only reports.
- **Bing Webmaster Tools.** The build writes `BingSiteAuth.xml` at the site root from `bingSiteVerification` in `site.config.json`. Bing reads the file to confirm who runs the site, and removing it ends the verification. Google Search Console is verified by a DNS record instead.
- **Second host.** `www.evidencepress.org` redirects to `evidencepress.org` with a 301. The rule is Cloudflare zone configuration and is not part of this repository.
- **Learning atlases.** Science Explored and Minds Explored write their own descriptions, summary cards and `WebPage`/`BreadcrumbList` records; see `SCIENCE_EXPLORED.md` and `MINDS_EXPLORED.md`. Each atlas has its own share card (`assets/share-card.png` in its authoring source, 1200 by 630, in the atlas's typefaces and colours), named on every one of its pages as a large summary card. `tools/atlas-share-cards.py` draws both cards.

`tools/test-metadata.js` checks each of these on the built site. Whether and when a search engine lists a page remains that search engine's decision.

## Validation

Run the ordinary release gates plus:

```sh
node tools/test-metadata.js
node tools/audit-reference-discoverability.js --json
```

The public provider audit is read-only and time-dependent. Keep its dated receipt when it is used as evidence for a synchronization decision.
