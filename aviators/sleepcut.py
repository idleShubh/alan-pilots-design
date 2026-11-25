# Cut the generated sleeping poses off their white background, the same way the standing bodies were made.
import numpy as np, os
from PIL import Image
from scipy import ndimage
from clean import clean
os.makedirs('sleep', exist_ok=True)
for m in ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']:
    im = np.array(Image.open(f'sleepsrc/{m}.png').convert('RGBA'))
    rgb = im[..., :3].astype(int)
    bgm = (rgb.min(axis=2) > 232) & (rgb.max(axis=2) - rgb.min(axis=2) < 18)
    lab, n = ndimage.label(bgm)
    border = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
    im[..., 3] = np.where(np.isin(lab, list(border)), 0, 255).astype('uint8')
    b = Image.fromarray(im); b = b.crop(b.getbbox())
    if b.height > 420: b = b.resize((round(b.width * 420 / b.height), 420), Image.LANCZOS)
    b.save(f'sleep/{m}.png')
    clean(f'sleep/{m}.png', f'sleep/{m}.png')
print('ok')
