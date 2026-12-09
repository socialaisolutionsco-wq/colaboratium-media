# Lee los audios que devuelven los flujos de n8n, de los resultados que quedan guardados en archivos.
# Dos caminos: filas de la tabla "ElevenLabs - Audios" (get_data_table_rows) y, si la tabla está llena o no se quiere usar,
# la salida del nodo "Pasar a texto" de una ejecución (get_workflow_execution con includeData y nodeNames ["Pasar a texto"]).
import json,glob,os
RAICES=['/tmp/claude-tool-results/*/', os.path.expanduser('~/.claude/projects/*/*/tool-results/')]
def _json(f):
    try: d=json.loads(open(f).read())
    except Exception: return None
    if isinstance(d,list) and d and isinstance(d[0],dict) and 'text' in d[0]:
        try: d=json.loads(d[0]['text'])
        except Exception: return None
    return d
def filas():
    """Devuelve [{nombre, b64}] en orden de llegada (lo más nuevo al final)."""
    fs=sorted((x for r in RAICES for pat in ('*get_data_table_rows*','*get_workflow_execution*') for x in glob.glob(r+pat)),key=os.path.getmtime); out=[]
    for f in fs:
        d=_json(f)
        if not isinstance(d,dict): continue
        for r in d.get('rows',[]) or []:
            if r.get('nombre') and r.get('b64'): out.append({'nombre':r['nombre'],'b64':r['b64']})
        try:
            for run in d['data']['resultData']['runData'].get('Pasar a texto',[]):
                for it in run['data']['main'][0]:
                    j=it.get('json',{})
                    if j.get('nombre') and j.get('b64'): out.append({'nombre':j['nombre'],'b64':j['b64']})
        except Exception: pass
    return out
