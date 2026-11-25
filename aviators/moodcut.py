import sys, numpy as np
from PIL import Image
from scipy import ndimage
ST = ['idle', 'working', 'needs', 'stuck', 'paused']
for m in sys.argv[1:]:
    im = np.array(Image.open(f'moodsrc/{m}.png').convert('RGBA'))
    if (im[..., 3] > 8).mean() > 0.9:
        rgb = im[..., :3].astype(int); bgm = np.abs(rgb - rgb[3, 3]).max(axis=2) < 14
        lab, n = ndimage.label(bgm); border = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
        im[..., 3] = np.where(~np.isin(lab, list(border)), 255, 0).astype('uint8')
    a = im[..., 3] > 8
    cols = a.sum(axis=0) > 3; runs = []; start = None
    for x, v in enumerate(cols):
        if v and start is None: start = x
        if not v and start is not None: runs.append((start, x)); start = None
    if start is not None: runs.append((start, len(cols)))
    runs = [r for r in runs if r[1] - r[0] > 60][:5]; assert len(runs) == 5, (m, runs)
    boxes = [(x0, *np.where(a[:, x0:x1].any(axis=1))[0][[0, -1]], x1) for x0, x1 in runs]
    S = max(max(b[3] - b[0], b[2] - b[1]) for b in boxes)
    for st, (x0, y0, y1, x1) in zip(ST, boxes):
        only = im.copy(); only[:, :x0, 3] = 0; only[:, x1:, 3] = 0
        cx = (x0 + x1) // 2; out = Image.new('RGBA', (S, S))
        out.alpha_composite(Image.fromarray(only).crop((cx - S // 2, y1 + 1 - S, cx - S // 2 + S, y1 + 1)))
        out.resize((256, 256), Image.LANCZOS).save(f'moods/{m}-{st}.png')
print('ok')
