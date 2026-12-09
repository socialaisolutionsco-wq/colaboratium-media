// Motor de reels de Colaboratium: mundo 3D (three.js) + capa gráfica de marca (HTML). Determinista por tiempo.
import * as THREE from 'three';
import {EffectComposer} from 'three/addons/postprocessing/EffectComposer.js';
import {RenderPass} from 'three/addons/postprocessing/RenderPass.js';
import {UnrealBloomPass} from 'three/addons/postprocessing/UnrealBloomPass.js';
import {OutputPass} from 'three/addons/postprocessing/OutputPass.js';
import {ShaderPass} from 'three/addons/postprocessing/ShaderPass.js';
import {ACABADO} from './fx.js';
import {SETS, particulas} from './mundo.js';
import {REELS} from './reels.js';

const Q = new URLSearchParams(location.search), RW = +(Q.get('w') || 720), RH = Math.round(RW * 16 / 9);
const $ = (s) => document.querySelector(s), cv = $('#c'); cv.width = RW; cv.height = RH;
const ren = new THREE.WebGLRenderer({canvas: cv, antialias: true, preserveDrawingBuffer: true, powerPreference: 'high-performance'});
ren.setSize(RW, RH, false); ren.shadowMap.enabled = true; ren.shadowMap.type = THREE.PCFSoftShadowMap; ren.toneMapping = THREE.ACESFilmicToneMapping; ren.toneMappingExposure = 1.08;
const cam = new THREE.PerspectiveCamera(45, RW / RH, .1, 2000), comp = new EffectComposer(ren); comp.setSize(RW, RH);
const rp = new RenderPass(new THREE.Scene(), cam), bloom = new UnrealBloomPass(new THREE.Vector2(RW, RH), .55, .7, .8); comp.addPass(rp); comp.addPass(bloom); comp.addPass(new OutputPass());
const acab = new ShaderPass(ACABADO), FX = acab.uniforms, VS = new THREE.Vector3(); FX.uAsp.value = RH / RW; comp.addPass(acab);

const ICON = {
  ojo: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', carrito: '<path d="M3 4h2l2.5 11h10L20 7H6.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>', tarjeta: '<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/>', huella: '<path d="M12 4a6 6 0 0 0-6 6v3M12 4a6 6 0 0 1 6 6v5M9 20c1-2 1-5 1-9a2 2 0 0 1 4 0c0 5-.5 7-1.5 9M6 17c.3-1 .4-2 .4-3M17.5 18c.3-1 .5-2 .5-3"/>',
  baja: '<path d="M3 6l6 6 4-4 8 9"/><path d="M21 12v5h-5"/>', sube: '<path d="M3 18l6-6 4 4 8-9"/><path d="M21 12V7h-5"/>', banco: '<path d="M3 9l9-5 9 5M4 9v9M9 9v9M15 9v9M20 9v9M2.5 20h19"/>', candado: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', persona: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20c0-4 3-6 7-6s7 2 7 6"/>', casa: '<path d="M3 11l9-7 9 7M5.5 9.5V20h13V9.5M10 20v-6h4v6"/>',
  reloj: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>', moneda: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v10M14.5 9.2c-.6-.8-1.5-1.2-2.5-1.2-1.6 0-2.6.9-2.6 2 0 2.800 5.400 1.200 5.400 4 0 1.100-1.100 2-2.800 2-1.200 0-2.200-.5-2.800-1.300"/>', escudo: '<path d="M12 3l8 3v6c0 5-3.500 8-8 9.500C7.500 20 4 17 4 12V6l8-3z"/><path d="M8.500 12l2.500 2.500 4.500-5"/>', calendario: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>', lupa: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  porciento: '<path d="M5 19L19 5"/><circle cx="7" cy="7" r="2.800"/><circle cx="17" cy="17" r="2.800"/>', documento: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>', sol: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.200 5.200l1.800 1.800M17 17l1.800 1.800M5.200 18.800L7 17M17 7l1.800-1.800"/>', caja: '<path d="M3.500 8l8.500-4.500L20.500 8v8.500L12 21l-8.500-4.500z"/><path d="M3.500 8L12 12.500 20.500 8M12 12.500V21"/>', manos: '<circle cx="7" cy="8" r="2.500"/><circle cx="17" cy="8" r="2.500"/><path d="M2.500 19c0-3 2-5 4.500-5s4.500 2 4.500 5M12.500 19c0-3 2-5 4.500-5s4.500 2 4.500 5"/>',
  red: '<circle cx="12" cy="12" r="2.500"/><circle cx="4.500" cy="6" r="2"/><circle cx="19.500" cy="6" r="2"/><circle cx="4.500" cy="18" r="2"/><circle cx="19.500" cy="18" r="2"/><path d="M6.200 7.200l3.800 3.300M17.800 7.200L14 10.500M6.200 16.800L10 13.500M17.800 16.800L14 13.500"/>', robot: '<rect x="5" y="8" width="14" height="11" rx="2.500"/><path d="M12 8V4.500M8.500 13v1.500M15.500 13v1.500M2.500 12.500v3M21.500 12.500v3"/><circle cx="12" cy="3.500" r="1"/>', gota: '<path d="M12 3c3.500 4.500 6 7.500 6 11a6 6 0 0 1-12 0c0-3.500 2.500-6.500 6-11z"/>', chart: '<path d="M4 20V4M4 20h16M8 16v-4M12 16V8M16 16v-6"/>', pausa: '<circle cx="12" cy="12" r="8.500"/><path d="M10 9v6M14 9v6"/>', alerta: '<path d="M12 3.500L21.500 20h-19z"/><path d="M12 10v5M12 17.500v.5"/>'
};
const svg = (n) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON[n] || ICON.moneda}</svg>`;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, t) => a + (b - a) * t, eo = (p) => 1 - Math.pow(1 - clamp(p), 2.4), eio = (p) => { p = clamp(p); return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; };
const STOP = new Set('porque cuando desde hasta todos todas todavía tienen tiene había estaba están muchos muchas nadie alguien cualquiera primero segundo tercero después recién nueva nuevo nunca menos entre pero para como sobre cada esta este esa ese'.split(' '));

let R, AL, TOMAS, FIN, DUR, GRUPOS, cache = {};
window.setup = async (n) => {
  await Promise.all(['400 20px Anton', '400 20px "Anonymous Pro"', '700 20px "Anonymous Pro"', '500 20px "DM Sans"', '600 20px "DM Sans"', '700 20px "DM Sans"'].map(f => document.fonts.load(f, 'Añ 123'))); await document.fonts.ready; R = REELS[n]; { const todas = await (await fetch('../alineacion.json')).json(); AL = todas[n] || todas[R.al ?? '0']; }
  const S = AL.segs.map((s, i) => i === 0 ? 0 : s.t0 - .14); FIN = AL.segs[7].t0 - .22; DUR = Math.max(AL.dur + 1.5, 30.4); const SE = (k) => k === 6 ? FIN : S[k + 1];
  TOMAS = R.tomas.map((t, i) => { const a = S[t.seg], b = SE(t.seg), f = t.f || [0, 1]; return Object.assign({}, t, {t0: a + (b - a) * f[0], t1: a + (b - a) * f[1], i}); });
  // Partículas con movimiento en todas las tomas: el coloso trae las suyas; a los demás mundos se les agrega una capa
  // (t.part o R.part: {tipo, n, color, size}; por defecto polvo) en una caja entre la cámara y lo que mira, más discos suaves cerca de la cámara.
  for (const t of TOMAS) { const P = t.set === 'coloso' || t.part === false ? null : (t.part || R.part || {tipo: 'polvo'}), fn = (k, v) => typeof v === 'function' ? v.toString() : v, key = t.set + JSON.stringify(t.o || {}, fn) + (P ? JSON.stringify([P, t.cam || 0]) : '');
    if (!cache[key]) { const w = SETS[t.set](t.o || {}); if (P) { const c = Object.assign({}, w.cam, t.cam || {}), a = c.a || c.de, m = c.miraA || c.mira, d = Math.max(6, Math.hypot(a[0] - m[0], a[1] - m[1], a[2] - m[2])), K = d / 180, pts = [c.de, a, c.mira, m], mn = k => Math.min(...pts.map(p => p[k])), mx = k => Math.max(...pts.map(p => p[k]));
        const inst = ['billetes', 'hojas', 'papeles', 'estampillas', 'lluvia', 'notas'].includes(P.tipo), f1 = particulas(w.scene, Object.assign({n: P.tipo === 'lluvia' ? 700 : inst ? 220 : 1100, caja: [mn(0) - d * .45, Math.max(.2, mn(1) - d * .25), mn(2) - d * .3, mx(0) + d * .45, mx(1) + d * .4, mx(2) + d * .1], esc: K, seed: 5}, P, {size: (P.size ?? ({brasas: 2.3, polvo: 1.6, nieve: 1.6, ceniza: 1.8, luciernagas: 3.2, lluvia: 1.5}[P.tipo] ?? 1.7)) * K}));
        const q = [0, 1, 2].map(k => a[k] + (m[k] - a[k]) * .3), f2 = particulas(w.scene, {tipo: 'bokeh', n: 24, caja: [q[0] - d * .25, Math.max(.1, q[1] - d * .12), q[2] - d * .25, q[0] + d * .25, q[1] + d * .16, q[2] + d * .25], color: P.bokeh ?? P.color ?? 0xffd48a, size: d * .04, esc: K, seed: 9}), u0 = w.upd; w.upd = (u, p, tt) => { u0(u, p, tt); f1(u); f2(u); }; }
      cache[key] = w; } t.w = cache[key]; }
  // subtítulos: grupos cortos de palabras
  GRUPOS = []; let g = []; const W = AL.words.filter(w => w.seg < 7); W.forEach((w, i) => { g.push(w); const len = g.map(x => x.w).join(' ').length, end = /[.,:;?!]$/.test(w.w), nx = W[i + 1]; if (end || g.length >= 4 || len > 20 || !nx || nx.seg !== w.seg) { GRUPOS.push(g); g = []; } });
  GRUPOS.forEach((g, i) => { g.t0 = g[0].t0 - .06; g.t1 = GRUPOS[i + 1] ? Math.min(GRUPOS[i + 1][0].t0 - .06, g[g.length - 1].t1 + .9) : g[g.length - 1].t1 + .5; });
  // rastreador de claves
  $('#trk .chips').innerHTML = (R.claves || []).map((c, i) => `<div class="chip" id="chip${i}"><div class="q">?</div><div class="in">${svg(c.ic)}<span>${c.t}</span></div></div>` + (i < 2 ? '<div class="mas">+</div>' : '')).join('');
  $('#suma').textContent = R.suma || ''; $('#brand img').src = $('#fin img').src = 'img/' + 'emblema.png'; $('#fin img').src = 'img/logo.png';
  await Promise.all([...document.images].map(im => im.decode ? im.decode().catch(() => 0) : 0));
  // eventos para la mezcla de sonido: aire en cada corte, golpe con los títulos, campana con los números, lo que pida la toma (sfx) y el cierre
  const ev = [], r3 = (x) => +Math.max(0, x).toFixed(3); let pk = '';
  TOMAS.forEach(t => { const kt = t.titulo ? t.titulo.join('|') : '', kg = t.grande ? t.grande.t + (t.grande.s || '') : ''; if (t.i > 0 && t.corte !== false) ev.push({t: r3(t.t0 - .17), k: t.i % 2 ? 'whoosh_suave' : 'whoosh_rapido'});
    if (kt && kt !== pk.split('#')[0]) ev.push({t: r3(t.t0 + (t.td ?? .25)), k: t.i === 0 ? 'impacto' : 'golpe_suave'}); if (kg && kg !== pk.split('#')[1]) ev.push({t: r3(t.t0 + (t.grande.d ?? .5)), k: 'campana'});
    if (t.sfx) ev.push({t: r3(t.t0 + (t.sfxd ?? .3)), k: t.sfx}); pk = kt + '#' + kg; }); ev.push({t: r3(FIN - .12), k: 'cierre'});
  return {dur: DUR, fin: FIN, ev, musica: R.musica || null, tomas: TOMAS.map(t => ({i: t.i, t0: t.t0, t1: t.t1, set: t.set})), portada: R.portada ?? Math.min(TOMAS[0].t1 - .12, (TOMAS[0].td2 ?? .8) + .75)};
};
const fit = (el, max) => { el.style.fontSize = ''; let s = parseFloat(getComputedStyle(el).fontSize); while (el.scrollWidth > max && s > 40) { s -= 3; el.style.fontSize = s + 'px'; } };
let lastTit = null, lastBig = null, lastTag = null, lastGi = -1;
function overlay(t, tm) {
  const fin = t >= FIN; $('#fin').style.display = fin ? 'block' : 'none'; $('#ui').style.display = fin ? 'none' : 'block';
  if (fin) { const u = t - FIN; $('#fin').style.opacity = clamp(u / .22); $('#fin img').style.transform = `scale(${lerp(.86, 1, eo(u / .6))})`; $('#fin img').style.opacity = clamp(u / .35); $('#f1').style.opacity = clamp((u - .25) / .3); const sw = u > 1.0; $('#fbtn').className = sw ? 'on' : ''; $('#fbtn').textContent = sw ? 'Siguiendo' : 'Seguir'; $('#f2').style.opacity = clamp((u - .45) / .3); $('#f3').style.opacity = clamp((u - 1.15) / .4); $('#fcap').style.opacity = u < 1.1 ? 1 : clamp(1 - (u - 1.1) / .3); return; }
  const u = t - tm.t0, seg = tm.seg;
  // subtítulos
  let gi = GRUPOS.findIndex(g => t >= g.t0 && t < g.t1); const cap = $('#cap');
  if (gi < 0) cap.style.opacity = 0; else { const g = GRUPOS[gi]; if (gi !== lastGi) { cap.innerHTML = g.map((w, k) => { const raw = w.w.replace(/[^\p{L}\p{N}%$]/gu, '').toLowerCase(), key = (R.clave || []).includes(raw) || /\d/.test(raw) || (raw.length >= 7 && !STOP.has(raw)); return `<span class="w${key ? ' k' : ''}" data-k="${k}">${w.w}</span>`; }).join(' '); lastGi = gi; }
    cap.style.opacity = 1; [...cap.children].forEach((el, k) => { el.classList.toggle('on', t >= g[k].t0 - .04); }); }
  // etiqueta
  const tag = $('#tag'); if (tm.tag) { if (lastTag !== tm.tag) { tag.textContent = '■ ' + tm.tag; lastTag = tm.tag; } tag.style.opacity = clamp((u - .25) / .25); tag.style.transform = `translateX(${lerp(-30, 0, eo((u - .25) / .35))}px)`; } else tag.style.opacity = 0;
  // título
  const tit = $('#tit'); if (tm.titulo) { const key = tm.titulo.join('|'); tit.style.display = 'block'; if (lastTit !== key) { $('#t1').textContent = tm.titulo[0]; $('#t2').textContent = tm.titulo[1] || ''; fit($('#t1'), 940); fit($('#t2'), 940); lastTit = key; } const d0 = tm.td ?? .25, d1 = tm.td2 ?? (d0 + .55); tit.style.display = 'block'; tit.style.top = (tm.ty ?? 560) + 'px'; $('#t1').style.opacity = clamp((u - d0) / .18); $('#t1').style.transform = `scale(${lerp(1.18, 1, eo((u - d0) / .35))})`; $('#t2').style.opacity = clamp((u - d1) / .18); $('#t2').style.transform = `scale(${lerp(1.18, 1, eo((u - d1) / .35))})`; } else tit.style.display = 'none';
  // número grande
  const big = $('#big'); if (tm.grande) { const key = tm.grande.t + tm.grande.s; big.style.display = 'block'; if (lastBig !== key) { $('#b1').textContent = tm.grande.t; $('#b2').textContent = tm.grande.s || ''; fit($('#b1'), 960); lastBig = key; } const d0 = tm.grande.d ?? .5; big.style.display = 'block'; big.style.top = (tm.grande.y ?? 880) + 'px'; big.style.opacity = clamp((u - d0) / .2); big.style.transform = `scale(${lerp(1.25, 1, eo((u - d0) / .4))})`; $('#b1').style.color = tm.grande.c || ''; } else big.style.display = 'none';
  // claves
  const trk = $('#trk'); if (R.claves && seg >= 2) { trk.style.display = 'block'; const s2 = AL.segs[2].t0 - .14; trk.style.opacity = clamp((t - s2) / .3); let nrev = 0; R.claves.forEach((c, i) => { const ts = AL.segs[2 + i].t0 + (c.d ?? .9), on = t >= ts, el = $('#chip' + i); el.classList.toggle('on', on); el.classList.toggle('act', on && seg === 2 + i); el.style.transform = on ? `scale(${lerp(1.14, 1, eo((t - ts) / .3))})` : ''; if (on) nrev++; }); $('#trkt').textContent = (R.rotulo || 'LAS CLAVES') + ' · ' + nrev + '/3'; const sm = $('#suma'), ts = AL.segs[5].t0 + (R.sumad ?? .5); sm.style.opacity = R.suma ? clamp((t - ts) / .25) : 0; sm.style.transform = `scaleX(${lerp(.6, 1, eo((t - ts) / .35))})`; } else trk.style.display = 'none';
  $('#dip').style.opacity = tm.i === 0 ? 0 : clamp(.45 - u / .16 * .45);
}
window.renderFrame = (t) => {
  const tm = TOMAS.find(x => t >= x.t0 && t < x.t1) || TOMAS[TOMAS.length - 1];
  if (t < FIN + .3) { const u = t - tm.t0, d = tm.t1 - tm.t0, p = clamp(u / d), c = Object.assign({}, tm.w.cam, tm.cam || {}), e = tm.i === 0 ? lerp(1 - Math.pow(1 - p, 3.4), p, .3) : lerp(eo(p), p, .45);
    const de = c.de, a = c.a || c.de, m = c.mira, ma = c.miraA || c.mira, sh = c.sh ?? .012;
    cam.setViewOffset(RW, RH, 0, Math.round((tm.oy ?? (R.claves && tm.seg >= 2 ? .085 : .02)) * RH), RW, RH);
    cam.position.set(lerp(de[0], a[0], e), lerp(de[1], a[1], e), lerp(de[2], a[2], e)); cam.fov = lerp(c.fov, c.fovA ?? c.fov, e); cam.updateProjectionMatrix();
    // golpe de cámara cuando entra un título o un número grande
    const dq = tm.titulo ? (tm.td ?? .25) : tm.grande ? (tm.grande.d ?? .5) : null, kq = dq != null && u > dq ? Math.exp(-(u - dq) * 8) * Math.hypot(de[0] - m[0], de[1] - m[1], de[2] - m[2]) * .0045 : 0;
    cam.lookAt(lerp(m[0], ma[0], e) + Math.sin(t * 1.3) * sh * 8 + Math.sin(u * 61) * kq, lerp(m[1], ma[1], e) + Math.sin(t * 1.7 + 1) * sh * 6 + Math.cos(u * 53) * kq, lerp(m[2], ma[2], e));
    // acabado: golpe de zoom en los cortes, rayos de luz y destello hacia el sol o la luna del mundo
    { const pun = tm.i === 0 ? 0 : clamp(1 - u / .26), pre = clamp((u - (d - .12)) / .12), sol = tm.sol ?? tm.w.sol ?? tm.w.scene.userData.sol; FX.uPunch.value = tm.corte === false ? 0 : pun * pun; FX.uPre.value = tm.corte === false ? 0 : pre * pre; FX.uT.value = t;
      if (sol) { VS.set(sol[0], sol[1], sol[2]).project(cam); const on = VS.z < 1 && Math.abs(VS.x) < 1.6 && Math.abs(VS.y) < 1.6; FX.uSol.value.set(VS.x * .5 + .5, VS.y * .5 + .5); FX.uTinte.value.set(tm.w.tinte ?? tm.w.scene.userData.tinte ?? 0xffd9a0);
        FX.uRayos.value = on ? (tm.rayos ?? tm.w.rayos ?? .34) : 0; FX.uFlare.value = on && Math.abs(VS.x) < 1 && Math.abs(VS.y) < 1 ? (tm.flare ?? tm.w.flare ?? .7) : 0; } else { FX.uRayos.value = 0; FX.uFlare.value = 0; } }
    tm.w.upd(u + (tm.toff ?? 0), p, t); rp.scene = tm.w.scene; bloom.strength = tm.bloom ?? .55; comp.render(); ren.getContext().finish(); }
  overlay(t, tm);
};
window.ready = true;
