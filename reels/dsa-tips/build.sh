#!/bin/bash
# bash build.sh v1    builds all three reels together
cd "$(dirname "$0")"; export V=${1:?version}; mkdir -p parts
one() { r=$1; n=$(ls clips/$r/bg | wc -l); REEL=$r node render.js 0 $n parts/$r.mp4 && ffmpeg -v error -y -i parts/$r.mp4 -f lavfi -i anullsrc=r=44100:cl=stereo -c:v copy -c:a aac -t $(python3 -c "print($n/30)") -movflags +faststart $r-$V.mp4; }
export -f one; printf '%s\n' patterns look-at-n before-submit | xargs -P4 -I{} bash -c 'one {}'
