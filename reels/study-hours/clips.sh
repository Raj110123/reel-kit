#!/bin/bash
# bash clips.sh <uploads folder>   first 6 s of the blue pen clip at real speed, and the calendar rows 7-27 Dec
cd "$(dirname "$0")"; rm -rf clips; mkdir -p clips/study-hours/bg
TM='zscale=t=linear:npl=170,format=gbrpf32le,zscale=p=bt709,tonemap=mobius:desat=0,zscale=t=bt709:m=bt709:r=pc,format=yuvj420p,eq=saturation=1.05'
ffmpeg -v error -y -i "$1"/*IMG_8840* -t 6 -vf "fps=30,$TM,scale=1080:1920" -frames:v 180 -q:v 2 clips/study-hours/bg/%04d.jpg
ffmpeg -v error -y -i "$1"/d8275a9b* -vf "crop=1056:452:64:855" clips/cal.png
