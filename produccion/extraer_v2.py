# Extrae audio + alineación exacta (ElevenLabs with-timestamps) de los resultados guardados.
import json,base64,glob,os,re,subprocess
os.makedirs('audio',exist_ok=True)
G=json.load(open('guiones.json')); out=json.load(open('alineacion.json')) if os.path.exists('alineacion.json') else {}
# Los resultados grandes quedan en /tmp/claude-tool-results/ o, según el entorno, en ~/.claude/projects/<proyecto>/<sesión>/tool-results/
RUTAS=['/tmp/claude-tool-results/*/*get_data_table_rows*',os.path.expanduser('~/.claude/projects/*/*/tool-results/*get_data_table_rows*')]
for f in sorted(x for r in RUTAS for x in glob.glob(r)):
    try: d=json.loads(open(f).read())
    except Exception: continue
    for r in d.get('rows',[]):
        m=re.match(r'reel(\d+)_v(\d+)$',r.get('nombre',''))
        if not m or int(m.group(2))<2: continue
        n=m.group(1); raw=base64.b64decode(r['b64'])
        try: j=json.loads(raw)
        except Exception: print(r['nombre'],'no es JSON'); continue
        p='audio/reel%s.mp3'%n; open(p,'wb').write(base64.b64decode(j['audio_base64']))
        al=j['alignment']; ch=al['characters']; t0=al['character_start_times_seconds']; t1=al['character_end_times_seconds']
        text=''.join(ch)
        # palabras con tiempos exactos
        words=[]; i=0
        for mm in re.finditer(r'\S+',text):
            a,b=mm.start(),mm.end()-1; words.append({'w':mm.group(0),'t0':round(t0[a],3),'t1':round(t1[b],3)})
        # asignar segmento según el guion
        segw=[len(s.split()) for s in G[n]['seg']]
        assert sum(segw)==len(words),(n,sum(segw),len(words))
        k=0; segs=[]
        for si,c in enumerate(segw):
            for q in words[k:k+c]: q['seg']=si
            segs.append({'t0':words[k]['t0'],'t1':words[k+c-1]['t1']}); k+=c
        D=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
        out[n]={'slug':G[n]['slug'],'dur':round(D,3),'segs':segs,'words':words}
        print(n,r['nombre'],'dur %.2f'%D,'palabras',len(words),'segs',[s['t0'] for s in segs])
json.dump(out,open('alineacion.json','w'),ensure_ascii=False)
