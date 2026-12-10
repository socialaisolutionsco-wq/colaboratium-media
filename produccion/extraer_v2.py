# Extrae audio + alineación exacta (ElevenLabs with-timestamps) de los resultados guardados (ver fuentes.py).
# Toma, de cada reel, la fila con la versión más alta (reelNN_v2, _v3, _v4…). Quita las etiquetas entre corchetes ([intrigued], [firm]…)
# que se le mandan a la voz y guarda como palabras las del guion (`seg`), así los subtítulos salen limpios aunque la voz lleve MAYÚSCULAS y puntos suspensivos.
import json,base64,glob,os,re,subprocess,sys
os.makedirs('audio',exist_ok=True)
G=json.load(open('guiones.json')); out=json.load(open('alineacion.json')) if os.path.exists('alineacion.json') else {}
# Uso: python3 extraer_v2.py [n ...]   ·   n=v fuerza una versión (por ejemplo 117=4 toma reel117_v4 aunque exista una _v5)
fija={a.split('=')[0]:int(a.split('=')[1]) for a in sys.argv[1:] if '=' in a}; solo=set(a.split('=')[0] for a in sys.argv[1:])
from fuentes import filas
mejor={}
for r in filas():
    m=re.match(r'reel(\d+)_v(\d+)$',r.get('nombre',''))
    if not m or int(m.group(2))<2 or m.group(1) not in G or (solo and m.group(1) not in solo): continue
    n,v=m.group(1),int(m.group(2))
    if n in fija and v!=fija[n]: continue
    if n not in mejor or v>=mejor[n][0]: mejor[n]=(v,r)
for n,(v,r) in sorted(mejor.items(),key=lambda x:int(x[0])):
    try: j=json.loads(base64.b64decode(r['b64']))
    except Exception: print(r['nombre'],'no es JSON'); continue
    p='audio/reel%s.mp3'%n; open(p,'wb').write(base64.b64decode(j['audio_base64']))
    al=j['alignment']; ch=al['characters']; t0=al['character_start_times_seconds']; t1=al['character_end_times_seconds']
    # sacar las etiquetas [..]
    keep=[]; dentro=False
    for i,c in enumerate(ch):
        if c=='[': dentro=True
        if not dentro: keep.append(i)
        if c==']': dentro=False
    text=''.join(ch[i] for i in keep); words=[]
    for mm in re.finditer(r'\S+',text):
        a,b=keep[mm.start()],keep[mm.end()-1]; words.append({'w':mm.group(0),'t0':round(t0[a],3),'t1':round(t1[b],3)})
    gw=[w for s in G[n]['seg'] for w in s.split()]; segw=[len(s.split()) for s in G[n]['seg']]
    assert len(gw)==len(words),(n,len(gw),len(words))
    for q,w in zip(words,gw): q['w']=w
    k=0; segs=[]
    for si,c in enumerate(segw):
        for q in words[k:k+c]: q['seg']=si
        segs.append({'t0':words[k]['t0'],'t1':words[k+c-1]['t1']}); k+=c
    D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
    out[n]={'slug':G[n]['slug'],'dur':round(D,3),'segs':segs,'words':words}
    print(n,r['nombre'],'dur %.2f'%D,'palabras',len(words),'segs',[s['t0'] for s in segs])
json.dump(out,open('alineacion.json','w'),ensure_ascii=False)
