#!/bin/bash
# bash build.sh <uploads folder> v1   two 4 s "read the caption" reels
cd "$(dirname "$0")"; mkdir -p parts clips/{tips,mistakes}/bg
TM='zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=1.05'
# tips: whole pen shot from the start. mistakes: tight crop on the writing hand, later in the same clip
ffmpeg -v error -y -ss 0.3 -i "$1"/*IMG_8840* -vf "fps=30,$TM,scale=1080:1920:flags=lanczos" -frames:v 120 -q:v 2 clips/tips/bg/%04d.jpg &
ffmpeg -v error -y -ss 5.4 -i "$1"/*IMG_8840* -vf "fps=30,$TM,crop=iw*.5:ih*.5:iw*.5:ih*.42,scale=1080:1920:flags=lanczos" -frames:v 120 -q:v 2 clips/mistakes/bg/%04d.jpg & wait
for r in tips mistakes; do
  for i in 0 1; do REEL=$r node render.js $((i*60)) $((i*60+60)) parts/$r$i.mp4 & done; wait
  printf "file '%s.mp4'\n" ${r}0 ${r}1 > parts/$r.txt
  ffmpeg -v error -y -f concat -i parts/$r.txt -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t 4 -movflags +faststart caption-$r-$2.mp4
done
