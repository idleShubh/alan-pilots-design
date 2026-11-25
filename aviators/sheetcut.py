import numpy as np
from PIL import Image
from scipy import ndimage
ST = ['idle', 'working', 'needs', 'stuck', 'paused']
for m in ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']:
    im = np.array(Image.open(f'sheetsrc/{m}.png').convert('RGBA'))
    if (im[..., 3] > 8).mean() > 0.9:
        rgb = im[..., :3].astype(int); bgm = np.abs(rgb - rgb[3, 3]).max(axis=2) < 14
        lab, n = ndimage.label(bgm); border = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
        im[..., 3] = np.where(~np.isin(lab, list(border)), 255, 0).astype('uint8')
    a = im[..., 3] > 8
    H, W = a.shape
    # the body is the only thing that reaches the lower part of the sheet
    rowsum = a.sum(axis=1)
    low = a[int(H * 0.78):]
    bx = np.where(low.any(axis=0))[0]; BX0, feet = bx.min(), bx.max() + 1
    top = a[:int(H * 0.66)].sum(axis=0)
    win = top[feet:feet + 220]
    zeros = np.where(win == 0)[0]
    BX1 = feet + (int(zeros[0]) if len(zeros) else int(np.argmin(win)))
    # busts: everything right of the body's widest point, above its feet
    bust = a.copy(); bust[:, :BX1] = False
    cnt = bust.sum(axis=0)
    cols = np.where(cnt > 3)[0]; L, R = cols.min(), cols.max() + 1
    cuts = [L]
    for k in range(1, 5):
        nom = L + (R - L) * k // 5; lo, hi = nom - 45, nom + 45
        cuts.append(lo + int(np.argmin(cnt[lo:hi])))
    cuts.append(R)
    runs = [(BX0, BX1)] + [(cuts[k], cuts[k + 1]) for k in range(5)]
    a = np.where(np.arange(W)[None, :] < BX1, a, bust)
    # body
    x0, x1 = runs[0]; only = im.copy(); only[:, :x0, 3] = 0; only[:, x1:, 3] = 0
    from scipy import ndimage as nd
    lab2, n2 = nd.label(only[..., 3] > 8); keep = lab2 == lab2[int(H * 0.9), (x0 + x1) // 2] if lab2[int(H * 0.9), (x0 + x1) // 2] else lab2 > 0
    if n2 > 1:
        sz = nd.sum(only[..., 3] > 8, lab2, range(1, n2 + 1)); big = int(np.argmax(sz)) + 1
        ob = nd.find_objects(lab2); B = ob[big - 1]
        keep = np.isin(lab2, [j + 1 for j, sl in enumerate(ob) if sl[0].start >= B[0].start - 40 and sl[1].start >= B[1].start - 10 and sl[1].stop <= B[1].stop + 10])
        only[..., 3] = np.where(keep, only[..., 3], 0)
    b = Image.fromarray(only); b = b.crop(b.getbbox())
    if b.height > 420: b = b.resize((round(b.width * 420 / b.height), 420), Image.LANCZOS)
    b.save(f'bodies/{m}.png')
    # busts share one square so faces sit in the same place
    boxes = [(x0, *np.where(a[:, x0:x1].any(axis=1))[0][[0, -1]], x1) for x0, x1 in runs[1:]]
    S = max(max(bx[3] - bx[0], bx[2] - bx[1]) for bx in boxes)
    for st, (x0, y0, y1, x1) in zip(ST, boxes):
        only = im.copy(); only[:, :x0, 3] = 0; only[:, x1:, 3] = 0
        cx = (x0 + x1) // 2; out = Image.new('RGBA', (S, S))
        out.alpha_composite(Image.fromarray(only).crop((cx - S // 2, y1 + 1 - S, cx - S // 2 + S, y1 + 1)))
        out.resize((256, 256), Image.LANCZOS).save(f'moods/{m}-{st}.png')
print('ok')
