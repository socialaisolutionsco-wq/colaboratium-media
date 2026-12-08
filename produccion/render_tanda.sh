#!/bin/bash
# Render final de una tanda: ./render_tanda.sh 94 95 ... (deja el registro en salida/tanda.log)
cd "$(dirname "$0")"
for n in "$@"; do
  echo "== reel $n $(date +%H:%M:%S)" >> salida/tanda.log
  node motor/render.mjs $n --w 1080 >> salida/tanda.log 2>&1 && ./armar.sh $n >> salida/tanda.log 2>&1 || echo "FALLO reel $n" >> salida/tanda.log
done
echo "== fin $(date +%H:%M:%S)" >> salida/tanda.log
