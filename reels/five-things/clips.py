# python3 clips.py   background frames, 750 in all. Needs ../fourteen/clips/raw and ../read-caption/clips (their own build scripts make them)
import os, shutil
from PIL import Image, ImageDraw, ImageFilter
from concurrent.futures import ThreadPoolExecutor
RAW = '../fourteen/clips/raw'; D = 'clips/five-things/bg'; shutil.rmtree(D, ignore_errors=True); os.makedirs(D)
def mask(q):
    m = Image.new('L', (1080, 1920)); ImageDraw.Draw(m).polygon(q, fill=255); return m.filter(ImageFilter.GaussianBlur(3))
MT = mask([(72,548),(545,690),(524,972),(52,952)])   # laptop screen in the whole shot: my GitHub and chat titles show there
ML = mask([(118,274),(722,452),(708,808),(82,777)])  # the same in the closer crop
seq = []
def add(d, a, b, k, m=None): seq.extend((f'{d}/{int(a+(b-a)*i/k):04d}.jpg', m) for i in range(k))
add(f'{RAW}/type', 1, 150, 210, MT)             # hook + point 1
add(f'{RAW}/desk', 510, 600, 135, MT)            # 2
add('../read-caption/clips/mistakes/bg', 1, 121, 135)  # 3
add(f'{RAW}/lap', 10, 100, 135, ML)              # 4
add(f'{RAW}/type', 100, 192, 135, MT)             # 5, loops into the start
def f(x):
    n, (s, m) = x; im = Image.open(s).convert('RGB')
    if m: im.paste(im.filter(ImageFilter.GaussianBlur(22)), (0, 0), m)
    im.save(f'{D}/{n:04d}.jpg', quality=94)
list(ThreadPoolExecutor(4).map(f, enumerate(seq, 1))); print(len(seq))
