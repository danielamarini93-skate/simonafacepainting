"""Make photos more vibrant: vibrance (boosts muted colours more than already-strong ones,
so skin stays natural), a gentle S-curve for contrast, and an unsharp mask so glitter and
paint lines look crisp. Run once per photo: python3 scripts/enhance-photos.py FILE..."""
import sys, numpy as np
from PIL import Image, ImageFilter

def enhance(path, vibrance=0.32, contrast=0.10, out=None):
    im = Image.open(path).convert('RGB')
    hsv = np.asarray(im.convert('HSV'), dtype=np.float32) / 255.0
    s = hsv[..., 1]
    hsv[..., 1] = np.clip(s * (1 + vibrance * (1 - s)), 0, 1)
    v = hsv[..., 2]
    # S-curve around mid-grey, blended by `contrast`
    curve = 0.5 - 0.5 * np.cos(np.pi * v)
    hsv[..., 2] = np.clip(v * (1 - contrast) + curve * contrast * 1.0, 0, 1)
    im2 = Image.fromarray((hsv * 255).round().astype(np.uint8), 'HSV').convert('RGB')
    im2 = im2.filter(ImageFilter.UnsharpMask(radius=1.6, percent=65, threshold=2))
    im2.save(out or path, quality=90, optimize=True, progressive=True)

if __name__ == '__main__':
    for f in sys.argv[1:]: enhance(f)
