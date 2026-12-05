#!/usr/bin/env python3
"""Authoring-only import for Science Explored. Never run by the offline host build or deployment.

  python3 tools/update-science-explored.py /abs/science-explored-source /abs/built/science-explored [--date YYYY-MM-DD] [--check]

SOURCE is the authoring directory (the unzipped tools/science-explored-source.zip, edited); BUILT is the output of its
`build.py`, already passed by its `verify.py`. The script repackages SOURCE as tools/science-explored-source.zip (sorted
entries, one fixed date, so the same inputs give the same bytes), replaces pages/science-explored/site with BUILT and
rewrites pages/science-explored/manifest.json. With --check it changes nothing and reports whether the repository
already equals what it would write. A hash match establishes file identity, not content truth.
"""
import hashlib, json, shutil, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
argv = sys.argv[1:]
date = argv.pop(argv.index('--date') + 1) if '--date' in argv else None
args = [a for a in argv if not a.startswith('--')]
if len(args) != 2 or set(argv) - set(args) - {'--date', '--check'}: sys.exit(__doc__)
SRC, BUILT = (Path(a).resolve() for a in args)
check = '--check' in argv
EDITION = ROOT / 'pages' / 'science-explored'
SITE, MANIFEST, ZIP = EDITION / 'site', EDITION / 'manifest.json', ROOT / 'tools' / 'science-explored-source.zip'
old = json.loads(MANIFEST.read_text())
SKIP = {'.venv', '__pycache__', '.DS_Store'}


def files(top):
    out = []
    for p in sorted(top.rglob('*')):
        rel = p.relative_to(top)
        if SKIP & set(rel.parts): continue
        if p.is_symlink(): sys.exit(f'symlink rejected: {rel}')
        if p.is_file(): out.append((rel.as_posix(), p))
    return out


if not (SRC / 'build.py').is_file() or SRC.name != 'science-explored-source': sys.exit('SOURCE must be a science-explored-source directory')
built = files(BUILT)
names = {n for n, _ in built}
if not {'index.html', 'sitemap.xml', 'data/index.json', 'assets/app.mjs'} <= names: sys.exit('BUILT is not a complete edition')
if any(n.endswith(('.epub', '.pdf', '.py')) or n.startswith('.') for n in names): sys.exit('unexpected file in BUILT')
if 'Science Explored' not in (BUILT / 'index.html').read_text(): sys.exit('brand missing')
index = json.loads((BUILT / 'data' / 'index.json').read_text())['records']
videos = [r for r in index if r['kind'] == 'video']
kinds = lambda k: sum(r['kind'] == k for r in index)
counts = {'completedGuides': kinds('guide'), 'completedPaths': kinds('path'), 'courses': kinds('course'),
          'fields': sum(1 for n in names if n.startswith('topics/') and n.count('/') == 2), 'providers': len({r['providerId'] for r in videos}),
          'accessChecked': sum(r['qualified'] for r in videos), 'individuallyChecked': sum(r['coreChecked'] for r in videos)}

# The archive: Python's deflate at its default level, entries in the order the first archive used.
if date is None:
    with zipfile.ZipFile(ZIP) as z: stamp = z.infolist()[0].date_time
else:
    y, m, d = map(int, date.split('-')); stamp = (y, m, d, 0, 0, 0)
tmp = ZIP.with_suffix('.zip.new')
with zipfile.ZipFile(tmp, 'w', zipfile.ZIP_DEFLATED) as z:
    for rel, p in files(SRC):
        info = zipfile.ZipInfo('science-explored-source/' + rel, stamp)
        info.compress_type = zipfile.ZIP_DEFLATED; info.external_attr = 0o100644 << 16
        z.writestr(info, p.read_bytes())
zbytes = tmp.read_bytes(); tmp.unlink()
manifest = {'brand': 'Science Explored', 'baseUrl': 'https://evidencepress.org/science-explored/', 'apiMetadataRefreshDeadline': None,
            'cataloguedVideos': len(videos), 'counts': counts, 'sourceArchiveSha256': hashlib.sha256(zbytes).hexdigest(),
            'files': [{'path': n, 'bytes': p.stat().st_size, 'sha256': hashlib.sha256(p.read_bytes()).hexdigest()} for n, p in built]}
text = json.dumps(manifest, indent=2, ensure_ascii=False) + '\n'
if list(old) != list(manifest): sys.exit('manifest fields changed')

if check:
    same_site = files(SITE) and [(n, p.read_bytes()) for n, p in files(SITE)] == [(n, p.read_bytes()) for n, p in built]
    print(json.dumps({'archive': ZIP.read_bytes() == zbytes, 'manifest': MANIFEST.read_text() == text, 'site': bool(same_site)}))
    sys.exit(0 if ZIP.read_bytes() == zbytes and MANIFEST.read_text() == text and same_site else 1)

# Everything above is checked before the version-controlled tree is replaced.
if SITE != ROOT / 'pages' / 'science-explored' / 'site' or not SITE.is_dir() or SITE.is_symlink(): sys.exit('unexpected site directory')
shutil.rmtree(SITE)
for n, p in built:
    dest = SITE / n; dest.parent.mkdir(parents=True, exist_ok=True); shutil.copyfile(p, dest)
MANIFEST.write_text(text); ZIP.write_bytes(zbytes)
print(f'Imported {len(built)} files; {len(videos):,} videos; archive {manifest["sourceArchiveSha256"][:12]}. Run the host tests and the guarded publication workflow.')
