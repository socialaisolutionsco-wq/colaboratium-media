#!/bin/bash
# Une las tomas, mezcla el audio y deja el reel y su portada en ../reels/. Uso: ./armar.sh <n>
set -e; cd "$(dirname "$0")"; n=$1; d=salida/reel$n
slug=$(python3 -c "import json;print(json.load(open('guiones.json'))['$n']['slug'])")
ffmpeg -v error -y -f concat -safe 0 -i $d/lista.txt -c copy $d/mudo.mp4
python3 mezcla.py $n
ffmpeg -v error -y -i $d/mudo.mp4 -i $d/audio.m4a -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart -shortest ../reels/tmp_$slug.mp4 && mv ../reels/tmp_$slug.mp4 ../reels/$slug.mp4
cp $d/portada.jpg ../reels/${slug}_portada.jpg
ffprobe -v error -show_entries format=duration,size -of compact ../reels/$slug.mp4
