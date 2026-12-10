# Verifica una voz sin oírla. Uso: python3 verificar_voz.py [--final] <n> [<n> ...]   (--final: sobre el reel ya mezclado)
# 1) Transcribe audio/reelN.mp3 con Whisper (local) y lo compara con el guion: detecta palabras salteadas, mal dichas o etiquetas leídas en voz alta.
# 2) Mide la entonación: variación de tono (en semitonos), pausas y velocidad. Referencia: la voz vieja (multilingual v2, speed 1.1) daba
#    1,9–2,3 st de desvío y 4,2 palabras/s; con eleven_v4 y énfasis da 3,5–4,2 st y 2,7–3,3 palabras/s. Menos de 3 st suena plano: regenerar.
# Preparación (una vez por sesión): pip install --break-system-packages sherpa-onnx praat-parselmouth soundfile
#   y bajar el modelo: curl -sL -o w.tar.bz2 https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-whisper-small.tar.bz2 && tar xjf w.tar.bz2 -C ~/
import sys,subprocess,json,os,re,unicodedata,difflib
import numpy as np, soundfile as sf, sherpa_onnx, parselmouth
M=os.environ.get('WHISPER_DIR') or next((d for d in (os.path.expanduser('~/sherpa-onnx-whisper-small/'),'/home/claude/stt/sherpa-onnx-whisper-small/') if os.path.exists(d)),None)
assert M,'Falta el modelo de Whisper: ver la preparación en el encabezado'
rec=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language='es',task='transcribe',num_threads=2)
NUM={'cero':0,'un':1,'uno':1,'una':1,'dos':2,'tres':3,'cuatro':4,'cinco':5,'seis':6,'siete':7,'ocho':8,'nueve':9,'diez':10}
def norm(t):
    t=unicodedata.normalize('NFD',t.lower()); t=''.join(c for c in t if unicodedata.category(c)!='Mn'); return [fon(p) for p in re.findall(r'[a-z0-9ñ]+',t)]
def fon(p):
    # Whisper escribe lo que oye: se compara el sonido, no la ortografía (h muda, b/v, s/z/c, ll/y), así los nombres propios
    # («Theo»/«Teo», «Andalucía»/«Andalusía», «Julio»/«Juyo») no dan falsos REVISAR. Una palabra salteada o cambiada sigue contando.
    if p.isdigit(): return p
    p=re.sub(r'c(?=[ei])','s',p).replace('z','s').replace('v','b').replace('ll','y')
    return re.sub(r'(?<!c)h','',p)
NUMF={fon(k) for k in NUM}
def trans(x,sr):
    out=[]; i=0; N=len(x)
    while i<N:
        j=min(N,i+int(27*sr))
        if j<N:
            w=x[j-int(5*sr):j]; k=int(.15*sr); e=np.convolve(w**2,np.ones(k)/k,'same'); j=j-int(5*sr)+int(np.argmin(e))
        s=rec.create_stream(); s.accept_waveform(sr,x[i:j]); rec.decode_stream(s); out.append(s.result.text.strip()); i=j
    return ' '.join(out)
G=json.load(open('guiones.json')); mal=0; final='--final' in sys.argv
for n in [x for x in sys.argv[1:] if x!='--final']:
    # con --final se analiza el audio del reel terminado (voz + música + efectos): tiene que seguir entendiéndose todo
    w='/tmp/_voz.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',f"../reels/{G[n]['slug']}.mp4" if final else f'audio/reel{n}.mp3','-vn','-ac','1','-ar','16000',w],check=True)
    x,sr=sf.read(w,dtype='float32'); snd=parselmouth.Sound(w); f0=snd.to_pitch(time_step=.01,pitch_floor=70,pitch_ceiling=400).selected_array['frequency']; v=f0[f0>0]
    st=12*np.log2(v/np.median(v)); it=snd.to_intensity(time_step=.01).values[0]; hab=it>(np.percentile(it,95)-25); pa=[]; c=0
    for h in hab:
        if not h: c+=1
        else:
            if c>=25: pa.append(c/100)
            c=0
    t=trans(x,sr); a=norm(' '.join(G[n]['seg'])); b=norm(t)
    # los números se dicen en letras y Whisper los escribe en cifras: se comparan solo las palabras que no son números
    esnum=lambda p: p.isdigit() or p in NUMF or p in {fon(q) for q in ('mil','cien','ciento','millones','millon','medio','veinte','treinta','cuarenta','cincuenta','sesenta','setenta','ochenta','noventa','novecientos','ochocientos','quinientos','seiscientos','trescientas','trescientos','doscientos','veinticuatro','veinticinco','primero','y')}
    a2=[p for p in a if not esnum(p)]; b2=[p for p in b if not esnum(p)]; sm=difflib.SequenceMatcher(None,a2,b2); ok=sum(m.size for m in sm.get_matching_blocks())/max(1,len(a2))
    dif=[(' '.join(a2[i1:i2]),' '.join(b2[j1:j2])) for tag,i1,i2,j1,j2 in sm.get_opcodes() if tag!='equal']
    sd=float(np.std(st)); ps=len(a)/max(.1,len(x)/sr-sum(pa)); estado='BIEN' if ok>=.93 and (final or sd>=3) else 'REVISAR'; mal+=estado!='BIEN'
    print(f"reel {n}: {estado} · coincide {ok*100:.0f} % · tono ±{sd:.1f} st (rango {np.percentile(st,95)-np.percentile(st,5):.1f}) · {ps:.1f} palabras/s · {len(pa)} pausas · {len(x)/sr:.1f} s")
    for g1,g2 in dif[:8]: print(f"     guion «{g1}» → se oye «{g2}»")
sys.exit(1 if mal else 0)
