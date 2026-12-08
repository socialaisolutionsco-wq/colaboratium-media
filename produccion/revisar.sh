#!/bin/bash
# Revisión de un reel terminado: duración, audio y hoja de 24 cuadros en salida/reel<n>/revision.jpg. Uso: ./revisar.sh <n>
cd "$(dirname "$0")"; n=$1
slug=$(python3 -c "import json;print(json.load(open('guiones.json'))['$n']['slug'])"); v=../reels/$slug.mp4; d=salida/reel$n/rev; mkdir -p $d
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $v)
A=$(ffprobe -v error -select_streams a -show_entries stream=codec_name,duration -of csv=p=0 $v)
V=$(ffprobe -v error -select_streams v -show_entries stream=width,height,r_frame_rate -of csv=p=0 $v)
vol=$(ffmpeg -v info -i $v -af volumedetect -vn -f null - 2>&1 | grep -o "mean_volume.*\|max_volume.*" | tr '\n' ' ')
i=0; for t in 0.03 $(python3 -c "d=$D;print(' '.join(str(round(0.6+k*(d-1.4)/22,2)) for k in range(23)))"); do ffmpeg -v error -y -ss $t -i $v -frames:v 1 -vf scale=216:384 $d/$(printf %02d $i).jpg; i=$((i+1)); done
ffmpeg -v error -y -framerate 1 -i $d/%02d.jpg -vf tile=8x3 -frames:v 1 -q:v 4 salida/reel$n/revision.jpg
echo "reel $n · $slug · duración $D s · video $V · audio $A · $vol · portada $(ffprobe -v error -show_entries stream=width,height -of csv=p=0 ../reels/${slug}_portada.jpg)"
