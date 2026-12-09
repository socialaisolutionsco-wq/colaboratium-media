# Banda sonora de un reel. Uso: python3 mezcla.py <n>
# Voz (ElevenLabs) normalizada + música instrumental de fondo que baja sola cuando habla la voz + efectos de sonido en los
# cortes de toma, los títulos, los números grandes, lo que pida cada toma (`sfx`) y el cierre.
# - Música: produccion/musica/<nombre>.mp3. Se elige con `musica` del guion (guiones.json) o del reel (reels.js); si no hay, rota.
# - Efectos: produccion/sfx/<nombre>.mp3. Los tiempos salen de salida/reelN/info.json (`ev`), que arma el motor.
# - Todo es audio generado con ElevenLabs (música y efectos reales), nada sintetizado por código.
import json,sys,subprocess,glob,os,re
n=sys.argv[1]; d=f'salida/reel{n}'; info=json.load(open(f'{d}/info.json')); D=info['dur']; out=f'{d}/audio.m4a'; voz=f'audio/reel{n}.mp3'
G=json.load(open('guiones.json')).get(n,{})
pistas=sorted(glob.glob('musica/*.mp3')+glob.glob('musica/*.wav')+glob.glob('musica/*.m4a'))
nom=G.get('musica') or info.get('musica'); mus=next((p for p in pistas if os.path.splitext(os.path.basename(p))[0]==nom),None) or (pistas[int(n)%len(pistas)] if pistas else None)
# pico al que se lleva cada efecto (dBFS): por debajo de la voz, que queda con picos cerca de -3
PICO={'whoosh_suave':-19,'whoosh_rapido':-19,'impacto':-9,'golpe_suave':-13,'campana':-14,'brillo':-13,'pop':-15,'notificacion':-12,'monedas':-13,'caja':-13,'papel':-13,'subida':-16,'cierre':-10}
def pico(p):
    e=subprocess.run(['ffmpeg','-nostats','-i',p,'-af','volumedetect','-f','null','-'],capture_output=True,text=True).stderr
    m=re.search(r'max_volume: (-?[\d.]+) dB',e); return float(m.group(1)) if m else 0.0
ins=['-i',voz]; fc=[f"[0:a]aresample=44100,loudnorm=I=-14.5:TP=-2:LRA=11,apad=whole_dur={D},atrim=0:{D},asplit=2[v][vk]"]; mix=['[v]']; k=1
if mus:
    ins+=['-i',mus]
    fc.append(f"[{k}:a]aresample=44100,atrim=0:{D},loudnorm=I=-22:TP=-3:LRA=9,afade=t=in:d=0.3,afade=t=out:st={D-1.0:.2f}:d=1.0[m0];[m0][vk]sidechaincompress=threshold=0.02:ratio=6:attack=12:release=380[m]")
    mix.append('[m]'); k+=1
else: fc.append('[vk]anullsink')
usados=[]; ALT={'cierre':'brillo','golpe_suave':'pop','caja':'campana'}   # reemplazos mientras falte algún efecto en sfx/
for e in info.get('ev',[]):
    p=f"sfx/{e['k']}.mp3"
    if not os.path.exists(p) and e['k'] in ALT: p=f"sfx/{ALT[e['k']]}.mp3"
    if not os.path.exists(p) or e['t']>=D-.1: continue
    g=PICO.get(e['k'],-14)-pico(p); ins+=['-i',p]; ms=int(e['t']*1000)
    fc.append(f"[{k}:a]aresample=44100,volume={g:.1f}dB,adelay={ms}|{ms}[s{k}]"); mix.append(f'[s{k}]'); usados.append(e['k']); k+=1
fc.append(''.join(mix)+f"amix=inputs={len(mix)}:normalize=0:duration=first,alimiter=limit=0.84:attack=3:release=60:level=0,atrim=0:{D}[a]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[a]','-ac','2','-ar','44100','-c:a','aac','-b:a','192k',out],check=True)
print('audio',n,'voz +',os.path.basename(mus) if mus else 'sin música','+',len(usados),'efectos:',' '.join(usados))
