# Trabajo en curso (9 dic, madrugada) — pedido del dueño de la cuenta

Pidió: música y efectos de sonido reales, voz menos robótica con énfasis en frases clave, partículas y efectos de video mucho mejores, mundos con más detalle. Si se corta, retomar desde acá.

## Decidido y probado
- Voz: modelo `eleven_v4` (mismo flujo de voz, `voice_id` con `/with-timestamps`, sin `voice_settings`). Medido contra la voz anterior: más variación de tono y ritmo más natural (3,6 palabras/s contra 4,2). `eleven_v3` y bajar la estabilidad de v2 dieron peor.
- Texto para la voz: el del guion con MAYÚSCULAS en la palabra clave, puntos suspensivos antes de la revelación y etiquetas en inglés entre corchetes al empezar frases clave (`[intrigued]`, `[firm]`, `[reflective]`, `[curious]`, `[warm]`, `[amused]`). Las etiquetas no se leen en voz alta (verificado con transcripción local).
- Verificación de audio sin oírlo: `/home/claude/stt/analiza.py` (Whisper local + medidas de tono).
- Música y efectos: flujo n8n nuevo "ElevenLabs · Sonidos" (id 9SlrHRgcZLRG4QfV, sin publicar, se ejecuta en modo manual, nodo "Pedido de sonido", body {tipo: musica|efecto, nombre, payload}). Guarda en la tabla "ElevenLabs - Audios" con nombres `mus_*` y `sfx_*`.

## Estado
- [x] Música (5 pistas) y efectos (9) bajados a musica/ y sfx/. Faltan sfx monedas, caja, cierre y golpe_suave (tabla n8n llena: 200 MB).
- [x] mezcla.py y armar.sh nuevos (voz + música con ducking + efectos; codificación final compacta).
- [x] Motor: acabado de imagen (fx.js), partículas nuevas, coloso con lago espejo, senderos, ciudad, árboles, nubes, pájaros; ronda y plaza con ciudad de fondo y piso espejo.
- [x] Voces nuevas de 103, 98 y 94 bajadas y alineadas (extraer_v2.py). Render final lanzado 02:37 con /tmp/rend3.sh (estado en /tmp/rend3.estado; después: ./armar.sh N, revisar, subir).
- [ ] Rehacer 103, 98 y 94, revisar y subir antes de las 07:37. Si no se llega, dejar los actuales con música y efectos.
- [ ] Guía, bitácora, tarea nocturna y WhatsApp.

## Estado a las 02:00
- Reel 103 terminado y revisado (voz nueva, música, efectos, mundo nuevo): `../reels/reel103_seis_numeros.mp4`. Sin subir todavía.
- En cola de render: 98 y 94 (`/tmp/rend3.sh`), después 110, 107 y 109 (`/tmp/rend3b.sh`). Estado en `/tmp/rend3.estado`. Al terminar cada uno: `./armar.sh N`, hoja de cuadros, `verificar_voz.py` sobre el audio final, y recién ahí subir.
- Voces nuevas de 110, 107 y 109 ya bajadas y verificadas (audio/ y alineacion.json).
- Falta: subir todo en un commit, actualizar la tarea nocturna (voz eleven_v4, `voz` y `musica` en el guion, leer el audio de la ejecución y no de la tabla, verificar_voz, reglas de mundo), WhatsApp de aviso.
- Pendiente del dueño: autorizar el borrado de audios viejos de la tabla "ElevenLabs - Audios" (200 MB, llena).
