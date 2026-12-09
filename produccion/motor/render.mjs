// Render de un reel: node render.mjs <n> [--prueba] [--toma i,j] [--w 720]
// Un archivo por toma (mismos parámetros), luego concat sin recodificar. --prueba: un cuadro por toma en una hoja.
import {chromium} from '/opt/npm-tools/node_modules/playwright/index.mjs';
import http from 'http'; import fs from 'fs'; import path from 'path'; import {spawn, execFileSync} from 'child_process';
const args = process.argv.slice(2), n = args[0], prueba = args.includes('--prueba'), W = args.includes('--w') ? +args[args.indexOf('--w') + 1] : 720;
const solo = args.includes('--toma') ? args[args.indexOf('--toma') + 1].split(',').map(Number) : null;
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..'), out = path.join(root, 'salida', 'reel' + n); fs.mkdirSync(out, {recursive: true});
const mime = {'.html': 'text/html', '.js': 'text/javascript', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.ttf': 'font/ttf'};
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, b) => { if (e) { s.writeHead(404); s.end(); return; } s.writeHead(200, {'content-type': mime[path.extname(p)] || 'application/octet-stream'}); s.end(b); }); });
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const br = await chromium.launch({executablePath: '/usr/bin/google-chrome', args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist', '--no-sandbox', '--disable-dev-shm-usage']});
const pg = await br.newPage({viewport: {width: 1080, height: 1920}}); const errs = [];
pg.on('pageerror', e => { errs.push(e.message); console.log('ERROR PÁGINA:', e.message); }); pg.on('console', m => { if (m.type() === 'error' && !/GPU stall|404/.test(m.text())) console.log('consola:', m.text()); });
await pg.goto(`http://localhost:${port}/motor/index.html?w=${W}`); await pg.waitForFunction('window.ready===true', {timeout: 90000});
const info = await pg.evaluate(n => window.setup(n), n); const FPS = 30, NF = Math.round(info.dur * FPS);
const shot = async (t, file) => { await pg.evaluate(t => window.renderFrame(t), t); return pg.screenshot({type: 'jpeg', quality: 92, path: file}); };
if (prueba) { const ts = [...info.tomas.map(t => t.t0 + (t.t1 - t.t0) * (args.includes('--ini') ? .12 : .78)), info.fin + 1.3]; let i = 0; for (const t of ts) await shot(t, path.join(out, `p${String(i++).padStart(2, '0')}.jpg`));
  const cols = Math.min(5, ts.length); execFileSync('ffmpeg', ['-v', 'error', '-y', '-framerate', '1', '-i', path.join(out, 'p%02d.jpg'), '-vf', `scale=324:576,tile=${cols}x${Math.ceil(ts.length / cols)}`, '-frames:v', '1', '-q:v', '3', path.join(out, 'hoja.jpg')]);
  console.log('tomas', info.tomas.length, 'dur', info.dur.toFixed(2), 'errores', errs.length); await br.close(); srv.close(); process.exit(0); }
if (args.includes('--portada')) { await pg.addStyleTag({content: '#cap{visibility:hidden}'}); await shot(info.portada, path.join(out, 'portada.jpg')); console.log('portada', n, info.portada.toFixed(2)); await br.close(); srv.close(); process.exit(0); }
// partes: cada toma y el cierre
const partes = info.tomas.map((t, i) => ({i, f0: Math.round(t.t0 * FPS), f1: Math.round(t.t1 * FPS)})); partes[partes.length - 1].f1 = Math.round(info.fin * FPS); partes.push({i: partes.length, f0: Math.round(info.fin * FPS), f1: NF});
for (let k = 1; k < partes.length; k++) partes[k].f0 = partes[k - 1].f1;
const t00 = Date.now();
for (const p of partes) { const file = path.join(out, `t${String(p.i).padStart(2, '0')}.mp4`); if (solo ? !solo.includes(p.i) : fs.existsSync(file)) continue; const tmp = file.replace('.mp4', '.tmp.mp4');
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-maxrate', '9M', '-bufsize', '18M', '-pix_fmt', 'yuv420p', '-r', String(FPS), '-g', '30', '-bf', '2', '-video_track_timescale', '15360', tmp], {stdio: ['pipe', 'inherit', 'inherit']});
  for (let f = p.f0; f < p.f1; f++) { const b = await shot((f + .5) / FPS); if (!ff.stdin.write(b)) await new Promise(r => ff.stdin.once('drain', r)); }
  ff.stdin.end(); const code = await new Promise(r => ff.on('close', r)); if (code !== 0) { console.log('ffmpeg falló en toma', p.i); process.exit(1); } fs.renameSync(tmp, file); console.log(`reel ${n} toma ${p.i} cuadros ${p.f1 - p.f0} · ${((Date.now() - t00) / 1000).toFixed(0)} s`); }
fs.writeFileSync(path.join(out, 'lista.txt'), partes.map(p => `file 't${String(p.i).padStart(2, '0')}.mp4'`).join('\n'));
fs.writeFileSync(path.join(out, 'info.json'), JSON.stringify({dur: info.dur, fin: info.fin, ev: info.ev, musica: info.musica, cuadros: NF, tomas: info.tomas, portada: info.portada, errores: errs}));
await pg.addStyleTag({content: '#cap{visibility:hidden}'}); await shot(info.portada, path.join(out, 'portada.jpg'));
await br.close(); srv.close(); console.log('reel', n, 'listo', NF, 'cuadros', ((Date.now() - t00) / 1000).toFixed(0), 's');
