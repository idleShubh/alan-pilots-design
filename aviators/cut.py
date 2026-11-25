import glob, os, numpy as np
from PIL import Image
from scipy import ndimage
SRC = os.path.expanduser('~/.alan/workspace/teammates-design/directions/aviator-emotes')
MON = {'1-juno':'m4','2-ada':'m1','3-raj':'m2','4-mae':'m3','5-mo':'m5','6-nova':'m6'}
EMO = ['hello','idle','planning','thinking','flying','needs','stuck','paused','landed','shipped','thanks','signature']
def label_band(cy, h): return h < 48 and ((468 < cy < 540) or (908 < cy < 980))
for f in sorted(glob.glob(SRC + '/*.png')):
    key = '-'.join(os.path.basename(f).split('-')[:2]); mon = MON[key]
    im = np.array(Image.open(f).convert('RGBA'))
    a = im[..., 3] > 8
    lab, n = ndimage.label(a)
    objs = ndimage.find_objects(lab)
    keep = np.zeros(a.shape, bool)
    for i, sl in enumerate(objs, 1):
        ys, xs = sl; h = ys.stop - ys.start
        cy = (ys.start + ys.stop) / 2
        if cy < 95 or label_band(cy, h): continue
        keep |= lab == i
    H, W = a.shape
    yy, xx = np.mgrid[0:H, 0:W]
    rowmap = (yy >= 515).astype(int)
    colmap = np.minimum(5, xx // 256)
    cellmap = rowmap * 6 + colmap
    for k in range(12):
        m = keep & (cellmap == k)
        # keep the figure, its bubbles and nearby confetti; drop label letters and slivers of neighbours
        l2, n2 = ndimage.label(m)
        if n2:
            sz = ndimage.sum(m, l2, range(1, n2 + 1)); ob = ndimage.find_objects(l2)
            bi = int(np.argmax(sz)); B = ob[bi]
            x0 = (k % 6) * 256; x1 = x0 + 256
            ok = []
            for j, sl in enumerate(ob):
                ys, xs = sl
                gap = max(B[0].start - ys.stop, ys.start - B[0].stop, B[1].start - xs.stop, xs.start - B[1].stop, 0)
                edge = xs.start <= x0 + 1 or xs.stop >= x1 - 1
                if j == bi or (sz[j] > sz[bi] * 0.03 and not edge) or (gap < 26 and sz[j] > 25 and not (edge and sz[j] < sz[bi] * 0.1)):
                    ok.append(j + 1)
            m = np.isin(l2, ok)
        out = im.copy(); out[..., 3] = np.where(m, im[..., 3], 0)
        img = Image.fromarray(out); bb = img.getbbox()
        img.crop(bb).save(f'cut/{mon}-{EMO[k]}.png')
print('ok')
