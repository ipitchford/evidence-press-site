#!/usr/bin/env python3
# /// script
# requires-python = ">=3.11"
# dependencies = ["pillow", "numpy", "fonttools", "brotli"]
# ///
"""Share cards for the two learning atlases, 1200 by 630, in the atlases' own palette and typefaces
(aubergine field, EB Garamond and Inter). Each card has its own drawn motif: Science Explored shows
catalogued lectures as points with three learning paths traced through them; Minds Explored shows a
branching tree of routes around the atlas mark. The script stops if a drawing would touch the text.

    uv run tools/atlas-share-cards.py pages/science-explored/site/fonts OUT_DIR

FONT_DIR holds EBGaramond-400.woff2, Inter-400.woff2 and Inter-700.woff2 (both atlases ship them).
The script writes OUT_DIR/science-explored.png and OUT_DIR/minds-explored.png. Each card then goes
into its atlas's authoring source as assets/share-card.png (Minds Explored: public/assets/) and
reaches the site through the atlas update tools; see docs/SCIENCE_EXPLORED.md and docs/MINDS_EXPLORED.md.
"""
import sys, math, io, random
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
FD, OUT = sys.argv[1], sys.argv[2]
def font(name, size):
    f = TTFont(f'{FD}/{name}.woff2'); f.flavor = None; b = io.BytesIO(); f.save(b); b.seek(0)
    return ImageFont.truetype(b, size)
S = 2; W, H = 1200 * S, 630 * S
PAPER = (0xf8, 0xf5, 0xed); SAGE = (0xb8, 0xca, 0xaa); TERRA = (0xf8, 0xba, 0x91); MUTED = (0xc1, 0xb9, 0xc7); LINE = (0x8a, 0x80, 0x92)
def field(cx, cy):
    base = np.array([0x1c, 0x18, 0x22], float); glow = np.array([0x45, 0x35, 0x52], float)
    yy, xx = np.mgrid[0:H, 0:W]
    t = np.clip(np.sqrt((xx - cx) ** 2 + ((yy - cy) * 1.15) ** 2) / (880 * S), 0, 1) ** 0.85
    return Image.fromarray((glow * (1 - t[..., None]) + base * t[..., None]).astype('uint8'), 'RGB').convert('RGBA')
def text_column(img, title, line, address):
    dr = ImageDraw.Draw(img)
    dr.rectangle([80 * S, 100 * S, 200 * S, 104 * S], fill=SAGE + (255,))
    k = font('Inter-700', 22 * S); x = 80 * S
    for ch in 'AN OPEN LEARNING ATLAS':
        dr.text((x, 158 * S), ch, font=k, fill=SAGE + (255,), anchor='ls'); x += dr.textlength(ch, font=k) + 3.2 * S
    ft = font('EBGaramond-400', 98 * S)
    dr.text((75 * S, 278 * S), title, font=ft, fill=PAPER + (255,), anchor='ls')
    right = dr.textbbox((75 * S, 278 * S), title, font=ft, anchor='ls')[2] / S
    fl = font('EBGaramond-400', 38 * S); y = 346 * S
    for part in line:
        dr.text((80 * S, y), part, font=fl, fill=MUTED + (255,), anchor='ls')
        right = max(right, dr.textbbox((80 * S, y), part, font=fl, anchor='ls')[2] / S); y += 48 * S
    fa = font('Inter-400', 24 * S)
    dr.text((80 * S, 552 * S), address, font=fa, fill=LINE + (255,), anchor='ls')
    return max(right, dr.textbbox((80 * S, 552 * S), address, font=fa, anchor='ls')[2] / S)
def save(img, name):
    out = img.convert('RGB').resize((1200, 630), Image.LANCZOS); out.save(f'{OUT}/{name}.png', optimize=True); print(name, out.size)

# ---------- Science Explored: lectures as points, learning paths as routes through them
rng = random.Random(20261212); cx, cy = 960 * S, 315 * S; LEFT = 745
img = field(cx, cy); ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)
pts = []
while len(pts) < 170:                             # the catalogue: many small points
    x, y = rng.uniform(LEFT, 1172), rng.uniform(34, 596)
    if ((x - 960) / 240) ** 2 + ((y - 315) / 300) ** 2 < 1.0 and all((x - p[0]) ** 2 + (y - p[1]) ** 2 > 15 ** 2 for p in pts): pts.append((x, y))
for x, y in pts:
    q = rng.choice([1.6, 1.6, 2.2, 3.0]); dr.ellipse([(x - q) * S, (y - q) * S, (x + q) * S, (y + q) * S], fill=PAPER + (rng.choice([70, 95, 130]),))
taken = []
def route(guide, colour, n=6):
    """A learning path: catalogued points nearest to a gentle guide arc, joined in order."""
    used = []
    for i in range(n):
        tx, ty = guide(i / (n - 1))
        p = min((p for p in pts if p not in used and p not in taken), key=lambda p: (p[0] - tx) ** 2 + (p[1] - ty) ** 2)
        used.append(p)
    taken.extend(used)
    P = [used[0]] + used + [used[-1]]; curve = []
    for i in range(1, len(P) - 2):
        for t in np.linspace(0, 1, 28):
            t2, t3 = t * t, t * t * t
            curve.append(tuple(0.5 * ((2 * P[i][k]) + (-P[i - 1][k] + P[i + 1][k]) * t + (2 * P[i - 1][k] - 5 * P[i][k] + 4 * P[i + 1][k] - P[i + 2][k]) * t2 + (-P[i - 1][k] + 3 * P[i][k] - 3 * P[i + 1][k] + P[i + 2][k]) * t3) * S for k in (0, 1)))
    dr.line(curve, fill=colour + (220,), width=int(2.6 * S), joint='curve')
    for j, (x, y) in enumerate(used):
        q = 9 if j in (0, n - 1) else 6.5
        dr.ellipse([(x - q) * S, (y - q) * S, (x + q) * S, (y + q) * S], fill=(0x2b, 0x22, 0x33, 255), outline=colour + (255,), width=int(2.4 * S))
    x, y = used[-1]; dr.ellipse([(x - 3.4) * S, (y - 3.4) * S, (x + 3.4) * S, (y + 3.4) * S], fill=colour + (255,))
route(lambda t: (790 + 330 * t, 470 - 290 * t - 70 * math.sin(math.pi * t)), SAGE, n=6)
route(lambda t: (800 + 320 * t, 150 + 330 * t + 60 * math.sin(math.pi * t)), TERRA, n=6)
route(lambda t: (1010 + 70 * math.sin(math.pi * t), 70 + 470 * t), PAPER, n=5)
img = Image.alpha_composite(img, ov)
r1 = text_column(img, 'Science Explored', ['University lectures, topic guides', 'and learning paths'], 'evidencepress.org/science-explored')
print('science text right edge', round(r1), '| leftmost motif point', round(min(p[0] for p in pts)))
assert r1 + 20 < min(p[0] for p in pts)
save(img, 'science-explored')

# ---------- Minds Explored: a branching arbor
rng = random.Random(1848); cx, cy = 955 * S, 316 * S
img = field(cx, cy); ov = Image.new('RGBA', (W, H), (0, 0, 0, 0)); dr = ImageDraw.Draw(ov)
tips = []; leftmost = [9e9]; LEFTM = 705
def branch(x, y, ang, length, depth, width):
    if depth == 0 or length < 16: tips.append((x, y)); return
    steps = 14; px, py = x, y; a = ang; seg = []
    for i in range(steps):
        a += rng.uniform(-0.09, 0.09); px += math.cos(a) * length / steps; py += math.sin(a) * length / steps; seg.append((px * S, py * S))
    if not (LEFTM < px < 1186 and 22 < py < 608): tips.append((x, y)); return
    leftmost[0] = min(leftmost[0], px)
    shade = PAPER if depth > 3 else (SAGE if depth > 1 else MUTED)
    dr.line([(x * S, y * S)] + seg, fill=shade + (min(255, 70 + 38 * depth),), width=max(S, int(width * S)), joint='curve')
    for da in ([-0.52, 0.5] if rng.random() < 0.72 else [-0.6, 0.02, 0.58]):
        branch(px, py, a + da + rng.uniform(-0.16, 0.16), length * rng.uniform(0.66, 0.8), depth - 1, width * 0.7)
for k, a0 in enumerate([200, 252, 305, 0, 52, 110, 158]):
    branch(cx / S, cy / S, math.radians(a0 + rng.uniform(-8, 8)), rng.uniform(92, 114), 5, 4.4)
for i, (x, y) in enumerate(tips):
    c = TERRA if i % 5 == 0 else PAPER; q = 3.6 if i % 5 == 0 else 2.2
    dr.ellipse([(x - q) * S, (y - q) * S, (x + q) * S, (y + q) * S], fill=c + (235 if i % 5 == 0 else 150,))
img = Image.alpha_composite(img, ov); dr = ImageDraw.Draw(img)
T = 120 * S; x0, y0 = cx - T // 2, cy - T // 2                      # the atlas's own mark at the cell body
dr.rounded_rectangle([x0, y0, x0 + T, y0 + T], radius=int(0.11 * T), fill=(0x38, 0x2b, 0x42, 255), outline=PAPER + (190,), width=int(1.6 * S))
M = [(10, 34), (10, 15), (14, 15), (24, 28), (34, 15), (38, 15), (38, 34), (33, 34), (33, 23), (24, 34), (15, 23), (15, 34)]
dr.polygon([(x0 + px / 48 * T, y0 + py / 48 * T) for px, py in M], fill=PAPER + (255,))
r2 = text_column(img, 'Minds Explored', ['Lectures, courses and routes into', 'minds, brains and behaviour'], 'evidencepress.org/minds-explored')
print('minds text right edge', round(r2), '| leftmost branch', round(leftmost[0]))
assert r2 + 20 < leftmost[0]
save(img, 'minds-explored')
