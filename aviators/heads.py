import os, numpy as np
from PIL import Image
from scipy import ndimage
import matplotlib.colors as mc
os.makedirs('heads', exist_ok=True); os.makedirs('headfur', exist_ok=True)
# which emote each avatar state borrows its face from
SRC = {'idle': 'landed', 'working': 'flying', 'needs': 'needs', 'stuck': 'stuck', 'paused': 'paused', 'done': 'landed', 'hello': 'hello'}
def capbox(a):
    hsv = mc.rgb_to_hsv(a[..., :3] / 255.); h = hsv[..., 0] * 360; s = hsv[..., 1]; v = hsv[..., 2]
    cap = (h > 12) & (h < 38) & (s > .35) & (v > .18) & (v < .62) & (a[..., 3] > 200)
    lab, n = ndimage.label(cap)
    if not n: return None
    sz = ndimage.sum(cap, lab, range(1, n + 1)); i = int(np.argmax(sz))
    sl = ndimage.find_objects(lab)[i]; return sl
for mon in ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']:
    for st, emo in SRC.items():
        base = Image.open(f'cut/{mon}-{emo}.png').convert('RGBA'); fur = Image.open(f'fur/{mon}-{emo}.png').convert('RGBA')
        a = np.array(base).astype(float)
        sl = capbox(a)
        ys, xs = sl
        cw = xs.stop - xs.start; ch = ys.stop - ys.start
        side = int(max(cw * 1.12, ch * 1.75))
        cx = (xs.start + xs.stop) // 2
        top = max(0, ys.start - int(side * 0.04))
        box = (cx - side // 2, top, cx - side // 2 + side, top + side)
        for im, d in ((base, 'heads'), (fur, 'headfur')):
            c = Image.new('RGBA', (side, side)); c.alpha_composite(im.crop(box) if True else im)
            c.resize((128, 128), Image.LANCZOS).save(f'{d}/{mon}-{st}.png')
print('ok')
