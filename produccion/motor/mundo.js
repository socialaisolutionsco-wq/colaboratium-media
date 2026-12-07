// Mundos 3D procedurales de los reels de Colaboratium (three.js). Cada set devuelve {scene, upd(t), cam}.
import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const ORO = 0xd9b25a, ORO2 = 0xa28444;
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: c, roughness: .8, metalness: 0}, o));
const E = (c, i = 1.5, o = {}) => new THREE.MeshStandardMaterial(Object.assign({color: 0x111111, emissive: c, emissiveIntensity: i, roughness: .6}, o));
const B = (c, o = {}) => new THREE.MeshBasicMaterial(Object.assign({color: c, toneMapped: false}, o));
export function ctex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.userData = {g, w, h}; return t; }
function mesh(geo, mat, p, o = {}) { const m = new THREE.Mesh(geo, mat); if (p) m.position.set(p[0], p[1], p[2]); if (o.r) m.rotation.set(o.r[0], o.r[1], o.r[2]); if (o.s) m.scale.set(o.s[0], o.s[1], o.s[2]); m.castShadow = o.cs !== false; m.receiveShadow = o.rs !== false; return m; }
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d), cyl = (a, b, h, n = 24) => new THREE.CylinderGeometry(a, b, h, n), sph = (r, a = 20, b = 14) => new THREE.SphereGeometry(r, a, b);
function glowTex() { return ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.25, 'rgba(255,255,255,.55)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); }
let _glow; const glow = () => _glow || (_glow = glowTex());
function puntos(pos, color, size, op = 1) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); return new THREE.Points(g, new THREE.PointsMaterial({color, size, map: glow(), transparent: true, opacity: op, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false})); }

// Escena base: cielo degradado, niebla, luces
export function base(o = {}) {
  const sc = new THREE.Scene(); const sky = o.sky || ['#05070f', '#101a33', '#2a2440'];
  const t = ctex(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, sky[0]); gr.addColorStop(.55, sky[1]); gr.addColorStop(.78, sky[2]); gr.addColorStop(1, sky[2]); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  sc.add(new THREE.Mesh(new THREE.SphereGeometry(900, 24, 16), new THREE.MeshBasicMaterial({map: t, side: THREE.BackSide, fog: false, toneMapped: false})));
  sc.fog = new THREE.FogExp2(new THREE.Color(o.fog || sky[2]), o.fd ?? .006);
  sc.add(new THREE.HemisphereLight(o.hs ?? 0x7f8fc0, o.hg ?? 0x15120f, o.hi ?? .7));
  const sun = new THREE.DirectionalLight(o.sc ?? 0xbfd0ff, o.si ?? 1.2); sun.position.set(...(o.sp || [60, 90, 40])); sc.add(sun); sc.userData.sun = sun;
  if (o.sh) { sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); const s = o.sh; Object.assign(sun.shadow.camera, {left: -s, right: s, top: s, bottom: -s, near: 1, far: 400}); sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; }
  if (o.stars) { const r = rng(7), p = []; for (let i = 0; i < 700; i++) { const a = r() * 6.283, e = .08 + r() * 1.4; p.push(800 * Math.cos(e) * Math.cos(a), 800 * Math.sin(e), 800 * Math.cos(e) * Math.sin(a)); } const s = puntos(p, 0xffffff, 5, .8); s.material.fog = false; sc.add(s); }
  if (o.moon) { const m = new THREE.Sprite(new THREE.SpriteMaterial({map: glow(), color: o.moonc ?? 0xfff2d0, fog: false, toneMapped: false, depthWrite: false})); m.position.set(...o.moon); m.scale.setScalar(o.moons ?? 110); sc.add(m); }
  return sc;
}
function polvo(sc, n, box3, color = 0xffe2a8, size = .5, seed = 3) { const r = rng(seed), p = []; for (let i = 0; i < n; i++) p.push(box3[0] + r() * (box3[3] - box3[0]), box3[1] + r() * (box3[4] - box3[1]), box3[2] + r() * (box3[5] - box3[2])); const pt = puntos(p, color, size, .55); sc.add(pt); return (t) => { pt.position.y = Math.sin(t * .3) * .6; pt.position.x = t * .25; }; }

// Textura de ventanas (mapa + emisivo)
function ventanas(seed, lit = .5, warm = .75) {
  const r = rng(seed), cells = []; for (let i = 0; i < 64; i++) cells.push(r() < lit ? (r() < warm ? 1 : 2) : 0);
  const draw = (em) => (g, w, h) => { g.fillStyle = em ? '#000' : '#232a36'; g.fillRect(0, 0, w, h); const cw = w / 8, ch = h / 8; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const c = cells[j * 8 + i]; g.fillStyle = c === 1 ? (em ? '#ffcf86' : '#ffd89a') : c === 2 ? (em ? '#a9d6ff' : '#cfe6ff') : (em ? '#000' : '#141a24'); g.fillRect(i * cw + cw * .22, j * ch + ch * .25, cw * .56, ch * .5); } };
  const a = ctex(256, 256, draw(false)), b = ctex(256, 256, draw(true)); for (const t of [a, b]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; }
  return new THREE.MeshStandardMaterial({map: a, emissiveMap: b, emissive: 0xffffff, emissiveIntensity: 1.25, roughness: .7, metalness: .15});
}
function edificio(w, h, d, x, y, z, r) { const g = box(w, h, d), uv = g.attributes.uv, ou = Math.floor(r() * 8) / 8, ov = Math.floor(r() * 8) / 8; for (let f = 0; f < 6; f++) { const ww = f < 2 ? d : w; for (let k = 0; k < 4; k++) { const i = f * 4 + k; if (f === 2 || f === 3) uv.setXY(i, .005, .005); else uv.setXY(i, ou + uv.getX(i) * Math.max(1, Math.round(ww / 3.6)) / 8, ov + uv.getY(i) * Math.max(1, Math.round(h / 3.4)) / 8); } } g.translate(x, y + h / 2, z); return g; }

// Personas (instanciadas). lista: [{x,z,r,c,hi,vx,vz,s}]
export function gente(lista, o = {}) {
  const g = new THREE.Group(), n = lista.length, bodyG = cyl(.17, .24, 1.15, 10), headG = sph(.17, 12, 10);
  const mk = (mat) => { const b = new THREE.InstancedMesh(bodyG, mat, n), h = new THREE.InstancedMesh(headG, mat === matN ? matH : mat, n); b.castShadow = h.castShadow = !!o.sh; g.add(b, h); return [b, h]; };
  const matN = M(0xffffff, {roughness: .9}), matH = M(0xd9a98a, {roughness: .8}), matHi = E(o.hic ?? ORO, o.hii ?? 1.6, {color: 0x3a2a08});
  const [b, h] = mk(matN); const hiL = lista.filter(p => p.hi); let bh, hh; if (hiL.length) { bh = new THREE.InstancedMesh(bodyG, matHi, hiL.length); hh = new THREE.InstancedMesh(headG, matHi, hiL.length); g.add(bh, hh); }
  const d = new THREE.Object3D(), col = new THREE.Color(), pal = [0x394b66, 0x5a4a55, 0x2f5a57, 0x6b5a3c, 0x44474f, 0x7a3f3a, 0x4c5f7a, 0x8a8478];
  const r = rng(o.seed ?? 5); lista.forEach(p => { p.c = p.c ?? pal[Math.floor(r() * pal.length)]; p.ph = r() * 6.28; p.s = p.s ?? (.92 + r() * .16); });
  const upd = (t) => { let k = 0; lista.forEach((p, i) => { let x = p.x, z = p.z; if (p.vx || p.vz) { x += (p.vx || 0) * t; z += (p.vz || 0) * t; if (p.wrap) { const L = p.wrap; x = ((x + L) % (2 * L) + 2 * L) % (2 * L) - L; z = ((z + L) % (2 * L) + 2 * L) % (2 * L) - L; if (p.fx !== undefined) x = p.fx; } }
    const bob = (p.vx || p.vz) ? Math.abs(Math.sin(t * 7 + p.ph)) * .05 : (p.hi ? Math.sin(t * 2 + p.ph) * .03 : 0); const s = p.s;
    d.position.set(x, .58 * s + bob, z); d.rotation.set(0, p.r || 0, 0); d.scale.setScalar(s); d.updateMatrix();
    if (p.hi) { bh.setMatrixAt(k, d.matrix); } b.setMatrixAt(i, p.hi ? new THREE.Matrix4().makeScale(0, 0, 0) : d.matrix); b.setColorAt(i, col.set(p.c));
    d.position.y = 1.32 * s + bob; d.updateMatrix(); if (p.hi) { hh.setMatrixAt(k, d.matrix); k++; } h.setMatrixAt(i, p.hi ? new THREE.Matrix4().makeScale(0, 0, 0) : d.matrix); });
    b.instanceMatrix.needsUpdate = h.instanceMatrix.needsUpdate = true; if (b.instanceColor) b.instanceColor.needsUpdate = true; if (bh) bh.instanceMatrix.needsUpdate = hh.instanceMatrix.needsUpdate = true; };
  upd(0); return {g, upd};
}
// Pantalla con canvas animado
export function pantalla(w, h, pw, ph, draw) { const t = ctex(pw, ph, (g, W, H) => draw(g, W, H, 0)); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), B(0xcfcfcf, {map: t, fog: false})); m.userData.upd = (tt) => { draw(t.userData.g, pw, ph, tt); t.needsUpdate = true; }; return m; }
function haz(r, h, color, op = .12) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 24, 1, true), new THREE.MeshBasicMaterial({color, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false})); return m; }
function banco(texto = 'BANCO') { const g = new THREE.Group(), st = M(0x8f8672, {roughness: .8}); g.add(mesh(box(46, 2, 30), st, [0, 1, 0]), mesh(box(42, 1.2, 27), st, [0, 2.6, 0]), mesh(box(38, 20, 22), M(0x6f6857), [0, 13, -1]));
  for (let i = 0; i < 8; i++) g.add(mesh(cyl(1.1, 1.25, 17, 16), st, [-17.5 + i * 5, 11.7, 11.5]));
  g.add(mesh(box(42, 3.4, 4), st, [0, 21.9, 11.5])); const tri = new THREE.Shape(); tri.moveTo(-22, 0); tri.lineTo(22, 0); tri.lineTo(0, 8); tri.closePath(); g.add(mesh(new THREE.ExtrudeGeometry(tri, {depth: 4, bevelEnabled: false}), st, [0, 23.6, 9.5]));
  const s = new THREE.Mesh(new THREE.PlaneGeometry(30, 2.8), B(0xffffff, {transparent: true, map: ctex(1024, 96, (c, w, h) => { c.fillStyle = '#ffe2a0'; c.font = '78px Anton'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(texto, w / 2, h / 2 + 4); })})); s.position.set(0, 21.9, 13.55); g.add(s);
  const l = new THREE.PointLight(0xffc880, 200, 80, 1.5); l.position.set(0, 10, 26); g.add(l); const pp = []; for (let i = 0; i < 9; i++) pp.push(-20 + i * 5, 3.6, 13.2); g.add(puntos(pp, 0xffc070, 3.5, .8)); return g; }

// ───────────── CIUDAD ─────────────
export function ciudad(o = {}) {
  const noche = o.hora !== 'atardecer'; const sc = base(noche ? {sky: ['#03050c', '#0c1630', '#2b2a4a'], stars: 1, moon: [-260, 260, -620], fd: .0042, hi: .55, si: .7} : {sky: ['#1a1838', '#7a4a6a', '#f0a070'], fog: '#c98a6a', fd: .0038, hs: 0xffc9a0, hg: 0x2a1c18, hi: .9, sc: 0xffb070, si: 2.2, sp: [-200, 60, -160], moon: [-420, 90, -700], moonc: 0xffd9a0, moons: 260});
  const r = rng(o.seed ?? 11), mats = [ventanas(1, .55), ventanas(2, .4, .5), ventanas(3, .7, .9)], geos = [[], [], []], roofs = [];
  const S = 36, N = 9, rio = o.rio !== false;
  for (let i = -N; i <= N; i++) for (let j = -N; j <= N; j++) { const cx = i * S, cz = j * S; if (rio && j >= 2 && j <= 3) continue; if (o.hero && Math.abs(i) <= 1 && j >= -1 && j <= 0) continue; if (o.hero && o.hero.tipo === 'banco' && Math.abs(i) <= 2 && j >= -1 && j <= 5) continue;
    const dist = Math.hypot(i, j * 1.2) / N, k = r() < .5 ? 1 : 2; for (let a = 0; a < k; a++) for (let b2 = 0; b2 < k; b2++) { if (r() < .08) continue; const w = (24 / k) * (.7 + r() * .25), d = (24 / k) * (.7 + r() * .25); let h = 8 + Math.pow(r(), 2.2) * 110 * Math.max(.12, 1 - dist * .95) + (r() < .06 ? 50 : 0);
      const x = cx + (a - (k - 1) / 2) * (24 / k), z = cz + (b2 - (k - 1) / 2) * (24 / k); geos[Math.floor(r() * 3)].push(edificio(w, h, d, x, 0, z, r)); const rg = box(w * .5, 1.6 + r() * 3, d * .5); rg.translate(x, h + 1, z); roofs.push(rg); } }
  geos.forEach((g, i) => g.length && sc.add(mesh(mergeGeometries(g), mats[i], null, {cs: false})));
  sc.add(mesh(mergeGeometries(roofs), M(0x1c2029), null, {cs: false}));
  sc.add(mesh(new THREE.PlaneGeometry(1400, 1400), M(0x0d0f14, {roughness: .55, metalness: .2}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0]}));
  const upds = [];
  if (rio) { sc.add(mesh(new THREE.PlaneGeometry(1400, 2 * S - 6), M(noche ? 0x0a1a33 : 0x6a4a50, {roughness: .15, metalness: .85, emissive: noche ? 0x061226 : 0x502a20, emissiveIntensity: .7}), [0, .15, 2.5 * S], {r: [-Math.PI / 2, 0, 0]}));
    sc.add(mesh(box(9, 1.2, 2 * S + 6), M(0x2a2f3a), [18, 6, 2.5 * S])); const p = []; for (let z = -S; z <= S; z += 6) p.push(13.5, 8, 2.5 * S + z, 22.5, 8, 2.5 * S + z); sc.add(puntos(p, 0xffd9a0, 7)); for (let z = -S + 8; z < S; z += 16) sc.add(mesh(box(2.4, 6, 2.4), M(0x30343c), [18, 3, 2.5 * S + z])); }
  // faroles y autos
  const lp = []; for (let i = -N; i <= N; i++) for (let q = -N * S; q <= N * S; q += 12) { if (r() < .25) continue; lp.push(i * S + S / 2, 4.5, q, q, 4.5, i * S + S / 2); } sc.add(puntos(lp, 0xffb866, 6, .8));
  const nc = 260, cars = new THREE.InstancedMesh(box(1.8, .5, 4), B(0xffffff), nc), cd = [], d = new THREE.Object3D(), col = new THREE.Color(); for (let i = 0; i < nc; i++) { const horiz = r() < .5, lane = Math.floor(r() * (2 * N + 1)) - N, dir = r() < .5 ? 1 : -1; cd.push({horiz, lane: lane * S + S / 2 + dir * 2, dir, off: r() * 2 * N * S, v: 9 + r() * 9}); cars.setColorAt(i, col.set(dir > 0 ? 0xfff0c8 : 0xff3a2a)); }
  sc.add(cars); upds.push((t) => { cd.forEach((c, i) => { const L = N * S, s = ((c.off + c.v * t) % (2 * L)) - L; d.position.set(c.horiz ? s * c.dir : c.lane, .6, c.horiz ? c.lane : s * c.dir); d.rotation.y = c.horiz ? Math.PI / 2 : 0; d.updateMatrix(); cars.setMatrixAt(i, d.matrix); }); cars.instanceMatrix.needsUpdate = true; });
  if (o.hero) { const H = new THREE.Group(); const tp = o.hero.tipo;
    if (tp === 'banco') { const b = banco(o.hero.texto); b.scale.setScalar(1.25); b.position.set(0, 0, -S * .5 + 4); H.add(b); const hz = haz(14, 150, 0xffe0a0, .07); hz.position.set(-22, 75, -10); hz.rotation.z = .12; const hz2 = hz.clone(); hz2.position.x = 22; hz2.rotation.z = -.12; H.add(hz, hz2); upds.push(t => { hz.rotation.z = .12 + Math.sin(t * .5) * .1; hz2.rotation.z = -.12 - Math.sin(t * .5 + 1) * .1; }); }
    else { const hh = o.hero.alto ?? 150; H.add(mesh(edificio(30, hh, 30, 0, 0, -S * .5, r), mats[2], null, {cs: false})); H.add(mesh(box(22, 6, 22), M(0x20242c), [0, hh + 3, -S * .5])); H.add(mesh(cyl(.5, .8, 30, 8), M(0x888888), [0, hh + 20, -S * .5])); H.add(puntos([0, hh + 35, -S * .5], 0xff4030, 30)); const l = new THREE.PointLight(0xffd9a0, 2500, 160, 1.5); l.position.set(0, hh + 12, 5); H.add(l);
      if (o.hero.pantalla) { const pn = pantalla(27, 44, 432, 704, o.hero.pantalla); pn.position.set(0, hh * .62, -S * .5 + 15.2); H.add(pn); H.add(mesh(box(29, 46, .6), M(0x0c0c10), [0, hh * .62, -S * .5 + 14.8])); upds.push(pn.userData.upd); } }
    sc.add(H); }
  upds.push(polvo(sc, 500, [-300, 20, -300, 300, 160, 300], 0xfff0d0, 1.6));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [-150, 120, 250], a: [-70, 80, 170], mira: [0, 40, 0], fov: 42}};
}

// ───────────── CALLE ─────────────
export function calle(o = {}) {
  const sc = base({sky: ['#04060e', '#0d1730', '#3a2f55'], stars: 1, fd: .0075, hi: .5, si: .5, moon: [-120, 200, -700]}); const r = rng(o.seed ?? 21), mats = [ventanas(4, .6), ventanas(5, .45, .6)], gs = [[], []], upds = [];
  for (const side of [-1, 1]) { let z = 50; while (z > -190) { const w = 12 + r() * 12, h = 14 + r() * 34; gs[Math.floor(r() * 2)].push(edificio(14, h, w, side * 18, 0, z - w / 2, r)); z -= w + .4; } }
  gs.forEach((g, i) => sc.add(mesh(mergeGeometries(g), mats[i], null, {cs: false})));
  sc.add(mesh(new THREE.PlaneGeometry(22, 300), M(0x101216, {roughness: .3, metalness: .5}), [0, 0, -70], {r: [-Math.PI / 2, 0, 0]}));
  for (const s of [-1, 1]) sc.add(mesh(box(5, .3, 300), M(0x3a3d44), [s * 8.6, .15, -70]));
  const lg = [], lp = []; for (let z = 40; z > -180; z -= 16) for (const s of [-1, 1]) { const g = cyl(.12, .16, 6.4, 8); g.translate(s * 6.6, 3.2, z); lg.push(g); lp.push(s * 6.2, 6.5, z); const pl = new THREE.PointLight(0xffc27a, 60, 22, 1.8); pl.position.set(s * 5.6, 6, z); if (z > -70) sc.add(pl); }
  sc.add(mesh(mergeGeometries(lg), M(0x22252b))); sc.add(puntos(lp, 0xffc27a, 3.2));
  const dash = []; for (let z = 45; z > -190; z -= 8) { const g = box(.25, .02, 3); g.translate(0, .03, z); dash.push(g); } sc.add(mesh(mergeGeometries(dash), B(0x8a8a80)));
  const L = []; const np = o.gente ?? 46; for (let i = 0; i < np; i++) { const s = r() < .5 ? -1 : 1, v = (r() < .5 ? -1 : 1) * (1 + r() * .6); L.push({x: s * (7.4 + r() * 2.4), z: 40 - r() * 190, vz: v, r: v > 0 ? 0 : Math.PI, wrap: 115, hi: o.resalta && i % o.resalta === 0}); L[i].fx = L[i].x; L[i].z += 70; }
  const P = gente(L, {seed: 9}); P.g.position.z = -70; sc.add(P.g); upds.push(P.upd);
  const nc = 8, cars = new THREE.InstancedMesh(box(1.9, 1.3, 4.2), M(0x20232a, {metalness: .6, roughness: .35}), nc), d = new THREE.Object3D(), hl = []; sc.add(cars); const cd = []; for (let i = 0; i < nc; i++) cd.push({dir: i % 2 ? 1 : -1, off: r() * 240, v: 7 + r() * 5});
  const hp = puntos(new Array(nc * 6).fill(0), 0xfff2d0, 2.2); sc.add(hp); upds.push(t => { const a = hp.geometry.attributes.position; cd.forEach((c, i) => { const s = ((c.off + c.v * t) % 240), z = c.dir > 0 ? 50 - s : -190 + s; d.position.set(c.dir * -2.8, .75, z); d.updateMatrix(); cars.setMatrixAt(i, d.matrix); a.setXYZ(i * 2, c.dir * -2.8 - .7, .8, z - c.dir * -2.2); a.setXYZ(i * 2 + 1, c.dir * -2.8 + .7, .8, z - c.dir * -2.2); }); cars.instanceMatrix.needsUpdate = true; a.needsUpdate = true; });
  if (o.pantalla) { const pn = pantalla(20, 11.33, 960, 544, o.pantalla); pn.position.set(0, o.py ?? 17, -150); sc.add(pn, mesh(box(21.4, 12.7, 1), M(0x0a0a0d), [0, o.py ?? 17, -150.7]), mesh(box(40, 60, 12), mats[0], [0, 30, -158], {cs: false})); upds.push(pn.userData.upd); const pl = new THREE.PointLight(o.pc ?? 0xffd9a0, 450, 120, 1.5); pl.position.set(0, 16, -128); sc.add(pl); }
  if (o.banco) { const b = banco(o.banco); b.scale.setScalar(.62); b.position.set(0, 0, -120); if (o.bl !== undefined) b.traverse(x => { if (x.isPointLight) x.intensity *= o.bl; }); sc.add(b); }
  upds.push(polvo(sc, 260, [-20, 1, -160, 20, 30, 40], 0xffe0b0, .35));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [1.5, 2.2, 38], a: [1.5, 3.4, 14], mira: [0, 12, -120], fov: 50}};
}

// ───────────── MESA (primeros planos) ─────────────
const OBJ = {
  pizzas(o) { const g = new THREE.Group(), r = rng(4), kraft = M(0xa98658, {roughness: .95}); for (let i = 0; i < (o.n ?? 9); i++) { const b = mesh(box(3.2, .34, 3.2), kraft, [(r() - .5) * .18, .17 + i * .345, (r() - .5) * .18], {r: [0, (r() - .5) * .22, 0]}); g.add(b); g.add(mesh(box(3.22, .08, .5), M(0xb23a2a), [b.position.x, b.position.y, b.position.z + 1.36], {r: [0, b.rotation.y, 0]})); }
    const p = new THREE.Group(); p.add(mesh(cyl(1.5, 1.5, .1, 40), M(0xd9a55a), [0, .05, 0]), mesh(cyl(1.3, 1.3, .12, 40), M(0xc8402a), [0, .06, 0]), mesh(cyl(1.22, 1.22, .13, 40), M(0xf2d27a, {roughness: .5}), [0, .065, 0])); for (let i = 0; i < 7; i++) { const a = i * .9, q = .35 + (i % 3) * .3; p.add(mesh(cyl(.16, .16, .15, 12), M(0x2e6b2e), [Math.cos(a) * q, .07, Math.sin(a) * q])); } p.position.set(4.2, 0, .6); g.add(p); return g; },
  telefono(o) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(1.7, .12, 3.4), M(0x0e0f12, {roughness: .3, metalness: .6}), [0, .06, 0])); const pn = pantalla(1.52, 3.2, 304, 640, o.draw || ((c, w, h) => { c.fillStyle = '#10131a'; c.fillRect(0, 0, w, h); })); pn.rotation.x = -Math.PI / 2; pn.position.y = .125; g.add(pn); g.userData.upd = pn.userData.upd; return g; },
  monedas(o) { const g = new THREE.Group(), r = rng(8), m = M(0xe0b040, {metalness: .9, roughness: .3, emissive: 0x4a3200, emissiveIntensity: .5}); for (let s = 0; s < (o.n ?? 5); s++) { const k = 3 + Math.floor(r() * 9), x = (s % 3) * .95 - .9 + r() * .1, z = Math.floor(s / 3) * .95 + r() * .1; for (let i = 0; i < k; i++) g.add(mesh(cyl(.4, .4, .09, 24), m, [x + (r() - .5) * .04, .045 + i * .092, z + (r() - .5) * .04])); } return g; },
  billetes(o) { const g = new THREE.Group(), r = rng(6), m = M(o.c ?? 0x4f8a5a, {roughness: .85}), w = M(0xe9e4d2); for (let i = 0; i < (o.n ?? 6); i++) { const x = (i % 2) * 1.75 - .9, y = Math.floor(i / 2) * .27, a = (r() - .5) * .25; g.add(mesh(box(1.6, .25, .72), m, [x, .125 + y, 0], {r: [0, a, 0]}), mesh(box(.3, .26, .74), w, [x, .125 + y, 0], {r: [0, a, 0]})); } return g; },
  calendario(o) { const g = new THREE.Group(); const t = ctex(512, 560, (c, w, h) => { c.fillStyle = '#f4efe4'; c.fillRect(0, 0, w, h); c.fillStyle = '#b23a2a'; c.fillRect(0, 0, w, 130); c.fillStyle = '#fff'; c.font = '72px Anton'; c.textAlign = 'center'; c.fillText(o.mes ?? 'DICIEMBRE', w / 2, 96); c.fillStyle = '#1a1a1a'; c.font = '330px Anton'; c.fillText(o.dia ?? '18', w / 2, 460); }); g.add(mesh(box(2.6, 2.85, .12), [M(0xddd6c6), M(0xddd6c6), M(0xddd6c6), M(0xddd6c6), new THREE.MeshStandardMaterial({map: t, roughness: .8, color: 0xb4b4b4}), M(0x6a5a44)], [0, 1.45, 0], {r: [-.28, 0, 0]})); g.add(mesh(box(2.6, .1, 1.3), M(0x6a5a44), [0, .05, -.45])); return g; },
  contrato(o) { const t = ctex(512, 700, (c, w, h) => { c.fillStyle = '#f6f2e8'; c.fillRect(0, 0, w, h); c.fillStyle = '#222'; c.font = '34px Anton'; c.fillText(o.titulo ?? 'CONTRATO', 44, 76); c.fillStyle = '#9a958a'; const r = rng(2); for (let y = 120; y < (o.chica ? 430 : 600); y += 26) c.fillRect(44, y, 300 + r() * 120, 7); if (o.chica) { c.fillStyle = '#b3aea2'; for (let y = 450; y < 640; y += 11) c.fillRect(44, y, 380 + r() * 40, 3); } if (o.sello) { c.save(); c.translate(w / 2 + 40, h * .6); c.rotate(-.22); c.strokeStyle = c.fillStyle = '#c0392b'; c.lineWidth = 8; c.font = '58px Anton'; c.textAlign = 'center'; const tw = c.measureText(o.sello).width; c.strokeRect(-tw / 2 - 22, -62, tw + 44, 86); c.fillText(o.sello, 0, 6); c.restore(); } if (o.firma) { c.strokeStyle = '#1b2a6b'; c.lineWidth = 4; c.beginPath(); c.moveTo(280, 640); c.bezierCurveTo(320, 580, 340, 680, 380, 620); c.bezierCurveTo(400, 590, 420, 660, 460, 630); c.stroke(); } }); return mesh(box(3, .03, 4.1), [M(0x999999), M(0x999999), new THREE.MeshStandardMaterial({map: t, roughness: .9, color: 0xa8a8a8}), M(0x999999), M(0x999999), M(0x999999)], [0, .02, 0]); },
  lupa() { const g = new THREE.Group(); g.add(mesh(new THREE.TorusGeometry(.8, .09, 12, 40), M(0xb08a3a, {metalness: .9, roughness: .3}), [0, .5, 0], {r: [Math.PI / 2 - .25, 0, 0]}), mesh(cyl(.09, .11, 1.5, 12), M(0x2a1a10), [.95, .3, .95], {r: [Math.PI / 2 - .2, 0, -Math.PI / 4]}), mesh(cyl(.78, .78, .03, 40), new THREE.MeshStandardMaterial({color: 0xcfe8ff, transparent: true, opacity: .22, roughness: .05, metalness: .3}), [0, .5, 0], {r: [-.25, 0, 0]})); return g; },
  tarjeta(o) { const g = new THREE.Group(); const t = ctex(512, 322, (c, w, h) => { const gr = c.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#2a2418'); gr.addColorStop(1, '#0c0c0e'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#d9b25a'; c.fillRect(48, 110, 78, 58); c.font = '34px Anonymous Pro'; c.fillText('••••  ••••  ••••  4417', 48, 236); c.font = '22px Anonymous Pro'; c.fillText('12/29', 48, 282); }); g.add(mesh(box(2.2, .04, 1.39), [M(0x111111), M(0x111111), new THREE.MeshStandardMaterial({map: t, roughness: .35, metalness: .4}), M(0x111111), M(0x111111), M(0x111111)], [0, .03, 0])); return g; },
  casa() { const g = new THREE.Group(); g.add(mesh(box(2.2, 1.4, 1.8), M(0xe6dccb), [0, .7, 0]), mesh(new THREE.ConeGeometry(1.75, 1.1, 4), M(0xa6452f), [0, 1.95, 0], {r: [0, Math.PI / 4, 0]}), mesh(box(.45, .8, .05), M(0x5a3a22), [0, .4, .92]), mesh(box(.45, .4, .05), E(0xffd08a, 1.6), [-.65, .85, .92]), mesh(box(.45, .4, .05), E(0xffd08a, 1.6), [.65, .85, .92])); g.add(mesh(new THREE.TorusGeometry(.22, .05, 8, 24), M(0xd9b25a, {metalness: .9, roughness: .3}), [2.1, .06, 1.1], {r: [Math.PI / 2, 0, 0]}), mesh(box(.75, .05, .12), M(0xd9b25a, {metalness: .9, roughness: .3}), [2.65, .05, 1.1])); return g; },
  canasta() { const g = new THREE.Group(), r = rng(3); g.add(mesh(new THREE.SphereGeometry(1.6, 32, 16, 0, 6.283, Math.PI / 2, Math.PI / 2), M(0x8a5a2a, {side: THREE.DoubleSide, roughness: 1}), [0, 1.6, 0]), mesh(new THREE.TorusGeometry(1.6, .09, 8, 40), M(0x6a4420), [0, 1.6, 0], {r: [Math.PI / 2, 0, 0]})); for (let i = 0; i < 11; i++) { const a = r() * 6.28, q = r() * 1.05; g.add(mesh(sph(.34, 16, 12), M(i % 3 ? 0xc9c0ae : 0xb08e68, {roughness: .6}), [Math.cos(a) * q, 1.15 + r() * .55, Math.sin(a) * q], {s: [1, 1.28, 1], r: [r(), r(), r()]})); } return g; },
  pandulce() { const g = new THREE.Group(), r = rng(17); g.add(mesh(cyl(1.25, 1.1, 1.3, 32), M(0x8a5a2c, {roughness: .95}), [0, .65, 0]), mesh(new THREE.SphereGeometry(1.32, 32, 16, 0, 6.283, 0, Math.PI / 2), M(0xb9772f, {roughness: .7}), [0, 1.25, 0], {s: [1, .8, 1]})); for (let i = 0; i < 18; i++) { const a = r() * 6.283, q = r() * 1.05, y = 1.25 + Math.sqrt(Math.max(0, 1.32 * 1.32 - q * q)) * .8; g.add(mesh(sph(.12, 8, 6), M(0x2a160c, {roughness: .5}), [Math.cos(a) * q, y - .03, Math.sin(a) * q])); } return g; },
  botella() { const g = new THREE.Group(), v = M(0x16402a, {roughness: .2, metalness: .3}); g.add(mesh(cyl(.5, .5, 1.9, 24), v, [0, .95, 0]), mesh(cyl(.17, .5, .9, 24), v, [0, 2.35, 0]), mesh(cyl(.17, .17, .7, 16), v, [0, 3.1, 0]), mesh(cyl(.2, .19, .5, 16), M(0xd9b25a, {metalness: .9, roughness: .3}), [0, 3.3, 0]), mesh(cyl(.51, .51, .7, 24), M(0xe9e4d2, {roughness: .8}), [0, 1.0, 0])); return g; },
  regalo(o) { const g = new THREE.Group(), c = M(o.c ?? 0xb23a2a, {roughness: .6}), l = M(0xd9b25a, {metalness: .8, roughness: .3}); g.add(mesh(box(2, 1.5, 2), c, [0, .75, 0]), mesh(box(2.04, 1.52, .32), l, [0, .75, 0]), mesh(box(.32, 1.52, 2.04), l, [0, .75, 0]), mesh(new THREE.TorusGeometry(.3, .08, 8, 24), l, [-.32, 1.68, 0], {r: [0, 0, .6]}), mesh(new THREE.TorusGeometry(.3, .08, 8, 24), l, [.32, 1.68, 0], {r: [0, 0, -.6]})); return g; },
  auto(o) { const g = new THREE.Group(), c = M(o.c ?? 0xb8bcc4, {metalness: .7, roughness: .3}), n = M(0x101114, {roughness: .5}), v = M(0x1a2634, {roughness: .1, metalness: .6}); g.add(mesh(box(4.2, .7, 1.8), c, [0, .75, 0]), mesh(box(2.2, .62, 1.6), c, [-.15, 1.4, 0]), mesh(box(2.24, .44, 1.5), v, [-.15, 1.42, 0]), mesh(box(1.9, .46, 1.64), v, [-.15, 1.42, 0]), mesh(box(.08, .2, 1.3), E(0xffe9b0, 2.2), [2.1, .85, 0]), mesh(box(.08, .16, 1.3), E(0xff3a2a, 1.6), [-2.1, .9, 0])); for (const x of [-1.35, 1.35]) for (const z of [-.92, .92]) g.add(mesh(cyl(.42, .42, .3, 24), n, [x, .42, z], {r: [Math.PI / 2, 0, 0]}), mesh(cyl(.2, .2, .32, 16), M(0x9aa0aa, {metalness: .9, roughness: .3}), [x, .42, z], {r: [Math.PI / 2, 0, 0]})); return g; }
};
export function mesa(o = {}) {
  const sc = base({sky: ['#060504', '#120d09', '#1a120c'], fd: .012, hi: .35, hs: 0xffe0c0, hg: 0x1a0f08, sc: 0xffd2a0, si: 1.25, sp: [6, 12, 7], sh: 14});
  const wood = ctex(512, 512, (c, w, h) => { c.fillStyle = '#4a2c18'; c.fillRect(0, 0, w, h); const r = rng(5); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(${20 + r() * 60},${10 + r() * 30},${5 + r() * 15},${.10 + r() * .2})`; c.fillRect(0, r() * h, w, 1 + r() * 3); } for (let x = 0; x < w; x += 128) { c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x, 0, 2, h); } }); wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(4, 4);
  sc.add(mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({map: wood, roughness: .55, metalness: .1}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0]}));
  const sp = new THREE.SpotLight(0xffc98a, 160, 50, .7, .7, 1.4); sp.position.set(-6, 11, 4); sp.target.position.set(0, 0, 0); sc.add(sp, sp.target); const upds = [];
  (o.objetos || []).forEach(d => { const g = OBJ[d.t](d); g.position.set(...(d.p || [0, 0, 0])); if (d.ry) g.rotation.y = d.ry; if (d.s) g.scale.setScalar(d.s); sc.add(g); if (g.userData.upd) upds.push(g.userData.upd); });
  upds.push(polvo(sc, 120, [-8, .5, -8, 8, 7, 8], 0xffdcae, .09));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [-6, 11, 17], a: [1.5, 9, 14.5], mira: [0, 1, 0], fov: 40}};
}

// ───────────── BÓVEDA ─────────────
export function boveda(o = {}) {
  const sc = base({sky: ['#05070a', '#0a0e14', '#0e1218'], fd: .012, hi: .35, sc: 0xcfe0ff, si: .6, sp: [0, 20, 20]}); const steel = M(0x3a424c, {metalness: .85, roughness: .38}), upds = [];
  sc.add(mesh(box(34, 16, 60), M(0x1a1f26, {side: THREE.BackSide, metalness: .5, roughness: .6}), [0, 8, 0], {cs: false}));
  const fl = ctex(512, 512, (c, w, h) => { c.fillStyle = '#14181d'; c.fillRect(0, 0, w, h); c.strokeStyle = '#232a33'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, h); c.moveTo(0, i * 64); c.lineTo(w, i * 64); c.stroke(); } }); fl.wrapS = fl.wrapT = THREE.RepeatWrapping; fl.repeat.set(4, 7);
  sc.add(mesh(new THREE.PlaneGeometry(34, 60), new THREE.MeshStandardMaterial({map: fl, roughness: .25, metalness: .6}), [0, .02, 0], {r: [-Math.PI / 2, 0, 0]}));
  const D = new THREE.Group(); D.add(mesh(cyl(6.2, 6.2, 1.4, 64), steel, [0, 0, 0], {r: [Math.PI / 2, 0, 0]}), mesh(new THREE.TorusGeometry(6.3, .5, 16, 64), M(0x596270, {metalness: .9, roughness: .3}), [0, 0, .7]), mesh(new THREE.TorusGeometry(4.2, .22, 12, 64), M(0x687280, {metalness: .9, roughness: .3}), [0, 0, .8]));
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; D.add(mesh(cyl(.32, .32, .5, 12), M(0x7a8390, {metalness: .9, roughness: .3}), [Math.cos(a) * 5.3, Math.sin(a) * 5.3, .9], {r: [Math.PI / 2, 0, 0]})); }
  const W = new THREE.Group(); W.add(mesh(new THREE.TorusGeometry(2.1, .2, 12, 48), M(0xc9d2dc, {metalness: 1, roughness: .2}))); for (let i = 0; i < 5; i++) W.add(mesh(cyl(.12, .12, 4.2, 8), M(0xc9d2dc, {metalness: 1, roughness: .2}), null, {r: [0, 0, i / 5 * Math.PI]})); W.add(mesh(sph(.5), M(0xd9b25a, {metalness: 1, roughness: .25}))); W.position.z = 1.3; D.add(W);
  const piv = new THREE.Group(); piv.position.set(-6.4, 7.2, -28.6); D.position.set(6.4, 0, 0); piv.add(D); sc.add(piv); sc.add(mesh(new THREE.RingGeometry(6.4, 8.2, 64), M(0x2a3038, {metalness: .7, roughness: .5}), [0, 7.2, -29.3]));
  if (o.abierta) { const inn = mesh(new THREE.CircleGeometry(6.3, 48), B(o.vacia ? 0x0b0d10 : 0x9a7426), [0, 7.2, -29.6]); sc.add(inn); if (!o.vacia) { const l = new THREE.PointLight(0xffc860, 500, 60, 1.5); l.position.set(0, 7, -24); sc.add(l); const hz = haz(7, 30, 0xffd27a, .04); hz.rotation.x = Math.PI / 2; hz.position.set(0, 7.2, -15); sc.add(hz); } }
  upds.push(t => { W.rotation.z = (o.abierta ? 1 : -1) * t * .7; piv.rotation.y = o.abierta ? -Math.min(1.9, t * .5 + .5) : (o.cierra ? -Math.max(0, 1.2 - t * .45) : 0); });
  const gold = M(0xe2b23c, {metalness: 1, roughness: .28, emissive: 0x5a3c00, emissiveIntensity: .7}), shelf = M(0x242a32, {metalness: .7, roughness: .5});
  for (const s of [-1, 1]) for (let lv = 0; lv < 4; lv++) sc.add(mesh(box(4, .25, 44), shelf, [s * 14.5, 2 + lv * 3, -4]));
  if (!o.vacia) { const bg = box(1.5, .45, .7), n = 900, im = new THREE.InstancedMesh(bg, gold, n), d = new THREE.Object3D(), r = rng(12); let k = 0; for (const s of [-1, 1]) for (let lv = 0; lv < 4; lv++) for (let z = -25; z < 17 && k < n; z += .85) for (let st = 0; st < 3 && k < n; st++) { if (r() < .12) continue; d.position.set(s * 14.5 + (r() - .5) * .5, 2.35 + lv * 3 + st * .47, z); d.rotation.y = Math.PI / 2 + (r() - .5) * .1; d.updateMatrix(); im.setMatrixAt(k++, d.matrix); } im.count = k; sc.add(im); }
  for (const z of [-18, -2, 14]) { const l = new THREE.PointLight(o.vacia ? 0x9fb8ff : 0xffe2b0, o.vacia ? 520 : 620, 36, 1.6); l.position.set(0, 14, z); sc.add(l); sc.add(puntos([0, 15.6, z], 0xffffff, 6)); }
  upds.push(polvo(sc, 220, [-15, 1, -28, 15, 15, 26], o.vacia ? 0xbfd0ff : 0xffe0a0, .22));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [0, 5.5, 26], a: [0, 6.4, 8], mira: [0, 7, -29], fov: 46}};
}

// ───────────── MONTAÑA DE DÓLARES ─────────────
function fajoTex() { return ctex(128, 64, (c, w, h) => { c.fillStyle = '#4c8a58'; c.fillRect(0, 0, w, h); c.fillStyle = '#6fae78'; c.fillRect(8, 8, w - 16, h - 16); c.fillStyle = '#3f7a4c'; c.beginPath(); c.arc(w / 2, h / 2, 16, 0, 7); c.fill(); c.fillStyle = '#eee8d6'; c.fillRect(w * .3, 0, 14, h); }); }
export function montana(o = {}) {
  const sc = base({sky: ['#03050b', '#0a1226', '#1c2440'], stars: 1, fd: .0075, hi: .45, si: .9, sc: 0xcfe0ff, sp: [-40, 80, 60], moon: [220, 240, -600]}), r = rng(31), upds = [];
  sc.add(mesh(new THREE.PlaneGeometry(900, 900), M(0x15171b, {roughness: .8}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0]}));
  const mat = new THREE.MeshStandardMaterial({map: fajoTex(), roughness: .8, emissive: 0x16361e, emissiveIntensity: .22}), geo = box(2.6, .9, 1.2), d = new THREE.Object3D();
  const pila = (N, R, H, cx, cz) => { const im = new THREE.InstancedMesh(geo, mat, N); for (let i = 0; i < N; i++) { const a = r() * 6.283, q = Math.sqrt(r()) * R, y = H * Math.pow(1 - q / R, 1.25) * (.86 + r() * .14); d.position.set(cx + Math.cos(a) * q, y + .4, cz + Math.sin(a) * q); d.rotation.set((r() - .5) * .5, r() * 6.28, (r() - .5) * .5); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } sc.add(im); sc.add(mesh(new THREE.ConeGeometry(R * .93, H * .97, 40), M(0x2f5a3a, {roughness: 1}), [cx, H * .48, cz], {cs: false})); return im; };
  pila(5200, 46, 44, 0, 0); const extra = new THREE.Group(); sc.add(extra); if (o.crece) { const b = sc.children.length; pila(900, 15, 13, 52, 26); const added = sc.children.splice(b); added.forEach(m => extra.add(m)); extra.userData.c = [52, 26]; upds.push(t => { const s = Math.min(1, .05 + t * .32); extra.scale.set(1, s, 1); }); }
  const L = []; for (let i = 0; i < 90; i++) { const a = r() * 6.283, q = 52 + r() * 26; L.push({x: Math.cos(a) * q, z: Math.sin(a) * q, r: -a + Math.PI / 2}); } const P = gente(L); sc.add(P.g);
  for (let i = 0; i < 4; i++) { const a = i / 4 * 6.283 + 1.45, x = Math.cos(a) * 70, z = Math.sin(a) * 70; sc.add(mesh(cyl(.5, .8, 26, 8), M(0x30343c), [x, 13, z])); sc.add(puntos([x, 27, z], 0xfff4d0, 26)); const sp = new THREE.SpotLight(0xfff0c8, 3200, 190, .5, .5, 1.3); sp.position.set(x, 27, z); sp.target.position.set(0, 18, 0); sc.add(sp, sp.target); const hz = haz(16, 78, 0xfff0c8, .025); hz.position.set(x * .5, 23, z * .5); hz.lookAt(x, 27, z); hz.rotateX(-Math.PI / 2); sc.add(hz); }
  upds.push(polvo(sc, 500, [-110, 2, -110, 110, 90, 110], 0xcfe6c8, 1.0));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [-150, 26, 190], a: [-100, 50, 150], mira: [0, 22, 0], fov: 44}};
}

// ───────────── DORMITORIO (colchón) ─────────────
export function dormitorio(o = {}) {
  const sc = base({sky: ['#05060c', '#0c1020', '#131a30'], fd: .01, hi: .3, hs: 0x8fa8e0, sc: 0x9fb8ff, si: 1.1, sp: [-6, 9, 4], sh: 12}), upds = [];
  sc.add(mesh(new THREE.PlaneGeometry(40, 40), M(0x3a2a1e, {roughness: .7}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0]}), mesh(new THREE.PlaneGeometry(40, 16), M(0x2a3040), [0, 8, -7]), mesh(new THREE.PlaneGeometry(40, 16), M(0x283038), [-9, 8, 0], {r: [0, Math.PI / 2, 0]}));
  const win = pantalla(5, 5.6, 256, 288, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0d1b3d'); g.addColorStop(1, '#3a4a7a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#fff5d8'; c.beginPath(); c.arc(190, 70, 24, 0, 7); c.fill(); const r = rng(9); for (let i = 0; i < 60; i++) { c.fillStyle = r() < .5 ? '#ffd28a' : '#1a2440'; c.fillRect(r() * w, 200 + r() * 80, 5, 5); } c.fillStyle = '#1a1410'; c.fillRect(w / 2 - 4, 0, 8, h); c.fillRect(0, h / 2 - 4, w, 8); }); win.position.set(-4.5, 7.2, -6.95); sc.add(win);
  sc.add(mesh(box(7.4, .9, 10), M(0x4a321e), [1, .65, 0]), mesh(box(7.6, 3.4, .4), M(0x4a321e), [1, 1.9, -5]));
  const r = rng(13), im = new THREE.InstancedMesh(box(1.3, .32, .6), new THREE.MeshStandardMaterial({map: fajoTex(), roughness: .8, emissive: 0x1c4a26, emissiveIntensity: .2}), 110), d = new THREE.Object3D(); for (let i = 0; i < 110; i++) { d.position.set(-1.9 + (i % 5) * 1.42 + (r() - .5) * .1, 1.26 + Math.floor(i / 55) * .33, -4.1 + (Math.floor(i / 5) % 11) * .78); d.rotation.y = (r() - .5) * .2; d.updateMatrix(); im.setMatrixAt(i, d.matrix); } sc.add(im);
  const col = new THREE.Group(); col.add(mesh(box(7.2, 1.1, 9.6), M(0xe8e4dc, {roughness: .95}), [0, .55, 4.8]), mesh(box(7.3, .28, 6.4), M(0x3a5a8a, {roughness: 1}), [0, 1.2, 6.2]), mesh(box(2.6, .5, 1.5), M(0xf4f0e8), [-1.7, 1.35, 1.2]), mesh(box(2.6, .5, 1.5), M(0xf4f0e8), [1.7, 1.35, 1.2])); col.position.set(1, 1.1, -4.8); sc.add(col);
  const gl = new THREE.PointLight(0x7dff9a, 0, 14, 1.6); gl.position.set(1, 2.2, 1); sc.add(gl); upds.push(t => { const a = Math.min(.62, Math.max(0, (t - (o.t0 ?? .4)) * .42)); col.rotation.x = -a; gl.intensity = a * 22; });
  sc.add(mesh(box(1.6, 1.5, 1.6), M(0x3a2818), [6.2, .75, -3.8]), mesh(cyl(.5, .7, .9, 16), E(0xffd08a, 2.2), [6.2, 2.35, -3.8])); const lamp = new THREE.PointLight(0xffc27a, 90, 16, 1.7); lamp.position.set(6.2, 2.6, -3.6); sc.add(lamp);
  upds.push(polvo(sc, 100, [-8, .5, -6, 9, 8, 9], 0xdfe8ff, .08));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [15, 11, 21], a: [11, 8, 16], mira: [1, 1.6, -.5], fov: 46}};
}

// ───────────── GRÁFICO 3D ─────────────
export function grafico(o = {}) {
  const sc = base({sky: ['#020308', '#070b18', '#0d1226'], fd: .008, hi: .5, si: .5}), upds = [], col = new THREE.Color(o.color ?? ORO);
  const gr = new THREE.GridHelper(400, 80, 0x3a3320, 0x1a1c26); gr.position.y = 0; sc.add(gr); sc.add(mesh(new THREE.PlaneGeometry(600, 600), M(0x05060a, {roughness: .4, metalness: .6}), [0, -.05, 0], {r: [-Math.PI / 2, 0, 0], cs: false}));
  if (o.serie) { const s = o.serie, n = s.length, X = o.ancho ?? 62, H = o.alto ?? 50, mx = Math.max(...s), mn = o.base ?? Math.min(...s, 0), pts = s.map((v, i) => new THREE.Vector3(-X / 2 + i / (n - 1) * X, 2 + (v - mn) / (mx - mn) * H, 0));
    const curve = new THREE.CatmullRomCurve3(pts, false, 'catmullrom', .12), SEG = 600, tube = new THREE.Mesh(new THREE.TubeGeometry(curve, SEG, .55, 10), B(col)); sc.add(tube);
    const NB = 44, bars = new THREE.InstancedMesh(box(.55, 1, .55), E(col, .5, {transparent: true, opacity: .5}), NB), d = new THREE.Object3D(); for (let i = 0; i < NB; i++) { const p = curve.getPoint(i / (NB - 1)); d.position.set(p.x, p.y / 2, 0); d.scale.set(1, p.y, 1); d.updateMatrix(); bars.setMatrixAt(i, d.matrix); } sc.add(bars);
    const head = new THREE.Sprite(new THREE.SpriteMaterial({map: glow(), color: col, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending})); head.scale.setScalar(14); sc.add(head); const hl = new THREE.PointLight(col, 600, 60, 1.6); sc.add(hl);
    const T = o.dur ?? 4; upds.push(t => { const p = Math.min(1, Math.max(.02, (o.p0 ?? 0) + (1 - (o.p0 ?? 0)) * (t / T))); tube.geometry.setDrawRange(0, Math.floor(p * SEG) * 10 * 6); bars.count = Math.floor(p * NB); const q = curve.getPoint(p); head.position.copy(q); hl.position.set(q.x, q.y + 2, 6); sc.userData.tip = q; }); }
  if (o.barras) { const bs = o.barras, n = bs.length, W = o.bw ?? 9, G = o.bg ?? 6, mx = Math.max(...bs.map(b => b.v)), H = o.alto ?? 32; bs.forEach((b, i) => { const x = (i - (n - 1) / 2) * (W + G), h = Math.max(.6, b.v / mx * H), c = new THREE.Color(b.c ?? (b.hi ? ORO : 0x8a96b8)); const m = mesh(box(W, 1, W), E(c, b.hi ? 1.0 : .5, {color: c.clone().multiplyScalar(.35), metalness: .4, roughness: .4}), [x, .5, 0]); sc.add(m);
      const lb = new THREE.Sprite(new THREE.SpriteMaterial({map: ctex(512, 256, (g, w, hh) => { g.textAlign = 'center'; g.fillStyle = b.hi ? '#ffd98a' : '#e8e8ee'; g.font = '110px Anton'; g.fillText(b.t ?? '', w / 2, 120); g.fillStyle = '#b9bdc8'; g.font = '700 44px "Anonymous Pro"'; g.fillText(b.s ?? '', w / 2, 200); }), transparent: true, depthWrite: false, toneMapped: false})); lb.scale.set(W * 2.2, W * 1.1, 1); sc.add(lb);
      upds.push(t => { const p = Math.min(1, Math.max(.01, (t - i * (o.stag ?? .35)) / 1.1)), e = 1 - Math.pow(1 - p, 3); m.scale.y = h * e; m.position.y = h * e / 2; lb.position.set(x, h * e + W * .7, 0); lb.material.opacity = p; }); if (b.hi) { const l = new THREE.PointLight(c, 500, 50, 1.6); l.position.set(x, h * .6, W); sc.add(l); } }); }
  upds.push(polvo(sc, 400, [-120, 1, -60, 120, 70, 60], col.getHex(), .6));
  const tw = o.barras ? o.barras.length * ((o.bw ?? 9) + (o.bg ?? 6)) : 62, dd = o.barras ? Math.max(100, tw / .43) : 124;
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [-dd * .3, 24, dd * 1.12], a: [dd * .05, 28, dd], mira: [0, o.barras ? 25 : 26, 0], fov: 44}};
}

// ───────────── BARRIO ─────────────
export function barrio(o = {}) {
  const sc = base({sky: ['#04060e', '#0d1830', '#2c2a4c'], stars: 1, moon: [200, 220, -600], fd: .006, hi: 1.9, hs: 0x9fb4ff, hg: 0x2a2620, si: 2.2, sc: 0xcfdcff, sp: [60, 80, 40]}), r = rng(o.seed ?? 41), upds = [];
  sc.add(mesh(new THREE.PlaneGeometry(700, 700), M(0x2a3a2e, {roughness: 1}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0]}));
  const C = 17, F = 13, SX = 15, SZ = 17, n = C * F, walls = new THREE.InstancedMesh(box(8, 4.2, 7), M(0xffffff, {roughness: .9}), n), roofs = new THREE.InstancedMesh(new THREE.ConeGeometry(6.6, 3.4, 4), M(0xffffff, {roughness: .8}), n), d = new THREE.Object3D(), c = new THREE.Color(), lit = [], off = [], wc = [0xd8cfc0, 0xc9bca8, 0xe2dccf, 0xbfc6c9, 0xcdb9a6], rc = [0x7a3a2c, 0x5a3830, 0x4a4f58, 0x8a4a34];
  const hx = o.hx ?? 8, hz = o.hz ?? 9; let k = 0, hero;
  for (let i = 0; i < C; i++) for (let j = 0; j < F; j++) { const x = (i - (C - 1) / 2) * SX + (r() - .5) * 2, z = (j - (F - 1) / 2) * SZ + (Math.floor(j / 2) * 9); d.position.set(x, 2.1, z); d.rotation.set(0, 0, 0); d.scale.set(1, 1, 1); d.updateMatrix(); walls.setMatrixAt(k, d.matrix); walls.setColorAt(k, c.set(wc[Math.floor(r() * 5)])); d.position.y = 5.9; d.rotation.y = Math.PI / 4; d.updateMatrix(); roofs.setMatrixAt(k, d.matrix); roofs.setColorAt(k, c.set(rc[Math.floor(r() * 4)])); const isH = i === hx && j === hz; if (isH) hero = [x, z]; (isH || r() < (o.luz ?? .12) ? lit : off).push(x - 2, 2.5, z + 3.55, x + 2, 2.5, z + 3.55); k++; }
  sc.add(walls, roofs); const wg = (arr, mat) => { const im = new THREE.InstancedMesh(new THREE.PlaneGeometry(1.5, 1.4), mat, arr.length / 3); for (let i = 0; i < arr.length / 3; i++) { d.position.set(arr[i * 3], arr[i * 3 + 1], arr[i * 3 + 2]); d.rotation.set(0, 0, 0); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } sc.add(im); }; wg(lit, B(0xffcf80)); wg(off, M(0x10141c));
  const tg = [], tp = []; for (let i = 0; i < 260; i++) { const x = (r() - .5) * C * SX, z = (r() - .5) * F * SZ * 1.5, g = new THREE.ConeGeometry(1.6 + r(), 4 + r() * 3, 7); g.translate(x + 5.5, 4.5, z + 6.5); tg.push(g); } sc.add(mesh(mergeGeometries(tg), M(0x1f3a26, {roughness: 1}), null, {cs: false}));
  for (let j = 0; j <= F; j += 2) for (let x = -C * SX / 2; x < C * SX / 2; x += 14) tp.push(x, 5, (j - (F - 1) / 2) * SZ + (j / 2) * 9 - 13); sc.add(puntos(tp, 0xffc27a, 4.5, .8));
  for (let j = 0; j <= F; j += 2) sc.add(mesh(new THREE.PlaneGeometry(C * SX + 40, 7), M(0x0e1014, {roughness: .5}), [0, .04, (j - (F - 1) / 2) * SZ + (j / 2) * 9 - 13], {r: [-Math.PI / 2, 0, 0]}));
  if (hero && o.haz !== false) { const b = haz(7, 120, 0xffd98a, .07); b.position.set(hero[0], 60, hero[1]); sc.add(b); const l = new THREE.PointLight(0xffc27a, 150, 40, 1.6); l.position.set(hero[0], 9, hero[1] + 9); sc.add(l); upds.push(t => { b.material.opacity = .06 + Math.sin(t * 2) * .02; }); sc.userData.hero = hero; }
  upds.push(polvo(sc, 300, [-140, 2, -120, 140, 60, 120], 0xfff0d0, .8));
  const hc = hero || [0, 0]; return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [hc[0] - 120, 105, hc[1] + 200], a: [hc[0] - 62, 72, hc[1] + 132], mira: [hc[0], 4, hc[1]], fov: 44}};
}

// ───────────── PLAZA (multitud) ─────────────
export function plaza(o = {}) {
  const sc = base({sky: ['#04050c', '#0c1428', '#262a48'], stars: 1, fd: o.fd ?? .009, hi: .6, si: 1.0, sc: 0xcfe0ff, sp: [30, 80, 50], moon: [-200, 240, -600]}), r = rng(o.seed ?? 51), upds = [];
  const til = ctex(256, 256, (c, w, h) => { c.fillStyle = '#23262d'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2f333c'; c.lineWidth = 4; c.strokeRect(0, 0, w, h); c.strokeRect(0, 0, w / 2, h / 2); c.strokeRect(w / 2, h / 2, w / 2, h / 2); }); til.wrapS = til.wrapT = THREE.RepeatWrapping; til.repeat.set(90, 90);
  sc.add(mesh(new THREE.PlaneGeometry(900, 900), new THREE.MeshStandardMaterial({map: til, roughness: .6, metalness: .2}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0]}));
  const C = o.cols ?? 20, F = o.filas ?? 5, sp = o.sep ?? 2.2, L = [], cada = o.cada ?? 4; for (let j = 0; j < F; j++) for (let i = 0; i < C; i++) { const idx = j * C + i, x = (i - (C - 1) / 2) * sp + (r() - .5) * (o.jit ?? .5), z = (j - (F - 1) / 2) * sp + (r() - .5) * (o.jit ?? .5); if (o.hueco && Math.hypot(x, z) < o.hueco) continue; const hi = o.resalta ? o.resalta(idx, i, j) : (cada ? idx % cada === 0 : false); L.push({x, z, r: (r() - .5) * .6, hi, s: hi ? (o.his ?? 1.12) : undefined}); }
  const P = gente(L, {seed: 3, hic: o.hic}); sc.add(P.g); upds.push(P.upd);
  if (o.moneda) { const g = new THREE.Group(), m = M(0xb8902e, {metalness: .9, roughness: .42, emissive: 0x5a3c00, emissiveIntensity: .3}); g.add(mesh(cyl(7, 7, 1.2, 64), m, null, {r: [Math.PI / 2, 0, 0]}), mesh(new THREE.TorusGeometry(7, .5, 12, 64), m)); g.position.set(0, 13, 0); sc.add(g); const l = new THREE.PointLight(0xffc860, 420, 80, 1.5); l.position.set(0, 14, 6); sc.add(l); upds.push(t => { g.rotation.y = t * .8; g.position.y = 13 + Math.sin(t * 1.2) * .8; }); }
  const lp = []; for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283, q = (o.rl ?? Math.max(C, F) * sp * .62); lp.push(Math.cos(a) * q, 6, Math.sin(a) * q); } sc.add(puntos(lp, 0xffc27a, 5)); for (let i = 0; i < 28; i += 4) { const l = new THREE.PointLight(0xffc27a, 230, 60, 1.6); l.position.set(lp[i * 3] * .7, 9, lp[i * 3 + 2] * .7); sc.add(l); }
  upds.push(polvo(sc, 300, [-80, 1, -80, 80, 40, 80], 0xfff0d0, .5));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [-14, 26, 40], a: [6, 16, 28], mira: [0, 1, 0], fov: 44}};
}

// ───────────── SERVIDORES ─────────────
export function servidores(o = {}) {
  const sc = base({sky: ['#02040a', '#050a14', '#081220'], fd: .014, hi: .25, si: .2}), r = rng(61), upds = [], c1 = o.c1 ?? 0x35e0ff, c2 = o.c2 ?? 0x40ff9a;
  sc.add(mesh(new THREE.PlaneGeometry(14, 160), M(0x0a0e14, {roughness: .12, metalness: .9}), [0, 0, -60], {r: [-Math.PI / 2, 0, 0]}), mesh(new THREE.PlaneGeometry(14, 160), M(0x080a0e), [0, 9, -60], {r: [Math.PI / 2, 0, 0]}));
  const rg = []; for (const s of [-1, 1]) for (let z = 18; z > -140; z -= 3.2) { const g = box(2.4, 8, 3); g.translate(s * 5.6, 4, z); rg.push(g); } sc.add(mesh(mergeGeometries(rg), M(0x11151c, {metalness: .7, roughness: .4})));
  const grp = [[], [], []]; for (const s of [-1, 1]) for (let z = 18; z > -140; z -= 3.2) for (let k = 0; k < 26; k++) grp[Math.floor(r() * 3)].push(s * 4.38, .6 + r() * 7, z + (r() - .5) * 2.4);
  const pts = grp.map((p, i) => { const q = puntos(p, i === 2 ? 0xff5a4a : (i ? c2 : c1), .34, 1); sc.add(q); return q; }); upds.push(t => pts.forEach((q, i) => { q.material.opacity = .45 + .55 * Math.abs(Math.sin(t * (2.2 + i * 1.3) + i * 2)); }));
  for (let z = 10; z > -140; z -= 12) { sc.add(mesh(box(.5, .08, 7), B(0xbfe6ff), [0, 8.9, z])); const l = new THREE.PointLight(c1, 50, 18, 1.8); l.position.set(0, 7.5, z); if (z > -80) sc.add(l); }
  upds.push(polvo(sc, 160, [-6, .5, -120, 6, 8.5, 18], 0x9fe6ff, .12));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [0, 3.2, 16], a: [0, 3.6, -14], mira: [0, 4, -120], fov: 52}};
}

// ───────────── YACIMIENTO ─────────────
export function yacimiento(o = {}) {
  const sc = base({sky: ['#141230', '#6a3a5c', '#f29a5a'], fog: '#b8704e', fd: .0034, hs: 0xffb890, hg: 0x2a1810, hi: .8, sc: 0xff9a50, si: 2.4, sp: [-200, 50, -260], moon: [-300, 60, -760], moonc: 0xffd9a0, moons: 300}), r = rng(71), upds = [];
  const gg = new THREE.PlaneGeometry(1600, 1600, 80, 80), pa = gg.attributes.position; for (let i = 0; i < pa.count; i++) { const x = pa.getX(i), y = pa.getY(i), dd = Math.hypot(x, y); pa.setZ(i, (Math.sin(x * .013) * Math.cos(y * .017) * 9 + Math.sin(x * .05 + y * .03) * 1.5) * Math.min(1, dd / 220)); } gg.computeVertexNormals(); sc.add(mesh(gg, M(0x8a5a3a, {roughness: 1}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0], cs: false}));
  const st = M(0x2a2c30, {metalness: .6, roughness: .5}), rd = M(0xa8322a, {metalness: .3, roughness: .6}), jacks = [];
  const jack = (x, z, s, ph) => { const g = new THREE.Group(); g.add(mesh(box(9, .6, 3), st, [0, .3, 0]), mesh(box(.6, 8, .6), st, [-1, 4, 1], {r: [0, 0, .18]}), mesh(box(.6, 8, .6), st, [-1, 4, -1], {r: [0, 0, .18]}), mesh(box(.6, 8, .6), st, [1.2, 4, 0], {r: [0, 0, -.18]})); const beam = new THREE.Group(); beam.add(mesh(box(11, .7, .7), rd, [1, 0, 0]), mesh(box(1.6, 3.2, 1), rd, [6.4, -.9, 0]), mesh(box(2.4, 2, 1.6), st, [-4.6, -.6, 0])); beam.position.set(0, 8.2, 0); g.add(beam); g.add(mesh(cyl(.1, .1, 7, 6), st, [6.6, 3.6, 0])); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = (r() - .5) * .6; sc.add(g); jacks.push([beam, ph]); };
  jack(-14, 20, 1.5, 0); jack(26, -6, 1.3, 1.3); for (let i = 0; i < 16; i++) jack(-240 + r() * 480, -60 - r() * 380, 1 + r() * .5, r() * 6); upds.push(t => jacks.forEach(([b, ph]) => { b.rotation.z = Math.sin(t * 1.5 + ph) * .3; }));
  const pipe = mesh(cyl(1.3, 1.3, 900, 14), M(0x8a8f96, {metalness: .8, roughness: .35}), [60, 2.2, -300], {r: [Math.PI / 2, 0, .12]}); sc.add(pipe); for (let z = 100; z > -700; z -= 30) sc.add(mesh(box(1, 2.2, 3.4), st, [60 + (z + 300) * -.12, 1.1, z]));
  sc.add(mesh(cyl(.5, .9, 46, 8), st, [-70, 23, -90])); const fl = new THREE.Sprite(new THREE.SpriteMaterial({map: glow(), color: 0xffa040, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending})); fl.position.set(-70, 50, -90); sc.add(fl); const fll = new THREE.PointLight(0xff8030, 9000, 200, 1.5); fll.position.set(-70, 48, -90); sc.add(fll); upds.push(t => { const s = 22 + Math.sin(t * 13) * 3 + Math.sin(t * 7.3) * 2; fl.scale.set(s, s * 1.5, 1); fll.intensity = 8000 + Math.sin(t * 11) * 1500; });
  for (let i = 0; i < 5; i++) sc.add(mesh(cyl(6, 6, 9, 24), M(0xcfd2d6, {metalness: .5, roughness: .5}), [120 + i * 16, 4.5, -120 - (i % 2) * 14]));
  upds.push(polvo(sc, 500, [-200, 1, -300, 200, 60, 120], 0xffd0a0, 1.1));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [-70, 16, 90], a: [-40, 22, 66], mira: [0, 10, -60], fov: 46}};
}

// ───────────── RONDA (muchos prestan a uno) ─────────────
export function ronda(o = {}) {
  const pers = o.tipo === 'personas', sc = base({sky: ['#03040a', '#0a1022', '#1c1f3c'], stars: 1, fd: o.fd ?? .0075, hi: pers ? 1.5 : .5, si: pers ? 1.6 : .6, sc: 0xcfdcff, sp: [10, 30, 20]}), r = rng(81), upds = [], n = o.n ?? 12, R = o.R ?? 44;
  sc.add(mesh(new THREE.PlaneGeometry(800, 800), M(0x0b0d12, {roughness: .35, metalness: .6}), [0, 0, 0], {r: [-Math.PI / 2, 0, 0]})); const gr = new THREE.GridHelper(500, 100, 0x2a2618, 0x14161e); gr.position.y = .03; sc.add(gr);
  const cy = pers ? 1.2 : 5; const gold = M(0xe2b23c, {metalness: 1, roughness: .25, emissive: 0x6a4600, emissiveIntensity: .8});
  if (pers) { const P = gente([{x: 0, z: 0, hi: true, s: 1.25}], {hii: .9}); sc.add(P.g); sc.add(mesh(cyl(2.4, 2.6, .3, 40), gold, [0, .15, 0])); } else { for (let i = 0; i < 7; i++) sc.add(mesh(cyl(5 - i * .5, 5 - i * .5, 1, 40), gold, [0, .5 + i, 0])); }
  const cl = new THREE.PointLight(0xffc860, pers ? 45 : 700, pers ? 30 : 120, 1.5); cl.position.set(0, cy + 6, 0); sc.add(cl);
  const mat = ventanas(7, .6), L = [], arcs = [];
  for (let i = 0; i < n; i++) { const a = i / n * 6.283 + .26, x = Math.cos(a) * R, z = Math.sin(a) * R, h = pers ? 1.6 : 26 + r() * 30;
    if (pers) L.push({x, z, r: -a - Math.PI / 2}); else { sc.add(mesh(edificio(11, h, 11, x, 0, z, r), mat, null, {cs: false})); sc.add(mesh(box(8, 1.5, 8), M(0x1c2029), [x, h + .75, z])); sc.add(puntos([x, h + 3, z], ORO, 12)); }
    const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(x, h + (pers ? 0 : 2), z), new THREE.Vector3(x * .45, h + (pers ? 4 : 22), z * .45), new THREE.Vector3(0, cy + 1, 0)), tube = new THREE.Mesh(new THREE.TubeGeometry(c, 60, pers ? .05 : .28, 6), B(ORO, {transparent: true, opacity: .85})); sc.add(tube);
    const pk = new THREE.Sprite(new THREE.SpriteMaterial({map: glow(), color: 0xffe2a0, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending})); pk.scale.setScalar(pers ? .8 : 4); sc.add(pk); arcs.push({c, tube, pk, i}); }
  if (pers) { const P = gente(L, {seed: 4}); sc.add(P.g); }
  const T = o.dur ?? 3; upds.push(t => arcs.forEach(a => { const st = a.i / n * T * (o.sec === false ? 0 : 1), p = Math.min(1, Math.max(0, (t - st) / .9)); a.tube.geometry.setDrawRange(0, Math.floor(p * 60) * 36); const q = ((t * .5 + a.i * .37) % 1); a.pk.visible = p >= 1; a.pk.position.copy(a.c.getPoint(q)); }));
  upds.push(polvo(sc, 300, [-90, 1, -90, 90, 70, 90], 0xffe2a0, pers ? .12 : .7));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: pers ? {de: [-13, 11, 27], a: [5, 8.5, 22], mira: [0, 1.4, 0], fov: 46} : {de: [-120, 64, 200], a: [-64, 100, 156], mira: [0, 20, 0], fov: 44}};
}

// ───────────── TELÉFONO EN MANOS ─────────────
export function telefono(o = {}) {
  const sc = base({sky: ['#0a0806', '#15100c', '#1e1610'], fd: .01, hi: .45, hs: 0xffe6cc, hg: 0x20140c, sc: 0xffe0c0, si: 1.6, sp: [3, 10, 6], sh: 8}), upds = [];
  const tela = ctex(256, 256, (c, w, h) => { c.fillStyle = o.tela ?? '#2c3c5a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.07)'; c.lineWidth = 3; for (let i = -h; i < w; i += 14) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i + h, h); c.stroke(); } }); tela.wrapS = tela.wrapT = THREE.RepeatWrapping; tela.repeat.set(10, 10);
  sc.add(mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({map: tela, roughness: 1}), [0, -1.2, 0], {r: [-Math.PI / 2, 0, 0]}));
  const ph = new THREE.Group(); ph.add(mesh(box(3.5, 7.3, .32), M(0x0c0d10, {metalness: .7, roughness: .3}))); const pn = pantalla(3.22, 6.96, 414, 896, o.draw); pn.position.z = .17; ph.add(pn); upds.push(pn.userData.upd);
  ph.rotation.x = -1.05; ph.position.set(0, 1.2, 0); sc.add(ph); const gl = new THREE.PointLight(o.luz ?? 0x9fd0ff, 30, 12, 1.6); gl.position.set(0, 3.4, 1.4); sc.add(gl);
  const skin = M(0xdca486, {roughness: .7}), slv = M(o.manga ?? 0x6b4a5a, {roughness: 1}); for (const s of [-1, 1]) { const h = new THREE.Group(); h.add(mesh(new THREE.CapsuleGeometry(.95, 2.3, 8, 16), skin, [s * 2.35, -.9, -.25], {r: [0, 0, s * .25], s: [.85, 1, .5]})); for (let i = 0; i < 4; i++) h.add(mesh(new THREE.CapsuleGeometry(.3, 1.5, 6, 12), skin, [s * 1.35, .9 - i * .68, -.52], {r: [0, 0, Math.PI / 2 - s * .15]})); h.add(mesh(new THREE.CapsuleGeometry(.36, 1.5, 6, 12), skin, [s * 1.45, -2.15, .5], {r: [0, 0, -s * .75]})); h.add(mesh(cyl(1.35, 1.7, 6, 20), slv, [s * 3.1, -5.2, .4], {r: [0, 0, s * .3]})); ph.add(h); }
  upds.push(t => { ph.rotation.z = Math.sin(t * .8) * .012; ph.position.y = 1.2 + Math.sin(t * 1.1) * .04; });
  upds.push(polvo(sc, 80, [-8, 0, -6, 8, 8, 8], 0xffe6c8, .07));
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [0, 16.5, 12.5], a: [0, 14.5, 10.6], mira: [0, 1.0, -.8], fov: 40}};
}

// ───────────── PLAYA ─────────────
export function playa(o = {}) {
  const sc = base({sky: ['#2a7fd0', '#8fd0f2', '#ffe9c0'], fog: '#cfe8f2', fd: .0045, hs: 0xffffff, hg: 0xd9c090, hi: 1.3, sc: 0xfff2d0, si: 2.6, sp: [80, 120, 40], sh: 60, moon: [300, 260, -600], moonc: 0xffffff, moons: 150}), r = rng(91), upds = [];
  sc.add(mesh(new THREE.PlaneGeometry(900, 500), M(0xe9d3a0, {roughness: 1}), [0, 0, 120], {r: [-Math.PI / 2, 0, 0]})); const sea = mesh(new THREE.PlaneGeometry(1400, 800), M(0x1e8fc0, {roughness: .2, metalness: .3, emissive: 0x0a5a80, emissiveIntensity: .5}), [0, .2, -500], {r: [-Math.PI / 2, 0, 0], cs: false}); sc.add(sea);
  const foam = mesh(new THREE.PlaneGeometry(1400, 5), B(0xffffff, {transparent: true, opacity: .8}), [0, .25, -98], {r: [-Math.PI / 2, 0, 0]}); sc.add(foam); upds.push(t => { foam.position.z = -98 + Math.sin(t * .9) * 3; sea.position.z = -500 + Math.sin(t * .9) * 3; });
  const cs = [0xe04a3a, 0xf2c230, 0x2a9fd6, 0xffffff, 0x38b06a, 0xf07a2a]; for (let i = 0; i < 22; i++) { const x = -90 + r() * 180, z = -70 + r() * 110, c = cs[Math.floor(r() * 6)]; sc.add(mesh(cyl(.12, .12, 6, 8), M(0xf0f0f0), [x, 3, z]), mesh(new THREE.ConeGeometry(4.2, 1.6, 12), M(c, {side: THREE.DoubleSide}), [x, 6.4, z]), mesh(box(2, .15, 5), M(cs[Math.floor(r() * 6)]), [x + 2.6, .1, z + 1.5], {r: [0, r(), 0]})); }
  const L = []; for (let i = 0; i < 40; i++) L.push({x: -90 + r() * 180, z: -92 + r() * 120, r: r() * 6}); const P = gente(L, {sh: 1}); sc.add(P.g);
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: {de: [-30, 9, 60], a: [-10, 13, 44], mira: [0, 3, -60], fov: 46}};
}

// ───────────── PARTÍCULAS ─────────────
// particulas(sc, {tipo, n, caja: [x0, y0, z0, x1, y1, z1], color, size, op, vel, seed}) devuelve upd(t).
// tipos: 'brasas' (chispas doradas que suben girando), 'polvo' (motas que flotan), 'nieve' (caen despacio),
// 'bokeh' (discos grandes y suaves cerca de la cámara, dan profundidad), 'billetes' (papeles que caen girando).
function discoTex() { return ctex(64, 64, (g) => { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,.8)'); r.addColorStop(.7, 'rgba(255,255,255,.7)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }); }
let _disco; const disco = () => _disco || (_disco = discoTex());
export function particulas(sc, o = {}) {
  const tipo = o.tipo || 'brasas', c = o.caja || [-100, 0, -100, 100, 80, 100], r = rng(o.seed ?? 11), n = o.n ?? 400, W = c[3] - c[0], H = c[4] - c[1], D = c[5] - c[2], vel = o.vel ?? 1;
  if (tipo === 'billetes') { const mat = new THREE.MeshStandardMaterial({map: fajoTex(), roughness: .8, side: THREE.DoubleSide, emissive: 0x16361e, emissiveIntensity: .25}), s = o.size ?? 1, im = new THREE.InstancedMesh(new THREE.PlaneGeometry(2.6 * s, 1.2 * s), mat, n), d = new THREE.Object3D(), P = [];
    for (let i = 0; i < n; i++) P.push([r() * W, r() * H, r() * D, 2 + r() * 3, r() * 6.28, .6 + r() * 1.6, r() * 6.28]); sc.add(im);
    return (t) => { for (let i = 0; i < n; i++) { const p = P[i], y = ((p[1] - t * p[3] * vel) % H + H) % H; d.position.set(c[0] + p[0] + Math.sin(t * .7 + p[4]) * 3, c[1] + y, c[2] + p[2] + Math.cos(t * .5 + p[4]) * 3); d.rotation.set(t * p[5] + p[6], p[4] + t * .4, Math.sin(t * p[5] + p[4]) * .8); d.updateMatrix(); im.setMatrixAt(i, d.matrix); } im.instanceMatrix.needsUpdate = true; }; }
  const capas = tipo === 'bokeh' ? [[1, 1]] : [[.55, .6], [.33, 1], [.12, 1.9]], size = o.size ?? ({brasas: .9, polvo: .5, nieve: .7, bokeh: 9}[tipo]), color = new THREE.Color(o.color ?? ({brasas: 0xffc05a, polvo: 0xffe2a8, nieve: 0xe8f0ff, bokeh: 0xffd48a}[tipo])), fs = [];
  for (const [frac, k] of capas) { const m = Math.max(1, Math.round(n * frac)), P = [], pos = new Float32Array(m * 3), col = new Float32Array(m * 3);
    for (let i = 0; i < m; i++) P.push([r() * W, r() * H, r() * D, .5 + r(), r() * 6.28, .5 + r() * 1.5, 2 + r() * 6]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const pt = new THREE.Points(g, new THREE.PointsMaterial({size: size * k, map: tipo === 'bokeh' ? disco() : glow(), vertexColors: true, transparent: true, opacity: o.op ?? ({brasas: .95, polvo: .55, nieve: .7, bokeh: .09}[tipo]), depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true, toneMapped: false, fog: tipo !== 'bokeh'})); pt.frustumCulled = false; sc.add(pt);
    fs.push((t) => { for (let i = 0; i < m; i++) { const p = P[i]; let x = p[0], y = p[1], z = p[2], b = 1;
      if (tipo === 'brasas') { y = (p[1] + t * (2.2 + p[3] * 3.2) * vel) % H; const q = y / H; x += Math.sin(t * p[5] * .7 + p[4]) * p[6] + q * 8; z += Math.cos(t * p[5] * .6 + p[4]) * p[6]; b = (.35 + .65 * Math.abs(Math.sin(t * (1.5 + p[5] * 2) + p[4]))) * Math.min(1, q * 6) * Math.min(1, (1 - q) * 3); }
      else if (tipo === 'nieve') { y = ((p[1] - t * (1.2 + p[3] * 1.4) * vel) % H + H) % H; x += Math.sin(t * p[5] * .5 + p[4]) * p[6] * .6; }
      else if (tipo === 'bokeh') { x += Math.sin(t * .22 * p[5] + p[4]) * p[6] * .5; y += Math.cos(t * .18 * p[5] + p[4]) * p[6] * .35; b = .55 + .45 * Math.sin(t * .6 * p[5] + p[4]); }
      else { x = (p[0] + t * .5 * vel * p[3]) % W; y += Math.sin(t * .4 * p[5] + p[4]) * 1.4; z += Math.cos(t * .3 * p[5] + p[4]) * 1.2; b = .6 + .4 * Math.sin(t * p[5] + p[4]); }
      pos[i * 3] = c[0] + x; pos[i * 3 + 1] = c[1] + y; pos[i * 3 + 2] = c[2] + z; col[i * 3] = color.r * b; col[i * 3 + 1] = color.g * b; col[i * 3 + 2] = color.b * b; }
      g.attributes.position.needsUpdate = true; g.attributes.color.needsUpdate = true; }); }
  const f = (t) => fs.forEach(x => x(t)); f(0); return f;
}

// ───────────── COLOSO: el detalle en gigante, en un mundo abierto ─────────────
// Un objeto de la historia (moneda, billete, llave, candado, teléfono, alcancía, puerta) del tamaño de un edificio,
// en una llanura abierta con horizonte, gente diminuta a sus pies, luces desde el piso y partículas.
// o: {obj, amb: 'oro' | 'noche' | 'ocaso', gente, particulas: 'brasas' | 'polvo' | 'nieve' | 'billetes' | false, texto, draw, abierto, seed}
const AMB = {
  oro: {sky: ['#05060a', '#16131a', '#7a5c2c'], suelo: 0x4a3f2c, sc: 0xffd9a0, si: 1.5, hs: 0x8f86a0, hg: 0x1a130a, sol: 0xffd28a, sp: [-120, 46, -150], luz: 0xffdc9a, pc: 0xffc05a},
  noche: {sky: ['#03050b', '#0a1226', '#27335c'], suelo: 0x2c3850, sc: 0xcfe0ff, si: 1.1, hs: 0x7f8fc0, hg: 0x10121a, sol: 0xeaf2ff, sp: [130, 70, -150], luz: 0xfff0c8, pc: 0xffd890, stars: 1},
  ocaso: {sky: ['#0a0816', '#3b1d3c', '#c9703c'], suelo: 0x4a3038, sc: 0xffa869, si: 1.7, hs: 0x9a80b0, hg: 0x1c100c, sol: 0xffb070, sp: [-130, 34, -150], luz: 0xffd0a0, pc: 0xffb060}
};
function entorno(a) { const t = ctex(256, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a0c14'); gr.addColorStop(.42, a.sky[1]); gr.addColorStop(.5, '#fff0cf'); gr.addColorStop(.56, a.sky[2]); gr.addColorStop(1, '#0a0806'); g.fillStyle = gr; g.fillRect(0, 0, w, h); const rr = g.createRadialGradient(w * .3, h * .42, 0, w * .3, h * .42, 46); rr.addColorStop(0, 'rgba(255,244,214,1)'); rr.addColorStop(1, 'rgba(255,244,214,0)'); g.fillStyle = rr; g.fillRect(0, 0, w, h); }); t.mapping = THREE.EquirectangularReflectionMapping; return t; }
function caraMoneda(texto) { return ctex(1024, 1024, (g, w) => { const c = w / 2; g.fillStyle = '#b8892f'; g.fillRect(0, 0, w, w); const rg = g.createRadialGradient(c * .7, c * .6, 40, c, c, c); rg.addColorStop(0, '#f3d27a'); rg.addColorStop(.6, '#d2a441'); rg.addColorStop(1, '#a57a26'); g.fillStyle = rg; g.beginPath(); g.arc(c, c, c, 0, 7); g.fill();
  g.strokeStyle = '#8a641c'; g.lineWidth = 14; g.beginPath(); g.arc(c, c, c - 34, 0, 7); g.stroke(); g.lineWidth = 5; g.beginPath(); g.arc(c, c, c - 150, 0, 7); g.stroke(); g.strokeStyle = '#f6dc8e'; g.lineWidth = 4; g.beginPath(); g.arc(c, c, c - 46, 0, 7); g.stroke();
  g.fillStyle = '#7d5a17'; g.font = '400 560px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', c + 6, c + 34); g.fillStyle = '#f7e09a'; g.fillText('$', c, c + 26);
  const s = (texto || 'CONFIANZA · PRÉSTAMOS ENTRE PERSONAS · ').toUpperCase(), R = c - 98; g.font = '700 58px "DM Sans"'; g.fillStyle = '#7d5a17'; for (let i = 0; i < s.length; i++) { const a = i / s.length * 6.283 - 1.57; g.save(); g.translate(c + Math.cos(a) * R, c + Math.sin(a) * R); g.rotate(a + 1.57); g.fillText(s[i], 0, 0); g.restore(); } }); }
function billeteTex(texto) { return ctex(1024, 440, (g, w, h) => { g.fillStyle = '#1f3d2b'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#3f7a52'); gr.addColorStop(.5, '#5d9a6a'); gr.addColorStop(1, '#2f6444'); g.fillStyle = gr; g.fillRect(22, 22, w - 44, h - 44);
  g.strokeStyle = '#d9b25a'; g.lineWidth = 6; g.strokeRect(40, 40, w - 80, h - 80); g.strokeStyle = 'rgba(255,255,255,.12)'; g.lineWidth = 2; for (let i = 0; i < 26; i++) { g.beginPath(); g.ellipse(w / 2, h / 2, 60 + i * 16, 30 + i * 8, 0, 0, 7); g.stroke(); }
  g.fillStyle = '#17301f'; g.beginPath(); g.arc(w / 2, h / 2, 128, 0, 7); g.fill(); g.strokeStyle = '#d9b25a'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#e8c874'; g.font = '400 190px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('$', w / 2, h / 2 + 10);
  g.font = '400 120px Anton'; g.fillStyle = '#eef3e4'; const tx = texto || '1000'; g.textAlign = 'left'; g.fillText(tx, 70, 112); g.textAlign = 'right'; g.fillText(tx, w - 70, h - 100); g.font = '700 30px "DM Sans"'; g.fillStyle = '#d9b25a'; g.textAlign = 'left'; g.fillText('PRÉSTAMOS ENTRE PERSONAS', 72, h - 78); }); }
export function coloso(o = {}) {
  const a = AMB[o.amb] || AMB.oro, obj = o.obj || 'moneda', r = rng(o.seed ?? 21), upds = [];
  const sc = base({sky: a.sky, stars: a.stars, fd: o.fd ?? .0031, hi: .8, hs: a.hs, hg: a.hg, sc: a.sc, si: a.si, sp: a.sp, sh: 110, moon: o.sol ?? [150, a.stars ? 250 : 150, -760], moonc: a.sol, moons: a.stars ? 120 : 420});
  // suelo: llano en el centro, médanos alrededor y sierras en el horizonte
  const tg = new THREE.PlaneGeometry(1800, 1800, 180, 180); tg.rotateX(-Math.PI / 2); const tp = tg.attributes.position, f1 = r() * 6, f2 = r() * 6;
  for (let i = 0; i < tp.count; i++) { const x = tp.getX(i), z = tp.getZ(i), d = Math.hypot(x, z), k = Math.min(1, Math.max(0, (d - 250) / 240)), k2 = Math.min(1, Math.max(0, (d - 520) / 300));
    tp.setY(i, k * k * (Math.sin(x * .021 + f1) * 7 + Math.cos(z * .017 + f2) * 8 + Math.sin((x + z) * .009) * 12 + 10) + k2 * k2 * (70 + Math.sin(x * .013 + f2) * 42 + Math.cos(z * .011 + f1) * 38)); }
  tg.computeVertexNormals(); const ond = ctex(256, 256, (c, w, h) => { c.fillStyle = '#8a8a8a'; c.fillRect(0, 0, w, h); const q = rng(4); for (let i = 0; i < 90; i++) { const y = q() * h, x = q() * w; c.strokeStyle = `rgba(${q() > .5 ? '255,255,255' : '0,0,0'},${.05 + q() * .1})`; c.lineWidth = 1 + q() * 3; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 40, y - 6, x + 80, y + 6, x + 130, y - 2); c.stroke(); } }); ond.wrapS = ond.wrapT = THREE.RepeatWrapping; ond.repeat.set(46, 46);
  const suelo = new THREE.Mesh(tg, new THREE.MeshStandardMaterial({color: a.suelo, map: ond, bumpMap: ond, bumpScale: 1.2, roughness: .82, metalness: .1})); suelo.receiveShadow = true; sc.add(suelo);
  const env = entorno(a), oro = new THREE.MeshStandardMaterial({color: 0xdcb65c, metalness: .9, roughness: .3, envMap: env, envMapIntensity: 1.15}), acero = new THREE.MeshStandardMaterial({color: 0x9aa3b0, metalness: .9, roughness: .28, envMap: env, envMapIntensity: 1.1}), negro = M(0x08090b, {roughness: .5});
  const G = new THREE.Group(); sc.add(G); const add = (...m) => { m.forEach(x => { x.traverse?.(y => { if (y.isMesh) { y.castShadow = true; y.receiveShadow = true; } }); G.add(x); }); }; let alto = 70, luzY = 30, ancho = 60;
  if (obj === 'moneda') { const R = 36, g = new THREE.CylinderGeometry(R, R, 5.2, 120, 1), cara = caraMoneda(o.texto), canto = ctex(256, 16, (c, w, h) => { for (let i = 0; i < w; i += 4) { c.fillStyle = i % 8 ? '#e1b955' : '#8f6a22'; c.fillRect(i, 0, 4, h); } }); canto.wrapS = THREE.RepeatWrapping; canto.repeat.set(40, 1);
    const mc = new THREE.MeshStandardMaterial({map: cara, bumpMap: cara, bumpScale: 3, metalness: .85, roughness: .34, envMap: env, envMapIntensity: 1.1}), m = new THREE.Mesh(g, [new THREE.MeshStandardMaterial({map: canto, metalness: .9, roughness: .35, envMap: env}), mc, mc]);
    m.rotation.set(Math.PI / 2, 0, 0); const p = new THREE.Group(); p.add(m); p.position.y = R * .84; p.rotation.set(-.07, .42, .09); add(p); alto = R * 1.84; luzY = 34; ancho = 72; upds.push(t => { p.rotation.y = .42 + Math.sin(t * .25) * .04; }); }
  else if (obj === 'billete') { const g = new THREE.PlaneGeometry(100, 43, 80, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setZ(i, Math.sin(x / 100 * 6.283 * 1.15 + .6) * 6); } g.computeVertexNormals();
    const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({map: billeteTex(o.texto), roughness: .7, side: THREE.DoubleSide, emissive: 0x12301c, emissiveIntensity: .25})); m.position.y = 26; m.rotation.set(-.16, -.22, .06); add(m); alto = 56; luzY = 26; ancho = 102; }
  else if (obj === 'llave') { const p = new THREE.Group(); p.add(new THREE.Mesh(new THREE.TorusGeometry(13, 4, 20, 60), oro)); const s = new THREE.Mesh(cyl(3.1, 3.1, 58, 28), oro); s.position.y = 42; p.add(s);
    [[9, 60, 9], [6, 52, 6], [11, 44, 8]].forEach(([w, y, h]) => { const d = new THREE.Mesh(box(w, h, 3.4), oro); d.position.set(3 + w / 2, y, 0); p.add(d); }); const col = new THREE.Mesh(cyl(4.6, 4.6, 3, 28), oro); col.position.y = 14.5; p.add(col);
    p.position.set(-16, 11, 0); p.rotation.set(0, .35, -.5); add(p); alto = 70; luzY = 30; }
  else if (obj === 'candado') { const p = new THREE.Group(), om = oro.clone(); om.roughness = .5; om.metalness = .7; const b = new THREE.Mesh(box(46, 36, 17), om); b.position.y = 18; p.add(b); const ar = new THREE.Group(), t = new THREE.Mesh(new THREE.TorusGeometry(14, 3.6, 20, 48, Math.PI), acero); t.position.y = 14; ar.add(t);
    for (const s of [-1, 1]) { const l = new THREE.Mesh(cyl(3.6, 3.6, s < 0 ? 14 : (o.abierto ? 6 : 14), 24), acero); l.position.set(s * 14, s < 0 ? 7 : (o.abierto ? 11 : 7), 0); ar.add(l); } ar.position.set(0, o.abierto ? 44 : 36, 0); if (o.abierto) { ar.position.x = -14; ar.children.forEach(c => c.position.x += 14); ar.rotation.y = -.9; } p.add(ar);
    const k = new THREE.Mesh(cyl(4, 4, 1, 28), negro); k.rotation.x = Math.PI / 2; k.position.set(0, 21, 8.6); const k2 = new THREE.Mesh(box(3.4, 10, 1), negro); k2.position.set(0, 14, 8.6); p.add(k, k2); p.rotation.y = .3; add(p); alto = 66; luzY = 28; }
  else if (obj === 'telefono') { const p = new THREE.Group(); p.add(new THREE.Mesh(box(35, 72, 3), M(0x0b0c10, {metalness: .7, roughness: .3, envMap: env}))); const pn = pantalla(32.2, 69, 414, 896, o.draw || ((g, w, h) => { g.fillStyle = '#0f1218'; g.fillRect(0, 0, w, h); g.fillStyle = '#dcb65c'; g.font = '400 110px Anton'; g.textAlign = 'center'; g.fillText('$', w / 2, h / 2); })); pn.position.z = 1.6; p.add(pn); upds.push(pn.userData.upd);
    p.position.y = 33; p.rotation.set(-.1, .28, .03); add(p); const l = new THREE.PointLight(o.luz ?? 0x9fd0ff, 500, 170, 1.4); l.position.set(14, 38, 46); sc.add(l); alto = 70; luzY = 34; }
  else if (obj === 'alcancia') { const cer = new THREE.MeshStandardMaterial({color: o.color ?? 0xd98f8a, roughness: .28, metalness: .05, envMap: env, envMapIntensity: .7}), p = new THREE.Group(), b = new THREE.Mesh(sph(26, 48, 32), cer); b.scale.set(1.28, 1, 1); b.position.y = 34; p.add(b);
    for (const [x, z] of [[-17, -11], [-17, 11], [17, -11], [17, 11]]) { const l = new THREE.Mesh(cyl(5.2, 4.4, 14, 20), cer); l.position.set(x, 7, z); p.add(l); } const h = new THREE.Mesh(cyl(8.5, 9.5, 9, 28), cer); h.rotation.z = Math.PI / 2; h.position.set(35, 34, 0); p.add(h);
    for (const z of [-3.2, 3.2]) { const n = new THREE.Mesh(sph(1.5, 12, 8), negro); n.position.set(39.6, 34, z); p.add(n); const e = new THREE.Mesh(sph(1.9, 12, 8), negro); e.position.set(27, 46, z * 3.4); p.add(e); const or = new THREE.Mesh(new THREE.ConeGeometry(5.5, 11, 4), cer); or.position.set(17, 59, z * 3.3); or.rotation.set(z > 0 ? .5 : -.5, 0, -.35); p.add(or); }
    const ra = new THREE.Mesh(box(15, 1.2, 3), negro); ra.position.set(-2, 60, 0); p.add(ra); const co = new THREE.Mesh(new THREE.TorusGeometry(4, 1.3, 10, 24), cer); co.position.set(-33.5, 38, 0); co.rotation.y = Math.PI / 2; p.add(co);
    const mo = new THREE.Mesh(cyl(7, 7, 1.1, 40), oro); mo.rotation.set(Math.PI / 2, 0, Math.PI / 2); upds.push(t => { const q = (t * .45) % 1; mo.position.set(-2, 96 - q * q * 40, 0); mo.rotation.z = t * 3; mo.visible = q < .95; }); p.add(mo); p.rotation.y = -.5; add(p); alto = 62; luzY = 30; ancho = 84; }
  else if (obj === 'puerta') { const pd = M(0x23262e, {roughness: .75}), p = new THREE.Group(); for (const s of [-1, 1]) { const j = new THREE.Mesh(box(6, 74, 8), pd); j.position.set(s * 21, 37, 0); p.add(j); } const d = new THREE.Mesh(box(48, 6, 8), pd); d.position.set(0, 77, 0); p.add(d);
    const luzp = new THREE.Mesh(new THREE.PlaneGeometry(36, 74), B(0xfff0cc)); luzp.position.set(0, 37, -1); p.add(luzp); const hoja = new THREE.Group(), hm = new THREE.Mesh(box(36, 74, 2.4), M(0x3a2c1c, {roughness: .6})); hm.position.set(-18, 37, 0); hoja.add(hm); const pic = new THREE.Mesh(sph(1.6, 12, 8), oro); pic.position.set(-32, 36, 2.4); hoja.add(pic); hoja.position.set(18, 0, 2); hoja.rotation.y = -(o.abre ?? 1.3); p.add(hoja);
    const piso = new THREE.Mesh(new THREE.PlaneGeometry(40, 150), new THREE.MeshBasicMaterial({color: 0xffe2a8, transparent: true, opacity: .16, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false})); piso.rotation.x = -Math.PI / 2; piso.position.set(0, .12, 78); p.add(piso);
    const hz = haz(34, 150, 0xffe6b8, .05); hz.rotation.x = -Math.PI / 2; hz.position.set(0, 34, 76); p.add(hz); const l = new THREE.PointLight(0xffe0a8, 900, 200, 1.4); l.position.set(0, 36, 26); p.add(l); p.rotation.y = -.12; add(p); alto = 80; luzY = 36; }
  // luces desde el piso, como a un monumento
  for (let i = 0; i < 3; i++) { const an = [.9, 2.25, -.5][i], x = Math.cos(an) * 84, z = Math.sin(an) * 84; sc.add(mesh(cyl(1.4, 2, 2.4, 10), M(0x2a2d34), [x, 1.2, z])); sc.add(puntos([x, 3, z], a.luz, 10, .9));
    const sp = new THREE.SpotLight(a.luz, o.il ?? 430, 230, .5, .6, 1.3); sp.position.set(x, 2.5, z); sp.target.position.set(0, luzY, 0); sc.add(sp, sp.target); const hz = haz(13, 90, a.luz, .022); hz.position.set(x * .55, luzY * .5, z * .55); hz.lookAt(x, 2.5, z); hz.rotateX(-Math.PI / 2); sc.add(hz); }
  // gente diminuta: un grupo alrededor y una fila que llega caminando
  const ng = o.gente ?? 110, L = []; for (let i = 0; i < ng; i++) { const an = .35 + r() * 2.5, q = 52 + r() * 46; L.push({x: Math.cos(an) * q, z: Math.sin(an) * q, r: -an - Math.PI / 2, hi: i < (o.dorados ?? 0)}); }
  for (let i = 0; i < Math.round(ng * .35); i++) { const u = r(), z = 80 + u * 220; L.push({x: -(z - 70) * .2 + (r() - .5) * 16, z, r: Math.PI, vz: -1.1, vx: .22}); } const P = gente(L, {seed: o.seed ?? 21, sh: true}); sc.add(P.g); upds.push(P.upd);
  const pista = []; for (let z = 70; z < 330; z += 11) for (const x of [-13, 13]) pista.push(x - (z - 70) * .2, .5, z); sc.add(puntos(pista, a.luz, 2.1, .9));
  // partículas: capa principal + discos suaves cerca de la cámara
  if (o.particulas !== false) { const tp2 = o.particulas || 'brasas'; upds.push(particulas(sc, {tipo: tp2, n: o.np ?? (tp2 === 'billetes' ? 260 : 1500), caja: tp2 === 'billetes' ? [-70, 0, -40, 70, 120, 70] : [-110, 0, -60, 110, 110, 215], color: a.pc, size: tp2 === 'brasas' ? 2.3 : tp2 === 'billetes' ? 1.6 : 1.5, seed: 5}));
    upds.push(particulas(sc, {tipo: 'bokeh', n: 46, caja: [-70, 2, 120, 70, 60, 230], color: a.pc, size: 7, seed: 9})); }
  return {scene: sc, upd: t => upds.forEach(f => f(t)), cam: (() => { const De = Math.max(170, ancho * 2.45), Ds = De * 1.38; return {de: [-.27 * Ds, 10, .963 * Ds], a: [-.196 * De, 16, .98 * De], mira: [0, alto * .46, 0], miraA: [0, alto * .5, 0], fov: 44}; })()};
}

export const SETS = {ciudad, calle, mesa, boveda, montana, dormitorio, grafico, barrio, plaza, servidores, yacimiento, ronda, telefono, playa, coloso};
