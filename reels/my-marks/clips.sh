#!/bin/bash
# bash clips.sh <uploads folder>   home clip, blurred and darkened so white text is easy to read and nothing on the laptop is
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/my-marks/bg
ffmpeg -v error -y -ss 10.5 -i "$1"/*IMG_8978* -vf "fps=30,scale=1080:1920,gblur=sigma=14,colorlevels=romax=0.42:gomax=0.42:bomax=0.42" -frames:v 600 -q:v 3 clips/my-marks/bg/%04d.jpg
