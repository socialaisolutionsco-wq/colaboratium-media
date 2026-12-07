# Ordena las métricas de @colaboratium que devuelve el flujo de n8n "IG Colaboratium · Métricas".
# Uso: python3 analizar.py <archivo guardado del resultado de get_workflow_execution> [AAAA-MM-DD]
# Deja metricas/<fecha>.json y muestra una tabla: vistas, alcance, segundos vistos, retención y reacciones.
import json,sys,os,subprocess,statistics,datetime
raw=open(sys.argv[1]).read(); fecha=sys.argv[2] if len(sys.argv)>2 else datetime.date.today().isoformat()
d=json.loads(raw)
if isinstance(d,list): d=json.loads(d[0]['text'])
rows=[x['json'] for x in d['data']['resultData']['runData']['Resumen'][0]['data']['main'][0]]
reels=[]
for a in ('../reels/plan.json','../reels/pendientes.json'):
    if os.path.exists(a): reels+=json.load(open(a))['reels']
def dur(p):
    p=os.path.join('..',p)
    if not os.path.exists(p): return None
    try: return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',p],capture_output=True,text=True).stdout)
    except Exception: return None
out=[]
for r in rows:
    if r.get('producto')!='REELS': continue
    t=(r.get('texto') or '')[:60]; m=next((p for p in reels if p['texto'][:60]==t),None)
    D=dur(m['video']) if m else None; aw=(r.get('ig_reels_avg_watch_time') or 0)/1000
    out.append({'n':str(m['n']) if m else None,'fecha':r['fecha'][:16],'link':r.get('link'),'vistas':r.get('views'),'alcance':r.get('reach'),'seg_vistos':round(aw,1),'duracion':round(D,1) if D else None,'retencion':round(100*aw/D) if D else None,'likes':r.get('likes'),'comentarios':r.get('comments'),'compartidos':r.get('shares'),'guardados':r.get('saved'),'gancho':(r.get('texto') or '').split('\n')[0][:90]})
os.makedirs('metricas',exist_ok=True); json.dump(out,open(f'metricas/{fecha}.json','w'),ensure_ascii=False,indent=1)
print(f"{'n':>3} {'fecha':16} {'vistas':>6} {'alc':>6} {'seg':>5} {'ret%':>4} {'L':>3} {'S':>2} {'G':>2}  gancho")
for o in out[:40]: print(f"{o['n'] or '?':>3} {o['fecha']:16} {o['vistas'] or 0:>6} {o['alcance'] or 0:>6} {o['seg_vistos']:>5} {o['retencion'] or '':>4} {o['likes'] or 0:>3} {o['compartidos'] or 0:>2} {o['guardados'] or 0:>2}  {o['gancho'][:70]}")
v=[o['vistas'] or 0 for o in out]
if len(v)>=20: print('\nmediana de vistas: últimos 10 =',statistics.median(v[:10]),'| 10 anteriores =',statistics.median(v[10:20]),'| mejores 5 históricos:',sorted(v,reverse=True)[:5])
