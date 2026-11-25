# Remove the light fringe and ground shadow left from keying the art off a light background.
# Flood inward from the transparent outside through "background-like" pixels (light, low-saturation),
# stopping at the dark ink outline, then soften the last light edge pixel.
import sys, glob, os, numpy as np
from PIL import Image
from scipy import ndimage
def clean(path, out):
    a = np.array(Image.open(path).convert('RGBA')).astype(int)
    rgb = a[..., :3]; al = a[..., 3]
    mx, mn = rgb.max(2), rgb.min(2)
    bgish = (mn > 175) & (mx - mn < 34)            # off-white, cream-grey shadow, white halo
    outside = al < 20
    reach = outside.copy()
    for _ in range(60):                            # grow from outside through bg-ish pixels only
        nxt = ndimage.binary_dilation(reach) & (bgish | outside)
        if (nxt == reach).all(): break
        reach = nxt
    al = np.where(reach, 0, al)
    # specks: small opaque islands far from the figure
    solid = al > 20
    lab, n = ndimage.label(solid)
    if n > 1:
        sz = ndimage.sum(solid, lab, range(1, n + 1))
        keep = np.isin(lab, [i + 1 for i, v in enumerate(sz) if v > sz.max() * 0.002])
        al = np.where(keep, al, 0)
    # soften light pixels on the very edge
    edge = (al > 0) & ndimage.binary_dilation(al == 0)
    al = np.where(edge & (mn > 150), al // 3, al)
    a[..., 3] = al
    img = Image.fromarray(a.astype('uint8'))
    img.save(out)
for src in sys.argv[1:]:
    for p in sorted(glob.glob(src + '/*.png')): clean(p, p)
print('ok')
