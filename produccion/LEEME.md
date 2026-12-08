# Producción de reels de @colaboratium

Todo lo necesario para producir una tanda de reels 3D con la identidad de Colaboratium. El motor es código (three.js en un navegador sin interfaz + ffmpeg); no usa video ni imágenes externas.

## Qué es cada cosa

- `motor/mundo.js`: los mundos 3D (ciudad, calle, mesa, bóveda, montaña de dólares, dormitorio, gráfico, barrio, plaza, servidores, yacimiento, ronda, teléfono, playa). Objetos de la mesa: pizzas, teléfono, monedas, billetes, calendario, contrato, lupa, tarjeta, casa, canasta, pan dulce, botella, regalo y auto.
- Mundo `coloso` (en `motor/mundo.js`): el detalle de la historia en gigante dentro de un mundo abierto. Un objeto del tamaño de un edificio (`obj`: `moneda`, `billete`, `llave`, `candado` con `abierto`, `telefono` con `draw`, `alcancia`, `puerta`) en una llanura con horizonte, sol o luna detrás, gente diminuta, luces desde el piso y partículas. Ambientes `amb`: `oro`, `noche`, `ocaso`. Partículas `particulas`: `brasas`, `polvo`, `nieve`, `billetes` o `false`. La función `particulas(sc, {tipo, n, caja, color, size})` sirve para cualquier otro mundo (también `bokeh`). Muestra de todos: `node motor/render.mjs 0 --prueba` (el reel 0 no es un reel, es la muestra). Si la historia pide otro objeto gigante (una tarjeta, un reloj, un contrato, una balanza, un colchón), agregarlo ahí con la misma receta.
- Agregado el 8 dic en `coloso`: objetos `barriles` (tabla sobre dos barriles, con `texto` en el cartel), `tarjeta` (de cartón; `estilo: 'moderna'` para la de plástico), `cupon` (estampilla o vale: `texto`, `sub`, `valor`, `pie`, `tinta`), `zapallo`, `anillo`, `libreta` y `colchon`; la moneda acepta `simbolo` (por ejemplo `'£'`) y `tinte`, y el billete `estilo: 'antiguo'`. Ambientes nuevos: `incendio`, `alba`, `azul`, `verde`, `violeta`, `niebla`. Partículas nuevas: `ceniza`, `luciernagas`, `lluvia`, `hojas`, `papeles`, `estampillas`. Muestras: `node motor/render.mjs 1 --prueba` y `2 --prueba` (tampoco son reels).
- Partículas en todos los mundos: el motor agrega una capa a cada toma que no sea `coloso`. Se elige con `part: {tipo, color, size, n}` en el reel (vale para todas sus tomas) o en una toma; por defecto, polvo. `part: false` la saca.
- Cámaras del coloso en `motor/reels.js`: `K0(obj)` apertura con travelling, `KG(obj)` desde la gente, `KC(obj)` de frente, `KO(obj)` de costado, `KA(obj)` desde arriba. Si se agrega un objeto gigante, anotar su distancia y su alto en `OBJD`.
- Mundo `ruinas` (en `motor/mundo.js`): ciudad de época después de un terremoto y un incendio, con casas bajas de ladrillo, techos rotos, focos de fuego y humo, sin autos ni torres. Opciones: `banco: 'CERRADO'` (banco de columnas al fondo de la calle) y `carro: true` (carro con caballo que avanza). Es el mundo de ciudad para historias anteriores a 1950.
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
4. Voz: flujo de n8n "ElevenLabs · Voz" con la voz Lionel y marcas de tiempo, nombre `reel<n>_v2`; leer la fila de "ElevenLabs - Audios" y correr `python3 extraer_v2.py`. Mandar los pedidos de a dos: con más de cuatro a la vez, el flujo falla.
5. `node motor/render.mjs <n> --prueba`, mirar `hoja.jpg` y corregir encuadres o brillos.
6. `node motor/render.mjs <n> --w 1080` y `./armar.sh <n>`. Para toda la tanda: `./render_tanda.sh 94 95 …` (deja el registro en `salida/tanda.log`). La máquina tiene dos núcleos: dos renders a la vez tardan casi la mitad (unos 6 minutos por reel).
7. Revisar cada video terminado (hoja de cuadros, duración 30–40 s, audio presente) antes de darlo por bueno: `./revisar.sh <n>` deja `salida/reel<n>/revision.jpg` con 24 cuadros (el primero es el cuadro inicial). Las tomas con problemas se rehacen solas con `node motor/render.mjs <n> --w 1080 --toma i,j` y después `./armar.sh <n>`.
8. Calendario: los 3 mejores de la tanda van a `../reels/plan.json` (10:00, 15:00 y 20:00 del primer día libre, de pasado mañana en adelante); los otros 7, a `../reels/pendientes.json`. Los reels 74–93 (formato viejo) no se programan.
9. Aviso: al terminar la tanda, un solo mensaje por el flujo de n8n "WhatsApp · Enviar a Sebas" con cómo les fue a los reels publicados, qué se cambió y por qué, qué 3 reels salen y qué día, y cualquier problema. Lo mismo cada vez que se cambie algo del formato o del proceso fuera de la tanda.

## Reglas de contenido

- Gancho fuerte en los primeros 3 segundos: una persona o una escena concreta. Primera toma con plano general grande y movimiento.
- Diseño (pedido del dueño de la cuenta, 7 dic): lo que mejor rinde son los mundos muy 3D que arrancan en una escena abierta y grande. No hace falta que sea una ciudad literal: es el detalle de la historia mostrado en gigante dentro del mundo (la moneda, la llave, el candado, el billete del tamaño de un edificio, con gente diminuta al pie). La primera toma de cada reel va en un mundo abierto con el detalle en gigante y cámara que avanza; en total, al menos 4 de las 7 tomas son mundos abiertos (`coloso`, `ciudad`, `montana`, `calle`, `barrio`, `yacimiento`, `playa`, `ronda`) y como mucho 2 son de `mesa` o `grafico`. Todas las tomas llevan partículas con movimiento visible.
- Desde el 8 dic: la primera frase arranca con una persona o una escena, sin fecha ni cifra de entrada; ninguna toma dura más de 5,5 s (los segmentos largos se parten en dos tomas con `f: [0, .5]` y `f: [.5, 1]`); el título de la toma 0 y el de la pregunta son cortos y van debajo del objeto gigante (`ty: 1330`, o `1400` si el objeto es alto), desde los 0,15 s; el video arranca sin fundido desde negro; la pregunta final se tiene que poder contestar con la experiencia propia. Si la voz dura menos de 28,9 s, el cierre se alarga hasta llegar a 30,4 s.
- Época: en una historia antigua no puede aparecer nada moderno (torres con ventanas encendidas, autos, teléfonos). Los mundos `ciudad` y `calle` son de hoy: para historias anteriores a 1950 se usa `ruinas`, `coloso`, `barrio`, `plaza`, `ronda` o `mesa`, o se agrega un mundo de época. La torre moderna solo va cuando el guion habla del presente.
- La historia avanza por partes y se completa al final, pero sin decir "Primero, Segundo, Tercero" y sin rastreador de pasos en pantalla.
- Audio: solo la voz. No generar música ni efectos por código. Si hay pistas en `musica/`, `mezcla.py` usa una muy por debajo de la voz.
- Cierre con pregunta y "Seguinos".
- Contenido informativo: sin promesas de rendimiento ni recomendaciones de inversión. Texto de publicación con fuente y la leyenda "Contenido informativo. No constituye recomendación de inversión."
- Nunca mostrar datos reales de la plataforma; si aparece la web, es colaboratium.com.ar con datos inventados.
- Mejora continua: cada día se cambia al menos una cosa concreta del guion, del diseño o del motor, con una hipótesis escrita en `aprendizajes.md`; lo que no mejora las métricas se revierte.
