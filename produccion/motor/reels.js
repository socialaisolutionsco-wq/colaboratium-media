// Guion visual de cada reel: tomas por segmento de locución (0 gancho, 1 contexto, 2-4 claves, 5 remate, 6 pregunta).
const T = (c, font, color, txt, x, y, al = 'center') => { c.font = font; c.fillStyle = color; c.textAlign = al; c.fillText(txt, x, y); };
const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
const bg = (c, w, h, a = '#0e1320', b = '#05070c') => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(0, 0, w, h); };
// ── pantallas de celular (414x896)
const scrPago = (c, w, h, t) => { bg(c, w, h); T(c, '700 26px "DM Sans"', '#8fa0c0', 'AGENTE DE COMPRAS', w / 2, 90); T(c, '700 44px "DM Sans"', '#fff', 'Tu pedido', w / 2, 170);
  rr(c, 30, 210, w - 60, 190, 22); c.fillStyle = '#161d2e'; c.fill(); T(c, '600 30px "DM Sans"', '#e8ecf5', '9 pizzas margarita', 56, 270, 'left'); T(c, '500 24px "DM Sans"', '#8fa0c0', 'Pago con tu tarjeta', 56, 316, 'left'); T(c, '700 30px "DM Sans"', '#e8c36d', 'TOTAL', 56, 370, 'left'); T(c, '700 30px "DM Sans"', '#e8c36d', '•••••', w - 56, 370, 'right');
  const ok = t > 5.4, p = .5 + .5 * Math.sin(t * 5); c.strokeStyle = ok ? '#44e08a' : `rgba(232,195,109,${.5 + .5 * p})`; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, 590, 96 + (ok ? 0 : p * 8), 0, 7); c.stroke();
  if (ok) { c.lineWidth = 14; c.beginPath(); c.moveTo(w / 2 - 44, 592); c.lineTo(w / 2 - 10, 628); c.lineTo(w / 2 + 50, 556); c.stroke(); } else { c.lineWidth = 6; for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(w / 2, 600, 18 + i * 14, Math.PI * 1.08, Math.PI * 1.92); c.stroke(); } }
  T(c, '700 30px "DM Sans"', ok ? '#44e08a' : '#fff', ok ? 'PAGO APROBADO' : 'Aprobá con tu huella', w / 2, 760); T(c, '500 22px "DM Sans"', '#8fa0c0', ok ? 'Lo autorizaste vos' : 'El agente espera tu OK', w / 2, 800); };
const scrChat = (c, w, h, t) => { bg(c, w, h, '#101826', '#070a12'); T(c, '700 26px "DM Sans"', '#8fa0c0', 'AGENTE DE IA', w / 2, 80); const L = [['Pedí 9 pizzas margarita', 1], ['Listo. Las encontré.', 0], ['Pagando el pedido…', 0], ['Pedido confirmado ✓', 0]]; L.forEach((m, i) => { if (t < i * .9) return; const y = 150 + i * 150, x = m[1] ? 90 : 30; rr(c, x, y, w - 120, 100, 24); c.fillStyle = m[1] ? '#e8c36d' : '#1b2438'; c.fill(); T(c, '600 25px "DM Sans"', m[1] ? '#1b1407' : '#e8ecf5', m[0], x + 22, y + 60, 'left'); }); };
const scrPuntaje = (c, w, h, t) => { bg(c, w, h, '#0c1a18', '#050a0a'); T(c, '700 26px "DM Sans"', '#8fc0b0', 'PUNTAJE DE RIESGO', w / 2, 100); const v = Math.min(1, t / 2.2) * (.5 + .3 * Math.sin(t * .9)), cx = w / 2, cy = 430, r = 150; c.lineWidth = 30; c.lineCap = 'round'; [['#44e08a', 0, .33], ['#e8c36d', .33, .66], ['#e0523a', .66, 1]].forEach(s => { c.strokeStyle = s[0]; c.beginPath(); c.arc(cx, cy, r, Math.PI * (1 + s[1]) + .04, Math.PI * (1 + s[2]) - .04); c.stroke(); });
  const a = Math.PI * (1 + v); c.strokeStyle = '#fff'; c.lineWidth = 9; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * 118, cy + Math.sin(a) * 118); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(cx, cy, 16, 0, 7); c.fill();
  T(c, '400 120px Anton', '#fff', String(Math.round(v * 100)), cx, 620); T(c, '600 26px "DM Sans"', '#8fc0b0', 'por persona · en cada transferencia', cx, 680); rr(c, 40, 730, w - 80, 80, 18); c.fillStyle = '#12302a'; c.fill(); T(c, '700 26px "DM Sans"', '#44e08a', 'Cuenta sospechosa: frenar', cx, 780); };
const scrAlias = (c, w, h, t) => { bg(c, w, h, '#101523', '#06080e'); T(c, '700 26px "DM Sans"', '#8fa0c0', 'TRANSFERIR', w / 2, 90); T(c, '500 24px "DM Sans"', '#8fa0c0', 'Para', 44, 180, 'left'); rr(c, 30, 200, w - 60, 90, 18); c.fillStyle = '#161d2e'; c.fill(); T(c, '700 28px "Anonymous Pro"', '#fff', 'oferta.unica.hoy', 54, 256, 'left');
  T(c, '500 24px "DM Sans"', '#8fa0c0', 'Titular', 44, 350, 'left'); T(c, '700 30px "DM Sans"', '#e0523a', '¿Lo conocés?', 44, 396, 'left'); T(c, '400 110px Anton', '#fff', '$ 250.000', w / 2, 560);
  const p = .5 + .5 * Math.sin(t * 6); c.strokeStyle = `rgba(224,82,58,${.4 + .6 * p})`; c.lineWidth = 6; rr(c, 30, 620, w - 60, 96, 18); c.stroke(); T(c, '700 25px "DM Sans"', '#ff8a70', '⚠ Revisá a quién le enviás', w / 2, 678); rr(c, 30, 750, w - 60, 90, 45); c.fillStyle = '#e8c36d'; c.fill(); T(c, '700 30px "DM Sans"', '#1b1407', 'Confirmar', w / 2, 806); };
const scrCuota = (c, w, h, t) => { bg(c, w, h, '#14110a', '#070604'); T(c, '700 26px "DM Sans"', '#c0b08f', 'TU CUOTA', w / 2, 100); [['Capital', .34, '#8fa0c0'], ['Intereses', .46, '#e8c36d'], ['Refinanciación', .2, '#e0523a']].forEach((l, i) => { const y = 190 + i * 150, p = Math.min(1, Math.max(0, t - .4 - i * .5)); T(c, '600 28px "DM Sans"', '#e8e2d2', l[0], 44, y, 'left'); rr(c, 40, y + 22, w - 80, 34, 17); c.fillStyle = '#221c10'; c.fill(); rr(c, 40, y + 22, (w - 80) * l[1] * 1.9 * p + 2, 34, 17); c.fillStyle = l[2]; c.fill(); });
  T(c, '500 26px "DM Sans"', '#c0b08f', 'Costo financiero total', w / 2, 690); T(c, '400 100px Anton', '#fff', '¿ ? %', w / 2, 800); };
// ── pantallas gigantes (ciudad 432x704 · calle 960x544)
const scrRiesgo = (c, w, h, t) => { bg(c, w, h, '#0b0f1c', '#04060b'); const v = Math.round(984 - 61 * Math.min(1, Math.max(0, (t - 1.2) / 2.2))); T(c, '700 44px "Anonymous Pro"', '#cfd6e6', 'RIESGO PAÍS', w / 2, 120); T(c, '400 250px Anton', v <= 923 ? '#5ee08f' : '#fff', String(v), w / 2, 420); T(c, '400 90px Anton', '#5ee08f', '▼ ' + (984 - v), w / 2, 560); T(c, '700 34px "Anonymous Pro"', '#8f98ad', 'PUNTOS BÁSICOS', w / 2, 640); };
const scrTexto = (a, b, col = '#e8c36d') => (c, w, h, t) => { bg(c, w, h, '#0b0f1c', '#04060b'); T(c, '700 50px "Anonymous Pro"', '#cfd6e6', a, w / 2, 190); c.font = '400 190px Anton'; let s = 190; while (c.measureText(b).width > w - 80) { s -= 8; c.font = `400 ${s}px Anton`; } c.fillStyle = col; c.textAlign = 'center'; c.fillText(b, w / 2, 410); c.fillStyle = col; c.fillRect(80, 470, (w - 160) * (.5 + .5 * Math.sin(t * 1.5)), 8); };
const scrPrecios = (c, w, h, t) => { bg(c, w, h, '#0b0f1c', '#04060b'); T(c, '700 44px "Anonymous Pro"', '#cfd6e6', 'COMPARANDO PRECIOS…', w / 2, 90); [['Tienda A', '$ 12.900'], ['Tienda B', '$ 11.400'], ['Tienda C', '$ 13.250']].forEach((l, i) => { const y = 170 + i * 120, best = i === 1 && t > 1.6; rr(c, 80, y, w - 160, 96, 16); c.fillStyle = best ? '#e8c36d' : '#161d2e'; c.fill(); T(c, '700 46px "DM Sans"', best ? '#1b1407' : '#e8ecf5', l[0], 120, y + 64, 'left'); T(c, '400 60px Anton', best ? '#1b1407' : '#e8ecf5', l[1] + (best ? '  ✓' : ''), w - 120, y + 68, 'right'); }); };
const scrCaida = (c, w, h, t) => { bg(c, w, h, '#0b0f1c', '#04060b'); T(c, '700 40px "Anonymous Pro"', '#cfd6e6', 'BITCOIN · NOV 2026', w / 2, 90); const pts = [.30, .26, .31, .24, .28, .22, .27, .33, .42, .5, .47, .58, .66, .74, .8], p = Math.min(1, Math.max(.08, t / 3)), n = Math.max(2, Math.round(pts.length * p)); c.strokeStyle = '#ff5a3a'; c.lineWidth = 10; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < n; i++) { const x = 40 + i / (pts.length - 1) * (w - 80), y = 140 + pts[i] * 300; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); T(c, '400 170px Anton', '#ff5a3a', '−23 %', w / 2, 600); T(c, '700 30px "Anonymous Pro"', '#8f98ad', 'EN UN MES', w / 2, 660); };
const ORO = 0xd9b25a, ROJO = 0xe0523a, NARANJA = 0xf2a03a;

export const REELS = {
 64: {rotulo: 'QUÉ HACE LA IA', suma: '= La plata se mueve sola. La confianza, no', claves: [{ic: 'ojo', t: 'Recomiendan'}, {ic: 'lupa', t: 'Comparan precios'}, {ic: 'huella', t: 'Pagan si aprobás', d: 1.2}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', seed: 11}, titulo: ['Una IA pidió 9 pizzas', 'y las pagó sola'], td2: 2.7},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'pizzas', p: [-1, 0, 0]}, {t: 'telefono', p: [-4.6, 0, 2.4], ry: .35, draw: scrChat}]}, tag: 'Reino Unido · 27 nov 2026'},
  {seg: 2, set: 'servidores', o: {}},
  {seg: 3, set: 'calle', o: {pantalla: scrPrecios, seed: 22}, cam: {de: [1.5, 4, -56], a: [0, 7, -92], mira: [0, 15, -150], fov: 46}},
  {seg: 4, set: 'telefono', o: {draw: scrPago}},
  {seg: 5, set: 'ciudad', o: {hora: 'atardecer', seed: 12}, cam: {de: [-50, 16, 158], a: [-10, 26, 126], mira: [0, 34, 0], fov: 44}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [0, 0, 0], s: 1.7, ry: .2}, {t: 'telefono', p: [-4.2, 0, -.6], ry: .5, draw: scrPago}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [-.8, .2, .4], fov: 40}, titulo: ['¿Le darías tu tarjeta', 'a una máquina?'], ty: 600}]},
 65: {rotulo: 'QUÉ PASÓ', suma: '= El precio es confianza', claves: [{ic: 'baja', t: 'Cayó 23 %'}, {ic: 'caja', t: 'Fondos: salida récord', d: 2.6}, {ic: 'manos', t: 'Vale lo que creemos', d: 3.4}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'torre', pantalla: scrCaida}, seed: 14}, cam: {de: [-70, 96, 190], a: [-22, 100, 116], mira: [0, 128, -3], fov: 44}, titulo: ['Se esfumaron', 'US$ 350.000 millones'], td2: 1.6},
  {seg: 1, set: 'boveda', o: {}, tag: 'Bitcoin · noviembre 2026'},
  {seg: 2, set: 'grafico', o: {serie: [52, 58, 55, 63, 60, 68, 72, 70, 76, 74, 78, 75, 70, 62, 58], color: NARANJA, dur: 3.2, p0: .62}, cam: {de: [-10, 44, 110], a: [22, 30, 84], mira: [16, 30, 0], fov: 44}, grande: {t: '−23 %', s: 'Su peor mes desde junio de 2022', c: '#ff8a5a', d: 1.1}},
  {seg: 3, set: 'ciudad', o: {hora: 'atardecer', hero: {tipo: 'torre'}, seed: 13}, cam: {de: [-130, 50, 210], a: [-60, 80, 160], mira: [0, 80, -18], fov: 44}, grande: {t: 'US$ 6.200 M', s: 'Salida récord de los fondos', d: 2.6}},
  {seg: 4, set: 'plaza', o: {cols: 28, filas: 16, cada: 0, moneda: true, hueco: 11}, cam: {de: [-30, 5, 56], a: [4, 9, 40], mira: [0, 7, 0], fov: 46}},
  {seg: 5, set: 'grafico', o: {serie: [40, 46, 38, 50, 36, 52, 41, 47, 39, 44], color: NARANJA, dur: 2.6}, cam: {de: [-50, 22, 150], a: [-8, 28, 128], mira: [0, 26, 0], fov: 44}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'monedas', p: [0, 0, 0], n: 8}, {t: 'billetes', p: [-3.6, 0, 1.2]}]}, titulo: ['¿Sabés qué respalda', 'lo que tenés ahorrado?'], ty: 600}]},
 66: {rotulo: 'A DÓNDE SE VA', suma: '= Para muchos, llega tarde', claves: [{ic: 'tarjeta', t: 'Deudas 26 %'}, {ic: 'sol', t: 'Vacaciones 23 %'}, {ic: 'sube', t: 'Invertir, después', d: 1.6}], tomas: [
  {seg: 0, set: 'plaza', o: {cols: 28, filas: 14, cada: 4}, cam: {de: [-36, 40, 60], a: [-8, 24, 44], mira: [0, 0, 0], fov: 44}, titulo: ['El aguinaldo de 1 de cada 4', 'ya está gastado'], td2: 2.6},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'calendario', p: [-.4, 0, -.6], dia: '18'}, {t: 'billetes', p: [3.2, 0, 1.2]}, {t: 'monedas', p: [-3.8, 0, 1.4], n: 4}]}, tag: 'Encuesta · 3.603 casos'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [-1.8, 0, .8], ry: .3, s: 1.4}, {t: 'contrato', p: [2, 0, -.4], ry: -.2, titulo: 'RESUMEN DE CUENTA', sello: 'VENCIDO'}]}, grande: {t: '26 %', s: 'Pagar deudas', d: 1.5}},
  {seg: 3, set: 'playa', o: {}, grande: {t: '23 %', s: 'Vacaciones', d: 1.2}, bloom: .25},
  {seg: 4, set: 'grafico', o: {barras: [{v: 26, t: '26 %', s: 'DEUDAS'}, {v: 23, t: '23 %', s: 'VACACIONES'}, {v: 15.5, t: '15,5 %', s: 'ACCIONES', hi: true}, {v: 10, t: '10 %', s: 'DÓLARES', hi: true}], bw: 10, bg: 7}},
  {seg: 5, set: 'calle', o: {gente: 64, seed: 23}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'billetes', p: [.6, 0, 1.6], n: 8}, {t: 'calendario', p: [-2.6, 0, -1.6], dia: '18', ry: .4}]}, titulo: ['¿Y el tuyo', 'ya tiene dueño?'], ty: 600}]},
 67: {rotulo: 'EL COLCHÓN', suma: '= Falta confianza, no plata', claves: [{ic: 'sube', t: 'Crece cada año', d: 1.8}, {ic: 'documento', t: 'Blanqueo: apenas 8 %', d: 2.6}, {ic: 'pausa', t: 'Plata quieta', d: 2.4}], tomas: [
  {seg: 0, set: 'montana', o: {}, titulo: ['US$ 268.000 millones', 'donde nadie los ve'], td2: 3.9},
  {seg: 1, set: 'dormitorio', o: {}, tag: 'INDEC · 2.º trimestre 2026'},
  {seg: 2, set: 'montana', o: {crece: true}, cam: {de: [0, 22, 124], a: [58, 30, 96], mira: [40, 9, 20], fov: 44}, grande: {t: '+ US$ 14.000 M', s: 'En un año', d: 1.7}},
  {seg: 3, set: 'boveda', o: {abierta: true}, grande: {t: '8 %', s: 'Salió con el blanqueo 2024', d: 2.4}},
  {seg: 4, set: 'boveda', o: {}, cam: {de: [-4, 5, 22], a: [-8, 6.5, -4], mira: [-14.5, 6, -18], fov: 46}},
  {seg: 5, set: 'ciudad', o: {hora: 'noche', seed: 15}, cam: {de: [120, 90, 230], a: [60, 70, 170], mira: [0, 30, 0], fov: 42}},
  {seg: 6, set: 'dormitorio', o: {t0: 0}, cam: {de: [13, 9, 19], a: [10, 7, 15], mira: [1, 1.2, -.5], fov: 46}, titulo: ['¿Qué necesitarías para', 'sacar la tuya del colchón?'], ty: 600}]},
 68: {rotulo: 'LA PARADOJA', suma: '= La plata está. Falta confianza', claves: [{ic: 'baja', t: '6 meses en baja', d: 3.2}, {ic: 'candado', t: 'US$ 16.650 M quietos', d: 1.4}, {ic: 'casa', t: 'Solo crece hipotecario', d: 1.2}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'banco', texto: 'BANCO'}, rio: false, seed: 16}, cam: {de: [-60, 70, 230], a: [-18, 26, 120], mira: [0, 22, -14], fov: 44}, titulo: ['Nunca tuvieron tanta plata', 'y cada vez prestan menos'], td2: 2.9},
  {seg: 1, set: 'boveda', o: {cierra: true}},
  {seg: 2, set: 'grafico', o: {serie: [60, 59, 56, 55, 52, 50, 47, 46], color: ROJO, dur: 4.2}, cam: {de: [-50, 30, 160], a: [6, 28, 130], mira: [0, 26, 0], fov: 44}, grande: {t: '−1,1 %', s: 'Octubre · 6 meses en baja', c: '#ff8a5a', d: 2.2}},
  {seg: 3, set: 'boveda', o: {}, cam: {de: [3, 5, 24], a: [8, 6.5, -2], mira: [14.5, 6, -16], fov: 46}, grande: {t: 'US$ 16.650 M', s: 'En el sistema, sin prestar', d: 1.2}},
  {seg: 4, set: 'barrio', o: {luz: .1}},
  {seg: 5, set: 'calle', o: {banco: 'BANCO', seed: 24}, cam: {de: [0, 2.2, 6], a: [0, 3.4, -40], mira: [0, 11, -120], fov: 48}},
  {seg: 6, set: 'plaza', o: {cols: 30, filas: 12, cada: 0}, cam: {de: [-12, 3.4, 22], a: [5, 4.4, 15], mira: [0, 1.6, 0], fov: 46}, titulo: ['¿Y vos,', 'a quién le prestarías?'], ty: 600}]},
 69: {rotulo: 'LA LETRA CHICA', suma: '= Refinanciar no es pagar', claves: [{ic: 'reloj', t: 'Más plazo', d: 3.4}, {ic: 'porciento', t: '3,9 % refinanciado', d: 2.4}, {ic: 'chart', t: '4 veces lo normal', d: 1.8}], tomas: [
  {seg: 0, set: 'calle', o: {pantalla: scrTexto('MORA DE LAS FAMILIAS', '▼ BAJÓ', '#5ee08f'), gente: 64, seed: 25, pc: 0x8affc0}, titulo: ['La mora bajó', 'pero no porque pagaron'], td2: 2.2},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], chica: true, titulo: 'INFORME'}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'Datos a noviembre 2026'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], sello: 'REFINANCIADO', titulo: 'PRÉSTAMO'}, {t: 'calendario', p: [-3.8, 0, -1.2], dia: '+24', mes: 'MESES', ry: .35}]}, cam: {de: [5, 11, 15], a: [0, 9.5, 12.5], mira: [-1.2, .6, 0], fov: 40}},
  {seg: 3, set: 'plaza', o: {cols: 10, filas: 10, sep: 2.5, jit: .3, resalta: (i) => i === 13 || i === 37 || i === 62 || i === 86, rl: 22}, cam: {de: [-14, 30, 30], a: [0, 36, 22], mira: [0, 0, 1], fov: 44}, grande: {t: '3,9 %', s: 'Del crédito a hogares, refinanciado', d: 2.6, y: 600}},
  {seg: 4, set: 'grafico', o: {barras: [{v: 1, t: '1 %', s: 'PROMEDIO 10 AÑOS'}, {v: 3.9, t: '3,9 %', s: 'HOY', hi: true}], bw: 14, bg: 16}},
  {seg: 5, set: 'mesa', o: {objetos: [{t: 'calendario', p: [-1.8, 0, -.6], dia: '30', mes: 'CUOTAS'}, {t: 'monedas', p: [2.4, 0, .8], n: 6}]}},
  {seg: 6, set: 'telefono', o: {draw: scrCuota, tela: '#3a2f22', manga: 0x4a5a48}, titulo: ['¿Sabés cuánto pagás', 'de verdad por tu cuota?'], ty: 590}]},
 70: {rotulo: 'LA NORMA', suma: '= No devuelve. Obliga a cuidar', claves: [{ic: 'escudo', t: 'Programa antifraude', d: 1.6}, {ic: 'persona', t: 'Puntaje de riesgo', d: 1.8}, {ic: 'calendario', t: 'Billeteras: 2027', d: 2.6}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'banco', texto: 'BANCO'}, rio: false, seed: 17}, cam: {de: [60, 64, 230], a: [16, 24, 118], mira: [0, 22, -14], fov: 44}, titulo: ['Desde el 1 de diciembre', 'tu banco tiene que vigilar'], td2: 1.9},
  {seg: 1, set: 'calle', o: {banco: 'BANCO CENTRAL', seed: 26}, cam: {de: [0, 2.4, -34], a: [0, 4.4, -74], mira: [0, 12, -120], fov: 48}, tag: 'BCRA · Com. A 8471 y A 8473'},
  {seg: 2, set: 'servidores', o: {c1: 0xffb84a, c2: 0x40ff9a}},
  {seg: 3, set: 'telefono', o: {draw: scrPuntaje, tela: '#1f3a34'}},
  {seg: 4, set: 'calle', o: {pantalla: scrTexto('BILLETERAS VIRTUALES', 'HASTA SEPT. 2027'), seed: 27}, cam: {de: [-1.5, 4, -56], a: [0, 7, -92], mira: [0, 15, -150], fov: 46}},
  {seg: 5, set: 'boveda', o: {}, cam: {de: [0, 4.6, 24], a: [0, 6.6, 2], mira: [0, 7.2, -29], fov: 46}},
  {seg: 6, set: 'telefono', o: {draw: scrAlias, manga: 0x3a4a6b}, titulo: ['¿Confiás en cualquiera', 'que te pasa un alias?'], ty: 590}]},
 71: {rotulo: 'EL DATO', suma: '= Así de difícil es que te presten', claves: [{ic: 'baja', t: '38,9 % menos', d: 1.6}, {ic: 'casa', t: '3.255 en octubre', d: 2.2}, {ic: 'chart', t: '6.º mejor del siglo', d: 3.4}], tomas: [
  {seg: 0, set: 'barrio', o: {luz: .05}, titulo: ['Menos de 24.000 créditos', 'para comprar una casa'], td2: 3.1},
  {seg: 1, set: 'plaza', o: {cols: 70, filas: 52, sep: 1.9, cada: 0, fd: .0065, rl: 46}, cam: {de: [-30, 16, 62], a: [0, 40, 78], mira: [0, 0, -24], fov: 46}, tag: 'Enero–octubre 2026 · todo el país'},
  {seg: 2, set: 'grafico', o: {barras: [{v: 39187, t: '2025', s: 'ENE–OCT'}, {v: 23942, t: '2026', s: 'ENE–OCT', hi: true}], bw: 14, bg: 16}, grande: {t: '−38,9 %', s: 'Créditos hipotecarios', c: '#ff8a5a', d: 1.4, y: 930}},
  {seg: 3, set: 'barrio', o: {luz: .05}, cam: {de: [-50, 26, 150], a: [-20, 14, 118], mira: [0, 4, 87], fov: 44}, grande: {t: '3.255', s: 'Hipotecas en octubre, en todo el país', d: 2.1}},
  {seg: 4, set: 'grafico', o: {barras: [{v: 10, t: '1.º'}, {v: 8.4, t: '2.º'}, {v: 7.2, t: '3.º'}, {v: 6.2, t: '4.º'}, {v: 5.3, t: '5.º'}, {v: 4.6, t: '6.º', s: '2026', hi: true}], bw: 7, bg: 4.5, stag: .28}},
  {seg: 5, set: 'mesa', o: {objetos: [{t: 'casa', p: [0, 0, 0], s: 1.5}, {t: 'contrato', p: [-4, 0, 1.2], ry: .3, titulo: 'HIPOTECA · 20 AÑOS', firma: true}]}},
  {seg: 6, set: 'barrio', o: {luz: .05}, cam: {de: [-34, 13, 146], a: [-16, 9, 124], mira: [0, 4, 87], fov: 46}, titulo: ['¿Conocés a alguien que esté', 'pagando una hipoteca?'], ty: 600}]},
 72: {portada: 3.75, rotulo: 'RIESGO PAÍS', suma: '= La confianza tiene precio', claves: [{ic: 'banco', t: 'Lo calcula un banco', d: 2.6}, {ic: 'porciento', t: 'Mide el interés extra', d: 1.4}, {ic: 'sube', t: '100 puntos = +1 %', d: 1.6}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'torre', pantalla: scrRiesgo}, seed: 19}, cam: {de: [-70, 96, 190], a: [-22, 100, 116], mira: [0, 128, -3], fov: 44}, titulo: ['Un número se movió', '61 puntos en un día'], td2: 2.2},
  {seg: 1, set: 'grafico', o: {serie: [948, 962, 955, 978, 990, 1004, 1012, 998, 984, 923], base: 900, color: ORO, dur: 5}, cam: {de: [-50, 30, 160], a: [10, 28, 128], mira: [0, 27, 0], fov: 44}, tag: 'Riesgo país · 4 dic 2026'},
  {seg: 2, set: 'ciudad', o: {hora: 'atardecer', hero: {tipo: 'torre'}, seed: 20}, cam: {de: [-50, 8, 100], a: [-30, 14, 70], mira: [0, 90, -18], fov: 50}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'contrato', p: [-.8, 0, 0], titulo: 'PRÉSTAMO', firma: true}, {t: 'monedas', p: [2.8, 0, .8], n: 6}]}},
  {seg: 4, set: 'grafico', o: {barras: [{v: 1, t: '+1 %', s: '100 PTS'}, {v: 2, t: '+2 %', s: '200 PTS'}, {v: 3, t: '+3 %', s: '300 PTS'}, {v: 9.23, t: '+9,2 %', s: '923 PTS', hi: true}], bw: 9, bg: 6}},
  {seg: 5, set: 'yacimiento', o: {}},
  {seg: 6, set: 'calle', o: {gente: 64, seed: 28}, titulo: ['¿Cuánto vale tu palabra', 'cuando pedís prestado?'], ty: 600}]},
 73: {rotulo: 'PRÉSTAMO SINDICADO', suma: '= La idea del préstamo entre personas', sumad: 3.4, claves: [{ic: 'red', t: 'Cada uno pone una parte', d: 2}, {ic: 'escudo', t: 'Nadie arriesga todo', d: 1.2}, {ic: 'documento', t: 'Récord · vence en 2032', d: 2.8}], tomas: [
  {seg: 0, set: 'yacimiento', o: {}, titulo: ['US$ 1.700 millones', 'y no los prestó un banco'], td2: 5.6},
  {seg: 1, set: 'ronda', o: {n: 12, dur: 1}, grande: {t: '12 BANCOS', s: 'Un solo préstamo', d: .25, y: 560}},
  {seg: 2, set: 'ronda', o: {n: 12, dur: 1}, cam: {de: [0, 150, 70], a: [0, 124, 44], mira: [0, 0, 0], fov: 44}, toff: 4},
  {seg: 3, set: 'ronda', o: {n: 12, dur: 1}, cam: {de: [96, 10, 120], a: [70, 22, 100], mira: [0, 18, 0], fov: 46}, toff: 8},
  {seg: 4, f: [0, .52], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'PRÉSTAMO SINDICADO', firma: true, sello: 'US$ 1.700 M'}]}, cam: {de: [-4, 10, 11], a: [0, 8.4, 9], mira: [0, 0, .5], fov: 40}, tag: 'YPF · 3 dic 2026 · vence en 2032'},
  {seg: 4, f: [.52, 1], set: 'yacimiento', o: {}, cam: {de: [-40, 7, 52], a: [-28, 10, 40], mira: [-14, 10, 20], fov: 46}, tag: 'YPF · 3 dic 2026 · vence en 2032'},
  {seg: 5, set: 'ronda', o: {tipo: 'personas', n: 12, R: 9, dur: 2.6, fd: .008}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'canasta', p: [0, 0, 0]}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, 1.2, 0], fov: 40}, titulo: ['¿Pondrías todos los huevos', 'en la misma canasta?'], ty: 600}]}
};
