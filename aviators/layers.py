import glob, os, colorsys, numpy as np
from PIL import Image
import sys
SRCD, DST = sys.argv[1], sys.argv[2]
os.makedirs(DST, exist_ok=True)
# native fur hue (deg) and the min value/sat that separates fur from brown leather + brass
NAT = {'m1': (95, .30, .35), 'm2': (207, .35, .35), 'm3': (265, .25, .35), 'm4': (24, .45, .72), 'm5': (348, .18, .55), 'm6': (46, .45, .80)}
BAND = {'m4': 9, 'm6': 7, 'm5': 20}
SMAX = {'m5': .56}
def hsv(a):
    r, g, b = [a[..., i] / 255. for i in range(3)]
    mx = np.max(a[..., :3], axis=2) / 255.; mn = np.min(a[..., :3], axis=2) / 255.
    d = mx - mn + 1e-9
    h = np.where(mx == r, (g - b) / d % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    s = np.where(mx > 0, d / (mx + 1e-9), 0)
    return h, s, mx
for f in sorted(glob.glob(SRCD + '/*.png')):
    mon = os.path.basename(f)[:2]
    a = np.array(Image.open(f).convert('RGBA')).astype(float)
    h, s, v = hsv(a)
    H, smin, vmin = NAT[mon]
    dh = np.abs((h - H + 180) % 360 - 180)
    band = BAND.get(mon, 30)
    fur = (dh < band) & (s > smin) & (s < SMAX.get(mon, 1.1)) & (v > vmin) & (a[..., 3] > 0)
    # goggle rims and tiny highlights are separate specks: keep only real fur regions
    from scipy import ndimage
    lab, n = ndimage.label(fur)
    if n:
        sz = ndimage.sum(fur, lab, range(1, n + 1)); tot = sz.sum()
        fur = np.isin(lab, [i + 1 for i, v_ in enumerate(sz) if v_ > tot * 0.012])
        fur = ndimage.binary_closing(fur, iterations=1) & (a[..., 3] > 0) & (dh < band + 4) & (s < SMAX.get(mon, 1.1) + .04)
    out = a.copy(); out[..., 3] = np.where(fur, a[..., 3], 0)
    Image.fromarray(out.astype('uint8')).save(DST + '/' + os.path.basename(f))
print('ok')
