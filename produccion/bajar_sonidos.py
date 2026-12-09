# Guarda en musica/ y sfx/ lo que se generó con el flujo "ElevenLabs · Sonidos" (nombres mus_<x> y sfx_<x>).
import base64,os
from fuentes import filas
os.makedirs('musica',exist_ok=True); os.makedirs('sfx',exist_ok=True); hechos={}
for r in filas():
    n=r['nombre']; d='musica' if n.startswith('mus_') else 'sfx' if n.startswith('sfx_') else None
    if not d or 'prueba' in n: continue
    raw=base64.b64decode(r['b64'])
    if raw[:1]==b'{' or len(raw)<3000: continue   # respuesta de error, no audio
    open(f"{d}/{n[4:]}.mp3",'wb').write(raw); hechos[f"{d}/{n[4:]}.mp3"]=len(raw)
for k,v in sorted(hechos.items()): print(k,v)
