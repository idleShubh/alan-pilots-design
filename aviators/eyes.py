import json, glob, os, numpy as np
from PIL import Image
from scipy import ndimage
def eyes(path, want, lo=222, sat=16, ff=0.25):
    a = np.array(Image.open(path).convert('RGBA')).astype(int)
    H, W = a.shape[:2]; rgb = a[..., :3]; al = a[..., 3] > 128
    white = al & (rgb.min(2) > lo) & ((rgb.max(2) - rgb.min(2)) < sat)
    # whites connected to the outside are sticker outline, not eyes
    outside = ndimage.binary_dilation(~al, iterations=2)
    lab, n = ndimage.label(white)
    touch = set(np.unique(lab[outside & white])) - {0}
    fur = np.array(Image.open(path.replace('moods/', 'moodfur/').replace('bodies/', 'bodyfur/')).convert('RGBA'))
    fa = fur[..., 3] > 128
    cand = []
    for i, sl in enumerate(ndimage.find_objects(lab), 1):
        if i in touch: continue
        ys, xs = sl; h = ys.stop - ys.start; w = xs.stop - xs.start
        area = (lab[sl] == i).sum()
        if area < H * W * 0.0015 or area > H * W * 0.08: continue
        if not (0.45 < w / h < 2.2): continue
        if area / (w * h) < 0.35: continue
        # eyes sit in fur: ring around the blob must be mostly fur (goggle lenses sit in brass/leather)
        ring = ndimage.binary_dilation(lab == i, iterations=max(3, w // 6)) & ~ndimage.binary_dilation(lab == i, iterations=max(1, w // 12))
        furfrac = (ring & fa).sum() / max(1, ring.sum())
        if furfrac < ff: continue
        col = np.median(fur[ring & fa][:, :3], axis=0).astype(int)
        cand.append((area, xs.start, ys.start, w, h, col))
    cand = [c for c in cand if c[2] < H * 0.48]           # eyes live in the head
    cand.sort(reverse=True)
    if want == 2 and len(cand) >= 2:
        best = None                                          # the two that sit level and match in size
        for i in range(len(cand)):
            for j in range(i + 1, len(cand)):
                A, B = cand[i], cand[j]
                score = abs(A[2] - B[2]) / H + abs(A[4] - B[4]) / H + abs(A[3] - B[3]) / W
                if abs(A[1] - B[1]) > W * 0.08 and (best is None or score < best[0]): best = (score, A, B)
        cand = [best[1], best[2]] if best else cand[:2]
        w = max(cand[0][3], cand[1][3]); h = max(cand[0][4], cand[1][4]); y = min(cand[0][2], cand[1][2])
        cand = [(c[0], c[1] - (w - c[3]) // 2, y, w, h, c[5]) for c in cand]
    cand = cand[:want]
    out = []
    for area, x, y, w, h, col in cand:
        px, py = w * 0.12, h * 0.12
        out.append({'l': round((x - px) / W * 100, 2), 't': round((y - py) / H * 100, 2), 'w': round((w + 2 * px) / W * 100, 2), 'h': round((h + 2 * py) / H * 100, 2), 'c': '#%02x%02x%02x' % tuple(col)})
    return out
res = {}
for p in sorted(glob.glob('moods/*.png')) + sorted(glob.glob('bodies/*.png')):
    k = os.path.basename(p)[:-4]; mon = k[:2]
    if k.endswith(('working', 'paused')): continue
    want = 1 if mon == 'm1' else 2
    r = eyes(p, want)
    if len(r) < want: r = eyes(p, want, 200, 30, 0.12)
    res[('body-' if 'bodies' in p else '') + k] = r
json.dump(res, open('eyes.json', 'w'), indent=0)
for k, v in res.items(): print(k, len(v), [ (e['l'], e['t'], e['w'], e['h'], e['c']) for e in v])
