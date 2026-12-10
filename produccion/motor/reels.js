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
// ── pantallas de la tanda 74–83
const lcg = (s) => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
const scrTorre = (a, b, s, col = '#e8c36d') => (c, w, h, t) => { bg(c, w, h, '#0b0f1c', '#04060b'); T(c, '700 40px "Anonymous Pro"', '#cfd6e6', a, w / 2, 110); c.font = '400 230px Anton'; let z = 230; while (c.measureText(b).width > w - 50) { z -= 8; c.font = `400 ${z}px Anton`; } c.fillStyle = col; c.textAlign = 'center'; c.fillText(b, w / 2, 400); c.fillRect(50, 470, (w - 100) * (.5 + .5 * Math.sin(t * 1.5)), 8); T(c, '700 32px "Anonymous Pro"', '#8f98ad', s, w / 2, 580); };
const esc = (f) => (c, w, h, t) => { c.save(); c.scale(w / 414, h / 896); f(c, 414, 896, t); c.restore(); };
const scrCuotas = (c, w, h, t) => { bg(c, w, h); T(c, '700 26px "DM Sans"', '#8fa0c0', 'FINALIZAR COMPRA', w / 2, 90); rr(c, 30, 120, w - 60, 90, 20); c.fillStyle = '#161d2e'; c.fill(); T(c, '600 28px "DM Sans"', '#e8ecf5', 'Total', 56, 176, 'left'); T(c, '700 28px "DM Sans"', '#e8c36d', 'US$ •••', w - 56, 176, 'right');
  const sel = t > 3.9; [['Pagar ahora', 0], ['Pagá después', 1]].forEach((o, i) => { const y = 226 + i * 84, on = sel && i === 1; rr(c, 30, y, w - 60, 70, 18); c.fillStyle = on ? '#e8c36d' : '#161d2e'; c.fill(); T(c, '700 26px "DM Sans"', on ? '#1b1407' : '#e8ecf5', o[0], 54, y + 45, 'left'); if (on) T(c, '700 30px "DM Sans"', '#1b1407', '✓', w - 56, y + 46, 'right'); });
  if (t > 2.3) { c.globalAlpha = Math.min(1, (t - 2.3) / .3); T(c, '400 72px Anton', '#e8c36d', 'US$ 1.100 M', w / 2, 486); T(c, '600 23px "DM Sans"', '#8fa0c0', 'con “pagá después” · récord', w / 2, 526); c.globalAlpha = 1; }
  [1, 2, 3, 4].forEach((k, i) => { const x = 117 + i * 60, on = sel && t > 4.4 + i * .35; c.fillStyle = on ? '#e8c36d' : '#232b40'; c.beginPath(); c.arc(x, 606, 22, 0, 7); c.fill(); T(c, '700 22px "DM Sans"', on ? '#1b1407' : '#8fa0c0', String(k), x, 614); }); };
const scrEnvio = (c, w, h, t) => { bg(c, w, h, '#0c1a18', '#050a0a'); T(c, '700 26px "DM Sans"', '#8fc0b0', 'ENVIAR DINERO', w / 2, 90); T(c, '500 22px "DM Sans"', '#8fc0b0', 'Para', 44, 146, 'left'); rr(c, 30, 160, w - 60, 70, 18); c.fillStyle = '#12302a'; c.fill(); T(c, '700 28px "DM Sans"', '#fff', 'Mi familia', 54, 206, 'left');
  T(c, '400 84px Anton', '#fff', 'US$ •••', w / 2, 336); const ok = t > 3.2, p = Math.min(1, Math.max(0, (t - 1) / 2.2)); rr(c, 40, 366, w - 80, 16, 8); c.fillStyle = '#12302a'; c.fill(); rr(c, 40, 366, (w - 80) * p + 2, 16, 8); c.fillStyle = '#44e08a'; c.fill();
  T(c, '700 28px "DM Sans"', ok ? '#44e08a' : '#fff', ok ? 'ENVIADO ✓' : 'Enviando…', w / 2, 430); T(c, '600 22px "DM Sans"', '#8fc0b0', 'Por transferencia electrónica', w / 2, 480); if (t > 3.4) { c.globalAlpha = Math.min(1, (t - 3.4) / .3); T(c, '400 96px Anton', '#e8c36d', '99,1 %', w / 2, 590); c.globalAlpha = 1; } };
const scrSaldo = (c, w, h, t) => { bg(c, w, h, '#14110a', '#070604'); T(c, '700 26px "DM Sans"', '#c0b08f', 'TU BILLETERA', w / 2, 100); T(c, '500 26px "DM Sans"', '#c0b08f', 'Saldo', w / 2, 200); T(c, '400 120px Anton', '#fff', '• • • •', w / 2, 330);
  const p = .5 + .5 * Math.sin(t * 4); c.strokeStyle = `rgba(232,195,109,${.5 + .5 * p})`; c.lineWidth = 12; c.beginPath(); c.arc(w / 2, 520, 50, Math.PI, 0); c.stroke(); rr(c, w / 2 - 82, 520, 164, 126, 20); c.fillStyle = '#e8c36d'; c.fill(); c.fillStyle = '#1b1407'; c.beginPath(); c.arc(w / 2, 572, 15, 0, 7); c.fill(); c.fillRect(w / 2 - 6, 578, 12, 34); };
const scrApp = (c, w, h, t) => { bg(c, w, h, '#101523', '#06080e'); T(c, '700 26px "DM Sans"', '#8fa0c0', 'PRÉSTAMO AL INSTANTE', w / 2, 90); T(c, '700 38px "DM Sans"', '#fff', 'Tenés una oferta', w / 2, 170); rr(c, 30, 200, w - 60, 170, 22); c.fillStyle = '#161d2e'; c.fill(); T(c, '500 24px "DM Sans"', '#8fa0c0', 'Monto', 56, 248, 'left'); T(c, '400 78px Anton', '#fff', '$ •••.•••', w / 2, 336);
  T(c, '500 24px "DM Sans"', '#8fa0c0', 'Tasa', 56, 430, 'left'); T(c, '400 96px Anton', '#e8c36d', '¿ ? %', w / 2, 530); const p = .5 + .5 * Math.sin(t * 5); rr(c, w / 2 - 110, 580, 220, 76, 38); c.fillStyle = `rgba(232,195,109,${.75 + .25 * p})`; c.fill(); T(c, '700 28px "DM Sans"', '#1b1407', 'Lo quiero', w / 2, 628); };
const scrQR = (c, w, h, t) => { bg(c, w, h); T(c, '700 26px "DM Sans"', '#8fa0c0', 'PAGAR CON QR', w / 2, 86); const r = lcg(7), n = 21, s = 12, x0 = w / 2 - n * s / 2, y0 = 130; c.fillStyle = '#fff'; rr(c, x0 - 18, y0 - 18, n * s + 36, n * s + 36, 18); c.fill(); c.fillStyle = '#0e1320';
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const v = r(), fin = (i < 7 && j < 7) || (i >= n - 7 && j < 7) || (i < 7 && j >= n - 7); if (fin) { const a = i < 7 ? i : i - (n - 7), b = j < 7 ? j : j - (n - 7); if (a === 0 || a === 6 || b === 0 || b === 6 || (a >= 2 && a <= 4 && b >= 2 && b <= 4)) c.fillRect(x0 + i * s, y0 + j * s, s, s); } else if (v < .5) c.fillRect(x0 + i * s, y0 + j * s, s, s); }
  const ok = t > 3.2; if (!ok) { c.fillStyle = 'rgba(232,195,109,.95)'; c.fillRect(x0 - 10, y0 + ((t * 130) % (n * s)), n * s + 20, 6); } T(c, '700 28px "DM Sans"', ok ? '#44e08a' : '#fff', ok ? 'PAGO REALIZADO ✓' : 'Escaneando…', w / 2, 452); if (t > 1.5) { c.globalAlpha = Math.min(1, (t - 1.5) / .3); T(c, '400 96px Anton', '#e8c36d', '121,1 M', w / 2, 566); T(c, '600 22px "DM Sans"', '#8fa0c0', 'pagos con QR · oct. 2026', w / 2, 606); c.globalAlpha = 1; } };
const scrUPI = (c, w, h, t) => { bg(c, w, h, '#0c1a18', '#050a0a'); T(c, '700 26px "DM Sans"', '#8fc0b0', 'UPI · PAGO AL INSTANTE', w / 2, 90); [['Enviar a', 'Un número de celular'], ['Monto', '•••']].forEach((l, i) => { const y = 146 + i * 116; T(c, '500 22px "DM Sans"', '#8fc0b0', l[0], 44, y, 'left'); rr(c, 30, y + 14, w - 60, 68, 18); c.fillStyle = '#12302a'; c.fill(); T(c, '700 26px "DM Sans"', '#fff', l[1], 54, y + 58, 'left'); });
  const ok = t > 2.6, p = .5 + .5 * Math.sin(t * 5); c.strokeStyle = ok ? '#44e08a' : `rgba(232,195,109,${.5 + .5 * p})`; c.lineWidth = 8; c.beginPath(); c.arc(w / 2, 500, 78 + (ok ? 0 : p * 8), 0, 7); c.stroke(); if (ok) { c.lineWidth = 13; c.beginPath(); c.moveTo(w / 2 - 38, 502); c.lineTo(w / 2 - 8, 534); c.lineTo(w / 2 + 44, 470); c.stroke(); }
  T(c, '700 28px "DM Sans"', ok ? '#44e08a' : '#fff', ok ? 'PAGO HECHO' : 'Enviando…', w / 2, 640); };
const ORO = 0xd9b25a, ROJO = 0xe0523a, NARANJA = 0xf2a03a;

// ── tanda 94–103: pantallas del teléfono gigante y cámaras del coloso
const scrCodigo = (c, w, h, t) => { bg(c, w, h, '#120c22', '#06040c'); T(c, '700 26px "DM Sans"', '#b8a0e0', 'LLAMADA DE «SOPORTE TÉCNICO»', w / 2, 96); T(c, '700 40px "DM Sans"', '#fff', 'Tu código es', w / 2, 200); const cod = '482917', n = Math.min(6, Math.floor(t * 2.2));
  for (let i = 0; i < 6; i++) { const x = 30 + i * 60; rr(c, x, 250, 52, 78, 12); c.fillStyle = i < n ? '#e8c36d' : '#1e1634'; c.fill(); if (i < n) T(c, '400 60px Anton', '#1b1407', cod[i], x + 26, 310); }
  const p = .5 + .5 * Math.sin(t * 6); c.strokeStyle = `rgba(224,82,58,${.45 + .55 * p})`; c.lineWidth = 7; rr(c, 30, 420, w - 60, 170, 22); c.stroke(); T(c, '400 76px Anton', '#ff7a5c', 'NO LO DIGAS', w / 2, 500); T(c, '600 26px "DM Sans"', '#e8dcf8', 'Nadie te lo va a pedir por teléfono', w / 2, 552);
  c.fillStyle = '#e0523a'; c.beginPath(); c.arc(w / 2, 720, 56, 0, 7); c.fill(); c.save(); c.translate(w / 2, 720); c.rotate(2.36); c.fillStyle = '#fff'; rr(c, -30, -9, 60, 18, 9); c.fill(); c.restore(); T(c, '600 24px "DM Sans"', '#b8a0e0', 'Cortá la llamada', w / 2, 820); };
const scrPideTransfer = (c, w, h, t) => { bg(c, w, h, '#120c22', '#06040c'); T(c, '700 26px "DM Sans"', '#b8a0e0', 'MENSAJES', w / 2, 80); const L = [['Hola, soy yo. Cambié el número', 0], ['¿Me transferís? Es urgente', 0], ['Mañana te lo devuelvo', 0], ['¿Sos vos de verdad?', 1]]; L.forEach((m, i) => { if (t < .25 + i * .85) return; const y = 140 + i * 150, x = m[1] ? 90 : 30; rr(c, x, y, w - 120, 104, 24); c.fillStyle = m[1] ? '#e8c36d' : '#241a40'; c.fill(); T(c, '600 23px "DM Sans"', m[1] ? '#1b1407' : '#f0e8ff', m[0], x + 20, y + 62, 'left'); }); };
const scrDosPasos = (c, w, h, t) => { bg(c, w, h, '#120c22', '#06040c'); T(c, '700 26px "DM Sans"', '#b8a0e0', 'AJUSTES · CUENTA', w / 2, 96); T(c, '700 38px "DM Sans"', '#fff', 'Verificación', w / 2, 210); T(c, '700 38px "DM Sans"', '#fff', 'en dos pasos', w / 2, 260); const on = t > 1.4; rr(c, w / 2 - 80, 330, 160, 84, 42); c.fillStyle = on ? '#44e08a' : '#3a3054'; c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(on ? w / 2 + 38 : w / 2 - 38, 372, 32, 0, 7); c.fill(); T(c, '400 84px Anton', on ? '#44e08a' : '#8a7aa8', on ? 'ACTIVADA' : 'APAGADA', w / 2, 560); c.strokeStyle = '#e8c36d'; c.lineWidth = 10; rr(c, w / 2 - 70, 660, 140, 110, 16); c.stroke(); c.beginPath(); c.arc(w / 2, 660, 44, Math.PI, 0); c.stroke(); };
// [distancia base de cámara, alto] de cada objeto gigante (salen de coloso() en mundo.js)
const OBJD = {bolsa: [211, 72], medalla: [225, 110, .45, 1.3], mitad: [235, 70], girasol: [181, 98, .45, 1.12], auto: [245, 68], laurel: [186, 82, .46, 1.04], molino: [225, 94, .45, 1.1], globo: [186, 88, .46, 1.06], bombo: [220, 76], rollo: [212, 66], barriles: [274, 64], tarjeta: [240, 70], cupon: [172, 86, .4, 1.16], zapallo: [191, 62], anillo: [170, 84, .42, 1.12], libreta: [211, 64], colchon: [260, 70], libro: [225, 72], sobre: [240, 72], sueldo: [240, 84, .46, 1.08], carabela: [270, 86, .45, 1], campana: [211, 96, .44, 1.1], frasco: [216, 62], torre: [170, 112, .44, 1.45], manzana: [191, 66], marco: [186, 104, .45, 1.25], moneda: [176, 66], billete: [250, 56], telefono: [170, 70, .45, 1.02], candado: [170, 66], llave: [170, 70], alcancia: [206, 62], puerta: [170, 80, .44, 1.1]};
// (los objetos altos llevan además [factor de altura de la mira, factor de distancia] para que entren enteros y dejen lugar al título)
const K0 = (ob, k = 1.5) => { const [D, h, m = .5, e = 1] = OBJD[ob]; return {de: [-.3 * D * k * e, 7, .954 * D * k * e], a: [-.19 * D * e, 15, .95 * D * e], mira: [0, h * m, 0], miraA: [0, h * (m + .03), 0], fov: 44}; };   // apertura: travelling largo hacia el objeto
const KG = (ob, s = 1) => { const [D, h, m = .5, e = 1] = OBJD[ob]; return {de: [s * D * .22 * e, 5.5, D * 1.06 * e], a: [s * D * .13 * e, 7.5, D * .86 * e], mira: [0, h * (m + .1), 0], fov: 54}; };   // desde la gente, contrapicado
const KO = (ob, s = 1) => { const [D, h, m = .5, e = 1] = OBJD[ob]; return {de: [s * D * .66 * e, 20, D * .8 * e], a: [s * D * .44 * e, 27, D * .98 * e], mira: [0, h * m, 0], fov: 44}; };   // de costado, alejándose
const KC = (ob, s = 1) => { const [D, h, m = .5, e = 1] = OBJD[ob]; return {de: [s * D * .38 * e, 9, D * 1.14 * e], a: [s * D * .17 * e, 14, D * 1.03 * e], mira: [0, h * m, 0], fov: 42}; };   // de frente (el objeto está girado hacia este lado): se lee mejor
const KA = (ob) => { const [D, h, m = .5, e = 1] = OBJD[ob]; return {de: [-D * .3 * e, D * .55, D * 1.15 * e], a: [-D * .1 * e, D * .7, D * .98 * e], mira: [0, h * .3, 20], fov: 44}; };   // desde arriba
const PS = {de: [-2.5, 6, 74], a: [1.5, 4.2, 44], mira: [0, 7, -60], fov: 50}, PB = {de: [2.5, 4.5, 44], a: [0, 7, 6], mira: [0, 9, -84], fov: 48};   // cámaras del mundo `pueblo`: a nivel de calle y hacia el edificio del fondo
const TY = 1330;   // el título de la toma 0 y el de la pregunta van debajo del objeto gigante, sin taparlo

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
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'canasta', p: [0, 0, 0]}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, 1.2, 0], fov: 40}, titulo: ['¿Pondrías todos los huevos', 'en la misma canasta?'], ty: 600}]},
 74: {rotulo: 'CYBER MONDAY', suma: '= Una parte quedó debiendo', claves: [{ic: 'reloj', t: 'US$ 17,5 M por minuto', d: 1.9}, {ic: 'robot', t: 'IA: +91 % de visitas', d: 3.0}, {ic: 'tarjeta', t: 'Pagar después: récord', d: 2.4}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'torre', pantalla: scrTorre('CYBER MONDAY', 'US$ 15.600 M', 'EN UN SOLO DÍA')}, seed: 31}, cam: {de: [-70, 96, 190], a: [-22, 100, 116], mira: [0, 128, -3], fov: 44}, titulo: ['US$ 15.600 millones', 'en un solo día'], td2: 1.9, bloom: .3},
  {seg: 1, set: 'calle', o: {pantalla: scrTexto('CYBER MONDAY · EE. UU.', 'RÉCORD'), gente: 64, seed: 32}, cam: {de: [1.5, 4, -56], a: [0, 7, -92], mira: [0, 15, -150], fov: 46}, tag: 'Adobe Analytics · 1 dic 2026'},
  {seg: 2, set: 'ciudad', o: {hora: 'atardecer', seed: 33}, cam: {de: [-50, 16, 158], a: [-10, 26, 126], mira: [0, 34, 0], fov: 44}, grande: {t: 'US$ 17,5 M', s: 'Por minuto · hora pico', d: 1.9}},
  {seg: 3, set: 'servidores', o: {}, grande: {t: '+91 %', s: 'Visitas desde IA', d: 2.9}},
  {seg: 4, set: 'telefono', o: {draw: scrCuotas}},
  {seg: 5, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [-1.6, 0, .9], ry: .3, s: 1.5}, {t: 'contrato', p: [2, 0, -.4], ry: -.2, titulo: 'RESUMEN DE CUENTA', sello: 'A PAGAR'}]}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'calendario', p: [-.4, 0, -.6], dia: '?', mes: 'CUOTAS'}, {t: 'tarjeta', p: [3, 0, 1.4], ry: .3, s: 1.4}, {t: 'monedas', p: [-3.8, 0, 1.4], n: 4}]}, titulo: ['¿Cuántas cuotas tenés', 'abiertas ahora mismo?'], ty: 600}]},
 75: {rotulo: 'ENCUESTA INQUILINA', suma: '= Pedir prestado para tener techo', claves: [{ic: 'sube', t: 'En 2025: 37 %', d: 1.9}, {ic: 'casa', t: 'Alquiler: + de la mitad', d: 2.2}, {ic: 'moneda', t: '72 %: para el alquiler', d: 2.1}], tomas: [
  {seg: 0, set: 'barrio', o: {luz: .12, seed: 42}, titulo: ['Casi 6 de cada 10 inquilinos', 'pidieron plata prestada'], td2: 1.8},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'ENCUESTA INQUILINA 2026', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'AMBA · 1.245 casos · ago–sep 2026'},
  {seg: 2, set: 'grafico', o: {barras: [{v: 37, t: '37 %', s: '2025'}, {v: 59, t: '59 %', s: '2026', hi: true}], bw: 14, bg: 16}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'casa', p: [0, 0, 0], s: 1.5}, {t: 'billetes', p: [-4, 0, 1.4], n: 6}, {t: 'monedas', p: [3.4, 0, 1.6], n: 4}]}, grande: {t: '53 %', s: 'Más de medio ingreso al alquiler', d: 1.2}},
  {seg: 4, set: 'plaza', o: {cols: 10, filas: 10, sep: 2.5, jit: .3, resalta: (i) => (i * 37) % 100 < 72, rl: 22}, cam: {de: [-14, 30, 30], a: [0, 36, 22], mira: [0, 0, 1], fov: 44}, grande: {t: '72 %', s: 'Lo usó para pagar el alquiler', d: 2.1, y: 600}},
  {seg: 5, set: 'plaza', o: {cols: 5, filas: 2, sep: 2.6, jit: .2, resalta: (i) => i === 7, rl: 30}, cam: {de: [-8, 11, 25], a: [0, 10, 21], mira: [0, 1, 0], fov: 44}, bloom: .35},
  {seg: 6, set: 'barrio', o: {luz: .12, seed: 42}, cam: {de: [-34, 13, 146], a: [-16, 9, 124], mira: [0, 4, 87], fov: 46}, titulo: ['¿A quién le pedirías', 'para llegar al alquiler?'], ty: 600}]},
 76: {rotulo: 'LA MESA DE NAVIDAD', suma: '= Una noche. Y después, las cuotas', claves: [{ic: 'sube', t: 'Espumante: +55 %', d: 4.8}, {ic: 'baja', t: 'Pan dulce: −18 %', d: 3.2}, {ic: 'tarjeta', t: '14 % paga en cuotas', d: 5.5}], tomas: [
  {seg: 0, set: 'calle', o: {pantalla: scrTexto('CANASTA NAVIDEÑA 2026', '$ 115.853'), gente: 64, seed: 34}, titulo: ['La mesa de Navidad', 'cuesta $ 115.853'], td2: 2.4},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'pandulce', p: [-1.6, 0, .6], s: 1.25}, {t: 'botella', p: [1.2, 0, -.6], s: 1.2}, {t: 'calendario', p: [2.6, 0, -3], dia: '24', ry: -.3}]}, tag: 'Focus Market · diciembre 2026', grande: {t: '+21 %', s: 'Contra diciembre de 2025', d: 3.3}},
  {seg: 2, set: 'grafico', o: {barras: [{v: 10500, t: '$ 10.500', s: '2025'}, {v: 16300, t: '$ 16.300', s: '2026', hi: true}], bw: 14, bg: 16}, grande: {t: '+55 %', s: 'Espumante de fresa · 750 cc', c: '#ff8a5a', d: 4.7, y: 930}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'pandulce', p: [0, 0, -.6], s: 1.15}, {t: 'monedas', p: [3.6, 0, 1.2], n: 5}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, 1.2, 0], fov: 40}, grande: {t: '−18 %', s: 'Pan dulce con chips de chocolate', c: '#5ee08f', d: 3.2}},
  {seg: 4, set: 'plaza', o: {cols: 10, filas: 10, sep: 2.5, jit: .3, resalta: (i) => (i * 37) % 100 < 69, rl: 22}, cam: {de: [-14, 30, 30], a: [0, 36, 22], mira: [0, 0, 1], fov: 44}, grande: {t: '69 %', s: 'Busca promociones y descuentos', d: 2.8, y: 600}},
  {seg: 5, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [-1.8, 0, .8], ry: .3, s: 1.4}, {t: 'contrato', p: [2, 0, -.4], ry: -.2, titulo: 'RESUMEN DE TARJETA', sello: 'EN CUOTAS'}]}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'pandulce', p: [-1.2, 0, .8], s: 1.0}, {t: 'botella', p: [1.4, 0, -.2], s: 1.0}, {t: 'tarjeta', p: [3.2, 0, 1.8], ry: .4, s: 1.3}, {t: 'billetes', p: [-3.8, 0, 1.6], n: 4}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [0, .8, .4], fov: 40}, titulo: ['¿La pagás de contado', 'o en cuotas?'], ty: 600}]},
 77: {rotulo: 'REMESAS', suma: '= De una persona a otra', claves: [{ic: 'sube', t: 'Récord desde 1993', d: 2.6}, {ic: 'banco', t: 'Dato: Banco de México', d: 2.0}, {ic: 'red', t: '99 % por transferencia', d: 3.5}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'atardecer', seed: 35}, titulo: ['México recibió', 'US$ 6.069 millones en un mes'], td2: 1.5},
  {seg: 1, set: 'ronda', o: {tipo: 'personas', n: 12, R: 9, dur: 2.6, fd: .008}, tag: 'Remesas · octubre 2026'},
  {seg: 2, set: 'montana', o: {}, grande: {t: 'RÉCORD', s: 'Desde que hay registros · 1993', d: 2.4}},
  {seg: 3, set: 'calle', o: {banco: 'BANCO DE MÉXICO', bl: .2, seed: 36}, cam: {de: [0, 3, -20], a: [0, 5.5, -58], mira: [0, 14, -120], fov: 48}, bloom: .3},
  {seg: 4, set: 'telefono', o: {draw: scrEnvio, tela: '#1f3a34'}},
  {seg: 5, set: 'ronda', o: {tipo: 'personas', n: 12, R: 9, dur: 2.6, fd: .008}, cam: {de: [12, 7, 22], a: [-4, 9.5, 25], mira: [0, 1.4, 0], fov: 46}, toff: 6},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'telefono', p: [-.4, 0, 1.6], ry: .2, s: 1.5, draw: esc(scrEnvio)}, {t: 'billetes', p: [3.2, 0, 1.2], n: 6}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [-.2, .2, .4], fov: 40}, titulo: ['¿Alguna vez le mandaste', 'plata a alguien?'], ty: 600}]},
 78: {rotulo: 'EL ROBO', suma: '= Volvió menos del 0,5 %', claves: [{ic: 'alerta', t: 'El mayor robo cripto', d: 1.0}, {ic: 'lupa', t: 'FBI: Corea del Norte', d: 1.2}, {ic: 'candado', t: 'Volvieron US$ 27,8 M', d: 3.8}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', seed: 37}, cam: {de: [120, 90, 230], a: [60, 70, 170], mira: [0, 30, 0], fov: 42}, titulo: ['Robaron US$ 6.300 millones', 'recuperaron 27,8 millones'], td2: 3.4},
  {seg: 1, set: 'servidores', o: {c1: 0xff5a4a, c2: 0xffb84a}, tag: 'Binance · 29 oct 2026'},
  {seg: 2, set: 'boveda', o: {abierta: true, vacia: true}, grande: {t: 'US$ 6.300 M', s: 'El mayor robo cripto de la historia', d: .8}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'INVESTIGACIÓN', sello: 'FBI', chica: true}, {t: 'lupa', p: [-1.3, 0, 1.9]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 4, set: 'boveda', o: {}, cam: {de: [-4, 5, 22], a: [-8, 6.5, -4], mira: [-14.5, 6, -18], fov: 46}, grande: {t: 'US$ 27,8 M', s: 'Fondos congelados que volvieron', d: 3.6}},
  {seg: 5, set: 'grafico', o: {barras: [{v: 6300, t: '6.300 M', s: 'ROBADO'}, {v: 27.8, t: '27,8 M', s: 'VOLVIÓ', hi: true}], bw: 14, bg: 16}},
  {seg: 6, set: 'telefono', o: {draw: scrSaldo, tela: '#3a2f22', manga: 0x4a5a48}, titulo: ['¿Sabés quién', 'cuida tu plata?'], ty: 590}]},
 79: {rotulo: 'DÓLARES EN OCTUBRE', suma: '= Cuando dudamos, compramos dólares', claves: [{ic: 'moneda', t: 'US$ 3.020 M comprados', d: 1.8}, {ic: 'manos', t: '2 compran, 1 vende', d: 2.4}, {ic: 'banco', t: 'US$ 500 M al banco', d: 2.1}], tomas: [
  {seg: 0, set: 'plaza', o: {cols: 70, filas: 52, sep: 1.9, cada: 0, fd: .0065, rl: 46}, cam: {de: [-30, 16, 62], a: [0, 40, 78], mira: [0, 0, -24], fov: 46}, titulo: ['1,7 millones de argentinos', 'compraron dólares en un mes'], td2: 2.3},
  {seg: 1, set: 'calle', o: {banco: 'BANCO CENTRAL', bl: .2, seed: 38}, cam: {de: [0, 3, -20], a: [0, 5.5, -58], mira: [0, 14, -120], fov: 48}, bloom: .3, tag: 'BCRA · datos de octubre 2026'},
  {seg: 2, set: 'montana', o: {}, grande: {t: 'US$ 3.020 M', s: 'En billetes, en un mes', d: 1.8}},
  {seg: 3, set: 'plaza', o: {cols: 30, filas: 12, cada: 3}, cam: {de: [-16, 13, 32], a: [3, 10, 25], mira: [0, 1.2, 0], fov: 46}, grande: {t: '2 A 1', s: 'Compradores por cada vendedor', d: 2.4, y: 600}},
  {seg: 4, set: 'boveda', o: {}, cam: {de: [3, 5, 24], a: [8, 6.5, -2], mira: [14.5, 6, -16], fov: 46}, grande: {t: 'US$ 500 M', s: 'Quedaron depositados en bancos', d: 2.1}},
  {seg: 5, set: 'dormitorio', o: {}, bloom: .22},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'billetes', p: [.4, 0, .6], n: 8}, {t: 'monedas', p: [-3.6, 0, 1.4], n: 5}]}, titulo: ['¿En qué ahorrás cuando', 'no sabés qué va a pasar?'], ty: 600}]},
 80: {rotulo: 'A QUIÉN LE DEBEN', suma: '= La deuda ahora tiene tasa', claves: [{ic: 'manos', t: 'Familia: de 26 a 17 %', d: 3.0}, {ic: 'tarjeta', t: 'Tarjeta: de 16 a 32 %', d: 3.4}, {ic: 'moneda', t: 'Billeteras: 7 a 18 %', d: 2.3}], tomas: [
  {seg: 0, set: 'plaza', o: {cols: 28, filas: 14, resalta: (n, i, j) => (i + j) % 2 === 0}, cam: {de: [-36, 40, 60], a: [-8, 24, 44], mira: [0, 0, 0], fov: 44}, titulo: ['La mitad de los hogares', 'con chicos tiene deudas'], td2: 1.2},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'ENCUESTA A HOGARES', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'UNICEF · 1.865 hogares · sept 2026'},
  {seg: 2, set: 'ronda', o: {tipo: 'personas', n: 8, R: 8, dur: 2.2, fd: .008}, grande: {t: 'DE 26 A 17 %', s: 'Préstamos de familia y amigos', d: 3.0, y: 620}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [0, 0, .4], ry: .25, s: 1.9}, {t: 'contrato', p: [-4.2, 0, -.8], ry: .3, titulo: 'RESUMEN DE TARJETA'}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [-.4, .2, .4], fov: 40}, grande: {t: 'DE 16 A 32 %', s: 'Deuda con tarjeta de crédito', d: 3.3}},
  {seg: 4, set: 'grafico', o: {barras: [{v: 7, t: '7 %', s: '2025'}, {v: 18, t: '18 %', s: '2026', hi: true}], bw: 14, bg: 16}},
  {seg: 5, set: 'telefono', o: {draw: scrApp, manga: 0x3a4a6b}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'telefono', p: [1.2, 0, 1.8], ry: -.2, s: 1.5, draw: esc(scrApp)}, {t: 'billetes', p: [-3, 0, .8], n: 4}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [-.2, .2, .4], fov: 40}, titulo: ['¿A quién le pedís primero:', 'a un conocido o a una app?'], ty: 600}]},
 81: {rotulo: 'CÓMO PAGAMOS', suma: '= Plata que viaja sin que la toquen', claves: [{ic: 'baja', t: 'Cajeros: −25 %', d: 2.2}, {ic: 'sube', t: 'QR: +56 %', d: 3.8}, {ic: 'calendario', t: 'Casi 4 M por día', d: 1.1}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'banco', texto: 'BANCO'}, rio: false, seed: 39}, cam: {de: [-60, 70, 230], a: [-18, 26, 120], mira: [0, 22, -14], fov: 44}, titulo: ['Los cajeros se están', 'quedando sin gente'], td2: 2.1},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'INFORME DE PAGOS', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'BCRA · Pagos minoristas · oct 2026'},
  {seg: 2, set: 'calle', o: {gente: 10, seed: 41}, grande: {t: '−25 %', s: 'Extracciones en cajeros', c: '#ff8a5a', d: 2.1}},
  {seg: 3, set: 'telefono', o: {draw: scrQR}},
  {seg: 4, set: 'plaza', o: {cols: 30, filas: 16, cada: 0}, cam: {de: [-30, 5, 56], a: [4, 9, 40], mira: [0, 7, 0], fov: 46}, grande: {t: '3,9 M', s: 'Pagos con QR por día', d: 1.0, y: 620}},
  {seg: 5, set: 'mesa', o: {objetos: [{t: 'billetes', p: [-2.6, 0, .6], n: 6}, {t: 'monedas', p: [-3.6, 0, 2.2], n: 3}, {t: 'telefono', p: [2, 0, .2], ry: -.25, s: 1.4, draw: esc(scrQR)}]}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'billetes', p: [0, 0, .6], n: 8}, {t: 'monedas', p: [3.4, 0, 1.6], n: 4}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [0, .4, .4], fov: 40}, titulo: ['¿Cuándo fue la última vez', 'que pagaste en efectivo?'], ty: 600}]},
 82: {rotulo: 'CRÉDITO PYME', suma: '= Que alguien confíe en vos', sumad: 3.1, claves: [{ic: 'chart', t: '33.736 operaciones', d: 1.9}, {ic: 'reloj', t: '69 %: hasta 90 días', d: 2.7}, {ic: 'escudo', t: '82,5 % con garante', d: 1.6}], tomas: [
  {seg: 0, set: 'ronda', o: {n: 12, dur: 1}, titulo: ['Pagaban 49,5 % de tasa', 'hoy pagan 27,3 %'], td2: 4.9},
  {seg: 1, set: 'grafico', o: {barras: [{v: 49.54, t: '49,5 %', s: 'OCT 2025'}, {v: 27.32, t: '27,3 %', s: 'OCT 2026', hi: true}], bw: 14, bg: 16, alto: 23}, tag: 'Índice de Financiamiento PyME · oct 2026'},
  {seg: 2, set: 'calle', o: {gente: 64, seed: 43}, grande: {t: '33.736', s: 'Operaciones en un mes', d: 1.8}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'calendario', p: [-1.6, 0, -.6], dia: '90', mes: 'DÍAS'}, {t: 'contrato', p: [1.9, 0, 1], ry: -.2, titulo: 'PAGARÉ', firma: true}]}, grande: {t: '69 %', s: 'A 90 días o menos', d: 2.7}},
  {seg: 4, f: [0, .55], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'GARANTÍA', firma: true, sello: 'AVALADO'}, {t: 'monedas', p: [3.2, 0, 1], n: 5}]}, cam: {de: [-4, 10, 11], a: [0, 8.4, 9], mira: [0, 0, .5], fov: 40}, grande: {t: '82,5 %', s: 'Del monto, con una SGR de garante', d: 1.6}},
  {seg: 4, f: [.55, 1], set: 'ronda', o: {tipo: 'personas', n: 3, R: 4, dur: .8, fd: .008}, cam: {de: [-7, 6, 14], a: [2, 5, 11], mira: [0, 1.4, 0], fov: 46}},
  {seg: 5, set: 'ronda', o: {n: 12, dur: 1}, cam: {de: [96, 10, 120], a: [70, 22, 100], mira: [0, 18, 0], fov: 46}, toff: 8},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'GARANTÍA', firma: true}, {t: 'lupa', p: [-3.4, 0, 1.6]}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, .4, 0], fov: 40}, titulo: ['¿Saldrías de garante', 'de alguien?'], ty: 600}]},
 83: {rotulo: 'UPI · INDIA', suma: '= De un celular a otro, al instante', claves: [{ic: 'chart', t: '24.720 M en noviembre', d: 1.7}, {ic: 'sube', t: 'Récord: 824 M por día', d: 1.6}, {ic: 'porciento', t: '+21 % en un año', d: .9}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'torre', pantalla: scrTorre('PAGOS POR SEGUNDO', '9.500', 'INDIA · UPI')}, seed: 44}, cam: {de: [-70, 96, 190], a: [-22, 100, 116], mira: [0, 128, -3], fov: 44}, titulo: ['9.500 pagos', 'por segundo'], td2: 1.4, bloom: .3},
  {seg: 1, set: 'telefono', o: {draw: scrUPI, tela: '#1f3a34', manga: 0x8a5a3a}, tag: 'India · NPCI · noviembre 2026'},
  {seg: 2, set: 'servidores', o: {c1: 0xffb84a, c2: 0x40ff9a}, grande: {t: '24.720 M', s: 'Pagos en noviembre', d: 1.6}},
  {seg: 3, set: 'plaza', o: {cols: 70, filas: 52, sep: 1.9, cada: 0, fd: .0065, rl: 46}, cam: {de: [-30, 16, 62], a: [0, 40, 78], mira: [0, 0, -24], fov: 46}, grande: {t: '824 M', s: 'Pagos por día · récord', d: 1.5, y: 620}},
  {seg: 4, set: 'grafico', o: {barras: [{v: 100, t: '', s: 'NOV 2025'}, {v: 121, t: '+21 %', s: 'NOV 2026', hi: true}], bw: 14, bg: 16}},
  {seg: 5, set: 'ronda', o: {tipo: 'personas', n: 16, R: 10, dur: 2.4, fd: .008}},
  {seg: 6, set: 'calle', o: {gente: 64, seed: 45}, titulo: ['¿Te imaginás un país', 'entero pagando así?'], ty: 600}]},
 84: {rotulo: 'LA LICENCIA', suma: '= La pelea es por quién cuida tu plata', sumad: 3.6, claves: [{ic: 'calendario', t: 'Pedida en mayo de 2025', d: 1.3}, {ic: 'banco', t: '1.ª en más de 6 años', d: 3.0}, {ic: 'reloj', t: 'Banco en 9 a 12 meses', d: 3.1}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'banco', texto: 'BANCO'}, rio: false, seed: 51}, cam: {de: [-60, 70, 230], a: [-18, 26, 120], mira: [0, 22, -14], fov: 44}, titulo: ['La billetera ya tiene', 'permiso para ser un banco'], td2: 2.5},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'LICENCIA BANCARIA', sello: 'APROBADA', chica: true}, {t: 'lupa', p: [-1.3, 0, 1.9]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'Mercado Pago · BCRA · dic 2026'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'contrato', p: [-1.2, 0, 0], titulo: 'SOLICITUD DE LICENCIA', firma: true}, {t: 'telefono', p: [2.6, 0, 1.2], ry: -.25, s: 1.4, draw: esc(scrSaldo)}]}, grande: {t: 'MAYO 2025', s: 'Pidió la licencia bancaria', d: 1.3}},
  {seg: 3, set: 'calle', o: {banco: 'BANCO', bl: .2, seed: 52}, cam: {de: [0, 3, -20], a: [0, 5.5, -58], mira: [0, 14, -120], fov: 48}, bloom: .3, grande: {t: '+ 6 AÑOS', s: 'Sin una licencia bancaria nueva', d: 2.9}},
  {seg: 4, set: 'servidores', o: {}, grande: {t: '9 A 12 MESES', s: 'Para operar como banco', d: 3.1}},
  {seg: 5, set: 'boveda', o: {}, cam: {de: [0, 4.6, 24], a: [0, 6.6, 2], mira: [0, 7.2, -29], fov: 46}, bloom: .2},
  {seg: 6, set: 'telefono', o: {draw: scrSaldo, manga: 0x3a4a6b}, titulo: ['¿Dónde cobrás: en un banco', 'o en una aplicación?'], ty: 590}]},
 85: {rotulo: 'LA CUENTA', suma: '= Sale de ahorros, familia o deuda', sumad: 3.4, claves: [{ic: 'carrito', t: 'Canasta: $ 2.090.646', d: 2.3}, {ic: 'moneda', t: 'Mínima: $ 523.797', d: 2.4}, {ic: 'persona', t: 'Pobres: 1,63 millones', d: 2.3}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'atardecer', seed: 53}, titulo: ['La jubilación mínima cubre', 'el 25 % de la canasta'], td2: 1.5},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'CANASTA DEL JUBILADO', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'Defensoría de la Tercera Edad · ANSES'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'canasta', p: [-.6, 0, 0]}, {t: 'billetes', p: [3.4, 0, 1.4], n: 4}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, 1.2, 0], fov: 40}, grande: {t: '$ 2.090.646', s: 'Canasta del jubilado · por mes', d: 2.3}},
  {seg: 3, set: 'grafico', o: {barras: [{v: 2090646, t: '$ 2,09 M', s: 'CANASTA'}, {v: 523797, t: '$ 523.797', s: 'MÍNIMA + BONO', hi: true}], bw: 14, bg: 16}},
  {seg: 4, set: 'plaza', o: {cols: 70, filas: 52, sep: 1.9, cada: 0, fd: .0065, rl: 46}, cam: {de: [-30, 16, 62], a: [0, 40, 78], mira: [0, 0, -24], fov: 46}, grande: {t: '1,63 M', s: 'Jubilados pobres · informe privado', d: 2.3, y: 620}},
  {seg: 5, set: 'ronda', o: {tipo: 'personas', n: 6, R: 7, dur: 2.2, fd: .008}, grande: {t: '+83 %', s: 'En nueve meses', d: .3, y: 620}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'calendario', p: [.2, 0, 3.4], dia: '30', mes: 'FIN DE MES'}, {t: 'monedas', p: [3.6, 0, 4.6], n: 3}, {t: 'billetes', p: [-3.4, 0, 4.4], n: 2}]}, titulo: ['¿Cómo llega a fin de mes', 'un jubilado de tu familia?'], ty: 520}]},
 86: {rotulo: 'NAVIDAD A CRÉDITO', suma: '= El regalo hoy. La cuenta, después', sumad: 4.2, claves: [{ic: 'baja', t: 'Regalos: −21 %', d: 2.1}, {ic: 'tarjeta', t: '3 de 4: con tarjeta', d: .8}, {ic: 'reloj', t: 'Jóvenes: 63 % en cuotas', d: 2.0}], tomas: [
  {seg: 0, set: 'calle', o: {pantalla: scrTexto('REGALOS EN CUOTAS · EE. UU.', '38 %'), gente: 64, seed: 54}, titulo: ['Casi 4 de cada 10 no van', 'a pagar las cuotas a tiempo'], td2: 4.4, bloom: .3},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'regalo', p: [-1.6, 0, .2], s: 1.2}, {t: 'regalo', p: [1.6, 0, -1], s: .9, c: 0x2e6b4a, ry: .4}, {t: 'tarjeta', p: [2.6, 0, 1.8], ry: .3, s: 1.3}]}, tag: 'Encuesta de NerdWallet · nov 2026'},
  {seg: 2, set: 'grafico', o: {barras: [{v: 1100, t: 'US$ 1.100', s: '2025'}, {v: 879, t: 'US$ 879', s: '2026', hi: true}], bw: 14, bg: 16}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [0, 0, .4], ry: .25, s: 1.9}, {t: 'regalo', p: [-4, 0, -1], s: .9}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [-.4, .2, .4], fov: 40}, grande: {t: '3 DE 4', s: 'Pagan los regalos con tarjeta', d: .8}},
  {seg: 4, set: 'plaza', o: {cols: 10, filas: 10, sep: 2.5, jit: .3, resalta: (i) => (i * 37) % 100 < 63, rl: 22}, cam: {de: [-14, 30, 30], a: [0, 36, 22], mira: [0, 0, 1], fov: 44}, grande: {t: '63 %', s: 'De los más jóvenes: pagar después', d: 2.0, y: 600}},
  {seg: 5, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [-1.8, 0, .8], ry: .3, s: 1.4}, {t: 'contrato', p: [2, 0, -.4], ry: -.2, titulo: 'RESUMEN DE TARJETA', sello: 'A PAGAR'}]}, grande: {t: '1 DE 4', s: 'Con tarjeta, no espera pagar todo a tiempo', d: .9}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'regalo', p: [-1.9, 0, 2.2], s: .9}, {t: 'calendario', p: [1.6, 0, 3.2], dia: '1', mes: 'ENERO', ry: -.2}, {t: 'tarjeta', p: [-.2, 0, 6], ry: .4, s: 1.1}]}, titulo: ['¿Los regalos los pagás', 'ahora o en enero?'], ty: 520}]},
 87: {rotulo: 'BANCO DE JAPÓN', suma: '= Pedir prestado sale más caro', sumad: 3.1, claves: [{ic: 'porciento', t: 'Hoy: 1,25 %', d: 1.6}, {ic: 'calendario', t: '18 dic: a 1,5 %', d: 3.4}, {ic: 'sube', t: 'Inflación: meta 2 %', d: 3.0}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'torre', pantalla: scrTorre('BANCO DE JAPÓN', '1,25 %', 'TASA DE REFERENCIA')}, seed: 55}, cam: {de: [-70, 96, 190], a: [-22, 100, 116], mira: [0, 128, -3], fov: 44}, titulo: ['Japón está por subir', 'la tasa otra vez'], td2: 3.5, bloom: .3},
  {seg: 1, set: 'calle', o: {banco: 'BANCO DE JAPÓN', bl: .2, seed: 56}, cam: {de: [0, 3, -20], a: [0, 5.5, -58], mira: [0, 14, -120], fov: 48}, bloom: .3, tag: 'Reuters · 30 nov 2026'},
  {seg: 2, set: 'boveda', o: {}, cam: {de: [3, 5, 24], a: [8, 6.5, -2], mira: [14.5, 6, -16], fov: 46}, grande: {t: '1,25 %', s: 'Tasa del Banco de Japón', d: 1.6}},
  {seg: 3, set: 'grafico', o: {barras: [{v: 1.25, t: '1,25 %', s: 'HOY'}, {v: 1.5, t: '1,5 %', s: '18 DIC', hi: true}], bw: 14, bg: 16}},
  {seg: 4, set: 'calle', o: {gente: 64, seed: 57}, grande: {t: '2 %', s: 'La inflación llegó a la meta', d: 3.0}},
  {seg: 5, set: 'mesa', o: {objetos: [{t: 'contrato', p: [-.8, 0, 0], titulo: 'PRÉSTAMO', firma: true}, {t: 'monedas', p: [2.8, 0, .8], n: 6}]}},
  {seg: 6, set: 'telefono', o: {draw: scrCuota, tela: '#3a2f22', manga: 0x4a5a48}, titulo: ['¿Sabés qué tasa pagás', 'por lo que debés?'], ty: 590}]},
 88: {rotulo: 'DÓLARES DEL CENTRAL', suma: '= El respaldo de una promesa de pago', sumad: 2.9, claves: [{ic: 'moneda', t: 'Dic: US$ 99 M en 3 días', d: 2.6}, {ic: 'candado', t: 'Reservas: US$ 49.166 M', d: 2.0}, {ic: 'calendario', t: '9 ene: US$ 4.400 M', d: 2.8}], tomas: [
  {seg: 0, set: 'montana', o: {}, titulo: ['El Banco Central compró', 'US$ 16.584 millones en 2026'], td2: 2.8},
  {seg: 1, set: 'calle', o: {banco: 'BANCO CENTRAL', bl: .2, seed: 58}, cam: {de: [0, 3, -20], a: [0, 5.5, -58], mira: [0, 14, -120], fov: 48}, bloom: .3, tag: 'Dato al 3 de diciembre de 2026'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'billetes', p: [.4, 0, .6], n: 8}, {t: 'calendario', p: [2.6, 0, -3], dia: '3', mes: 'DICIEMBRE', ry: -.3}]}, grande: {t: 'US$ 99 M', s: 'Comprados en tres días de diciembre', d: 2.6}},
  {seg: 3, set: 'boveda', o: {}, cam: {de: [-4, 5, 22], a: [-8, 6.5, -4], mira: [-14.5, 6, -18], fov: 46}, grande: {t: 'US$ 49.166 M', s: 'Reservas brutas', d: 2.0}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'calendario', p: [-1.6, 0, -.6], dia: '9', mes: 'ENERO'}, {t: 'contrato', p: [1.9, 0, 1], ry: -.2, titulo: 'BONOS', sello: 'A PAGAR'}]}, grande: {t: 'US$ 4.400 M', s: 'En bonos · vencen el 9 de enero', d: 2.8}},
  {seg: 5, set: 'montana', o: {}, cam: {de: [0, 22, 124], a: [58, 30, 96], mira: [40, 9, 20], fov: 44}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'PAGARÉ', firma: true}, {t: 'monedas', p: [3.2, 0, 1.2], n: 5}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, .4, 0], fov: 40}, titulo: ['¿Tenés un respaldo para', 'cuando llegan los vencimientos?'], ty: 600}]},
 89: {rotulo: 'PARA LLEGAR A FIN DE MES', suma: '= Más a un conocido que al banco', sumad: 2.8, claves: [{ic: 'caja', t: '34 % usó ahorros', d: 1.0}, {ic: 'banco', t: '14,7 %: banco o financiera', d: 1.1}, {ic: 'manos', t: '17,4 %: familia o amigos', d: .9}], tomas: [
  {seg: 0, set: 'barrio', o: {luz: .12, seed: 47}, titulo: ['1 de cada 10 hogares', 'vendió sus cosas'], td2: 1.6},
  {seg: 1, set: 'grafico', o: {barras: [{v: 5.6, t: '5,6 %', s: '2016'}, {v: 10.8, t: '10,8 %', s: '2026', hi: true}], bw: 14, bg: 16, alto: 23}, tag: 'Instituto Gino Germani · UBA · 2.º trim. 2026'},
  {seg: 2, set: 'dormitorio', o: {}, bloom: .22, grande: {t: '34 %', s: 'Usó sus ahorros para los gastos', d: 1.0}},
  {seg: 3, set: 'calle', o: {banco: 'BANCO', bl: .2, seed: 59}, cam: {de: [0, 3, -20], a: [0, 5.5, -58], mira: [0, 14, -120], fov: 48}, bloom: .3, grande: {t: '14,7 %', s: 'Pidió a un banco o financiera', d: 1.1}},
  {seg: 4, set: 'ronda', o: {tipo: 'personas', n: 8, R: 8, dur: 2.2, fd: .008}, grande: {t: '17,4 %', s: 'Le pidió a familia o amigos', d: .9, y: 620}},
  {seg: 5, set: 'ronda', o: {tipo: 'personas', n: 12, R: 9, dur: 2.6, fd: .008}, cam: {de: [12, 7, 22], a: [-4, 9.5, 25], mira: [0, 1.4, 0], fov: 46}, toff: 6},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'telefono', p: [1.2, 0, 2.6], ry: -.2, s: 1.4, draw: esc(scrApp)}, {t: 'billetes', p: [-2.4, 0, 3.4], n: 4}]}, titulo: ['¿A quién le pedirías', 'primero?'], ty: 520}]},
 90: {rotulo: 'CÓMO SE PAGA UN 0 KM', suma: '= Un grupo que se financia entre sí', sumad: 3.0, claves: [{ic: 'porciento', t: '52,3 % con crédito', d: 2.3}, {ic: 'carrito', t: 'Marcas: 42,6 %', d: 2.9}, {ic: 'manos', t: 'Planes: 41,2 %', d: 1.6}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', seed: 60}, cam: {de: [120, 90, 230], a: [60, 70, 170], mira: [0, 30, 0], fov: 42}, titulo: ['Más de la mitad de los 0 km', 'se compran a crédito'], td2: 2.2},
  {seg: 1, set: 'calle', o: {pantalla: scrTexto('PATENTAMIENTOS · NOV 2026', '38.766'), gente: 64, seed: 61}, cam: {de: [1.5, 4, -56], a: [0, 7, -92], mira: [0, 15, -150], fov: 46}, tag: 'ACARA · noviembre 2026', bloom: .2},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'auto', p: [-.8, 0, -.4], ry: -.6}, {t: 'contrato', p: [3.2, 0, 2.4], ry: -.25, titulo: 'CRÉDITO PRENDARIO', firma: true}]}, grande: {t: '52,3 %', s: 'De los 0 km, con crédito · sept. 2026', d: 2.3}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'auto', p: [0, 0, -.4], ry: -.5, c: 0x8a1f1f}, {t: 'monedas', p: [3.4, 0, 1.6], n: 5}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, 1, 0], fov: 40}, grande: {t: '42,6 %', s: 'Lo presta la financiera de la marca', d: 1.0}},
  {seg: 4, set: 'grafico', o: {barras: [{v: 42.6, t: '42,6 %', s: 'MARCAS'}, {v: 41.2, t: '41,2 %', s: 'PLANES', hi: true}, {v: 13.9, t: '13,9 %', s: 'BANCOS'}], bw: 12, bg: 10, stag: 1.3}},
  {seg: 5, set: 'ronda', o: {tipo: 'personas', n: 12, R: 9, dur: 2.6, fd: .008}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'auto', p: [-.4, 0, 3.6], ry: -.6}, {t: 'billetes', p: [3.4, 0, 5.4], n: 6}]}, titulo: ['¿Cómo pagarías', 'un auto?'], ty: 520}]},
 91: {rotulo: 'COREA DEL SUR', suma: '= Deben más, y deber sale más caro', sumad: 2.8, claves: [{ic: 'sube', t: '+7,7 % en un año', d: .9}, {ic: 'casa', t: '57,9 % con deudas', d: .9}, {ic: 'alerta', t: '6,9 % se atrasó', d: .8}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'atardecer', seed: 69}, cam: {de: [-50, 16, 158], a: [-10, 26, 126], mira: [0, 34, 0], fov: 44}, titulo: ['Un hogar joven en Corea', 'debe más de US$ 75.000'], td2: 2.5},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'ENCUESTA DE HOGARES', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'Corea del Sur · datos a marzo de 2026', grande: {t: '102,8 M', s: 'De wones · hogares de hasta 39 años', d: .5}},
  {seg: 2, set: 'grafico', o: {barras: [{v: 95.48, t: '95,5 M', s: '2025'}, {v: 102.84, t: '102,8 M', s: '2026', hi: true}], bw: 14, bg: 16}},
  {seg: 3, set: 'plaza', o: {cols: 10, filas: 10, sep: 2.5, jit: .3, resalta: (i) => (i * 37) % 100 < 58, rl: 22}, cam: {de: [-14, 30, 30], a: [0, 36, 22], mira: [0, 0, 1], fov: 44}, grande: {t: '57,9 %', s: 'De los hogares tiene deudas', d: .9, y: 600}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'calendario', p: [-1.6, 0, -.6], dia: '!', mes: 'VENCIDA'}, {t: 'tarjeta', p: [2, 0, 1], ry: .3, s: 1.4}]}, grande: {t: '6,9 %', s: 'Se atrasó con un pago en el último año', d: .8}},
  {seg: 5, set: 'calle', o: {banco: 'BANCO DE COREA', bl: .2, seed: 63}, cam: {de: [0, 3, -20], a: [0, 5.5, -58], mira: [0, 14, -120], fov: 48}, bloom: .3, grande: {t: '3,25 %', s: 'La tasa subió a fines de noviembre', d: 1.4}},
  {seg: 6, set: 'telefono', o: {draw: scrApp, manga: 0x3a4a6b}, titulo: ['¿A qué edad tuviste', 'tu primera deuda?'], ty: 590}]},
 92: {rotulo: 'LA TARJETA', suma: '= Se usa si hay cuotas o descuentos', sumad: 3.2, claves: [{ic: 'sube', t: '+2,4 % en un mes', d: 2.0}, {ic: 'baja', t: '−12,1 % en un año', d: 1.0}, {ic: 'documento', t: 'Personales: −7 %', d: 2.0}], tomas: [
  {seg: 0, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'torre', pantalla: scrTorre('DEUDA CON TARJETAS', '$ 26,2 B', 'BILLONES DE PESOS')}, seed: 64}, cam: {de: [-70, 96, 190], a: [-22, 100, 116], mira: [0, 128, -3], fov: 44}, titulo: ['$ 26,2 billones', 'de deuda con la tarjeta'], td: 1.2, td2: 2.8, bloom: .3},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'INFORME DE CRÉDITO', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'First Capital Group · noviembre 2026'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [0, 0, .4], ry: .25, s: 1.9}, {t: 'monedas', p: [-3.8, 0, 1.2], n: 4}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [-.4, .2, .4], fov: 40}, grande: {t: '+2,4 %', s: 'En un mes · 0,6 % sin inflación', d: 2.0}},
  {seg: 3, set: 'grafico', o: {barras: [{v: 100, t: '', s: 'NOV 2025'}, {v: 87.9, t: '−12,1 %', s: 'NOV 2026', hi: true}], bw: 14, bg: 16}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'contrato', p: [-.8, 0, 0], titulo: 'PRÉSTAMO PERSONAL', firma: true}, {t: 'billetes', p: [3, 0, 1], n: 4}]}, grande: {t: '−7 %', s: 'Préstamos personales · en un año', c: '#ff8a5a', d: 2.0}},
  {seg: 5, set: 'calle', o: {pantalla: scrTexto('SE USA SI HAY', 'CUOTAS Y DESCUENTOS'), gente: 64, seed: 65}, cam: {de: [1.5, 4, -56], a: [0, 7, -92], mira: [0, 15, -150], fov: 46}, bloom: .2},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [0, 0, 1.4], ry: .2, s: 1.7}, {t: 'monedas', p: [3.6, 0, 2.6], n: 4}]}, cam: {de: [-5, 10, 13], a: [.5, 8, 10.5], mira: [0, .4, .4], fov: 40}, titulo: ['¿Usás la tarjeta', 'si no hay cuotas?'], ty: 600}]},
 93: {rotulo: 'COMERCIOS PYME', suma: '= Sin ventas, nadie se anima', sumad: 3.9, claves: [{ic: 'baja', t: 'Ventas: −1,2 %', d: 1.4}, {ic: 'carrito', t: 'Alimentos: −4,1 %', d: 3.8}, {ic: 'tarjeta', t: 'Descuentos y cuotas', d: 1.9}], tomas: [
  {seg: 0, set: 'calle', o: {gente: 64, seed: 66}, titulo: ['4 de cada 10 comerciantes', 'están peor que hace un año'], td2: 2.6},
  {seg: 1, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'ENCUESTA A COMERCIOS', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'CAME · 1.184 comercios · nov 2026'},
  {seg: 2, set: 'grafico', o: {barras: [{v: 96.7, t: '96,7', s: 'NOV 2025'}, {v: 95.5, t: '95,5', s: 'NOV 2026', hi: true}], bw: 14, bg: 16}, grande: {t: '−1,2 %', s: 'Ventas minoristas pyme · interanual', c: '#ff8a5a', d: 1.4, y: 930}},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'canasta', p: [-1.2, 0, 0]}, {t: 'botella', p: [2, 0, -.6], s: 1.0}, {t: 'monedas', p: [3.4, 0, 1.6], n: 3}]}, cam: {de: [-4, 9, 12], a: [0, 7.4, 10], mira: [0, 1.2, 0], fov: 40}, grande: {t: '−4,1 %', s: 'Alimentos y bebidas', c: '#ff8a5a', d: 3.6}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'tarjeta', p: [-1.8, 0, .8], ry: .3, s: 1.4}, {t: 'contrato', p: [2, 0, -.4], ry: -.2, titulo: 'PROMOCIÓN', sello: 'SIN INTERÉS'}, {t: 'billetes', p: [-3.6, 0, -1.6], n: 4}]}},
  {seg: 5, set: 'plaza', o: {cols: 10, filas: 10, sep: 2.5, jit: .3, resalta: (i) => (i * 37) % 100 < 54, rl: 22}, cam: {de: [-14, 30, 30], a: [0, 36, 22], mira: [0, 0, 1], fov: 44}, grande: {t: '53,8 %', s: 'No es momento de invertir', d: 1.0, y: 600}},
  {seg: 6, set: 'barrio', o: {luz: .12, seed: 48}, cam: {de: [-34, 13, 146], a: [-16, 9, 124], mira: [0, 4, 87], fov: 46}, titulo: ['¿Le comprás al comercio', 'de tu barrio?'], ty: 600}]},
 // ── Tanda del 8 de diciembre (94–103): toma 0 con el detalle en gigante, tomas de menos de 5,5 s, partículas en todas, sin rastreador ──
 94: {part: {tipo: 'ceniza'}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'barriles', amb: 'incendio', fondo: 'pueblo', particulas: 'ceniza'}, cam: K0('barriles', 1.28), titulo: ['Una tabla y dos barriles', 'Así abrió su banco'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'barriles', amb: 'incendio', fondo: 'pueblo', particulas: 'ceniza'}, cam: KG('barriles')},
  {seg: 1, f: [0, .5], set: 'ruinas', o: {seed: 31}, part: {tipo: 'brasas', color: 0xff8a3a}, tag: 'San Francisco · 1906'},
  {seg: 1, f: [.5, 1], set: 'ruinas', o: {seed: 31}, part: {tipo: 'brasas', color: 0xff8a3a}, cam: {de: [-2.5, 6, 74], a: [1.5, 4.2, 44], mira: [0, 7, -60], fov: 50}, tag: 'San Francisco · 1906'},
  {seg: 2, f: [0, .52], set: 'ruinas', o: {seed: 31, carro: true}, part: {tipo: 'ceniza'}},
  {seg: 2, f: [.52, 1], set: 'mesa', o: {objetos: [{t: 'monedas', p: [-.6, 0, 0], n: 9}, {t: 'billetes', p: [2.8, 0, .6], n: 8}]}, cam: {de: [-5, 8, 13], a: [-1, 5.6, 10.6], mira: [.2, .6, 0], fov: 40}, sfx: 'monedas'},
  {seg: 3, f: [0, .46], set: 'ruinas', o: {seed: 31, banco: 'CERRADO', gente: 14}, part: {tipo: 'ceniza'}, cam: {de: [2.5, 4.5, 44], a: [0, 7, 6], mira: [0, 9, -84], fov: 48}, bloom: .35},
  {seg: 3, f: [.46, 1], set: 'coloso', o: {obj: 'barriles', amb: 'incendio', fondo: 'pueblo', particulas: 'ceniza'}, cam: KC('barriles')},
  {seg: 4, set: 'ronda', o: {tipo: 'personas', n: 14, R: 9, dur: 1.8, fd: .008, fondo: 'pueblo'}, part: {tipo: 'brasas'}},
  {seg: 5, set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'torre'}, seed: 34}, part: {tipo: 'brasas'}, cam: {de: [-90, 30, 200], a: [-40, 70, 150], mira: [0, 96, -18], fov: 44}},
  {seg: 6, set: 'coloso', o: {obj: 'barriles', amb: 'incendio', fondo: 'pueblo', particulas: 'ceniza'}, cam: KO('barriles'), titulo: ['¿Le prestarías a alguien', 'solo por su palabra?'], ty: TY}]},
 95: {part: {tipo: 'polvo', color: 0xcfe0ff}, tomas: [
  {seg: 0, f: [0, .58], set: 'coloso', o: {obj: 'tarjeta', amb: 'noche', particulas: 'polvo'}, cam: K0('tarjeta', 1.28), titulo: ['Pidió la cuenta', 'y no tenía la billetera'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.58, 1], set: 'coloso', o: {obj: 'tarjeta', amb: 'noche', particulas: 'polvo'}, cam: KG('tarjeta')},
  {seg: 1, f: [0, .42], set: 'ciudad', o: {hora: 'noche', seed: 41}, tag: 'Nueva York · 1949'},
  {seg: 1, f: [.42, 1], set: 'calle', o: {seed: 41, gente: 60}, tag: 'Nueva York · 1949'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'LA CUENTA', sello: 'DESPUÉS'}, {t: 'monedas', p: [3.2, 0, 1.2], n: 3}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 3, set: 'coloso', o: {obj: 'tarjeta', amb: 'noche', particulas: 'polvo'}, cam: KC('tarjeta'), grande: {t: '1950', s: 'La primera era de cartón', d: 1.6, y: 1300}},
  {seg: 4, set: 'ronda', o: {tipo: 'personas', n: 12, R: 9, dur: 2, fd: .008}},
  {seg: 5, set: 'plaza', o: {cols: 30, filas: 18, cada: 0}, cam: {de: [-30, 34, 60], a: [-6, 22, 42], mira: [0, 0, 0], fov: 44}, grande: {t: '42.000', s: 'Socios en 1951', d: .9, y: 620}},
  {seg: 6, set: 'coloso', o: {obj: 'tarjeta', amb: 'noche', particulas: 'polvo'}, cam: KO('tarjeta'), titulo: ['¿Cuántas veces pagás', 'con plata que no tenés?'], ty: TY}]},
 96: {part: {tipo: 'papeles'}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'cupon', amb: 'verde', particulas: 'papeles'}, cam: K0('cupon', 1.28), titulo: ['Tu plata y la mitad más', 'en 45 días'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'cupon', amb: 'verde', particulas: 'papeles'}, cam: KG('cupon')},
  {seg: 1, f: [0, .45], set: 'ciudad', o: {hora: 'noche', seed: 51}, part: {tipo: 'polvo', color: 0xbff0c0}, tag: 'Boston · 1920'},
  {seg: 1, f: [.45, 1], set: 'plaza', o: {cols: 34, filas: 20, cada: 0}, part: {tipo: 'polvo', color: 0xbff0c0}, cam: {de: [-34, 36, 64], a: [-8, 22, 44], mira: [0, 0, 0], fov: 44}, grande: {t: '40.000', s: 'Personas le creyeron, aprox.', d: .7, y: 620}},
  {seg: 2, f: [0, .5], set: 'coloso', o: {obj: 'cupon', amb: 'verde', particulas: 'papeles'}, cam: KC('cupon')},
  {seg: 2, f: [.5, 1], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'CUPONES DEL CORREO', chica: true}, {t: 'lupa', p: [.5, 0, 1.3]}]}, part: {tipo: 'polvo'}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 3, set: 'montana', o: {}, part: {tipo: 'billetes'}, grande: {t: 'US$ 15 M', s: 'En ocho meses, aprox.', d: .9, y: 640}},
  {seg: 4, set: 'ronda', o: {tipo: 'personas', n: 16, R: 9, dur: 2.4, fd: .008}, part: {tipo: 'polvo', color: 0xbff0c0}},
  {seg: 5, set: 'boveda', o: {vacia: true}, part: {tipo: 'polvo', color: 0xbfd0ff}, grande: {t: 'US$ 61', s: 'En cupones: todo lo que había', d: 2.5}},
  {seg: 6, set: 'coloso', o: {obj: 'cupon', amb: 'verde', particulas: 'papeles'}, cam: KO('cupon'), titulo: ['¿Desconfiás cuando', 'te prometen demasiado?'], ty: 1400}]},
 97: {part: {tipo: 'nieve'}, tomas: [
  {seg: 0, f: [0, .6], set: 'coloso', o: {obj: 'billete', estilo: 'antiguo', amb: 'azul', particulas: 'nieve', fd: .0011}, cam: K0('billete', 1.28), titulo: ['Inventó el billete', 'y lo condenaron a muerte'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.6, 1], set: 'coloso', o: {obj: 'billete', estilo: 'antiguo', amb: 'azul', particulas: 'nieve', fd: .0011}, cam: KG('billete')},
  {seg: 1, f: [0, .42], set: 'barrio', o: {luz: .3, haz: false, seed: 61}, cam: {de: [-60, 40, 190], a: [-24, 22, 140], mira: [0, 6, 60], fov: 44}, tag: 'Estocolmo · 1661'},
  {seg: 1, f: [.42, 1], set: 'coloso', o: {obj: 'moneda', texto: 'COBRE · COBRE · COBRE · COBRE · ', tinte: 0xe89a66, simbolo: ' ', amb: 'azul', particulas: 'nieve', fd: .0012}, cam: KG('moneda'), tag: 'Estocolmo · 1661'},
  {seg: 2, set: 'coloso', o: {obj: 'billete', estilo: 'antiguo', amb: 'azul', particulas: 'nieve', fd: .0011}, cam: KC('billete')},
  {seg: 3, f: [0, .5], set: 'coloso', o: {obj: 'billete', estilo: 'antiguo', amb: 'azul', particulas: 'papeles', fd: .0011}, cam: KA('billete')},
  {seg: 3, f: [.5, 1], set: 'grafico', o: {serie: [78, 80, 76, 79, 72, 66, 58, 47, 38, 26, 18, 12], color: NARANJA, dur: 2.2, p0: .35}, cam: {de: [-10, 44, 110], a: [22, 30, 84], mira: [10, 26, 0], fov: 44}},
  {seg: 4, set: 'calle', o: {banco: 'CERRADO', bl: .12, autos: false, seed: 62, gente: 10}, cam: {de: [1.5, 6, -26], a: [0, 9.5, -58], mira: [0, 10, -120], fov: 48}, bloom: .3},
  {seg: 5, f: [0, .42], set: 'coloso', o: {obj: 'candado', amb: 'azul', particulas: 'nieve'}, cam: KG('candado')},
  {seg: 5, f: [.42, 1], set: 'ciudad', o: {hora: 'noche', hero: {tipo: 'banco', texto: 'BANCO CENTRAL'}, seed: 63}, tag: 'Suecia · 1668'},
  {seg: 6, set: 'coloso', o: {obj: 'billete', estilo: 'antiguo', amb: 'azul', particulas: 'nieve', fd: .0011}, cam: KO('billete'), titulo: ['¿Por qué confiás', 'en un papel?'], ty: TY}]},
 98: {part: {tipo: 'hojas'}, tomas: [
  {seg: 0, f: [0, .58], set: 'coloso', o: {obj: 'zapallo', amb: 'ocaso', fondo: 'pueblo', particulas: 'hojas'}, cam: K0('zapallo', 1.28), titulo: ['20 vecinos, un garaje', 'y ni un solo peso'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.58, 1], set: 'coloso', o: {obj: 'zapallo', amb: 'ocaso', fondo: 'pueblo', particulas: 'hojas'}, cam: KG('zapallo')},
  {seg: 1, f: [0, .5], set: 'barrio', o: {luz: .3, seed: 71}, tag: 'Bernal · 1.º de mayo de 1995'},
  {seg: 1, f: [.5, 1], set: 'ronda', o: {tipo: 'personas', n: 20, R: 10, dur: 2, fd: .008, fondo: 'pueblo'}, part: {tipo: 'brasas'}, tag: 'Bernal · 1.º de mayo de 1995'},
  {seg: 2, set: 'coloso', o: {obj: 'cupon', texto: 'VALE DE TRUEQUE', sub: 'CLUB DEL TRUEQUE', valor: '1', pie: 'VALE POR UN CRÉDITO', tinta: '#7a3a1c', amb: 'ocaso', fondo: 'pueblo', particulas: 'hojas'}, cam: K0('cupon', 1.25), sfx: 'papel'},
  {seg: 3, set: 'coloso', o: {obj: 'zapallo', amb: 'ocaso', fondo: 'pueblo', particulas: 'hojas'}, cam: KC('zapallo'), tag: '«Todo empezó con un zapallo»'},
  {seg: 4, f: [0, .5], set: 'plaza', o: {cols: 44, filas: 26, cada: 0, fd: .006}, part: {tipo: 'brasas'}, cam: {de: [-44, 40, 80], a: [-10, 24, 52], mira: [0, 0, 0], fov: 44}, grande: {t: '2,5 millones', s: 'De personas · año 2002, estimado', d: 1.2, y: 620}},
  {seg: 4, f: [.5, 1], set: 'ciudad', o: {hora: 'atardecer', seed: 72}, part: {tipo: 'hojas'}, grande: {t: '2,5 millones', s: 'De personas · año 2002, estimado', d: 0, y: 620}},
  {seg: 5, f: [0, .5], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'VALE · 1 CRÉDITO', sello: 'FALSO'}, {t: 'lupa', p: [-.7, 0, 2]}]}, part: {tipo: 'polvo'}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'cupon', texto: 'VALE DE TRUEQUE', sub: 'CLUB DEL TRUEQUE', valor: '1', pie: 'VALE POR UN CRÉDITO', tinta: '#7a3a1c', amb: 'ocaso', fondo: 'pueblo', particulas: 'papeles'}, cam: KA('cupon')},
  {seg: 6, set: 'coloso', o: {obj: 'zapallo', amb: 'ocaso', fondo: 'pueblo', particulas: 'hojas'}, cam: KO('zapallo'), titulo: ['¿Qué cambiarías si mañana', 'no hubiera plata?'], ty: TY}]},
 99: {part: {tipo: 'brasas'}, tomas: [
  {seg: 0, f: [0, .58], set: 'coloso', o: {obj: 'anillo', amb: 'oro'}, cam: K0('anillo', 1.28), titulo: ['Prestaba plata', 'sin cobrar interés'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.58, 1], set: 'coloso', o: {obj: 'anillo', amb: 'oro'}, cam: KG('anillo'), bloom: .2},
  {seg: 1, f: [0, .42], set: 'ciudad', o: {hora: 'atardecer', seed: 81}, tag: 'México · 1775'},
  {seg: 1, f: [.42, 1], set: 'coloso', o: {obj: 'moneda', texto: 'PESOS DE ORO · AÑO 1775 · ', amb: 'oro'}, cam: K0('moneda', 1.2), tag: 'México · 1775', grande: {t: '300.000', s: 'Pesos de oro', d: 1.1, y: 1330}},
  {seg: 2, f: [0, .5], set: 'coloso', o: {obj: 'anillo', amb: 'oro'}, cam: KC('anillo'), bloom: .2},
  {seg: 2, f: [.5, 1], set: 'coloso', o: {obj: 'alcancia', amb: 'oro'}, cam: K0('alcancia', 1.2)},
  {seg: 3, set: 'mesa', o: {objetos: [{t: 'pelota', p: [-1.8, 0, 1.4]}, {t: 'libros', p: [.5, 0, -.4], n: 5}, {t: 'monedas', p: [2.9, 0, 1.7], n: 3}]}, cam: {de: [-6, 9, 15], a: [0, 6.6, 12.6], mira: [0, 1, 0], fov: 40}},
  {seg: 4, set: 'calle', o: {banco: 'MONTE DE PIEDAD', autos: false, bl: .16, seed: 82, gente: 40}, cam: {de: [1.5, 6, -24], a: [0, 9.5, -56], mira: [0, 10, -120], fov: 48}, bloom: .3, grande: {t: '1782', s: 'Empieza el interés fijo', d: 1.2, y: 1260}},
  {seg: 5, set: 'ciudad', o: {hora: 'noche', seed: 83}, grande: {t: '+300', s: 'Sucursales hoy', d: 1.6, y: 620}},
  {seg: 6, set: 'coloso', o: {obj: 'anillo', amb: 'oro'}, cam: KO('anillo'), titulo: ['¿Qué dejarías en prenda', 'si necesitaras plata hoy?'], ty: 1400}]},
 100: {part: {tipo: 'estampillas'}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'libreta', amb: 'alba', particulas: 'estampillas'}, cam: K0('libreta', 1.28), titulo: ['Estampillas en el aula', 'y no eran para cartas'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'libreta', amb: 'alba', particulas: 'estampillas'}, cam: KG('libreta')},
  {seg: 1, f: [0, .45], set: 'barrio', o: {luz: .35, seed: 91}, part: {tipo: 'polvo', color: 0xffd0a8}},
  {seg: 1, f: [.45, 1], set: 'coloso', o: {obj: 'libreta', amb: 'alba', particulas: 'estampillas'}, cam: KC('libreta', .35)},
  {seg: 2, f: [0, .5], set: 'calle', o: {banco: 'CORREO', autos: false, bl: .16, seed: 92, gente: 40}, part: {tipo: 'polvo', color: 0xffd0a8}, cam: {de: [1.5, 6, -24], a: [0, 9.5, -56], mira: [0, 10, -120], fov: 48}, bloom: .3},
  {seg: 2, f: [.5, 1], set: 'coloso', o: {obj: 'cupon', texto: 'ESTAMPILLA DE AHORRO', sub: 'AHORRO ESCOLAR', valor: '$', pie: 'SE PEGA EN LA LIBRETA', tinta: '#8a2a1c', amb: 'alba', particulas: 'estampillas'}, cam: K0('cupon', 1.25)},
  {seg: 3, set: 'coloso', o: {obj: 'alcancia', amb: 'alba', particulas: 'estampillas'}, cam: K0('alcancia', 1.25), grande: {t: '1915', s: 'Nace la Caja de Ahorro', d: 2.4, y: 1330}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'monedas', p: [0, 0, 0], n: 10}]}, part: {tipo: 'polvo'}, cam: {de: [-6, 9.5, 16], a: [-1.5, 7, 12.5], mira: [0, .8, 0], fov: 40}},
  {seg: 5, set: 'grafico', o: {serie: [2, 2, 3, 3, 4, 6, 9, 14, 22, 36, 60, 100], color: NARANJA, dur: 2.6, p0: .3}, part: {tipo: 'brasas', color: 0xf2a03a}, grande: {t: '13 ceros', s: 'Perdió la moneda argentina', c: '#ff8a5a', d: 2.3}},
  {seg: 6, set: 'coloso', o: {obj: 'libreta', amb: 'alba', particulas: 'estampillas'}, cam: KO('libreta'), titulo: ['¿Llegaste a tener', 'una libreta de ahorro?'], ty: TY}]},
 101: {part: {tipo: 'lluvia'}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'PRÉSTAMOS SIN INTERÉS · DUBLÍN · ', amb: 'niebla', particulas: 'lluvia'}, cam: K0('moneda', 1.28), titulo: ['El autor de Gulliver', 'prestaba sin interés'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'PRÉSTAMOS SIN INTERÉS · DUBLÍN · ', amb: 'niebla', particulas: 'lluvia'}, cam: KG('moneda')},
  {seg: 1, set: 'calle', o: {seed: 101, gente: 50}, tag: 'Dublín · principios del 1700', grande: {t: '£ 500', s: 'El fondo de Jonathan Swift', d: 1.4, y: 1240}},
  {seg: 2, set: 'barrio', o: {luz: .3, haz: false, seed: 102}, cam: {de: [-50, 26, 150], a: [-20, 14, 118], mira: [0, 4, 87], fov: 44}, grande: {t: '£ 5 a £ 10', s: 'Cada préstamo', d: 1, y: 620}},
  {seg: 3, set: 'ronda', o: {tipo: 'personas', n: 2, R: 4.5, dur: .8, fd: .008}, part: {tipo: 'brasas'}, cam: {de: [-9, 8, 25], a: [4, 6.5, 20], mira: [0, 1.6, 0], fov: 46}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'calendario', p: [-1.2, 0, -.6], mes: 'CADA SEMANA', dia: '7'}, {t: 'monedas', p: [2, 0, 1.4], n: 5}]}, part: {tipo: 'polvo'}},
  {seg: 5, f: [0, .4], set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'PRÉSTAMOS SIN INTERÉS · DUBLÍN · ', amb: 'niebla', particulas: 'lluvia'}, cam: KC('moneda')},
  {seg: 5, f: [.4, 1], set: 'ronda', o: {n: 14, dur: 1.6}, part: {tipo: 'brasas'}, grande: {t: '300', s: 'Fondos de préstamo en Irlanda · 1843', d: 1.3, y: 620}},
  {seg: 6, set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'PRÉSTAMOS SIN INTERÉS · DUBLÍN · ', amb: 'niebla', particulas: 'lluvia'}, cam: KO('moneda'), titulo: ['¿Quién pondría', 'la firma por vos?'], ty: TY}]},
 102: {part: {tipo: 'billetes'}, tomas: [
  {seg: 0, f: [0, .42], set: 'coloso', o: {obj: 'colchon', amb: 'noche', particulas: 'billetes'}, cam: K0('colchon', 1.28), titulo: ['Un colchón del tamaño', 'de un edificio'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.42, .72], set: 'coloso', o: {obj: 'colchon', amb: 'noche', particulas: 'billetes'}, cam: KG('colchon')},
  {seg: 0, f: [.72, 1], set: 'coloso', o: {obj: 'colchon', amb: 'noche', particulas: 'billetes'}, cam: KC('colchon')},
  {seg: 1, set: 'montana', o: {}, grande: {t: 'US$ 221.000 M', s: 'Fuera de los bancos · estimación, 2.º trim. 2026', d: 1.4, y: 620}},
  {seg: 2, f: [0, .3], set: 'dormitorio', o: {}, part: {tipo: 'polvo'}, bloom: .28},
  {seg: 2, f: [.3, .62], set: 'boveda', o: {}, part: {tipo: 'polvo'}},
  {seg: 2, f: [.62, 1], set: 'ciudad', o: {hora: 'atardecer', seed: 111}},
  {seg: 3, set: 'grafico', o: {barras: [{v: 47.5, t: '47', s: 'RESERVAS BCRA'}, {v: 221, t: '221', s: 'EL COLCHÓN', hi: true}], bw: 14, bg: 16}, part: {tipo: 'brasas'}, cam: {mira: [0, 40, 0]}, tag: 'Miles de millones de US$ · junio 2026'},
  {seg: 4, set: 'calle', o: {banco: 'BANCO', autos: false, bl: .16, seed: 112, gente: 40}, cam: {de: [1.5, 6, -24], a: [0, 9.5, -56], mira: [0, 10, -120], fov: 48}, bloom: .3, grande: {t: '5,6 veces', s: 'Los depósitos en dólares del sistema', d: 1, y: 1260}},
  {seg: 5, f: [0, .5], set: 'coloso', o: {obj: 'colchon', amb: 'noche', particulas: 'billetes'}, cam: KO('colchon', -1)},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'llave', amb: 'noche'}, cam: KG('llave')},
  {seg: 6, set: 'coloso', o: {obj: 'colchon', amb: 'noche', particulas: 'billetes'}, cam: KO('colchon'), titulo: ['¿En quién confiarías', 'para sacar la tuya?'], ty: TY}]},
 103: {part: {tipo: 'luciernagas', color: 0xc8a0ff}, tomas: [
  {seg: 0, f: [0, .6], set: 'coloso', o: {obj: 'telefono', amb: 'violeta', particulas: 'luciernagas', draw: scrCodigo, luz: 0xd0a8ff}, cam: K0('telefono', 1.28), titulo: ['Te piden un código', 'de seis números'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.6, 1], set: 'coloso', o: {obj: 'telefono', amb: 'violeta', particulas: 'luciernagas', draw: scrCodigo, luz: 0xd0a8ff}, cam: KC('telefono'), toff: 2.6},
  {seg: 1, set: 'coloso', o: {obj: 'candado', amb: 'violeta', abierto: true, particulas: 'luciernagas'}, cam: K0('candado', 1.2)},
  {seg: 2, f: [0, .55], set: 'telefono', o: {draw: scrPideTransfer, manga: 0x4a3a6b}, sfx: 'notificacion', sfxd: .45},
  {seg: 2, f: [.55, 1], set: 'barrio', o: {luz: .2, seed: 121}},
  {seg: 3, set: 'ciudad', o: {hora: 'noche', seed: 122}, grande: {t: '5.509', s: 'Ataques en un año · ciudad de Buenos Aires', d: 1.5, y: 620}},
  {seg: 4, set: 'plaza', o: {cols: 20, filas: 12, sep: 2.4, jit: .3, resalta: (i) => (i * 37) % 100 < 84, rl: 30}, cam: {de: [-24, 30, 44], a: [-4, 22, 32], mira: [0, 0, 1], fov: 44}, grande: {t: '4.637', s: 'Se hicieron pasar por la víctima', d: 1.2, y: 620}},
  {seg: 5, set: 'ronda', o: {tipo: 'personas', n: 10, R: 8, dur: 1.8, fd: .008}},
  {seg: 6, set: 'coloso', o: {obj: 'telefono', amb: 'violeta', particulas: 'luciernagas', draw: scrDosPasos, luz: 0xd0a8ff}, cam: K0('telefono', 1.15), titulo: ['¿Ya activaste la verificación', 'en dos pasos?'], ty: 1400}]},
 // ── Tanda del 9 de diciembre (104–113): gancho apoyado en algo que todos conocen, objeto propio en gigante, mundo `pueblo` para las ciudades de época ──
 104: {part: {tipo: 'papeles'}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'libro', amb: 'oro', particulas: 'papeles'}, cam: K0('libro', 1.28), titulo: ['Inventó la imprenta', 'y se la quedó otro'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'libro', amb: 'oro', particulas: 'papeles'}, cam: KG('libro')},
  {seg: 1, f: [0, .45], set: 'pueblo', o: {amb: 'oro', seed: 104}, part: {tipo: 'polvo'}, tag: 'Maguncia · hacia 1450'},
  {seg: 1, f: [.45, 1], set: 'coloso', o: {obj: 'libro', amb: 'oro', particulas: 'papeles'}, cam: KC('libro'), tag: 'Maguncia · hacia 1450'},
  {seg: 2, f: [0, .52], set: 'coloso', o: {obj: 'moneda', texto: 'FLORINES · MAGUNCIA · 1450 · ', simbolo: 'ƒ', amb: 'oro'}, cam: K0('moneda', 1.2), grande: {t: '800', s: 'Florines · año 1450', d: 1.2, y: 1330}},
  {seg: 2, f: [.52, 1], set: 'ronda', o: {tipo: 'personas', n: 2, R: 4.5, dur: .8, fd: .008}, part: {tipo: 'brasas'}, cam: {de: [-9, 8, 25], a: [4, 6.5, 20], mira: [0, 1.6, 0], fov: 46}, grande: {t: '+ 800', s: 'Dos años después', d: .5, y: 620}},
  {seg: 3, f: [0, .5], set: 'pueblo', o: {amb: 'oro', seed: 104, banco: 'TRIBUNAL', gente: 14}, part: {tipo: 'polvo'}, cam: PB, bloom: .35, tag: 'Año 1455'},
  {seg: 3, f: [.5, 1], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'RECLAMO DE FUST', sello: '2.026'}, {t: 'monedas', p: [3.2, 0, 1.2], n: 6}]}, part: {tipo: 'polvo'}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, grande: {t: '2.026', s: 'Florines reclamados', d: .6, y: 1240}},
  {seg: 4, set: 'coloso', o: {obj: 'candado', amb: 'oro', particulas: 'papeles'}, cam: K0('candado', 1.2)},
  {seg: 5, set: 'coloso', o: {obj: 'libro', amb: 'oro', particulas: 'papeles'}, cam: KA('libro')},
  {seg: 6, set: 'coloso', o: {obj: 'libro', amb: 'oro', particulas: 'papeles'}, cam: KO('libro'), titulo: ['¿Pediste prestado', 'para un proyecto tuyo?'], ty: TY}]},
 105: {part: {tipo: 'notas'}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'sobre', amb: 'violeta', particulas: 'notas'}, cam: K0('sobre', 1.28), titulo: ['21 cartas a un amigo', 'Todas pedían plata'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'sobre', amb: 'violeta', particulas: 'notas'}, cam: KG('sobre')},
  {seg: 1, f: [0, .45], set: 'pueblo', o: {amb: 'violeta', seed: 105}, part: {tipo: 'notas'}, tag: 'Viena · 1788'},
  {seg: 1, f: [.45, 1], set: 'ronda', o: {tipo: 'personas', n: 2, R: 4.5, dur: .8, fd: .008}, part: {tipo: 'notas'}, cam: {de: [-9, 8, 25], a: [4, 6.5, 20], mira: [0, 1.6, 0], fov: 46}, tag: 'Viena · 1788'},
  {seg: 2, set: 'coloso', o: {obj: 'sobre', amb: 'violeta', particulas: 'notas'}, cam: KC('sobre')},
  {seg: 3, set: 'coloso', o: {obj: 'moneda', texto: 'FLORINES · VIENA · 1788 · ', simbolo: 'ƒ', amb: 'violeta', particulas: 'notas'}, cam: K0('moneda', 1.2), grande: {t: '30 a 300', s: 'Florines por préstamo', d: 1.3, y: 1330}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'monedas', p: [0, 0, 0], n: 12}]}, part: {tipo: 'polvo', color: 0xd8b8ff}, cam: {de: [-6, 9.5, 16], a: [-1.5, 7, 12.5], mira: [0, .8, 0], fov: 40}, grande: {t: '1.400', s: 'Florines en total, aprox.', d: .5, y: 620}},
  {seg: 5, f: [0, .5], set: 'pueblo', o: {amb: 'violeta', seed: 105, gente: 12}, part: {tipo: 'nieve'}, cam: PS, tag: 'Viena · diciembre de 1791'},
  {seg: 5, f: [.5, 1], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'DEUDA CON PUCHBERG', sello: 'PAGADA'}, {t: 'monedas', p: [3.2, 0, 1.2], n: 4}]}, part: {tipo: 'polvo', color: 0xd8b8ff}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 6, set: 'coloso', o: {obj: 'sobre', amb: 'violeta', particulas: 'notas'}, cam: KO('sobre'), titulo: ['¿Le prestaste a un amigo', 'que tardó en devolverte?'], ty: TY}]},
 106: {part: {tipo: 'polvo', color: 0xffe0c0}, tomas: [
  {seg: 0, f: [0, .42], set: 'coloso', o: {obj: 'carabela', amb: 'alba', particulas: 'polvo'}, cam: K0('carabela', 1.28), titulo: ['El viaje de Colón', 'no lo pagaron las joyas'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.42, .72], set: 'coloso', o: {obj: 'carabela', amb: 'alba', particulas: 'polvo'}, cam: KG('carabela')},
  {seg: 0, f: [.72, 1], set: 'coloso', o: {obj: 'carabela', amb: 'alba', particulas: 'polvo'}, cam: KC('carabela')},
  {seg: 1, f: [0, .5], set: 'coloso', o: {obj: 'anillo', amb: 'alba', particulas: 'polvo'}, cam: K0('anillo', 1.2), bloom: .25, tag: 'La leyenda de las joyas'},
  {seg: 1, f: [.5, 1], set: 'coloso', o: {obj: 'libro', cabecera: 'HISTORIA DEL ALMIRANTE', inicial: 'H', amb: 'alba', particulas: 'papeles'}, cam: KC('libro'), tag: 'La leyenda de las joyas'},
  {seg: 2, set: 'coloso', o: {obj: 'moneda', texto: 'MARAVEDÍS · AÑO 1492 · MARAVEDÍS · ', simbolo: 'M', amb: 'alba', particulas: 'polvo'}, cam: K0('moneda', 1.2), grande: {t: '2 millones', s: 'De maravedís, aprox.', d: .8, y: 1330}},
  {seg: 3, f: [0, .5], set: 'ronda', o: {tipo: 'personas', n: 2, R: 4.5, dur: .8, fd: .008}, part: {tipo: 'brasas'}, cam: {de: [-9, 8, 25], a: [4, 6.5, 20], mira: [0, 1.6, 0], fov: 46}},
  {seg: 3, f: [.5, 1], set: 'mesa', o: {objetos: [{t: 'monedas', p: [-.6, 0, 0], n: 12}, {t: 'contrato', p: [3.4, 0, -.4], ry: -.2, titulo: 'CUENTAS DEL REY', chica: true}]}, cam: {de: [-6, 9.5, 16], a: [-1.5, 7, 12.5], mira: [0, .8, 0], fov: 40}, grande: {t: '1,15 millones', s: 'Santángel y su socio', d: .4, y: 620}},
  {seg: 4, set: 'coloso', o: {obj: 'carabela', amb: 'alba', particulas: 'polvo'}, cam: KA('carabela'), tag: 'Sin interés · garantía de la Corona'},
  {seg: 5, f: [0, .45], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'PRÉSTAMO', sello: 'DEVUELTO'}, {t: 'monedas', p: [3.2, 0, 1.2], n: 5}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 5, f: [.45, 1], set: 'coloso', o: {obj: 'carabela', amb: 'alba', particulas: 'polvo'}, cam: KO('carabela', -1)},
  {seg: 6, set: 'coloso', o: {obj: 'carabela', amb: 'alba', particulas: 'polvo'}, cam: KO('carabela'), titulo: ['¿Saliste de garante', 'de alguien?'], ty: 1400}]},
 107: {part: {tipo: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'campana', amb: 'celeste', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: K0('campana', 1.28), titulo: ['Ganó dos batallas', 'y donó el premio'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'campana', amb: 'celeste', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: KG('campana')},
  {seg: 1, set: 'coloso', o: {obj: 'moneda', texto: 'PESOS FUERTES · AÑO 1813 · ', amb: 'celeste', fondo: 'pueblo', particulas: 'polvo'}, cam: K0('moneda', 1.2), grande: {t: '40.000', s: 'Pesos fuertes · año 1813', d: 1.6, y: 1330}},
  {seg: 2, set: 'barrio', o: {luz: .35, seed: 107}, cam: {de: [-60, 40, 190], a: [-24, 22, 140], mira: [0, 6, 60], fov: 44}, grande: {t: '4 escuelas', s: 'Tarija · Jujuy · Tucumán · Santiago', d: .4, y: 620}},
  {seg: 3, set: 'boveda', o: {vacia: true}, part: {tipo: 'polvo', color: 0xbfd0ff}},
  {seg: 4, f: [0, .52], set: 'barrio', o: {luz: .4, seed: 108}, part: {tipo: 'polvo', color: 0xdff0ff}, grande: {t: '1974', s: 'Abre la escuela de Tarija', d: 1.5, y: 620}},
  {seg: 4, f: [.52, 1], set: 'pueblo', o: {amb: 'celeste', seed: 109, gente: 30}, part: {tipo: 'polvo', color: 0xdff0ff}, cam: PS, grande: {t: '1998', s: 'Abre la de Tucumán', d: 1.1, y: 1240}},
  {seg: 5, f: [0, .45], set: 'coloso', o: {obj: 'campana', amb: 'celeste', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: KC('campana'), grande: {t: '2004', s: 'Abre la de Jujuy', d: 1.3, y: 1400}},
  {seg: 5, f: [.45, 1], set: 'coloso', o: {obj: 'campana', amb: 'celeste', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: KO('campana', -1), grande: {t: '191 años', s: 'Después de la donación', d: .5, y: 1400}},
  {seg: 6, set: 'coloso', o: {obj: 'campana', amb: 'celeste', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: KO('campana'), titulo: ['¿Cuánto llevás esperando', 'que te devuelvan algo?'], ty: 1400}]},
 108: {part: {tipo: 'ceniza'}, tomas: [
  {seg: 0, f: [0, .42], set: 'coloso', o: {obj: 'frasco', amb: 'niebla', particulas: 'ceniza'}, cam: K0('frasco', 1.28), titulo: ['Tenía 12 años', 'y su papá, preso por deber'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.42, .72], set: 'coloso', o: {obj: 'frasco', amb: 'niebla', particulas: 'ceniza'}, cam: KG('frasco')},
  {seg: 0, f: [.72, 1], set: 'coloso', o: {obj: 'frasco', amb: 'niebla', particulas: 'ceniza'}, cam: KC('frasco')},
  {seg: 1, f: [0, .4], set: 'pueblo', o: {amb: 'niebla', seed: 110}, part: {tipo: 'ceniza'}, tag: 'Londres · 1824'},
  {seg: 1, f: [.4, 1], set: 'pueblo', o: {amb: 'niebla', seed: 110, banco: 'MARSHALSEA', gente: 12}, part: {tipo: 'ceniza'}, cam: PB, bloom: .35, tag: 'Londres · 1824', grande: {t: '£ 40', s: 'La deuda con un panadero', d: .5, y: 1260}},
  {seg: 2, set: 'coloso', o: {obj: 'frasco', amb: 'niebla', particulas: 'ceniza'}, cam: KA('frasco'), tag: 'Fábrica de betún'},
  {seg: 3, f: [0, .5], set: 'coloso', o: {obj: 'candado', amb: 'niebla', abierto: true, particulas: 'ceniza'}, cam: K0('candado', 1.2), grande: {t: '3 meses', s: 'Preso por una deuda', d: .9, y: 1330}},
  {seg: 3, f: [.5, 1], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'TESTAMENTO', sello: 'HERENCIA'}, {t: 'monedas', p: [3.2, 0, 1.2], n: 7}]}, part: {tipo: 'polvo'}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 4, set: 'pueblo', o: {amb: 'niebla', seed: 110, banco: 'MARSHALSEA', gente: 12}, part: {tipo: 'ceniza'}, cam: {de: [-6, 5, 30], a: [-2, 8, 2], mira: [0, 10, -84], fov: 46}, bloom: .35},
  {seg: 5, set: 'coloso', o: {obj: 'libro', cabecera: 'CAPÍTULO PRIMERO', inicial: 'M', amb: 'niebla', particulas: 'papeles'}, cam: KC('libro')},
  {seg: 6, set: 'coloso', o: {obj: 'frasco', amb: 'niebla', particulas: 'ceniza'}, cam: KO('frasco'), titulo: ['¿A quién conocés que una', 'deuda le cambió los planes?'], ty: TY}]},
 109: {part: {tipo: 'brasas'}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'torre', amb: 'violeta', fondo: 'pueblo', particulas: 'brasas'}, cam: K0('torre', 1.28), titulo: ['Vendió la Torre Eiffel', 'como chatarra'], td: .15, td2: .6, ty: 1420},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'torre', amb: 'violeta', fondo: 'pueblo', particulas: 'brasas'}, cam: KG('torre')},
  {seg: 1, f: [0, .42], set: 'pueblo', o: {amb: 'violeta', seed: 111}, tag: 'París · 1925'},
  {seg: 1, f: [.42, 1], set: 'pueblo', o: {amb: 'violeta', seed: 111, banco: 'MINISTERIO', gente: 14}, cam: PB, bloom: .35, tag: 'París · 1925'},
  {seg: 2, f: [0, .45], set: 'pueblo', o: {amb: 'violeta', seed: 112, banco: 'HOTEL', gente: 10}, cam: {de: [-6, 5, 30], a: [-2, 8, 2], mira: [0, 10, -84], fov: 46}, bloom: .35},
  {seg: 2, f: [.45, 1], set: 'ronda', o: {tipo: 'personas', n: 6, R: 6, dur: 1.2, fd: .008, fondo: 'pueblo'}, cam: {de: [-11, 9, 28], a: [5, 7, 22], mira: [0, 1.6, 0], fov: 46}},
  {seg: 3, set: 'coloso', o: {obj: 'torre', amb: 'violeta', fondo: 'pueblo', particulas: 'brasas'}, cam: KC('torre'), grande: {t: '7.300 t', s: 'De hierro', d: .5, y: 1420}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'VENTA DE LA TORRE', sello: 'PAGADO'}, {t: 'billetes', p: [3.2, 0, 1.2], n: 6}]}, part: {tipo: 'polvo', color: 0xd8b8ff}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}},
  {seg: 5, f: [0, .5], set: 'coloso', o: {obj: 'candado', amb: 'violeta', fondo: 'pueblo', particulas: 'brasas'}, cam: KG('candado')},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'torre', amb: 'violeta', fondo: 'pueblo', particulas: 'brasas'}, cam: KO('torre', -1)},
  {seg: 6, set: 'coloso', o: {obj: 'torre', amb: 'violeta', fondo: 'pueblo', particulas: 'brasas'}, cam: KO('torre'), titulo: ['¿Callaste una estafa', 'por vergüenza?'], ty: 1420}]},
 110: {part: {tipo: 'billetes'}, tomas: [
  {seg: 0, f: [0, .4], set: 'coloso', o: {obj: 'sobre', estilo: 'sueldo', amb: 'verde', particulas: 'billetes'}, cam: K0('sueldo', 1.28), titulo: ['Antes era un regalo', 'Hoy es tu aguinaldo'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.4, .7], set: 'coloso', o: {obj: 'sobre', estilo: 'sueldo', amb: 'verde', particulas: 'billetes'}, cam: KG('sueldo')},
  {seg: 0, f: [.7, 1], set: 'coloso', o: {obj: 'sobre', estilo: 'sueldo', amb: 'verde', particulas: 'billetes'}, cam: KC('sueldo')},
  {seg: 1, f: [0, .45], set: 'pueblo', o: {amb: 'verde', seed: 113, gente: 40}, part: {tipo: 'polvo', color: 0xbff0c0}, cam: PS, tag: 'Buenos Aires · 1910'},
  {seg: 1, f: [.45, 1], set: 'plaza', o: {cols: 30, filas: 18, cada: 0, fondo: 'pueblo'}, part: {tipo: 'polvo', color: 0xbff0c0}, cam: {de: [-30, 34, 60], a: [-6, 22, 42], mira: [0, 0, 0], fov: 44}, grande: {t: '1910', s: 'Aguinaldo del Centenario', d: .4, y: 620}},
  {seg: 2, set: 'barrio', o: {luz: .35, seed: 114}, part: {tipo: 'polvo', color: 0xbff0c0}, grande: {t: '1924', s: 'Jujuy: ley para empleados públicos', d: .5, y: 620}},
  {seg: 3, f: [0, .5], set: 'mesa', o: {objetos: [{t: 'calendario', p: [-1.6, 0, -.4], mes: 'DICIEMBRE 1945', dia: '20'}, {t: 'contrato', p: [2.2, 0, .2], ry: -.15, titulo: 'DECRETO 33.302', sello: 'OBLIGATORIO'}]}, part: {tipo: 'polvo'}},
  {seg: 3, f: [.5, 1], set: 'plaza', o: {cols: 44, filas: 26, cada: 0, fd: .006, fondo: 'pueblo'}, part: {tipo: 'billetes'}, cam: {de: [-44, 40, 80], a: [-10, 24, 52], mira: [0, 0, 0], fov: 44}, grande: {t: 'Todo el país', s: 'Decreto 33.302 · 20 dic 1945', d: .3, y: 620}},
  {seg: 4, set: 'coloso', o: {obj: 'alcancia', amb: 'verde', particulas: 'billetes'}, cam: K0('alcancia', 1.2), grande: {t: '1/12', s: 'De lo ganado en el año', d: 1.2, y: 1330}},
  {seg: 5, set: 'coloso', o: {obj: 'billete', amb: 'verde', particulas: 'billetes'}, cam: KC('billete'), grande: {t: '2 mitades', s: 'Desde 1968', d: 1.2, y: 1330}},
  {seg: 6, set: 'coloso', o: {obj: 'sobre', estilo: 'sueldo', amb: 'verde', particulas: 'billetes'}, cam: KO('sueldo'), titulo: ['¿El tuyo lo guardás', 'o ya tiene destino?'], ty: 1400}]},
 111: {part: {tipo: 'hojas'}, tomas: [
  {seg: 0, f: [0, .42], set: 'coloso', o: {obj: 'manzana', amb: 'ocaso', particulas: 'hojas'}, cam: K0('manzana', 1.28), titulo: ['Entendió la gravedad', 'y no vio venir la caída'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.42, .72], set: 'coloso', o: {obj: 'manzana', amb: 'ocaso', particulas: 'hojas'}, cam: KG('manzana')},
  {seg: 0, f: [.72, 1], set: 'coloso', o: {obj: 'manzana', amb: 'ocaso', particulas: 'hojas'}, cam: KC('manzana')},
  {seg: 1, f: [0, .42], set: 'pueblo', o: {amb: 'ocaso', seed: 115}, tag: 'Londres · 1720'},
  {seg: 1, f: [.42, 1], set: 'plaza', o: {cols: 34, filas: 20, cada: 0}, part: {tipo: 'brasas'}, cam: {de: [-34, 36, 64], a: [-8, 22, 44], mira: [0, 0, 0], fov: 44}, tag: 'Londres · 1720'},
  {seg: 2, set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'MARES DEL SUR · LONDRES · 1720 · ', amb: 'ocaso', particulas: 'hojas'}, cam: K0('moneda', 1.2), grande: {t: '+ £ 7.000', s: 'La ganancia de Newton', d: 1.4, y: 1330}},
  {seg: 3, set: 'grafico', o: {serie: [12, 13, 15, 18, 24, 33, 46, 62, 80, 100], color: ORO, dur: 3, p0: .2}, part: {tipo: 'brasas'}, tag: 'El precio sigue subiendo'},
  {seg: 4, set: 'grafico', o: {serie: [100, 97, 84, 60, 40, 27, 19, 14, 12], color: NARANJA, dur: 1.6, p0: .25}, part: {tipo: 'brasas', color: 0xf2a03a}, tag: 'La burbuja se pincha'},
  {seg: 5, f: [0, .5], set: 'coloso', o: {obj: 'manzana', amb: 'ocaso', particulas: 'hojas'}, cam: KA('manzana'), grande: {t: '− £ 20.000', s: 'La versión más repetida', c: '#ff8a5a', d: .9, y: 1330}},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'libro', cabecera: 'CUENTAS DE NEWTON', inicial: 'N', amb: 'ocaso', particulas: 'hojas'}, cam: KC('libro')},
  {seg: 6, set: 'coloso', o: {obj: 'manzana', amb: 'ocaso', particulas: 'hojas'}, cam: KO('manzana'), titulo: ['¿Te subiste a algo solo', 'porque todos se subían?'], ty: TY}]},
 112: {part: {tipo: 'polvo', color: 0xbfe0ff}, tomas: [
  {seg: 0, f: [0, .56], set: 'coloso', o: {obj: 'marco', amb: 'azul', particulas: 'polvo'}, cam: K0('marco', 1.28), titulo: ['Pintaba para los ricos', 'y perdió su casa'], td: .15, td2: .6, ty: 1420},
  {seg: 0, f: [.56, 1], set: 'coloso', o: {obj: 'marco', amb: 'azul', particulas: 'polvo'}, cam: KG('marco')},
  {seg: 1, set: 'barrio', o: {luz: .3, haz: false, seed: 116}, cam: {de: [-60, 40, 190], a: [-24, 22, 140], mira: [0, 6, 60], fov: 44}, tag: 'Ámsterdam · 1639', grande: {t: '13.000', s: 'Florines por la casa', d: 1.6, y: 640}},
  {seg: 2, set: 'coloso', o: {obj: 'llave', amb: 'azul', particulas: 'polvo'}, cam: KG('llave')},
  {seg: 3, set: 'ronda', o: {tipo: 'personas', n: 5, R: 6, dur: 1.2, fd: .008}, part: {tipo: 'brasas'}, cam: {de: [-11, 9, 28], a: [5, 7, 22], mira: [0, 1.6, 0], fov: 46}, tag: '1653 · préstamos de apuro'},
  {seg: 4, f: [0, .5], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'INVENTARIO DE BIENES', sello: 'REMATE'}, {t: 'lupa', p: [-.7, 0, 2]}]}, part: {tipo: 'polvo'}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, tag: 'Año 1656'},
  {seg: 4, f: [.5, 1], set: 'coloso', o: {obj: 'marco', amb: 'azul', particulas: 'papeles'}, cam: KC('marco')},
  {seg: 5, f: [0, .5], set: 'pueblo', o: {amb: 'azul', seed: 117, gente: 16}, cam: PS},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'puerta', amb: 'azul', particulas: 'polvo'}, cam: K0('puerta', 1.2), tag: 'Hoy es su museo'},
  {seg: 6, f: [0, .5], set: 'coloso', o: {obj: 'marco', amb: 'azul', particulas: 'polvo'}, cam: KO('marco', -1), titulo: ['¿Te metiste en una cuota', 'más grande de lo que podías?'], ty: 1420},
  {seg: 6, f: [.5, 1], set: 'coloso', o: {obj: 'marco', amb: 'azul', particulas: 'polvo'}, cam: KO('marco'), titulo: ['¿Te metiste en una cuota', 'más grande de lo que podías?'], td: -1, td2: -1, ty: 1420}]},
 113: {part: {tipo: 'lluvia'}, tomas: [
  {seg: 0, f: [0, .42], set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'EMPRÉSTITO · LONDRES · 1824 · ', amb: 'noche', particulas: 'lluvia'}, cam: K0('moneda', 1.28), titulo: ['El primer préstamo', 'que pidió Buenos Aires'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.42, .72], set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'EMPRÉSTITO · LONDRES · 1824 · ', amb: 'noche', particulas: 'lluvia'}, cam: KG('moneda')},
  {seg: 0, f: [.72, 1], set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'EMPRÉSTITO · LONDRES · 1824 · ', amb: 'noche', particulas: 'lluvia'}, cam: KC('moneda')},
  {seg: 1, set: 'pueblo', o: {amb: 'noche', seed: 118, banco: 'BARING', gente: 14}, cam: PB, bloom: .35, tag: 'Londres · 1824', grande: {t: '£ 1.000.000', s: 'El préstamo', d: 2.6, y: 1260}},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'monedas', p: [0, 0, 0], n: 10}]}, part: {tipo: 'polvo'}, cam: {de: [-6, 9.5, 16], a: [-1.5, 7, 12.5], mira: [0, .8, 0], fov: 40}, grande: {t: '£ 560.000', s: 'Lo que quedó', d: 2.2, y: 620}},
  {seg: 3, set: 'coloso', o: {obj: 'cupon', texto: 'LETRA DE CAMBIO', sub: 'PAGADERA EN LONDRES', valor: '£', pie: 'NO ES ORO', tinta: '#3a2a5c', amb: 'noche', particulas: 'lluvia'}, cam: K0('cupon', 1.25)},
  {seg: 4, set: 'pueblo', o: {amb: 'niebla', seed: 119, gente: 0}, part: {tipo: 'lluvia'}, cam: PS, tag: 'Ninguna obra se hizo'},
  {seg: 5, f: [0, .5], set: 'grafico', o: {barras: [{v: 1, t: '1', s: 'RECIBIDO'}, {v: 8, t: '8', s: 'PAGADO', hi: true}], bw: 14, bg: 16}, part: {tipo: 'brasas'}, cam: {mira: [0, 40, 0]}, tag: 'Se pagó ocho veces lo recibido'},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'EMPRÉSTITO · LONDRES · 1824 · ', amb: 'noche', particulas: 'lluvia'}, cam: KO('moneda', -1), grande: {t: '1904', s: 'Se cancela · 80 años después', d: .6, y: 1330}},
  {seg: 6, set: 'coloso', o: {obj: 'moneda', simbolo: '£', texto: 'EMPRÉSTITO · LONDRES · 1824 · ', amb: 'noche', particulas: 'lluvia'}, cam: KO('moneda'), titulo: ['¿Sabés cuánto terminás', 'pagando por lo que pedís?'], ty: TY}]},
 // Muestra de los objetos, el ambiente, las partículas y el mundo `pueblo` agregados el 9 dic (no son reels): node motor/render.mjs 3 --prueba y 4 --prueba
 114: {part: {tipo: 'nieve'}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'bolsa', amb: 'noche', fondo: 'pueblo', particulas: 'nieve'}, cam: K0('bolsa', 1.28), titulo: ['Papá Noel existió', 'y regaló tres bolsas de oro'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'bolsa', amb: 'noche', fondo: 'pueblo', particulas: 'nieve'}, cam: KG('bolsa')},
  {seg: 1, set: 'pueblo', o: {amb: 'noche', seed: 120, banco: 'MYRA', gente: 14}, cam: PB, bloom: .35, tag: 'Actual Turquía · siglo IV'},
  {seg: 2, set: 'pueblo', o: {amb: 'noche', seed: 121, gente: 8}, cam: PS, grande: {t: '3 hijas', s: 'Y un padre sin plata para la dote', d: 1.2, y: 1240}},
  {seg: 3, set: 'coloso', o: {obj: 'bolsa', amb: 'noche', fondo: 'pueblo', particulas: 'nieve'}, cam: KC('bolsa'), grande: {t: '3 bolsas', s: 'De monedas de oro', d: 1.1, y: TY}},
  {seg: 4, set: 'mesa', o: {objetos: [{t: 'monedas', p: [0, 0, 0], n: 9}, {t: 'monedas', p: [2.7, 0, .7], n: 6}, {t: 'monedas', p: [-2.7, 0, .9], n: 4}, {t: 'monedas', p: [1.1, 0, 2.7], n: 3}]}, part: {tipo: 'brasas'}, cam: {de: [-3.4, 6.4, 9.6], a: [-.6, 5, 7.6], mira: [0, .9, .7], fov: 40}, sfx: 'monedas'},
  {seg: 5, f: [0, .45], set: 'coloso', o: {obj: 'bolsa', amb: 'noche', fondo: 'pueblo', particulas: 'nieve'}, cam: KO('bolsa', -1)},
  {seg: 5, f: [.45, 1], set: 'pueblo', o: {amb: 'noche', seed: 122, gente: 30}, cam: PS, grande: {t: 'Sinterklaas', s: 'Así lo llamaron los holandeses', d: .9, y: 1240}},
  {seg: 6, set: 'coloso', o: {obj: 'bolsa', amb: 'noche', fondo: 'pueblo', particulas: 'nieve'}, cam: KO('bolsa'), titulo: ['¿Ayudaste a alguien', 'sin que se enterara?'], ty: TY}]},
 115: {part: {tipo: 'luciernagas', color: 0xffe0a0}, tomas: [
  {seg: 0, f: [0, .55], set: 'coloso', o: {obj: 'medalla', simbolo: '?', texto: 'PREMIO · TODAVÍA SIN GANAR · ', amb: 'azul', fondo: 'pueblo', particulas: 'luciernagas'}, cam: K0('medalla', 1.28), titulo: ['Pagó su divorcio con', 'un premio que no había ganado'], td: .15, td2: .6, ty: 1420},
  {seg: 0, f: [.55, 1], set: 'coloso', o: {obj: 'medalla', simbolo: '?', texto: 'PREMIO · TODAVÍA SIN GANAR · ', amb: 'azul', fondo: 'pueblo', particulas: 'luciernagas'}, cam: KG('medalla')},
  {seg: 1, set: 'pueblo', o: {amb: 'azul', seed: 123, gente: 10}, cam: PS},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'ACUERDO', sello: 'EL NOBEL'}, {t: 'monedas', p: [3.2, 0, 1.2], n: 7}]}, part: {tipo: 'polvo', color: 0xbfd8ff}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, sfx: 'papel', sfxd: 1.2},
  {seg: 3, set: 'pueblo', o: {amb: 'azul', seed: 123, banco: 'TRIBUNAL', gente: 12}, cam: PB, bloom: .35, grande: {t: '1919', s: 'Se divorcian', d: 1.3, y: 1260}},
  {seg: 4, set: 'coloso', o: {obj: 'medalla', simbolo: '1922', texto: 'PREMIO NOBEL DE FÍSICA · ', amb: 'azul', fondo: 'pueblo', particulas: 'luciernagas'}, cam: KC('medalla'), grande: {t: '3 años después', s: 'Llega el Nobel', d: .5, y: 1420}},
  {seg: 5, f: [0, .62], set: 'montana', o: {}, part: {tipo: 'billetes'}, cam: {de: [-92, 12, 132], a: [-70, 18, 104], mira: [0, 32, 0], fov: 44}, grande: {t: 'US$ 32.250', s: 'Más de 10 sueldos anuales de un profesor', d: .5, y: 620}},
  {seg: 5, f: [.62, 1], set: 'coloso', o: {obj: 'medalla', simbolo: '1922', texto: 'PREMIO NOBEL DE FÍSICA · ', amb: 'azul', fondo: 'pueblo', particulas: 'luciernagas'}, cam: KA('medalla')},
  {seg: 6, set: 'coloso', o: {obj: 'medalla', simbolo: '?', texto: 'PREMIO · TODAVÍA SIN GANAR · ', amb: 'azul', fondo: 'pueblo', particulas: 'luciernagas'}, cam: KO('medalla'), titulo: ['¿Prometiste plata', 'que todavía no tenías?'], ty: 1420}]},
 116: {part: {tipo: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'mitad', texto: 'MEDIO SUELDO · GOBERNADOR DE CUYO · ', amb: 'alba', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: K0('mitad', 1.28), titulo: ['San Martín se bajó', 'el sueldo a la mitad'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'mitad', texto: 'MEDIO SUELDO · GOBERNADOR DE CUYO · ', amb: 'alba', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: KG('mitad')},
  {seg: 1, set: 'plaza', o: {cols: 30, filas: 20, cada: 0, fondo: 'pueblo', sky: ['#0a0f24', '#3b3f72', '#e8a07a'], stars: 0, hi: 1.6, si: 2.4, sc: 0xffc0a0, fd: .0042}, part: {tipo: 'polvo', color: 0xffe0d0}, cam: {de: [-20, 21, 48], a: [-4, 13, 34], mira: [0, 3, -10], fov: 44}, tag: 'Mendoza · Cuyo'},
  {seg: 2, set: 'coloso', o: {obj: 'cupon', texto: 'EMPRÉSTITO', sub: 'PROVINCIA DE CUYO', valor: '$', pie: 'DE GUERRA', amb: 'alba', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: K0('cupon', 1.2), sfx: 'papel'},
  {seg: 3, f: [0, .42], set: 'coloso', o: {obj: 'bombo', texto: 'CUYO', amb: 'alba', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: K0('bombo', 1.2)},
  {seg: 3, f: [.42, 1], set: 'pueblo', o: {amb: 'alba', seed: 125, carro: true, gente: 10}, part: {tipo: 'polvo', color: 0xffe0d0}, cam: PS, grande: {t: '$ 1', s: 'Por carreta', d: .9, y: 1240}},
  {seg: 4, set: 'pueblo', o: {amb: 'alba', seed: 124, gente: 34}, part: {tipo: 'polvo', color: 0xffe0d0}, cam: PS},
  {seg: 5, f: [0, .5], set: 'pueblo', o: {amb: 'alba', seed: 126, carro: true, gente: 40}, part: {tipo: 'polvo', color: 0xffe0d0}, grande: {t: '+3.000 caballos', s: 'Y 7.000 mulas', d: .5, y: 620}},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'mitad', texto: 'MEDIO SUELDO · GOBERNADOR DE CUYO · ', amb: 'alba', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: KO('mitad', -1)},
  {seg: 6, set: 'coloso', o: {obj: 'mitad', texto: 'MEDIO SUELDO · GOBERNADOR DE CUYO · ', amb: 'alba', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}, cam: KO('mitad'), titulo: ['¿Pondrías plata para', 'un proyecto de todos?'], ty: TY}]},
 117: {part: {tipo: 'hojas'}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'girasol', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: K0('girasol', 1.28), titulo: ['Pintó casi mil cuadros', 'y vivió de su hermano'], td: .15, td2: .6, ty: 1420},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'girasol', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: KG('girasol')},
  {seg: 1, set: 'coloso', o: {obj: 'sobre', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: KC('sobre')},
  {seg: 2, f: [0, .5], set: 'pueblo', o: {amb: 'oro', seed: 127, gente: 16}, cam: PS, tag: 'Bruselas · 1890'},
  {seg: 2, f: [.5, 1], set: 'coloso', o: {obj: 'marco', texto: 'VENDIDO', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: K0('marco', 1.2), tag: 'Bruselas · 1890'},
  {seg: 3, set: 'coloso', o: {obj: 'marco', texto: 'VENDIDO', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: KC('marco'), grande: {t: '400 francos', s: 'Dos meses de mensualidad', d: .5, y: 1420}},
  {seg: 4, set: 'coloso', o: {obj: 'girasol', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: KO('girasol', -1)},
  {seg: 5, f: [0, .5], set: 'coloso', o: {obj: 'girasol', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: KC('girasol'), grande: {t: '1890', s: 'Muere a los 37 años', d: .4, y: 1420}},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'marco', texto: 'VENDIDO', amb: 'oro', fondo: 'pueblo', particulas: 'billetes'}, cam: KG('marco')},
  {seg: 6, set: 'coloso', o: {obj: 'girasol', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}, cam: KO('girasol'), titulo: ['¿A quién bancaste', 'cuando nadie creía?'], ty: 1420}]},
 118: {part: {tipo: 'polvo', color: 0xf0d8a8}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'auto', amb: 'sepia', fondo: 'pueblo', particulas: 'polvo'}, cam: K0('auto', 1.28), titulo: ['El colectivo nació', 'en la mesa de un café'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'auto', amb: 'sepia', fondo: 'pueblo', particulas: 'polvo'}, cam: KG('auto')},
  {seg: 1, set: 'pueblo', o: {amb: 'sepia', seed: 128, gente: 6}, cam: PS, tag: 'Buenos Aires · 1928'},
  {seg: 2, set: 'coloso', o: {obj: 'auto', amb: 'sepia', fondo: 'pueblo', particulas: 'polvo'}, cam: KO('auto', -1)},
  {seg: 3, f: [0, .45], set: 'pueblo', o: {amb: 'sepia', seed: 129, banco: 'PRIMERA JUNTA', gente: 14}, cam: PB, bloom: .35, grande: {t: '24 sep 1928', s: 'El primer viaje', d: .6, y: 1260}},
  {seg: 3, f: [.45, 1], set: 'coloso', o: {obj: 'moneda', simbolo: '20', texto: 'CENTAVOS · PRIMERA JUNTA · LACARRA · ', amb: 'sepia', fondo: 'pueblo', particulas: 'polvo'}, cam: K0('moneda', 1.2), grande: {t: '20 centavos', s: 'Hasta Lacarra · 10 hasta Flores', d: .3, y: TY}, sfx: 'monedas'},
  {seg: 4, set: 'coloso', o: {obj: 'auto', amb: 'sepia', fondo: 'pueblo', particulas: 'polvo'}, cam: KC('auto'), grande: {t: '5 pasajeros', s: 'Se pagaba al bajar', d: .4, y: TY}},
  {seg: 5, set: 'pueblo', o: {amb: 'sepia', seed: 130, gente: 40}, grande: {t: '40 coches', s: 'Llegó a tener la primera línea', d: .9, y: 620}},
  {seg: 6, set: 'coloso', o: {obj: 'auto', amb: 'sepia', fondo: 'pueblo', particulas: 'polvo'}, cam: KO('auto'), titulo: ['¿Con quién compartirías', 'un gasto para pagar menos?'], ty: TY}]},
 119: {part: {tipo: 'brasas'}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'laurel', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: K0('laurel', 1.28), titulo: ['Lo secuestraron piratas', 'y se rió del rescate'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'laurel', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KG('laurel')},
  {seg: 1, f: [0, .56], set: 'coloso', o: {obj: 'moneda', simbolo: 'XX', texto: 'TALENTOS · RESCATE · TALENTOS · RESCATE · ', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: K0('moneda', 1.2), grande: {t: '20 talentos', s: 'Pedían los piratas', d: 1.9, y: TY}},
  {seg: 1, f: [.56, 1], set: 'coloso', o: {obj: 'moneda', simbolo: 'L', texto: 'TALENTOS · RESCATE · TALENTOS · RESCATE · ', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KC('moneda'), grande: {t: '50 talentos', s: 'César dijo que valía más', d: 1.2, y: TY}},
  {seg: 2, set: 'coloso', o: {obj: 'moneda', simbolo: 'L', texto: 'TALENTOS · RESCATE · TALENTOS · RESCATE · ', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KO('moneda', -1), sfx: 'monedas'},
  {seg: 3, f: [0, .45], set: 'coloso', o: {obj: 'candado', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KG('candado'), grande: {t: '38 días', s: 'Preso de los piratas', d: .9, y: TY}},
  {seg: 3, f: [.45, 1], set: 'coloso', o: {obj: 'laurel', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KC('laurel')},
  {seg: 4, set: 'coloso', o: {obj: 'candado', abierto: true, amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KC('candado')},
  {seg: 5, f: [0, .5], set: 'plaza', o: {cols: 30, filas: 20, cada: 0, fondo: 'nada'}, cam: {de: [-18, 8.5, 36], a: [-5, 6.5, 25], mira: [0, 3, -8], fov: 46}},
  {seg: 5, f: [.5, 1], set: 'coloso', o: {obj: 'laurel', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KO('laurel', -1)},
  {seg: 6, set: 'coloso', o: {obj: 'laurel', amb: 'incendio', fondo: 'nada', particulas: 'brasas'}, cam: KO('laurel'), titulo: ['¿Cuánto vale tu palabra', 'cuando prometés pagar?'], ty: 1400}]},
 120: {part: {tipo: 'papeles'}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'molino', amb: 'ocaso', fondo: 'pueblo', particulas: 'papeles'}, cam: K0('molino', 1.28), titulo: ['El Quijote nació', 'en una cárcel'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'molino', amb: 'ocaso', fondo: 'pueblo', particulas: 'papeles'}, cam: KG('molino')},
  {seg: 1, set: 'pueblo', o: {amb: 'ocaso', seed: 131, gente: 20}, part: {tipo: 'polvo', color: 0xffc890}, tag: 'Andalucía · siglo XVI'},
  {seg: 2, set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'DEPÓSITO', sello: 'RECIBIDO'}, {t: 'monedas', p: [3.2, 0, 1.2], n: 9}]}, part: {tipo: 'polvo', color: 0xffc890}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, sfx: 'monedas'},
  {seg: 3, set: 'pueblo', o: {amb: 'ocaso', seed: 132, banco: 'CERRADO', gente: 8}, part: {tipo: 'polvo', color: 0xffc890}, cam: PB, bloom: .35, grande: {t: 'Quebró', s: 'Y Cervantes no pudo entregar lo recaudado', d: .6, y: 1260}},
  {seg: 4, set: 'coloso', o: {obj: 'candado', amb: 'ocaso', fondo: 'pueblo', particulas: 'papeles'}, cam: KG('candado'), grande: {t: 'Varios meses', s: 'Preso en la Cárcel Real de Sevilla', d: 1.2, y: TY}},
  {seg: 5, f: [0, .56], set: 'coloso', o: {obj: 'libro', cabecera: 'PRÓLOGO', inicial: 'D', amb: 'ocaso', fondo: 'pueblo', particulas: 'papeles'}, cam: KC('libro')},
  {seg: 5, f: [.56, 1], set: 'coloso', o: {obj: 'libro', cabecera: 'PRÓLOGO', inicial: 'D', amb: 'ocaso', fondo: 'pueblo', particulas: 'papeles'}, cam: KO('libro', -1), grande: {t: '1605', s: 'Se publica el Quijote', d: .9, y: TY}},
  {seg: 6, set: 'coloso', o: {obj: 'molino', amb: 'ocaso', fondo: 'pueblo', particulas: 'papeles'}, cam: KO('molino'), titulo: ['¿A quién le confiarías', 'plata ajena?'], ty: 1400}]},
 121: {part: {tipo: 'polvo', color: 0xdff8ff}, tomas: [
  {seg: 0, f: [0, .4], set: 'coloso', o: {obj: 'globo', amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: K0('globo', 1.28), titulo: ['Volvió un solo barco', 'y pagó toda la flota'], td: .15, td2: .6, ty: 1400},
  {seg: 0, f: [.4, .7], set: 'coloso', o: {obj: 'globo', amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: KG('globo')},
  {seg: 0, f: [.7, 1], set: 'coloso', o: {obj: 'carabela', amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: KC('carabela')},
  {seg: 1, f: [0, .5], set: 'pueblo', o: {amb: 'mar', seed: 133, gente: 30}, tag: 'Sevilla · 1519', grande: {t: '5 naves', s: 'Unos 260 hombres', d: 2.4, y: 620}},
  {seg: 1, f: [.5, 1], set: 'coloso', o: {obj: 'carabela', amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: K0('carabela', 1.2), tag: 'Sevilla · 1519', grande: {t: '5 naves', s: 'Unos 260 hombres', y: 620}},
  {seg: 2, set: 'coloso', o: {obj: 'globo', giro: 5.2, amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: KC('globo')},
  {seg: 3, set: 'coloso', o: {obj: 'carabela', amb: 'incendio', fondo: 'pueblo', particulas: 'ceniza'}, cam: KO('carabela'), tag: 'Mactán · 1521'},
  {seg: 4, f: [0, .5], set: 'coloso', o: {obj: 'carabela', amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: KG('carabela'), grande: {t: '3 años', s: 'Después vuelve la Victoria', d: .4, y: 1400}},
  {seg: 4, f: [.5, 1], set: 'plaza', o: {cols: 6, filas: 3, cada: 0, rl: 26, fondo: 'pueblo'}, cam: {de: [-7.5, 3.3, 13.5], a: [-3.5, 2.9, 9.8], mira: [0, 3, 0], fov: 44}, grande: {t: '18', s: 'Sobrevivientes', d: .5, y: 620}},
  {seg: 5, set: 'coloso', o: {obj: 'barriles', texto: 'ESPECIAS', amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: KO('barriles'), flare: false, rayos: .12, grande: {t: 'Especias', s: 'Valían más que las 5 naves', d: 1.4, y: TY}},
  {seg: 6, set: 'coloso', o: {obj: 'globo', amb: 'mar', fondo: 'pueblo', particulas: 'polvo'}, cam: KO('globo'), titulo: ['¿Qué arriesgaste', 'sin saber si volvía?'], ty: 1400}]},
 122: {part: {tipo: 'papeles', pal: [0xd9342a, 0xf2d27a, 0xffffff]}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'bombo', amb: 'verde', fondo: 'pueblo', particulas: 'papeles', pal: [0xd9342a, 0xf2d27a, 0xffffff]}, cam: K0('bombo', 1.28), titulo: ['El Gordo de Navidad', 'nació para pagar una guerra'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'bombo', amb: 'verde', fondo: 'pueblo', particulas: 'papeles', pal: [0xd9342a, 0xf2d27a, 0xffffff]}, cam: KG('bombo')},
  {seg: 1, f: [0, .45], set: 'pueblo', o: {amb: 'ocaso', seed: 134, gente: 18}, part: {tipo: 'ceniza'}, tag: 'Cádiz · 1811'},
  {seg: 1, f: [.45, 1], set: 'pueblo', o: {amb: 'ocaso', seed: 134, gente: 18}, part: {tipo: 'ceniza'}, cam: PS, tag: 'Cádiz · 1811'},
  {seg: 2, set: 'pueblo', o: {amb: 'verde', seed: 135, banco: 'CORTES', gente: 14}, cam: PB, bloom: .35, tag: 'Cádiz · 1811'},
  {seg: 3, set: 'coloso', o: {obj: 'bombo', amb: 'verde', fondo: 'pueblo', particulas: 'papeles', pal: [0xd9342a, 0xf2d27a, 0xffffff]}, cam: KC('bombo'), grande: {t: '18 dic 1812', s: 'El primer sorteo de diciembre', d: .5, y: TY}},
  {seg: 4, f: [0, .45], set: 'coloso', o: {obj: 'cupon', texto: 'LOTERÍA', sub: 'CÁDIZ · 1812', valor: '40', pie: 'REALES', amb: 'verde', fondo: 'pueblo', particulas: 'papeles', pal: [0xd9342a, 0xf2d27a, 0xffffff]}, cam: K0('cupon', 1.2), sfx: 'papel'},
  {seg: 4, f: [.45, 1], set: 'coloso', o: {obj: 'cupon', texto: 'LOTERÍA', sub: 'CÁDIZ · 1812', valor: '40', pie: 'REALES', amb: 'verde', fondo: 'pueblo', particulas: 'papeles', pal: [0xd9342a, 0xf2d27a, 0xffffff]}, cam: KC('cupon'), grande: {t: '03604', s: 'El número ganador', d: .5, y: 1400}},
  {seg: 5, set: 'plaza', o: {cols: 24, filas: 18, cada: 0, fondo: 'pueblo'}, cam: {de: [-16, 8, 32], a: [-4, 6.2, 22], mira: [0, 3, -8], fov: 46}},
  {seg: 6, set: 'coloso', o: {obj: 'bombo', amb: 'verde', fondo: 'pueblo', particulas: 'papeles', pal: [0xd9342a, 0xf2d27a, 0xffffff]}, cam: KO('bombo'), titulo: ['¿Con quién compartirías', 'un premio?'], ty: TY}]},
 123: {part: {tipo: 'polvo', color: 0xd8b8ff}, tomas: [
  {seg: 0, f: [0, .5], set: 'coloso', o: {obj: 'rollo', amb: 'violeta', fondo: 'pueblo', particulas: 'billetes'}, cam: K0('rollo', 1.28), titulo: ['Blancanieves casi', 'no se termina'], td: .15, td2: .6, ty: TY},
  {seg: 0, f: [.5, 1], set: 'coloso', o: {obj: 'rollo', amb: 'violeta', fondo: 'pueblo', particulas: 'billetes'}, cam: KG('rollo')},
  {seg: 1, set: 'pueblo', o: {amb: 'violeta', seed: 136, gente: 14}, cam: PS, tag: 'Hollywood · años 30'},
  {seg: 2, f: [0, .5], set: 'montana', o: {}, part: {tipo: 'billetes'}, cam: {de: [-92, 12, 132], a: [-70, 18, 104], mira: [0, 32, 0], fov: 44}, grande: {t: 'US$ 250.000', s: 'Lo que iba a costar', d: .5, y: 620}},
  {seg: 2, f: [.5, 1], set: 'montana', o: {crece: true}, part: {tipo: 'billetes'}, cam: {de: [84, 14, 130], a: [60, 20, 102], mira: [8, 32, 0], fov: 44}, grande: {t: 'US$ 1,5 millones', s: 'Cerca de eso costó', d: .5, y: 620}},
  {seg: 3, set: 'pueblo', o: {amb: 'violeta', seed: 137, banco: 'BANCO', gente: 10}, cam: PB, bloom: .35},
  {seg: 4, set: 'coloso', o: {obj: 'rollo', amb: 'violeta', fondo: 'pueblo', particulas: 'billetes'}, cam: KC('rollo')},
  {seg: 5, f: [0, .6], set: 'mesa', o: {objetos: [{t: 'contrato', p: [0, 0, 0], titulo: 'PRÉSTAMO', sello: 'APROBADO'}, {t: 'billetes', p: [3.2, 0, 1.2], n: 6}]}, cam: {de: [-4, 10, 11], a: [0, 8, 8.6], mira: [.2, 0, .6], fov: 40}, sfx: 'papel', sfxd: 1.6},
  {seg: 5, f: [.6, 1], set: 'coloso', o: {obj: 'rollo', amb: 'violeta', fondo: 'pueblo', particulas: 'billetes'}, cam: KO('rollo', -1), flare: false},
  {seg: 6, set: 'coloso', o: {obj: 'rollo', amb: 'violeta', fondo: 'pueblo', particulas: 'billetes'}, cam: KO('rollo'), titulo: ['¿Le prestarías a alguien', 'por un proyecto sin terminar?'], ty: TY}]},
 5: {tomas: [
  {seg: 0, set: 'coloso', o: {obj: 'bolsa', amb: 'azul', fondo: 'pueblo', particulas: 'nieve'}},
  {seg: 1, set: 'coloso', o: {obj: 'medalla', amb: 'violeta', fondo: 'pueblo', particulas: 'polvo'}},
  {seg: 2, set: 'coloso', o: {obj: 'mitad', texto: 'MEDIO SUELDO · GOBERNADOR DE CUYO · ', amb: 'celeste', fondo: 'pueblo', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}},
  {seg: 3, set: 'coloso', o: {obj: 'girasol', amb: 'oro', fondo: 'pueblo', particulas: 'hojas'}},
  {seg: 4, set: 'coloso', o: {obj: 'auto', amb: 'ocaso', fondo: 'pueblo', particulas: 'polvo'}},
  {seg: 5, set: 'coloso', o: {obj: 'laurel', amb: 'alba', fondo: 'nada', particulas: 'brasas'}},
  {seg: 6, set: 'coloso', o: {obj: 'molino', amb: 'ocaso', fondo: 'pueblo', particulas: 'polvo'}}]},
 6: {tomas: [
  {seg: 0, set: 'coloso', o: {obj: 'globo', amb: 'alba', fondo: 'pueblo', particulas: 'polvo'}},
  {seg: 1, set: 'coloso', o: {obj: 'bombo', amb: 'verde', fondo: 'pueblo', particulas: 'papeles'}},
  {seg: 2, set: 'coloso', o: {obj: 'rollo', amb: 'noche', fondo: 'pueblo', particulas: 'luciernagas'}}]},
 3: {tomas: [
  {seg: 0, set: 'coloso', o: {obj: 'libro', amb: 'oro', particulas: 'papeles'}},
  {seg: 1, set: 'coloso', o: {obj: 'sobre', amb: 'violeta', particulas: 'notas'}},
  {seg: 2, set: 'coloso', o: {obj: 'carabela', amb: 'alba', particulas: 'polvo'}},
  {seg: 3, set: 'coloso', o: {obj: 'campana', amb: 'celeste', particulas: 'papeles', pal: [0x8fc8f0, 0xffffff, 0xbfe0f8]}},
  {seg: 4, set: 'coloso', o: {obj: 'frasco', amb: 'niebla', particulas: 'ceniza'}},
  {seg: 5, set: 'coloso', o: {obj: 'torre', amb: 'violeta', particulas: 'brasas'}},
  {seg: 6, set: 'coloso', o: {obj: 'manzana', amb: 'ocaso', particulas: 'hojas'}}]},
 4: {tomas: [
  {seg: 0, set: 'coloso', o: {obj: 'sobre', estilo: 'sueldo', amb: 'verde', particulas: 'billetes'}},
  {seg: 1, set: 'coloso', o: {obj: 'marco', amb: 'azul', particulas: 'polvo'}},
  {seg: 2, set: 'pueblo', o: {amb: 'noche', seed: 7}},
  {seg: 3, set: 'pueblo', o: {amb: 'niebla', seed: 8, banco: 'TRIBUNAL'}, cam: {de: [2.5, 4.5, 44], a: [0, 7, 6], mira: [0, 9, -84], fov: 48}},
  {seg: 4, set: 'pueblo', o: {amb: 'ocaso', seed: 9, carro: true}},
  {seg: 5, set: 'pueblo', o: {amb: 'celeste', seed: 10}, cam: {de: [-2.5, 6, 74], a: [1.5, 4.2, 44], mira: [0, 7, -60], fov: 50}},
  {seg: 6, set: 'coloso', o: {obj: 'moneda', simbolo: '£', amb: 'noche', particulas: 'lluvia'}}]},
 // Muestra de los colosos (no es un reel): node motor/render.mjs 0 --prueba
 0: {tomas: [
  {seg: 0, set: 'coloso', o: {obj: 'moneda'}},
  {seg: 1, set: 'coloso', o: {obj: 'llave', amb: 'noche'}},
  {seg: 2, set: 'coloso', o: {obj: 'candado', amb: 'ocaso', abierto: true}},
  {seg: 3, set: 'coloso', o: {obj: 'alcancia', amb: 'oro'}},
  {seg: 4, set: 'coloso', o: {obj: 'billete', amb: 'noche', particulas: 'billetes'}},
  {seg: 5, set: 'coloso', o: {obj: 'telefono', amb: 'noche', particulas: 'polvo', draw: scrApp}},
  {seg: 6, set: 'coloso', o: {obj: 'puerta', amb: 'oro'}}]},
 // Muestra de los objetos, ambientes y partículas agregados el 8 dic (no son reels): node motor/render.mjs 1 --prueba y 2 --prueba
 1: {tomas: [
  {seg: 0, set: 'coloso', o: {obj: 'barriles', amb: 'incendio', particulas: 'ceniza'}},
  {seg: 1, set: 'coloso', o: {obj: 'tarjeta', amb: 'noche', particulas: 'polvo'}},
  {seg: 2, set: 'coloso', o: {obj: 'cupon', amb: 'verde', particulas: 'papeles'}},
  {seg: 3, set: 'coloso', o: {obj: 'zapallo', amb: 'ocaso', particulas: 'hojas'}},
  {seg: 4, set: 'coloso', o: {obj: 'anillo', amb: 'oro'}},
  {seg: 5, set: 'coloso', o: {obj: 'libreta', amb: 'alba', particulas: 'estampillas'}},
  {seg: 6, set: 'coloso', o: {obj: 'colchon', amb: 'noche', particulas: 'billetes'}}]},
 2: {part: {tipo: 'brasas'}, tomas: [
  {seg: 0, set: 'coloso', o: {obj: 'moneda', simbolo: '£', amb: 'niebla', particulas: 'lluvia'}},
  {seg: 1, set: 'coloso', o: {obj: 'billete', estilo: 'antiguo', amb: 'azul', particulas: 'nieve', fd: .0011}},
  {seg: 2, set: 'coloso', o: {obj: 'telefono', amb: 'violeta', particulas: 'luciernagas'}},
  {seg: 3, set: 'calle', o: {seed: 5}, part: {tipo: 'ceniza'}},
  {seg: 4, set: 'ciudad', o: {hora: 'atardecer', seed: 3}},
  {seg: 5, set: 'barrio', o: {}, part: {tipo: 'nieve'}},
  {seg: 6, set: 'mesa', o: {objetos: [{t: 'monedas', p: [0, 0, 0], n: 6}]}}]}
};
