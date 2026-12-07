# Banda sonora de un reel. Uso: python3 mezcla.py <n>
# Por defecto va SOLO la voz (ElevenLabs), limpia y normalizada: sin música ni efectos generados por código.
# Si existe la carpeta musica/ con pistas (.mp3/.wav/.m4a) elegidas por la persona dueña de la cuenta,
# se usa una de fondo, muy por debajo de la voz (-20 dB), con entrada y salida suaves.
import json,sys,subprocess,glob,os
n=sys.argv[1]; info=json.load(open(f'salida/reel{n}/info.json')); D=info['dur']; out=f'salida/reel{n}/audio.m4a'
pistas=sorted(glob.glob('musica/*.mp3')+glob.glob('musica/*.wav')+glob.glob('musica/*.m4a'))
voz=f'audio/reel{n}.mp3'
if pistas:
    m=pistas[int(n)%len(pistas)]
    f=(f"[0:a]aresample=44100,loudnorm=I=-15:TP=-1.5:LRA=11,apad=whole_dur={D}[v];"
       f"[1:a]aresample=44100,atrim=0:{D},loudnorm=I=-35:TP=-12:LRA=7,afade=t=in:d=0.4,afade=t=out:st={D-1.2}:d=1.2[m];"
       f"[v][m]amix=inputs=2:normalize=0:duration=first,atrim=0:{D}[a]")
    cmd=['ffmpeg','-v','error','-y','-i',voz,'-stream_loop','-1','-i',m,'-filter_complex',f,'-map','[a]','-ac','2','-ar','44100','-c:a','aac','-b:a','192k',out]
    print('audio',n,'voz + música',os.path.basename(m))
else:
    cmd=['ffmpeg','-v','error','-y','-i',voz,'-af',f'aresample=44100,loudnorm=I=-15:TP=-1.5:LRA=11,apad=whole_dur={D},atrim=0:{D}','-ac','2','-ar','44100','-c:a','aac','-b:a','192k',out]
    print('audio',n,'solo voz')
subprocess.run(cmd,check=True)
