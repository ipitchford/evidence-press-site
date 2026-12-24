# Science Explored

Science Explored is the public learning application at https://evidencepress.org/science-explored/
(scienceexplored.org redirects there). Like Minds Explored (`docs/MINDS_EXPLORED.md`) it is a site application, not a
research release or article: it adds no DOI, research-assurance status, research ledger attempt or claim of scientific
validation.

## Publication input and rebuild

`pages/science-explored/site/` is the reviewed static application; its exact file inventory is bound by
`pages/science-explored/manifest.json`, which `tools/minds-explored.js` verifies before the host build copies it. The
authoring project is preserved in `tools/science-explored-source.zip`, and the manifest records that archive's SHA-256.

To change the atlas: unzip the archive into a new local directory, edit, then run its `build.py` and `verify.py` (Python
3.11 or later with the two packages in `requirements.txt`; see the archive's README). Import the result with

    python3 tools/update-science-explored.py /abs/science-explored-source /abs/built/science-explored --date YYYY-MM-DD

which repackages the source archive (sorted entries, one fixed date), replaces the site tree and rewrites the manifest.
With `--check` it changes nothing and reports whether the repository already equals what it would write. On 5 December
2026, before the change below, a build of the unmodified archive reproduced the committed archive, manifest and all 5,978
site files byte for byte. A hash match establishes file identity, not content truth. Review the diff, then use the
guarded host publication workflow.

## Introductory film (5 December 2026)

The owner asked for the Science Explored explainer film (YouTube `-0oKxvSjHyk`, uploaded 5 December 2026 to the Evidence
Press channel) to appear on the atlas. The home page's "New here?" section, below the collection figures, uses the atlas's
consent-first player: nothing contacts YouTube until the reader chooses to load it, and the watch link, privacy note and
synthetic-voice note sit beside it. The section also carries a `VideoObject`. Its details are the `FILM` constant in the
archive's `build.py`. Only `index.html` changed in the built atlas.

## Search and sharing metadata (12 December 2026)

Until this change the atlas's pages had no meta description, no Open Graph or Twitter tags and no structured data. The
authoring project's new `seo.py`, called from `page()` in `build.py`, writes all three for every page, with a `WebPage`
record and a `BreadcrumbList`. A lecture's description is the provider's own note where one exists; a short note is
preceded by the lecture, course and provider. A course's description gives its provider, term and number of catalogue
entries. Where a lecture or course shares its name with another page, the document title gains the course, position
or term; headings on the page keep the original name. The rebuilt atlas passed `verify.py`, and a comparison with the
previous edition found every page body and every other file unchanged.

Since 12 December 2026 `seo.py` also names the atlas's share card, `assets/share-card.png` in the authoring project, as the Open Graph and Twitter image of every page, and asks for the large summary card. `tools/atlas-share-cards.py` in the host repository draws the card.

## Paperback link (24 December 2026)

The bookshop page now links the paperback of *A Connected History of Science and Technology* beside the Kindle edition. The link is `paperback_url` in the archive's `bookshop.py`. The rebuilt atlas passed `verify.py`, and only `shop/index.html` changed.
