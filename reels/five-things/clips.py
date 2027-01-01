# python3 clips.py   background frames, 900 in all. Needs ../fourteen/clips/raw and ../read-caption/clips (their own build scripts make them)
import os, shutil, sys
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
RAW = '../fourteen/clips/raw'; SHORT = 'caption' in sys.argv; PART1 = 'truth-1' in sys.argv; D = 'clips/' + ('five-caption' if SHORT else 'truth-1' if PART1 else 'five-things') + '/bg'; shutil.rmtree(D, ignore_errors=True); os.makedirs(D)
# the laptop is shown clearly, so only use desk and lap frames 508 to 611: a coding site, no name, GitHub or project titles, and no hand swinging in front
seq = []
def add(d, a, b, k):
    if d.startswith(RAW): assert 508 <= a < b <= 611
    seq.extend((d, a+(b-a)*i/k) for i in range(k))
add(f'{RAW}/desk', 508, 611, 240)               # hook + point 1
add('../read-caption/clips/tips/bg', 1, 120, 165)    # 2
add('../read-caption/clips/mistakes/bg', 1, 120, 165)  # 3
add(f'{RAW}/lap', 508, 600, 165)                # 4
add(f'{RAW}/desk', 545, 611, 165)               # 5
if PART1: seq = []; add('../read-caption/clips/tips/bg', 1, 120, 210)  # python3 clips.py truth-1: series part 1, 7 s
if SHORT: seq = []; add(f'{RAW}/desk', 508, 611, 180)  # python3 clips.py caption: the 6 s reel
def f(x):
    n, (d, s) = x; a = int(s); im = Image.open(f'{d}/{a:04d}.jpg').convert('RGB')
    if s - a > .02: im = Image.blend(im, Image.open(f'{d}/{a+1:04d}.jpg').convert('RGB'), s - a)  # slow motion without stutter
    im.save(f'{D}/{n:04d}.jpg', quality=94)
list(ThreadPoolExecutor(4).map(f, enumerate(seq, 1))); print(len(seq))
