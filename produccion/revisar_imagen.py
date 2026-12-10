#!/usr/bin/env python3
# Control automático de imagen de un reel terminado. Uso (dentro de produccion/):
#   python3 revisar_imagen.py <n> [<n> ...]      (también acepta la ruta de un .mp4)
# Mira TODOS los cuadros del video final y avisa de tres cosas que una hoja de 18 cuadros se puede saltear:
#   NEGRO       dos cuadros o más casi totalmente negros (cámara dentro de un objeto, mundo sin cargar, toma vacía).
#               Es un defecto: ese reel no se publica hasta corregir la toma.
#   MUY OSCURO  un segundo o más con muy poca luz en toda la pantalla. No siempre es un defecto: mirar esos segundos y decidir.
#   CONGELADO   un segundo o más sin ningún movimiento.
# Termina diciendo BIEN, MIRAR o DEFECTO por cada reel. No reemplaza mirar la hoja de cuadros: no detecta velos,
# encuadres malos, objetos cortados ni cosas fuera de época.
# Nació el 10 de diciembre: el reel 94 tenía 0,7 s en negro (la cámara del carro arrancaba dentro de una casa) y la
# revisión con hoja de cuadros no lo vio.
import sys, os, json, glob, subprocess
import numpy as np

W, H, FPS = 54, 96, 30
CIERRE = 2.7            # segundos finales con la placa del logo: ahí no se mide oscuridad ni congelado
NEGRO, OSCURO, QUIETO = 5.0, 11.0, 0.12


def ruta(a):
    if a.endswith('.mp4'):
        return a
    g = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'guiones.json')))
    slug = g[str(a)]['slug'] if str(a) in g else None
    base = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'reels')
    if slug and os.path.exists(os.path.join(base, slug + '.mp4')):
        return os.path.join(base, slug + '.mp4')
    c = sorted(glob.glob(os.path.join(base, f'reel{a}_*.mp4')))
    if not c:
        sys.exit(f'no encuentro el video del reel {a}')
    return c[-1]


def tramos(m, minimo):
    out, ini = [], None
    for i, v in enumerate(list(m) + [False]):
        if v and ini is None:
            ini = i
        if not v and ini is not None:
            if i - ini >= minimo:
                out.append((ini / FPS, i / FPS))
            ini = None
    return out


def revisar(a):
    p = ruta(a)
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-vf', f'fps={FPS},scale={W}:{H},format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
    f = np.frombuffer(raw, np.uint8).reshape(-1, H, W)[:, int(H * .13):, :].astype(np.float32)   # sin la franja de arriba (logo y subtítulos)
    n = len(f); media = f.mean(axis=(1, 2)); fin = max(1, n - int(CIERRE * FPS))
    dif = np.abs(np.diff(f, axis=0)).mean(axis=(1, 2)); dif = np.append(dif, 99)
    cuerpo = np.arange(n) < fin
    negro = tramos(media < NEGRO, 2)
    oscuro = [t for t in tramos((media < OSCURO) & cuerpo, FPS) if not any(a0 <= t[0] and t[1] <= b0 for a0, b0 in negro)]
    quieto = tramos((dif < QUIETO) & cuerpo, FPS)
    fmt = lambda L: ', '.join(f'{x:.1f}–{y:.1f} s' for x, y in L)
    estado = 'DEFECTO' if negro or quieto else ('MIRAR' if oscuro else 'BIEN')
    det = []
    if negro: det.append('NEGRO ' + fmt(negro))
    if quieto: det.append('CONGELADO ' + fmt(quieto))
    if oscuro: det.append('MUY OSCURO ' + fmt(oscuro))
    print(f'reel {os.path.basename(p)[:44]}: {estado} · {n / FPS:.1f} s · luz media {media[:fin].mean():.0f}, mínima {media[:fin].min():.0f}' + (' · ' + ' · '.join(det) if det else ''))
    return estado


if __name__ == '__main__':
    if len(sys.argv) < 2:
        sys.exit(__doc__ or 'uso: python3 revisar_imagen.py <n> [<n> ...]')
    r = [revisar(a) for a in sys.argv[1:]]
    sys.exit(1 if 'DEFECTO' in r else 0)
