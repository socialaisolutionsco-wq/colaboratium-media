# Producción de reels de @colaboratium

Todo lo necesario para producir una tanda de reels 3D con la identidad de Colaboratium. El motor es código (three.js en un navegador sin interfaz + ffmpeg); no usa video ni imágenes externas.

## Qué es cada cosa

- `motor/mundo.js`: los mundos 3D (ciudad, calle, mesa, bóveda, montaña de dólares, dormitorio, gráfico, barrio, plaza, servidores, yacimiento, ronda, teléfono, playa). Objetos de la mesa: pizzas, teléfono, monedas, billetes, calendario, contrato, lupa, tarjeta, casa, canasta, pan dulce, botella, regalo y auto.
- `motor/reels.js`: el guion visual de cada reel (una toma por segmento de locución, claves, títulos, números grandes). En las pantallas del teléfono en manos (414x896), lo importante va por encima de y≈620: abajo lo tapan los pulgares y el rastreador de claves. Para el teléfono sobre la mesa, envolver la pantalla con `esc(...)`.
- `motor/motor.js` + `motor/index.html`: cámara, subtítulos palabra por palabra, etiquetas, rastreador de claves y cierre con el logo.
- `motor/render.mjs`: render por tomas (`node motor/render.mjs <n> --w 1080`); `--prueba` saca un cuadro por toma en `salida/reel<n>/hoja.jpg`.
- `guiones.json`: locución de cada reel en 8 segmentos (0 gancho, 1 contexto, 2–4 "Primero/Segundo/Tercero", 5 remate, 6 pregunta, 7 "Seguinos.").
- `extraer_v2.py`: saca el audio y los tiempos exactos por palabra de las filas de n8n guardadas en disco → `audio/reel<n>.mp3` y `alineacion.json`. Busca los resultados en `/tmp/claude-tool-results/` y en `~/.claude/projects/<proyecto>/<sesión>/tool-results/`.
- `mezcla.py` + `armar.sh`: mezcla voz + cama musical + efectos y deja `../reels/<slug>.mp4` y `<slug>_portada.jpg`.

## Pasos de una tanda

1. `npm install` en esta carpeta (instala three).
2. Elegir noticias financieras de las últimas semanas (Argentina y mundo) que no repitan temas de `../reels/plan.json` ni de `../reels/pendientes.json`. Verificar cada cifra en al menos una fuente y anotar la fuente.
3. Escribir cada guion en `guiones.json` (75–95 palabras, números en letras, 8 segmentos) y su toma visual en `motor/reels.js`.
4. Voz: ejecutar el flujo de n8n "ElevenLabs · Voz" (acción `voz`) con la voz Lionel pidiendo marcas de tiempo, guardar con nombre `reel<n>_v2`, leer la fila de la tabla "ElevenLabs - Audios" y correr `python3 extraer_v2.py`. Pedir las voces de a tres como máximo: con más pedidos al mismo tiempo, algunos fallan al instante y hay que repetirlos.
5. `node motor/render.mjs <n> --prueba`, mirar `hoja.jpg` y corregir encuadres o brillos.
6. `node motor/render.mjs <n> --w 1080` y `./armar.sh <n>`.
7. Revisar cada video terminado (hoja de cuadros, duración 30–40 s, audio presente) antes de darlo por bueno.

## Reglas de contenido

- Gancho fuerte en los primeros 3 segundos y primera toma con plano general grande.
- Historia por partes que se completa al final; cierre con pregunta y "Seguinos".
- Contenido informativo: sin promesas de rendimiento ni recomendaciones de inversión. Texto de publicación con fuente y la leyenda "Contenido informativo. No constituye recomendación de inversión."
- Nunca mostrar datos reales de la plataforma; si aparece la web, es colaboratium.com.ar con datos inventados.
