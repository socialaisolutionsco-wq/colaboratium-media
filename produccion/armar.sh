#!/bin/bash
# Une las tomas, mezcla el audio y deja el reel y su portada en ../reels/. Uso: ./armar.sh <n>
set -e; cd "$(dirname "$0")"; n=$1; d=salida/reel$n
slug=$(python3 -c "import json;print(json.load(open('guiones.json'))['$n']['slug'])")
ffmpeg -v error -y -f concat -safe 0 -i $d/lista.txt -c copy $d/mudo.mp4
# codificación final más compacta (el grano y las partículas inflan el archivo): cerca de 6 Mbps. Solo se rehace si cambió alguna toma.
if [ ! -f $d/compacto.mp4 ] || [ -n "$(find $d -name 't[0-9][0-9].mp4' -newer $d/compacto.mp4)" ]; then
  ffmpeg -v error -y -i $d/mudo.mp4 -an -c:v libx264 -preset medium -crf 22 -maxrate 6500k -bufsize 13M -pix_fmt yuv420p $d/compacto.tmp.mp4 && mv $d/compacto.tmp.mp4 $d/compacto.mp4
fi
python3 mezcla.py $n
ffmpeg -v error -y -i $d/compacto.mp4 -i $d/audio.m4a -map 0:v -map 1:a -c:v copy -c:a copy -movflags +faststart -shortest ../reels/tmp_$slug.mp4 && mv ../reels/tmp_$slug.mp4 ../reels/$slug.mp4
cp $d/portada.jpg ../reels/${slug}_portada.jpg
ffprobe -v error -show_entries format=duration,size -of compact ../reels/$slug.mp4
