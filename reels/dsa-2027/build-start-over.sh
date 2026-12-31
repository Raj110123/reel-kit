#!/bin/bash
# bash build-start-over.sh v1   4 s. Background: close crop of the co-working desk, 120 frames of ../fourteen/clips/raw/lap from 0010, half speed
cd "$(dirname "$0")"; export REEL=start-over; mkdir -p parts clips/$REEL/bg
# the laptop shows my name and chat titles: blur the whole screen
python3 - <<'P'
from PIL import Image, ImageDraw, ImageFilter
from concurrent.futures import ThreadPoolExecutor
m = Image.new('L', (1080, 1920)); ImageDraw.Draw(m).polygon([(118,274),(722,452),(708,808),(82,777)], fill=255); m = m.filter(ImageFilter.GaussianBlur(3))
def f(i):
    im = Image.open(f'../fourteen/clips/raw/lap/{9+i:04d}.jpg').convert('RGB'); im.paste(im.filter(ImageFilter.GaussianBlur(22)), (0, 0), m); im.save(f'clips/start-over/bg/{i:04d}.jpg', quality=94)
list(ThreadPoolExecutor(4).map(f, range(1, 121)))
P
node render.js 0 60 parts/s0.mp4 & node render.js 60 120 parts/s1.mp4 & wait
printf "file '%s.mp4'\n" s0 s1 > parts/s.txt
ffmpeg -v error -y -f concat -i parts/s.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart start-over-$1.mp4
