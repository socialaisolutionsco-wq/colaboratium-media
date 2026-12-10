# Aprendizajes de @colaboratium

Bitácora diaria: qué se midió, qué se concluyó y qué se cambia en la tanda siguiente. Lo más nuevo va arriba. Antes de producir, leer las tres últimas entradas.

## 2026-12-10 (mañana) · revisión de los reels del 10, 11 y 12 de diciembre

**Reel 94 (sale hoy 20:00): defecto corregido.** Tenía 0,7 s completamente en negro en el segundo 12: la cámara de la toma del carro arrancaba dentro de una casa. Pasó la revisión del 9 de diciembre porque cae entre dos cuadros de la hoja. Se corrigió la cámara por defecto del carro en `ruinas` y `pueblo`, se volvió a renderizar esa toma y el video nuevo es `reels/reel94_tabla_y_dos_barriles_v2.mp4` (el calendario ya apunta ahí). En la cola de Instagram se reemplazó la carga de la mañana por la del video corregido.

**Reel 116 (12 dic, 20:00): rehecho.** Dos fallas que la tanda dejó pasar: la toma del ejército (`plaza` de noche con cámara baja) tenía la mitad de arriba negra, y las tomas del objeto gigante con `amb: 'alba'` tenían un velo lechoso por los rayos de luz. Ahora la plaza es al alba con la cámara más alta y `alba` trae rayos más suaves. Datos del guion comprobados en las fuentes: medio sueldo (Mitre), más de 3.000 caballos y 7.000 mulas, lotería y un peso por carreta (Soria, 2017).

**Reels 114 y 115 (12 dic): bien.** Mundo abierto con el objeto en gigante en la primera toma, sin tomas vacías.

**Control nuevo, obligatorio:** `python3 revisar_imagen.py <n>` mira todos los cuadros del video final y avisa de cuadros en negro, imagen congelada o segundos muy oscuros. Los nueve reels del calendario dan BIEN.

**Para la próxima tanda:** correr ese control en cada reel; en `plaza`, cámara alta o cielo claro; con ambientes claros, mirar si el objeto gigante queda lavado.

## 2026-12-10 (mañana) · por qué no se publicó el 9 de diciembre y cómo quedó resuelto

**Qué pasó.** Las tablas de datos de n8n comparten un tope de 200 MB. La tabla "ElevenLabs - Audios" (voces, música y efectos guardados como texto) lo llenó en la madrugada del 9. Desde ese momento ninguna tabla aceptó filas: la carga de las 7:37 creó el pedido en Instagram pero la cola no pudo guardarlo, y no salió ningún reel. Nadie se enteró hasta la noche, porque la tarea de carga no avisaba.

**Error propio.** Cuando apareció el aviso de tabla llena se dio por hecho que solo afectaba a los audios. El tope es de toda la instancia. Además, borrar las filas viejas (156 de 197) no liberó espacio: n8n siguió midiendo 201 MB hasta que la tabla quedó completamente vacía.

**Qué se cambió (9 dic a la noche, con el visto bueno del dueño de la cuenta):**
- Se vació la tabla de audios entera. n8n volvió a aceptar filas al minuto.
- Flujo nuevo en n8n, "ElevenLabs · Vaciar audios (automático)": cada 3 horas borra las filas de más de 3 horas. Probado a mano antes de publicarlo (deja lo reciente, borra lo viejo).
- La tarea de carga de las 7:37 ahora comprueba el espacio antes de cargar, vacía la tabla si hace falta, reintenta una vez una carga fallida sin duplicar, controla que los reels del día anterior figuren como publicados y manda un WhatsApp solo si algo falló.
- Calendario corrido un día: 103, 98 y 94 al 10; 110, 107 y 109 al 11.

**Comprobado el 10 a las 8:05.** El reel 103 se cargó la noche anterior como prueba real y quedó en la cola. La tarea de las 7:37 cargó los otros dos (98 y 94) sin tocar el 103: tres filas en estado "procesando". La limpieza automática corrió sola: las once voces que generó la tanda de la noche ya no están en la tabla.

**Para mirar mañana.** Que los tres reels del 10 figuren como publicados (lo controla la tarea de carga del 11) y que la tabla de audios siga vaciándose.

## 2026-12-10 · análisis reel por reel (7, 8 y 9 de diciembre) y tanda 114–123

**Lectura** (archivo `metricas/2026-12-10.json`, tomada el 9 de diciembre a las 23:45, hora de Argentina). Mediana de los últimos 20 reels: 233 vistas, 11,0 s vistos, 27 % de retención. Mejores históricos: 12 (8.729 vistas), 13 (6.268), 50 (5.958 con 23 s vistos), las cuasimonedas de 2001 (4.986), 14 (4.021).

**El 9 de diciembre no se publicó nada.** Los reels 103, 98 y 94 no se cargaron porque la tabla de n8n estaba llena; el calendario los pasó al 10 y los del 10 (110, 107 y 109) al 11. Por eso los únicos publicados en los últimos tres días son cuatro reels del formato viejo, todos con más de 24 horas (ninguno parcial), y **todavía no hay ninguna lectura de la voz nueva, la música y el mundo nuevo**. La primera es mañana (parcial) y la completa, el 12.

| Reel | Publicado | Vistas (ayer) | Alcance | Seg. vistos | Ret. | L / C / S / G | Veredicto |
|---|---|---|---|---|---|---|---|
| 69 la mora bajó | 8 dic 10:00 | 151 (132) | 128 | 9,4 | 27 % | 3 / 0 / 0 / 0 | **Falló:** 35 % por debajo de la mediana. Tema de informe bancario sin persona; la toma 0 es una calle de noche con un cartel chico; después, tres tomas de mesa seguidas y el rastreador de pasos tapando el tercio de abajo; en pantalla se lee «Tercero,». **Funcionó:** nada medible; sumó 19 vistas después del primer día. **Distinto:** contarlo desde alguien que refinancia una cuota, con la cuota en gigante y sin lista. |
| 70 antifraude | 7 dic 10:00 | 137 (135) | 123 | 8,6 | 25 % | 1 / 0 / 0 / 0 | **Falló:** el peor de los cuatro. Gancho institucional con fecha («Desde el 1 de diciembre, tu banco está obligado…»), banco genérico en la toma 0 y dos tomas casi negras entre los segundos 7 y 12 (el pasillo de servidores): ahí se va la gente. **Distinto:** el mismo miedo contado desde la víctima (reel 103, sale hoy). |
| 68 bancos prestan menos | 7 dic 15:00 | 183 (181) | 175 | 11,0 | 37 % | 1 / 0 / 0 / 0 | **Funcionó:** la paradoja en la primera frase; es la mejor retención de los cuatro (37 % contra 27 % de mediana). **Falló:** sujeto institucional, una toma casi negra (la bóveda a oscuras) a los 3 segundos y un gráfico a los 7; no salió de los seguidores. **Distinto:** la misma paradoja con un sujeto que todos conozcan. |
| 71 hipotecas | 7 dic 20:00 | 176 (170) | 161 | 8,9 | 29 % | 3 / 0 / 0 / 0 | **Falló:** cifra de entrada; el título repite la voz en dos tomas seguidas («Menos de 24.000 créditos»); un gráfico de barras oscuro en la mitad. **Funcionó:** nada medible. **Distinto:** la casa o la llave en gigante y una persona en la primera frase. |

**Qué se ve en conjunto**

1. Los cuatro quedaron debajo de la mediana (233 vistas) y con cero comentarios, cero compartidos y cero guardados. Confirma lo anotado el 8 y el 9; no hay nada nuevo que revertir porque ningún cambio del formato nuevo tiene todavía una sola lectura.
2. Corrección a lo dicho ayer («después del primer día no crecen»): el 67 (colchón) pasó de 180 a 255 vistas entre el segundo y el tercer día, con un compartido y un guardado. Los reels que alguien guarda o comparte siguen distribuyéndose; los otros se mueren en 24 horas.
3. Hallazgo nuevo, mirando guardados y compartidos de las 53 publicaciones: los reels que salieron de los seguidores son los que la gente guardó (50 Templarios: 34 guardados; 21: 14; 14 y 15: 11; 13: 8). Son historias que se pueden **volver a contar en una frase**. Los cuatro de esta lectura no dejan nada para contar.
4. Otro hallazgo: el cuarto mejor reel de la cuenta (4.986 vistas) es el de las cuasimonedas de 2001: memoria argentina de la plata, algo que el público vivió. Con el aguinaldo (1.350) y los deudores (1.223) son los únicos temas argentinos que pasaron las mil vistas. Hoy van dos historias argentinas conocidas (San Martín y el colectivo); mañana conviene probar tres de memoria vivida (corralito, patacones, hiperinflación, austral).
5. Horario: los reels de noviembre salían a las 9, 14 y 19 (medianas de 942, 352 y 1.272 vistas) y los de diciembre a las 10, 15 y 20 (151, 165 y 203). No se puede separar del cambio de tema (en diciembre fueron noticias), así que no se concluye nada; queda anotado para consultarlo con el dueño de la cuenta. El calendario sigue en 10, 15 y 20.
6. Autocrítica mirando las hojas de cuadros: en tres de los cuatro hay tomas casi negras. En la tanda de hoy apareció el mismo defecto en el mundo `ronda` (un piso oscuro con arcos dorados) y en la `plaza` vista desde arriba; se sacaron antes del render final.

**Cambios en la tanda de hoy (114–123)**

| Falla detectada | Cambio | Hipótesis | Qué se comprueba |
|---|---|---|---|
| Cero guardados y compartidos: nada para volver a contar | Cada gancho es un hecho que se puede repetir en una frase sobre alguien o algo que todos conocen: Papá Noel, Einstein, San Martín, Van Gogh, el colectivo, Julio César, el Quijote, la primera vuelta al mundo, el Gordo de Navidad y Blancanieves | Aparecen guardados y compartidos, y con ellos el alcance fuera de los seguidores | Reels del 12 (114, 115 y 116): al menos dos guardados o compartidos cada uno y más de 270 vistas |
| Tema con fecha rinde (66 aguinaldo) | Navidad: el 114 (Papá Noel) abre el 12 de diciembre a las 10:00; el 122 (Gordo de Navidad) queda listo para salir antes del 22 | Repite el alcance del 66 | Vistas del 114 contra las 1.350 del 66 |
| Memoria argentina rinde (cuasimonedas, aguinaldo) | 116 (San Martín y el medio sueldo) y 118 (el colectivo nació en un café) | Sale de los seguidores | Vistas del 116 contra la mediana |
| Guiones de 92 a 95 palabras: reels de 34 a 40 s, dos al límite | Guiones de 78 a 85 palabras: reels de 32 a 36 s | Sube el porcentaje de retención | Retención contra el 27 % de la mediana |
| Tomas oscuras o medio vacías (68, 70 y 71; `ronda`, `plaza` y `montana` de lejos) | Sin `ronda` en esta tanda; la `plaza` se filma baja, con la gente en primer plano y el pueblo en el horizonte; la `montana` de cerca; una sola toma de `mesa` por reel como máximo | No hay caída a mitad del reel | Segundos vistos contra 11,0 |
| Los objetos gigantes se repetían | Diez objetos nuevos, uno por historia (ver «Motor») y dos ambientes nuevos (`mar`, `sepia`); ningún reel repite ambiente | La portada cuenta la historia sin leer el título | Mirar la grilla del perfil |
| Cero comentarios | Se mantiene la pregunta que se contesta con la experiencia propia («¿ayudaste a alguien sin que se enterara?») | Aparecen comentarios | Al menos un comentario por reel |

**Se mantiene sin lectura todavía** (no se revierte): gancho con persona conocida, primera toma con el detalle en gigante, tomas de menos de 5,5 s, voz `eleven_v4` con énfasis, música y efectos.

**Motor (subido hoy)**

- Objetos gigantes nuevos en `coloso`: `bolsa` (tres bolsas de arpillera rebosantes de monedas), `medalla` (colgada de su cinta; `texto`, `simbolo`, `cinta`), `mitad` (moneda partida al medio), `girasol`, `auto` (taxi colectivo de 1928 con cartel `texto`), `laurel` (corona de oro sobre un pedestal), `molino` (de viento, con aspas que giran), `globo` (terráqueo antiguo con la ruta marcada), `bombo` (bolillero de lotería; `texto` de la bolilla) y `rollo` (carrete de película con la cinta desenrollada). Muestras: `node motor/render.mjs 5 --prueba` y `6 --prueba`.
- Ambientes nuevos: `mar` (turquesa de día) y `sepia` (foto vieja).
- Corregido en la prueba: el corte de la media moneda quemaba en blanco (material más opaco); las ventanas y los faros del auto encandilaban (menos emisión); la bolilla no mostraba el número entero (textura más ancha); el carrete quedaba chico y oscuro de noche (metal más claro, cámara más cerca); el mar del globo era gris (más azul); la vista aérea del pueblo de noche era media pantalla negra en el 114 (se cambió por la calle y el templo); la montaña de dólares dejaba la mitad de abajo vacía (cámara de cerca); la plaza de 18 personas se quemaba con las luces encima (luces más lejos).
- `verificar_voz.py` compara el sonido y no la ortografía (h muda, b/v, s/z/c, ll/y): Whisper escribe «Teo» por «Theo» o «Andalusía» por «Andalucía» y eso daba falsos REVISAR con nombres propios. Una palabra salteada o cambiada sigue contando.
- `extraer_v2.py` acepta `n=v` para elegir una versión de la voz (por ejemplo `117=4`).

**Fuentes de la tanda (leídas el 9 y 10 de diciembre)**

- 114 Papá Noel: National Geographic Latinoamérica, «¿Quién fue San Nicolás y por qué inspiró la creación de Papá Noel?» (7 dic 2023, actualizado 15 dic 2025) y Billiken (14 dic 2025). Obispo de Myra, actual Turquía, siglo IV; «según la historia», un comerciante en bancarrota sin dote para sus hijas; tres bolsas de monedas de oro por la chimenea, que cayeron en las medias puestas a secar; lo hizo de manera anónima; los holandeses lo llamaron Sinterklaas. Billiken dice «por la ventana» y siglo III: se usó la versión de National Geographic.
- 115 Einstein: History.com, «9 Things You May Not Know About Albert Einstein» (actualizado 28 may 2025) y National Geographic, «Facts about Albert Einstein» (actualizado 10 sep 2025). Divorcio en 1919; prometió la plata de un Nobel que todavía no había ganado; la entregó al recibirlo en 1922; 32.250 dólares, más de diez veces el sueldo anual de un profesor promedio.
- 116 San Martín: Los Andes, «San Martín y la minería» (31 may 2025): redujo todos los sueldos, incluido el suyo, a la mitad. Diego A. Soria, «La organización del Ejército de los Andes», Investigaciones y Ensayos 64 (Academia Nacional de la Historia, 2017): contribución extraordinaria de guerra, préstamos voluntarios y forzosos, lotería provincial, un peso por carreta, las damas mendocinas cosiendo la ropa de la tropa, «más de 3000 caballos, siete mil mulas» (nota de San Martín del 21 oct 1816).
- 117 Van Gogh: The Art Newspaper, «Why did Van Gogh fail to sell his work?» (3 jun 2022) y Artnet News. Casi mil cuadros; mensualidad de Theo; El viñedo rojo, comprado por la pintora belga Anna Boch en Bruselas en 1890 por 400 francos, lo que Theo le mandaba en dos meses; «se suele decir» que fue el único (hubo alguno más); murió en julio de 1890 a los 37.
- 118 colectivo: La Nación, «Día del Colectivero: cómo fue el primer viaje» (24 sep 2022) e Infobae (24 sep 2023). 24 de septiembre de 1928; taxistas sin trabajo reunidos en un café; Primera Junta–Lacarra por 20 centavos, 10 hasta Flores; hasta cinco pasajeros; se pagaba al bajar; la línea llegó a 40 coches.
- 119 Julio César: Britannica, «The Time Julius Caesar Was Captured by Pirates», Livius.org (Plutarco, Vida de César, cap. 2) y History.com (16 jun 2025). 25 años; pidieron 20 talentos y él dijo 50; sus acompañantes juntaron la plata en las ciudades; 38 días; armó una flota en Mileto, los capturó y recuperó el rescate. El guion dice «castigarlos» y no cuenta la crucifixión.
- 120 Cervantes: Biblioteca Virtual Miguel de Cervantes (biografía de Jean Canavaggio), La Nación «Cervantes: el recluso» (1 jul 2001) y Euronews (21 ago 2025). Cobraba impuestos atrasados en Andalucía; depositó lo recaudado en la casa del negociante Simón Freire, que quebró; un juez lo mandó a la Cárcel Real de Sevilla varios meses; el prólogo dice que el libro se engendró en una cárcel; publicado en 1605. Ninguna fuente leída da el año de la prisión: no se dice.
- 121 Magallanes y Elcano: Wikipedia en inglés, «Victoria (ship)» y Fundación Elkano en Google Arts & Culture. Cinco naves y unos 260 hombres en 1519; Magallanes murió en Mactán en 1521; la Victoria volvió en septiembre de 1522 con 18 sobrevivientes al mando de Elcano; su carga de especias valía más que toda la flota original. No se pudo verificar hoy cuánto clavo traía: el guion dice «especias».
- 122 Gordo de Navidad: The Diplomat in Spain (22 dic 2024), El Debate (7 oct 2025) y Público (16 dic 2021). Aprobada por las Cortes de Cádiz el 23 de noviembre de 1811 a propuesta de Ciriaco González Carvajal, para financiar la guerra contra Napoleón sin subir impuestos; primer sorteo de diciembre el 18 de diciembre de 1812; billete de 40 reales; número 03604; hoy los décimos se comparten entre familiares y amigos.
- 123 Blancanieves: CinemaBlend, «The Story Behind 'Disney's Folly'» (15 oct 2023) y Wikipedia en inglés, «Joseph Rosenberg». Estimada en 250.000 dólares, costó cerca de 1,5 millones; la prensa la llamó «Disney's Folly»; Walt y Roy hipotecaron sus casas; le mostró el corte sin terminar al banquero Joseph Rosenberg, que miró en silencio y dijo que iba a ganar «a hatful of money»; aprobó el préstamo. En pantalla no aparece ningún personaje ni logo: el objeto es un carrete de película.
- Descartados por no poder verificarlos hoy: las joyas de las damas mendocinas y el costo total del Ejército de los Andes; el monto del acuerdo de Einstein en coronas y qué hizo Mileva con la plata; el año de la prisión de Cervantes; las toneladas de clavo de la Victoria; el estreno y la recaudación de Blancanieves; el interés del préstamo de Washington (tema que quedó afuera, junto con Dostoievski).

**Calendario:** 12 de diciembre: 114 (Papá Noel) a las 10:00, 115 (Einstein) a las 15:00 y 116 (San Martín) a las 20:00. El 114 va primero porque depende de la fecha; los otros dos son los ganchos más conocidos, uno del mundo y uno argentino. Música: `historia`, `intriga` y `epica`.

**A comprobar mañana:** los tres del 10 (103, 98 y 94) como parciales: primera lectura del formato nuevo. **El 12:** los del 11 (110, 107 y 109). **El 13 y el 14:** los del 12 (114, 115 y 116) contra la tabla de arriba.

**Revisión de los diez reels terminados** (hoja de 18 cuadros, duración, volumen y voz sobre la mezcla final):

| Reel | Duración | Volumen | Voz final | Corregido en la revisión |
|---|---|---|---|---|
| 114 Papá Noel | 33,3 s | −15,4 LUFS, pico −1,5 | BIEN 99 % | Las bolsas parecían ollas: se les puso cinta y moño rojos y se volvieron a renderizar las cinco tomas donde aparecen |
| 115 Einstein | 34,3 s | −15,0, pico −1,5 | BIEN 99 % | La montaña de dólares dejaba media pantalla vacía (cámara de cerca); la medalla de canto se cambió por una toma desde arriba |
| 116 San Martín | 32,2 s | −14,8, pico −1,5 | BIEN 100 % | La tropa vista de lejos era media pantalla negra (cámara baja); la ronda oscura se cambió por el vale de empréstito gigante |
| 117 Van Gogh | 31,9 s | −15,2, pico −1,5 | BIEN 94 % | Sin cambios |
| 118 colectivo | 33,1 s | −14,7, pico −1,5 | BIEN 97 % | Ventanas y faros quemados; ronda oscura reemplazada por el auto visto de costado |
| 119 Julio César | 35,5 s | −14,8, pico −1,5 | BIEN 99 % | Ronda y plaza oscuras reemplazadas (moneda de cincuenta talentos, tropa con cámara baja) |
| 120 Quijote | 32,1 s | −14,6, pico −1,5 | BIEN 100 % | Sin cambios |
| 121 vuelta al mundo | 35,8 s | −15,1, pico −1,5 | BIEN 93 % | Los 18 sobrevivientes quedaban chicos sobre un piso vacío y el cartel «Especias» se quemaba con el sol: se volvieron a renderizar esas dos tomas |
| 122 Gordo de Navidad | 36,2 s | −15,0, pico −1,5 | BIEN 98 % | Dos tomas pasaban de 5,5 s (se partieron) y la toma de ruinas era una mancha roja (se cambió por la calle de Cádiz). Al volver a renderizar, el motor reusó las tomas viejas porque había cambiado la cantidad de tomas: se borraron y se rehízo entero (anotado en `LEEME.md`) |
| 123 Blancanieves | 35,6 s | −15,2, pico −1,4 | BIEN 99 % | Carrete chico y oscuro (metal más claro, cámara más cerca); montaña de cerca; sin destello en la toma de costado |

**Problemas del proceso:** la herramienta para pedir el repositorio no estaba en la sesión; el repositorio ya estaba clonado y con permiso de escritura. ElevenLabs acepta tres pedidos de voz a la vez: al mandar siete juntos, cuatro volvieron con error 429 (sin audio); se repitieron de a dos y salieron bien. Regla: no más de dos voces a la vez. La voz del 117 dio REVISAR dos veces (93 %) solo por la ortografía de «Van Gogh» y «Theo»; con la comparación por sonido las dos tomas dan 96 % y se usó la primera (v4), que no tiene ningún otro desvío.

## 2026-12-09 (madrugada) · pedidos del dueño de la cuenta: voz, música, partículas, efectos y mundos

**Qué dijo:** la voz suena robotizada y tiene que ser más humana, con entonación en las frases clave; quiere música y efectos de sonido; las partículas y los efectos de video tienen que mejorar muchísimo; el mundo es precario, le faltan detalles y contenido. Y como regla general: ser autoexigente con el resultado, revisar antes de subir y ser autocrítico.

**Voz.** Se probaron cinco variantes con el mismo texto y se midieron (transcripción local y variación de tono). La voz vieja (multilingual v2, speed 1.1): ±2,3 semitonos y 4,2 palabras por segundo, o sea plana y apurada. `eleven_v4` con énfasis: ±3,6 a 4,2 semitonos y 3 a 3,4 palabras por segundo. `eleven_v3` hizo pausas de más y se comió una palabra; bajar la estabilidad de v2 casi no cambió nada. El dueño escuchó tres muestras y eligió la de `eleven_v4` con énfasis para todos los videos.

**Sonido.** Música instrumental y efectos generados con ElevenLabs (no por código). Cinco pistas y nueve efectos en `musica/` y `sfx/`. La música baja sola cuando habla la voz.

**Imagen.** Acabado de imagen en todas las tomas (rayos de luz, destello, gradación, grano, golpe de zoom en los cortes), partículas con tamaño y brillo propios y desenfoque cerca de la cámara, y el coloso dentro de un mundo con lago espejo, senderos, faroles, gente, árboles, ciudad, nubes y pájaros. `ronda` y `plaza` también tienen ciudad y luces alrededor.

**Autocrítica de esta madrugada (lo que se probó y se descartó):**
- Pasto hecho con conos: en primer plano se veían como púas negras. Fuera.
- Un espejo de agua angosto solo hacia la cámara de apertura: las cámaras bajas quedaban mirando un piso vacío. Se cambió por un lago alrededor de toda la plaza.
- Luz derramada sobre el suelo: dejaba una losa clara sin detalle. Fuera.
- Ciudad moderna detrás de una ronda de 1906 o de 1995 en Bernal: se agregó `fondo: 'pueblo'` y se usó en las historias antiguas.

**Problema encontrado:** la tabla de n8n "ElevenLabs - Audios" llegó al límite de 200 MB y no acepta audios nuevos. Las voces se leen ahora de la ejecución del flujo (nodo "Pasar a texto"), que no depende de la tabla. Con el OK del dueño se borraron las filas viejas (id menor a 197: voces de los reels hasta el 93 y pruebas), pero n8n sigue informando la tabla llena: el espacio no se recupera hasta que se compacte la base o se suba el límite en el servidor. No bloquea la producción.

**Reels rehechos con todo lo nuevo:** 103, 98 y 94 (9 de diciembre) y 110, 107 y 109 (10 de diciembre). Cada uno revisado con hoja de cuadros, volumen (−15 LUFS, pico −1,5 dB) y transcripción del audio final contra el guion (96 a 100 %). Correcciones hechas en la revisión: candado quemado en el 103 (se bajó la luz de relleno y el brillo del material) y zapallo y vale sobreexpuestos en el 98 (se volvieron a renderizar esas tomas).

**Qué se comprueba:** segundos vistos y vistas de los reels del 9 y del 10 de diciembre (los primeros con voz nueva, música y mundo nuevo) contra la mediana de 10 s y 170 vistas de los reels 64–73. Además, si llegan comentarios sobre la voz o la música.

## 2026-12-09 · análisis reel por reel (6, 7 y 8 de diciembre) y tanda 104–113

**Lectura** (archivo `metricas/2026-12-09.json`, tomada el 8 de diciembre a las 23:45, hora de Argentina). Mediana de los últimos 20 reels: 207 vistas, 11,0 s vistos, 27 % de retención. Mejores históricos: 12 (8.727 vistas), 13 (6.267), 50 (5.957 con 23 s vistos), 14 (4.020). El 8 de diciembre salió un solo reel (el 69); los tres del 9 (103, 98 y 94) todavía no estaban publicados.

| Reel | Publicado | Vistas | Alcance | Seg. vistos | Ret. | L / C / S / G | Veredicto |
|---|---|---|---|---|---|---|---|
| 69 la mora bajó (parcial, 14 h) | 8 dic 10:00 | 132 | 117 | 8,9 | 26 % | 3 / 0 / 0 / 0 | **Falló:** tema de informe bancario ("la mora de las familias"), sin persona; la primera toma es una calle con un cartel chico al fondo y el título repite la voz; después, tres tomas seguidas de mesa. **Funcionó:** nada medible; el remate ("refinanciar no es pagar") llega cuando ya se fueron. **Distinto:** contarlo desde alguien que refinancia una cuota, con la cuota en gigante. Se vuelve a mirar mañana. |
| 70 antifraude | 7 dic 10:00 | 135 | 122 | 8,7 | 26 % | 1 / 0 / 0 / 0 | Con más de 24 h quedó igual que ayer (133). **Falló:** gancho institucional ("tu banco está obligado") con fecha de entrada y banco genérico en la toma 0. **Distinto:** el reel 103 (seis números) cuenta el mismo miedo desde la víctima; se compara el 10. |
| 68 bancos prestan menos | 7 dic 15:00 | 181 | 174 | 11,0 | 37 % | 1 / 0 / 0 / 0 | Igual que ayer (181). **Funcionó:** la paradoja en la primera frase retuvo 37 %, lo mejor del día. **Falló:** sujeto institucional y una toma de gráfico a los 7 s; no salió de los seguidores. **Distinto:** la misma paradoja con un sujeto conocido por todos. |
| 71 hipotecas | 7 dic 20:00 | 170 | 158 | 9,1 | 30 % | 3 / 0 / 0 / 0 | Subió de 135 a 170 al completar el día. **Falló:** cifra y "En diez meses" de entrada; el barrio de la toma 0 no tiene un objeto que cuente la historia. **Distinto:** la llave o la casa en gigante y una persona en la primera frase. |
| 66 aguinaldo | 6 dic 10:00 | 1.343 | 1.200 | 10,6 | 31 % | 28 / 0 / 2 / 2 | Sin cambios. **Funcionó:** tema de bolsillo con fecha y con una palabra que todos conocen (aguinaldo). **Falló:** adentro es una lista de porcentajes. Hoy se hace otro reel de aguinaldo (110), contado como historia. |
| 65 bitcoin | 6 dic 15:00 | 164 | 141 | 5,0 | 14 % | 0 / 0 / 0 / 0 | Sin cambios: el peor. Cifra suelta, mercados, torre con pantalla. Tipo de tema descartado. |
| 67 colchón | 6 dic 20:00 | 180 | 154 | 14,3 | 41 % | 1 / 0 / 0 / 1 | Sin cambios. Lo visual retuvo; el gancho con cifra no salió de los seguidores. Ya se rehízo como 102 (pendiente). |

**Qué se ve en conjunto**

1. Todavía no hay lectura del formato nuevo: los siete son del formato viejo. Los cambios anotados el 7 y el 8 recién salen al aire el 9 (103, 98 y 94). No se revierte nada. Primera lectura real: mañana (parcial) y el 11.
2. Los parciales de ayer se confirmaron: después del primer día no crecen (70: 133 → 135; 68: 181 → 181; 71: 135 → 170 al completar sus primeras 24 h).
3. Hallazgo nuevo, repasando las 60 publicaciones: "historia con persona y lugar" no alcanza. Las historias que pasaron las 1.000 vistas arrancan con algo que la gente ya conoce y le pegan la vuelta de plata en la misma frase: la clave del cajero (20: 1.189), la Estatua de la Libertad (19: 1.202), el inventor del ajedrez (31: 1.488), el Imperio Romano (54: 1.281), el Parlamento inglés (55: 1.161), los Templarios (50: 5.957). Las historias con protagonista desconocido quedaron en el piso aunque eran historias: "dos hermanos empezaron a anotar en fichas" (18: 143), "el primer billete no nació en Europa" (17: 218), "los primeros préstamos fueron en granos" (43: 301).
4. Los que más retienen plantean en la primera frase algo que solo se entiende al final: 48 "imaginate que mañana cierran todos los bancos" (27,7 s; 53 %), 31 ajedrez (24,4 s; 52 %), 50 Templarios (23 s; 44 %).
5. Cero comentarios en los siete, otra vez.
6. Revisando la tanda de ayer: los reels 95, 96, 97, 99, 100 y 101 (pendientes) todavía muestran la ciudad de hoy en historias antiguas. Antes de programar cualquiera de ellos hay que rehacer esas tomas con el mundo `pueblo`.

**Cambios en la tanda de hoy (104–113)**

| Falla detectada | Cambio | Hipótesis | Qué se comprueba |
|---|---|---|---|
| Historias con protagonista desconocido no salen de los seguidores | El gancho se apoya en alguien o algo que todos conocen (Gutenberg, Mozart, Colón, Belgrano, Dickens, la Torre Eiffel, el aguinaldo, Newton, Rembrandt, el primer préstamo argentino) y la vuelta de plata va en la misma frase | El reel sale de la audiencia propia | Vistas de los reels del 10 (110, 107 y 109) contra los del 9 (Giannini y el garaje de Bernal, menos conocidos): más de 270 y al menos uno arriba de 1.000 |
| Ciudad de hoy en historias antiguas | Mundo nuevo `pueblo`: ciudad de época entera, con techos a dos aguas, chimeneas y faroles, en cualquier ambiente; con edificio de columnas al fondo (tribunal, ministerio, hotel, cárcel) o carro | La imagen no contradice a la voz y no se cae la retención en el segundo segmento | Retención de los reels del 10 contra el 30 % de la mediana |
| Los objetos gigantes se repetían (moneda, billete, candado) | Ocho objetos nuevos, uno por historia: libro, sobre lacrado, sobre de sueldo, carabela, campana, pote de betún, torre de hierro, manzana y cuadro. Ambiente nuevo `celeste`; partículas nuevas `notas` y papelitos con paleta propia | La portada cuenta la historia sin leer el título y los reels se distinguen en la grilla | Mirar la grilla del perfil el 11 |
| Tema con fecha rinde (66) | El 110 (de dónde sale el aguinaldo) va primero en el calendario, antes del 18 de diciembre | Repite el alcance del 66 | Vistas del 110 contra las 1.343 del 66 |
| Cero comentarios | Se mantiene la pregunta que se contesta con la experiencia propia ("¿callaste una estafa por vergüenza?") | Aparecen comentarios | Al menos un comentario por reel |
| Tomas largas | Se mantiene: ninguna toma pasa de 5,5 s (10 a 12 tomas por reel) | Menos caída en la mitad | Retención |

**Reel rehecho:** ninguno. Los siete fallaron por el tema, no por el gancho; el único con tema bueno y gancho flojo (67) ya se rehízo ayer como 102.

**Motor (subido hoy)**

- Objetos gigantes nuevos en `coloso`: `libro`, `sobre` (lacrado, o `estilo: 'sueldo'` con billetes que asoman), `carabela` (sobre un espejo de agua), `campana` (con cartel), `frasco` (pote con etiqueta), `torre`, `manzana` y `marco` (cuadro con cartel de remate).
- Ambiente `celeste`. Partículas `notas` (notas musicales que suben) y `pal` para cambiar la paleta de los papeles (celeste y blanco en el reel de Belgrano).
- Mundo `pueblo` (es `ruinas` con `intacta: true`): la ciudad de época sin incendio. Cámaras `PS` (calle) y `PB` (edificio del fondo) en `reels.js`.
- Muestras: `node motor/render.mjs 3 --prueba` y `4 --prueba`.
- Corregido en la prueba: el ambiente celeste lavaba el objeto (cielo y sol más oscuros); el cuadro salía gris con luz azul (dorado propio); brillo quemado de la moneda vista desde arriba en el 113 (se cambió la cámara); el gráfico de doce barras del 110 no se entendía (se reemplazó por la alcancía con "1/12").

**Fuentes de la tanda (leídas el 8 y 9 de diciembre)**

- 104 Gutenberg: Britannica «Johann Fust» y Wikipedia en inglés «Johann Fust». 800 florines en 1450 y otros 800 hacia 1452; juicio en 1455 por 2.026; el tribunal falló a favor de Fust, que se quedó con el taller y abrió su imprenta con Peter Schöffer.
- 105 Mozart: Wikipedia en inglés «Michael von Puchberg» y WOSU Classical 101 (21 feb 2014). Comerciante de telas de Viena; 21 cartas pidiendo préstamos desde junio de 1788; préstamos de 30 a 300 florines, unos 1.400 en total; la viuda, Constanze, terminó de pagar años después de 1791.
- 106 Colón: El Español (7 ene 2025) y Wikipedia en inglés «Luis de Santángel». Costo de unos dos millones de maravedís; Santángel (escribano de ración) y Francisco Pinelo entregaron 1,15 millones; sin interés; la Corona avalaba; los reyes devolvieron la plata; lo de las joyas viene de Hernando Colón y los historiadores lo consideran una leyenda.
- 107 Belgrano: Infobae/EFE, 6 jul 2004, «Después de 191 años, abren una escuela donada por Belgrano»; La Gaceta (13 oct 2018). 40.000 pesos fuertes en 1813; cuatro escuelas en Tarija, Jujuy, Tucumán y Santiago del Estero; Tarija 1974; Tucumán 1998; Jujuy, 5 de julio de 2004. Canal 26 (16 jun 2026) da 1904–1906 sin fuente: no se usó.
- 108 Dickens: Wikipedia en inglés «John Dickens» y The Victorian Web «Debtors' prisons». Preso en Marshalsea el 20 de febrero de 1824 por deberle 40 libras y 10 chelines a un panadero; Charles, de doce años, a la fábrica de betún; libre a los tres meses por una herencia de su madre.
- 109 Torre Eiffel: Wikipedia en inglés «Victor Lustig» y sitio oficial de la Torre Eiffel, «Who sold the Eiffel Tower?». 1925; se presentó como subdirector del Ministerio de Correos y Telégrafos; chatarreros en un hotel caro; André Poisson pagó y no denunció por vergüenza; segundo intento; 7.300 toneladas de hierro.
- 110 aguinaldo: texto oficial del Decreto-Ley 33.302/1945 (argentina.gob.ar), Infobae (5 dic 2024) y Canal 26 (3 dic 2025). Decreto del 20 de diciembre de 1945, doceava parte de lo ganado en el año; Aguinaldo del Centenario en 1910; ley de Jujuy para empleados públicos en 1924; dos pagos desde 1968 (ley 17.620).
- 111 Newton: Smithsonian Magazine y Universidad de Oxford, «Newton and the South Sea Bubble». 1720; ganó 7.000 libras, volvió a entrar más caro y perdió 20.000 según la versión más repetida; Oxford dice que la evidencia no es concluyente (por eso el guion lo aclara).
- 112 Rembrandt: Universidad de Leiden (nov 2021), Britannica e History Hit. Casa comprada en 1639 por 13.000 florines y nunca terminada de pagar; préstamos de apuro en 1653; cesión de bienes en 1656; remate de la colección y venta de la casa; casa alquilada más chica; hoy es museo.
- 113 primer préstamo: La Nación, «Cómo empezó la deuda externa», y Los Andes (29 oct 2022). 1824, casa Baring, un millón de libras; quedaron 560.000, en su mayor parte en letras de cambio; puerto, tres pueblos y agua corriente que no se hicieron; cancelado en 1904 después de pagar ocho veces lo recibido. Página/12 da otra fecha de cancelación (1947): se usó la de La Nación.
- Descartados por no poder verificarlos hoy: el sueldo de Dickens en la fábrica y que pegaba etiquetas, el nombre del hotel de Lustig y lo que pagó Poisson, el cierre patronal de enero de 1946, la frase atribuida a Newton sobre "la locura de la gente", los préstamos de amigos a Rembrandt y el vencimiento del aguinaldo el 18 de diciembre (no se dice en el reel).

**Calendario:** 10 de diciembre: 110 (aguinaldo) a las 10:00, 107 (Belgrano) a las 15:00 y 109 (Torre Eiffel) a las 20:00. El 110 va primero porque depende de la fecha; los otros dos son los ganchos más conocidos para el público argentino y en general. Los otros siete (104, 105, 106, 108, 111, 112 y 113) quedaron en `reels/pendientes.json`, revisados cuadro por cuadro.

**A comprobar mañana:** el 69 con más de 24 h y los tres del 9 (103, 98 y 94) como parciales: es la primera lectura del formato nuevo. **El 11 de diciembre:** los tres del 10 (110, 107 y 109) contra la tabla de arriba. Un cambio que no mejore en dos lecturas seguidas se revierte.

**Problemas del proceso:** la herramienta para pedir el repositorio no estaba en la sesión; el repositorio ya estaba clonado y con permiso de escritura, así que se siguió. La voz salió bien en los diez pedidos, de a dos. La voz del 105 y la del 109 salieron lentas (38,5 s): esos dos reels duran 39,9 s, al límite; con guiones de más de 90 palabras conviene no pasar de dos años dichos en letras.

## 2026-12-08 (tarde) · revisión de los 3 reels del 9 de diciembre

- 103 (seis números) y 98 (garaje de Bernal): revisados cuadro por cuadro, sin cambios.
- 94 (tabla y dos barriles): la historia es de 1906 y cuatro tomas mostraban una ciudad de hoy (torres con ventanas encendidas y autos con faros), justo cuando la voz dice que un terremoto y un incendio habían destruido la ciudad y que la plata salió en un carro de basura. Se rehicieron esas cuatro tomas con el mundo nuevo `ruinas` (casas bajas de ladrillo, fuego, humo, carro con caballo, banco cerrado al fondo). La voz, los subtítulos y la portada son los mismos.
- Regla nueva: nada moderno en historias antiguas (ver `LEEME.md`, "Época"). En la revisión del paso 11 se mira toma por toma si la imagen corresponde a la época y a lo que dice la voz en ese momento.

## 2026-12-08 · análisis reel por reel (5, 6 y 7 de diciembre) y tanda 94–103

**Lectura** (archivo `metricas/2026-12-08.json`, tomada el 7 de diciembre a las 23:45, hora de Argentina). Mediana de los últimos 20 reels: 270 vistas, 11,2 s vistos, 30 % de retención. Mejores históricos: 12 (8.727 vistas), 13 (6.267), 50 (5.957 con 23 s vistos), 14 (4.020).

| Reel | Publicado | Vistas | Alcance | Seg. vistos | Ret. | L / C / S / G | Veredicto |
|---|---|---|---|---|---|---|---|
| 73 doce bancos | 5 dic 10:00 | 149 | 124 | 17,7 | 47 % | 1 / 0 / 1 / 1 | **Funcionó:** primera toma en mundo abierto (yacimiento) y un remate que cierra el sentido; la mejor retención de los nueve. **Falló:** tema corporativo (préstamo sindicado de YPF) y gancho que empieza con "Esta semana" y una cifra: no salió de los seguidores. **Distinto:** abrir con las personas ("doce bancos juntaron lo que ninguno quiso prestar solo"). |
| 72 riesgo país | 5 dic 15:00 | 163 | 137 | 8,4 | 24 % | 0 / 0 / 0 / 1 | **Falló todo lo de arriba:** tema de mercados, gancho abstracto ("un número se movió 61 puntos"), tres segundos casi quietos sobre una torre con pantalla y un segmento de 6 s con gráfico. **Distinto:** no hacerlo, o contarlo desde lo que paga de más una persona por pedir prestado. |
| 64 IA y pizzas | 5 dic 20:00 | 202 | 175 | 10,9 | 34 % | 2 / 0 / 0 / 0 | **Funcionó:** gancho con escena concreta (una IA pidió nueve pizzas): el mejor alcance de los de este grupo. **Falló:** la primera toma era una ciudad genérica (ni pizza ni máquina), el desarrollo era una lista de tres pasos y hubo una toma de 8,4 s con el teléfono en manos. **Distinto:** la pizza en gigante en la toma 0 y cortar la toma larga. |
| 66 aguinaldo | 6 dic 10:00 | 1.342 | 1.200 | 10,6 | 31 % | 28 / 0 / 2 / 2 | **Funcionó:** tema de bolsillo con fecha y "uno de cada cuatro argentinos": único que salió de los seguidores. **Falló:** la retención es la normal (31 %): adentro es una lista de porcentajes. **Lección:** el tema da el alcance; la retención hay que ganarla con relato. |
| 65 bitcoin | 6 dic 15:00 | 160 | 140 | 5,0 | 14 % | 0 / 0 / 0 / 0 | **El peor:** cifra suelta de entrada ("se esfumaron 350.000 millones"), tema de mercados, torre con pantalla. Se pierde a la gente en 5 s. **Distinto:** descartar este tipo de tema. |
| 67 colchón | 6 dic 20:00 | 179 | 154 | 14,2 | 41 % | 1 / 0 / 0 / 1 | **Funcionó:** lo visual (montaña de dólares en mundo abierto) retuvo 41 %. **Falló:** el gancho arranca con la cifra y no con una escena; no salió de los seguidores. **Se rehace hoy** como reel 102, con otra primera frase y otra primera toma. |
| 70 antifraude (parcial, 14 h) | 7 dic 10:00 | 133 | 120 | 8,8 | 26 % | 1 / 0 / 0 / 0 | Ayer, con 3 h, tenía 87 vistas y 4,5 s. **Falló:** gancho institucional ("tu banco está obligado a vigilar") y primera toma con un banco genérico. Se vuelve a mirar mañana. |
| 68 bancos prestan menos (parcial, 9 h) | 7 dic 15:00 | 181 | 173 | 11,0 | 37 % | 1 / 0 / 0 / 0 | Paradoja clara en la primera frase, pero sujeto institucional ("los bancos argentinos"). Se vuelve a mirar mañana. |
| 71 hipotecas (parcial, 4 h) | 7 dic 20:00 | 135 | 121 | 8,6 | 28 % | 1 / 0 / 0 / 0 | Gancho con cifra y "En diez meses"; barrio de casas en la toma 0 (mundo abierto) pero sin un objeto que cuente la historia. Se vuelve a mirar mañana. |

**Qué se ve en conjunto**

1. Los nueve son del formato viejo (rastreador, "Primero, Segundo, Tercero", música). Los cambios anotados ayer todavía no salieron al aire: no hay lectura de ellos y no se revierte nada. El 8 de diciembre sale el 69, también del formato viejo. La primera comprobación real es sobre los reels del 9 de diciembre.
2. Las vistas no crecen después del primer día (73, 64, 66, 65 y 67 quedaron iguales entre ayer y hoy). Cada reel se juega todo en sus primeras horas, y el alcance es casi igual a las vistas: salvo el 66, solo los vio la audiencia propia (120 a 200 personas).
3. Cero comentarios en los nueve y tres compartidos en total: las preguntas finales eran retóricas, no se podían contestar.
4. Los mundos abiertos retienen más (73: 47 %; 67: 41 %) que la torre con pantalla (65: 14 %; 72: 24 %). Coincide con la indicación del dueño de la cuenta.
5. En los nueve, los cuadros de 0,4 s, 1,6 s y 3,2 s son casi iguales, con un título que repite lo que dice la voz y tapa la escena, y el video arranca con un fundido desde negro.
6. Horario: mediana de vistas 149 a las 10:00, 163 a las 15:00 y 179 a las 20:00, pero con temas distintos en cada franja. No alcanza para decidir: se mantienen los tres horarios.

**Cambios en la tanda de hoy (94–103)**

| Falla detectada | Cambio | Hipótesis | Qué se comprueba |
|---|---|---|---|
| Gancho con fecha o cifra suelta | La primera frase arranca con una persona o una escena y su verbo; sin "Esta semana" ni número de entrada | Más gente pasa los 3 s | Segundos vistos por encima de 11,2 (mediana de los últimos 20) |
| Guion de informe (tres datos) | Relato con vuelta: qué quería, qué pasó, cómo terminó; el dato que completa el sentido va al final | Sube la retención | Retención por encima de 30 % |
| Cero comentarios | La pregunta final se contesta con la experiencia propia ("¿llegaste a tener una libreta de ahorro?") | Aparecen comentarios | Al menos un comentario por reel |
| 8 de 9 temas de mercados o instituciones | 8 de 10 son historias con persona y lugar; 2 son de bolsillo contadas como escena | Vuelven a salir de la audiencia propia | Vistas por encima de 270 y al menos un reel por encima de 1.000 |
| Toma 0 genérica, quieta y con fundido | Toma 0 con el objeto de la historia en gigante, cámara que avanza rápido en el primer segundo, sin fundido desde negro | El primer cuadro ya cuenta la historia | Segundos vistos de los reels del 9 contra los 10 s de los reels 64–73 |
| Título que repite la voz y tapa la escena | Título corto de dos líneas, debajo del objeto, desde los 0,15 s | Se entiende sin sonido y no tapa | Mirar la portada y el primer segundo de cada reel publicado |
| Tomas de 6 a 8 s | Ninguna toma dura más de 5,5 s: los segmentos largos se parten en dos tomas (9 a 12 tomas por reel) | Menos caída en la mitad | Retención |
| Todos los reels se veían iguales | Cada reel tiene su objeto, su ambiente y sus partículas (ceniza, nieve, hojas, lluvia, estampillas, papeles, billetes, luciérnagas, brasas, polvo) | Se distinguen en la grilla | Mirar la grilla del perfil el 10 |

**Motor (subido hoy)**

- Objetos gigantes nuevos en `coloso`: `barriles` (tabla sobre dos barriles), `tarjeta` (de cartón o moderna), `cupon` (estampilla o vale), `zapallo`, `anillo`, `libreta` y `colchon`. La moneda acepta `simbolo` y `tinte`; el billete, `estilo: 'antiguo'`.
- Ambientes nuevos: `incendio`, `alba`, `azul`, `verde`, `violeta` y `niebla`.
- Partículas nuevas: `ceniza`, `luciernagas`, `lluvia`, `hojas`, `papeles` y `estampillas`. Ahora todas las tomas de todos los mundos llevan una capa de partículas (`part` en el reel o en la toma).
- Arreglos: el signo de la moneda gigante salía girado 90° (se ve en la muestra del 7); la niebla lavaba los objetos anchos; dos pantallas distintas del teléfono gigante compartían mundo; brillo quemado de los autos frente al banco (`autos: false`); duración mínima de 30,4 s.

**Reel rehecho:** el 67 (colchón) vuelve como 102 con "Imaginate un colchón del tamaño de un edificio" y un colchón gigante en la toma 0. El dato se actualizó: 221.000 millones de dólares al segundo trimestre de 2026 (el 67 decía 268.000 millones, que incluía los depósitos en bancos del país).

**Fuentes de la tanda (leídas el 7 y 8 de diciembre)**

- 94 tabla y dos barriles: Wikipedia en inglés «Amadeo Giannini» y Britannica «A. P. Giannini». Bank of Italy fundado en San Francisco en 1904; terremoto de 1906; plata sacada en un carro de basura; tabla sobre dos barriles en la calle; préstamos con un apretón de manos; "every loan was repaid" (según contó él); luego Bank of America.
- 95 cena sin billetera: Diners Club «History» e History.com. Nueva York, 1949 (History.com lo da como "allegedly"); tarjeta de cartón en 1950; 42.000 socios en 1951.
- 96 cupón de Ponzi: Smithsonian Magazine, National Postal Museum e History.com. Boston, 1920; 50 % en 45 días; unas 40.000 personas; unos 15 millones de dólares en ocho meses; 61 dólares en cupones.
- 97 billete y condena: Wikipedia en inglés «Johan Palmstruch» y «Stockholms Banco». Billetes en 1661; monedas de cobre que viajaban en carro; condena en 1668 con la pena conmutada por prisión; el banco pasó al Parlamento y hoy es el Riksbank, el banco central más antiguo.
- 98 garaje de Bernal: Tiempo Argentino (15 dic 2021), Página/12 y cronología de 1995 en eumed.net. 1.º de mayo de 1995, garaje, unas veinte personas; vale "crédito"; texto «Todo empezó con un zapallo a media noche: la historia oficial»; 2,5 millones de personas estimadas a mediados de 2002; créditos falsos.
- 99 préstamo sin interés: Expansión (23 ago 2026), México Desconocido y Wikipedia en inglés. Fundado en 1775 por Pedro Romero de Terreros con 300.000 pesos de oro; sin interés, con limosna voluntaria; interés fijo desde 1782; "catres, pelotas, libros y hasta calzones"; más de 300 sucursales.
- 100 libreta de la escuela: El Litoral, 17 abr 2023. Caja creada en 1915; la maestra con la plancha de estampillas; la libreta se llevaba al correo; la moneda "perdió 13 ceros".
- 101 préstamo de Gulliver: Wikipedia en inglés «Irish loan funds», P2P Foundation y Marginal Revolution. Fondo de 500 libras a principios del 1700; préstamos de 5 a 10 libras sin interés, en cuotas semanales, con dos vecinos como garantes; 300 fondos en 1843.
- 102 colchón: Infobae, 29 sep y 10 oct 2026, con la Balanza de Pagos del INDEC. 221.066 millones de dólares al 2.º trimestre de 2026; 4,6 a 4,7 veces las reservas (47.482 millones); 5,6 veces los depósitos en dólares.
- 103 seis números: iProfesional, 2 dic 2026, con datos de la Fiscalía porteña y la UFECI. 5.509 ataques a cuentas de WhatsApp en la ciudad de Buenos Aires en un año; en 4.637 se hicieron pasar por la víctima.
- Descartados por no poder verificarlos hoy: el peso de las planchas de cobre suecas, el restaurante de la cena de McNamara como dato firme y la encuesta del 63 % que pidió prestado (es de julio).

**A comprobar mañana:** los parciales 70, 68 y 71 con más de 24 h, y el 69 como última referencia del formato viejo. **El 10 de diciembre:** los tres reels del 9 (103, 98 y 94) contra la tabla de arriba. Un cambio que no mejore en dos lecturas seguidas (10 y 11 de diciembre) se revierte.

**Problemas del proceso:** la voz falló en 4 de 10 pedidos por mandarlos todos juntos (el flujo acepta hasta 4 a la vez); se repitieron de a uno y salieron bien. Desde ahora, de a dos.

## 2026-12-07 (mediodía) · indicación de diseño del dueño de la cuenta

**Qué dijo:** los reels que más resultado tienen son los de mundos muy 3D que arrancan en un mundo abierto y grande, mostrando una escena. No tiene que ser una ciudad literal: es "el detalle en grande", el objeto de la historia mostrado en gigante dentro del mundo. También pidió cambiar el diseño de las partículas.

**Coincide con los datos:** el reel 50 (Templarios), con el mundo más detallado, retuvo 23 s; los reels 64–73 que abrían con mesa, gráfico o pantalla se cayeron antes de los 10 s.

**Cambios en el motor (ya subidos)**

- Mundo nuevo `coloso`: moneda, billete, llave, candado, teléfono, alcancía o puerta del tamaño de un edificio, en una llanura abierta con horizonte, sol o luna detrás, gente diminuta, pista de luces y haces desde el piso. Tres ambientes: `oro`, `noche`, `ocaso`.
- Partículas nuevas `particulas()`: brasas doradas que suben y titilan en tres tamaños, polvo, nieve, billetes que caen girando y discos suaves cerca de la cámara para dar profundidad. Reemplazan al polvo quieto de antes en los mundos nuevos.

**Regla desde la tanda de hoy**

- Toma 0 siempre en mundo abierto con el detalle de la historia en gigante y cámara que avanza. Al menos 4 de las 7 tomas en mundos abiertos; como mucho 2 de mesa o gráfico.
- Partículas con movimiento visible en todas las tomas.

**Hipótesis y qué se comprueba:** si la apertura en mundo abierto retiene, los segundos vistos de la tanda del 9 de diciembre tienen que superar la mediana de 10 s de los reels 64–73. Se compara reel por reel el 10 y el 11.

## 2026-12-07 · primera lectura de métricas

**Datos** (archivo `metricas/2026-12-07.json`, 60 publicaciones):

- Reels 64–73 (formato nuevo, 7 publicados): entre 87 y 202 vistas, salvo el 66 (aguinaldo) con 1.342. Mediana de los últimos 10: 170 vistas; la de los 10 anteriores: 731.
- Segundos vistos de los nuevos: 73 → 17,7 s; 67 → 14,2 s; 64 → 10,9 s; 66 → 10,6 s; 72 → 8,4 s; 65 → 5,0 s; 70 → 4,5 s (recién publicado).
- Mejores históricos: 12 (isla de las piedras) 8.727 vistas; 13 (profesor que prestó 27 dólares) 6.267; 50 (Templarios) 5.955 con 23 s vistos, 194 likes y 34 guardados; 14 (pueblo con plata que perdía valor) 4.020; 11 (billete de pengős) 2.760.

**Qué se ve**

1. El tema y el gancho pesan más que el formato. Tres grupos claros:
   - Historias con una persona o un lugar y una premisa rara: 2.700 a 8.700 vistas.
   - Noticias que tocan el bolsillo de "millones de argentinos" (deudas, aguinaldo, billeteras, banco nuevo): 1.200 a 1.600.
   - Noticias de mercados e instituciones (riesgo país, bitcoin, oro, Nobel, caída de un banco de EE. UU.): 150 a 350.
   Seis de los siete reels nuevos publicados eran del tercer grupo.
2. Los ganchos abstractos pierden a la gente en 5 segundos (65: "se esfumaron 350.000 millones"; 70: "tu banco está obligado a vigilar"). Los que arrancan con alguien haciendo algo retienen más.
3. El reel 50 retuvo 23 s con un mundo más detallado que el del motor actual: el detalle visual suma.
4. Con la misma música y el mismo rastreador de pasos, el 66 llegó a 1.342: esos dos elementos no explican solos la caída, pero se sacan igual por pedido expreso y para medir sin ellos.

**Cambios desde hoy**

- Fuera el rastreador de claves y las palabras "Primero, Segundo, Tercero". La historia avanza sola, cada frase suma un dato.
- Fuera la música y los efectos generados por código. Solo voz, salvo que haya pistas elegidas en `musica/`.
- De cada 10 reels: al menos 5 historias con persona y lugar (pueden ser históricas, como las que mejor rindieron) y el resto noticias de bolsillo. Mercados e instituciones solo si se cuentan desde una persona.
- Primera frase con una persona o una escena concreta, no con un número suelto. Primera toma: plano general con movimiento.

**A comprobar en la próxima lectura**

- Si los reels sin rastreador ni música suben los segundos vistos por encima de 12.
- Si las historias con persona vuelven a pasar las 1.000 vistas.
