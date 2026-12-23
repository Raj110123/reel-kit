#!/bin/bash
# iPhone HDR clip -> normal-colour 30 fps frames.  bash prep.sh <clip> <start s> <end s> <slowdown, 1 = real speed> <out prefix>
# Then copy frames, in story order, to clips/bg/0001.jpg, 0002.jpg ... (one per video frame, seconds x 30 in total)
T="zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p"
ffprobe -v error -show_entries stream=color_transfer -of csv=p=0 "$1" | grep -qE "arib-std-b67|smpte2084" || T="format=yuvj420p"
mkdir -p "$(dirname "$5")"; ffmpeg -v error -y -i "$1" -vf "trim=$2:$3,setpts=(PTS-STARTPTS)*$4,fps=30,$T,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920" -q:v 2 "$5_%04d.jpg"
