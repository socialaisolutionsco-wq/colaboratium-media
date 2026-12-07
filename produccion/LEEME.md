# Producción de reels de @colaboratium

Todo lo necesario para producir una tanda de reels 3D con la identidad de Colaboratium. El motor es código (three.js en un navegador sin interfaz + ffmpeg); no usa video ni imágenes externas.

## Qué es cada cosa

- `motor/mundo.js`: los mundos 3D (ciudad, calle, mesa, bóveda, montaña de dólares, dormitorio, gráfico, barrio, plaza, servidores, yacimiento, ronda, teléfono, playa). Objetos de la mesa: pizzas, teléfono, monedas, billetes, calendario, contrato, lupa, tarjeta, casa, canasta, pan dulce, botella, regalo y auto.
- `motor/reels.js`: el guion visual de cada reel (una toma por segmento de locución, claves, títulos, números grandes). En las pantallas del teléfono en manos (414x896), lo importante va por encima de y≈620: abajo lo tapan los pulgares y el rastreador de claves. Para el teléfono sobre la mesa, envolver la pantalla con `esc(...)`.
- `motor/motor.js` + `motor/index.html`: cámara, subtítulos palabra por palabra, etiquetas, rastreador de claves y cierre con el logo.
- `motor/render.mjs`: render por tomas (`node motor/render.mjs <n> --w 1080`); `--prueba` saca un cuadro por toma en `salida/reel<n>/hoja.jpg`.
- `guiones.json`: locución de cada reel en 8 segmentos (0 gancho, 1 a 5 relato, 6 pregunta, 7 "Seguinos.").
- `extraer_v2.py`: saca el audio y los tiempos exactos por palabra de las filas de n8n guardadas en disco → `audio/reel<n>.mp3` y `alineacion.json`. Busca los resultados en `/tmp/claude-tool-results/` y en `~/.claude/projects/<proyecto>/<sesión>/tool-results/`.
- `mezcla.py` + `armar.sh`: normaliza la voz (y suma una pista de `musica/` si hay) y deja `../reels/<slug>.mp4` y `<slug>_portada.jpg`.
- `analizar.py`, `metricas/` y `aprendizajes.md`: lectura diaria de las métricas de Instagram y bitácora de mejoras.

## Pasos de una tanda

0. Análisis: ejecutar el flujo de n8n "IG Colaboratium · Métricas", guardar el resultado y correr `python3 analizar.py <archivo>`. Leer `aprendizajes.md`, comparar con los cambios del día anterior y escribir una entrada nueva arriba: datos, qué se ve, qué se cambia hoy y qué se va a comprobar mañana.
1. `npm install` en esta carpeta (instala three).
2. Elegir los temas según `aprendizajes.md`, sin repetir los de `../reels/plan.json` ni `../reels/pendientes.json`. Verificar cada cifra en al menos una fuente y anotar la fuente.
3. Escribir cada guion en `guiones.json` (75–95 palabras, números en letras, 8 segmentos: 0 gancho, 1 a 5 relato, 6 pregunta, 7 "Seguinos.") y su guion visual en `motor/reels.js`, sin `claves`, `rotulo` ni `suma`.
4. Voz: flujo de n8n "ElevenLabs · Voz" con la voz Lionel y marcas de tiempo, nombre `reel<n>_v2`; leer la fila de "ElevenLabs - Audios" y correr `python3 extraer_v2.py`.
5. `node motor/render.mjs <n> --prueba`, mirar `hoja.jpg` y corregir encuadres o brillos.
6. `node motor/render.mjs <n> --w 1080` y `./armar.sh <n>`.
7. Revisar cada video terminado (hoja de cuadros, duración 30–40 s, audio presente) antes de darlo por bueno.
8. Calendario: los 3 mejores de la tanda van a `../reels/plan.json` (10:00, 15:00 y 20:00 del primer día libre, de pasado mañana en adelante); los otros 7, a `../reels/pendientes.json`. Los reels 74–93 (formato viejo) no se programan.
9. Aviso: al terminar la tanda, un solo mensaje por el flujo de n8n "WhatsApp · Enviar a Sebas" con cómo les fue a los reels publicados, qué se cambió y por qué, qué 3 reels salen y qué día, y cualquier problema. Lo mismo cada vez que se cambie algo del formato o del proceso fuera de la tanda.

## Reglas de contenido

- Gancho fuerte en los primeros 3 segundos: una persona o una escena concreta. Primera toma con plano general grande y movimiento.
- La historia avanza por partes y se completa al final, pero sin decir "Primero, Segundo, Tercero" y sin rastreador de pasos en pantalla.
- Audio: solo la voz. No generar música ni efectos por código. Si hay pistas en `musica/`, `mezcla.py` usa una muy por debajo de la voz.
- Cierre con pregunta y "Seguinos".
- Contenido informativo: sin promesas de rendimiento ni recomendaciones de inversión. Texto de publicación con fuente y la leyenda "Contenido informativo. No constituye recomendación de inversión."
- Nunca mostrar datos reales de la plataforma; si aparece la web, es colaboratium.com.ar con datos inventados.
- Mejora continua: cada día se cambia al menos una cosa concreta del guion, del diseño o del motor, con una hipótesis escrita en `aprendizajes.md`; lo que no mejora las métricas se revierte.
