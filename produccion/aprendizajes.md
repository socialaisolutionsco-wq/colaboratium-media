# Aprendizajes de @colaboratium

Bitácora diaria: qué se midió, qué se concluyó y qué se cambia en la tanda siguiente. Lo más nuevo va arriba. Antes de producir, leer las tres últimas entradas.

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
