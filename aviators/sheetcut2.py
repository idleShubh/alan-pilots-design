import numpy as np
from PIL import Image
from scipy import ndimage
ST = ['idle', 'working', 'needs', 'stuck', 'paused']
import sys
for m in (sys.argv[1:] or ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']):
    im = np.array(Image.open(f'sheetsrc2/{m}.png').convert('RGBA'))
    if (im[..., 3] > 8).mean() > 0.9:
        rgb = im[..., :3].astype(int); bgm = np.abs(rgb - rgb[3, 3]).max(axis=2) < 14
        lab, n = ndimage.label(bgm); border = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
        im[..., 3] = np.where(~np.isin(lab, list(border)), 255, 0).astype('uint8')
    a = im[..., 3] > 8
    cols = a.sum(axis=0) > 3; runs = []; s = None
    for x, v in enumerate(cols):
        if v and s is None: s = x
        if not v and s is not None: runs.append((s, x)); s = None
    if s is not None: runs.append((s, len(cols)))
    runs = [r for r in runs if r[1] - r[0] > 50]
    if len(runs) != 6:
        cnt = a.sum(axis=0); L, R = runs[1][0], runs[-1][1]; cuts = [L]
        for k in range(1, 5):
            nom = L + (R - L) * k // 5; lo, hi = nom - 50, nom + 50
            cuts.append(lo + int(np.argmin(cnt[lo:hi])))
        cuts.append(R); runs = [runs[0]] + [(cuts[k], cuts[k + 1]) for k in range(5)]
    def piece(x0, x1):
        only = im.copy(); only[:, :x0, 3] = 0; only[:, x1:, 3] = 0
        # keep only the main figure and pieces near it (drop stray dots)
        al = only[..., 3] > 8; lab, n = ndimage.label(al)
        if n > 1:
            sz = ndimage.sum(al, lab, range(1, n + 1)); only[..., 3] = np.where(np.isin(lab, [i + 1 for i, v in enumerate(sz) if v > sz.max() * 0.003]), only[..., 3], 0)
        return Image.fromarray(only)
    b = piece(*runs[0]); b = b.crop(b.getbbox())
    if b.height > 420: b = b.resize((round(b.width * 420 / b.height), 420), Image.LANCZOS)
    b.save(f'bodies/{m}.png')
    boxes = [(x0, *np.where(a[:, x0:x1].any(axis=1))[0][[0, -1]], x1) for x0, x1 in runs[1:]]
    S = max(max(bx[3] - bx[0], bx[2] - bx[1]) for bx in boxes)
    for st, (x0, y0, y1, x1) in zip(ST, boxes):
        cx = (x0 + x1) // 2; out = Image.new('RGBA', (S, S))
        out.alpha_composite(piece(x0, x1).crop((cx - S // 2, y1 + 1 - S, cx - S // 2 + S, y1 + 1)))
        out.resize((256, 256), Image.LANCZOS).save(f'moods/{m}-{st}.png')
print('ok')
