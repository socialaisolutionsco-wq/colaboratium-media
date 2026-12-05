# Banda sonora: voz (ElevenLabs) + cama musical suave + efectos en los cortes. Uso: python3 mezcla.py <n>
import json,sys,subprocess,numpy as np
n=sys.argv[1]; info=json.load(open(f'salida/reel{n}/info.json')); AL=json.load(open('alineacion.json'))[n]
sr=44100; D=info['dur']; N=int(D*sr); t=np.arange(N)/sr; rng=np.random.default_rng(int(n))
raw=subprocess.run(['ffmpeg','-v','error','-i',f'audio/reel{n}.mp3','-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout
v=np.frombuffer(raw,dtype=np.float32).copy(); voz=np.zeros(N,np.float32); voz[:min(N,len(v))]=v[:N]; voz*=0.89/max(1e-6,np.abs(voz).max())
def env(t0,a,d): # ataque/decaimiento
    x=t-t0; return np.where(x<0,0,np.minimum(1,x/a))*np.exp(-np.maximum(0,x-a)/d)
def smooth(a,b,w=1.2): return np.clip((t-a)/w,0,1)*np.clip((b-t)/w,0,1)
S=[s['t0'] for s in AL['segs']]; FIN=info['fin']
acordes=[([73.42,110.0,146.83,174.61,220.0,329.63],0,S[2]),([58.27,87.31,116.54,146.83,174.61,293.66],S[2]-.6,S[4]),([65.41,98.0,130.81,155.56,196.0,293.66],S[4]-.6,S[5]),([49.0,98.0,146.83,174.61,233.08,293.66],S[5]-.6,S[6]),([73.42,110.0,146.83,174.61,220.0,349.23],S[6]-.6,D+2)]
L=np.zeros(N); R=np.zeros(N)
for fr,a,b in acordes:
    g=smooth(a,b)
    for k,f in enumerate(fr):
        amp=(0.5 if k<2 else 0.26)/(1+k*0.12); lfo=0.75+0.25*np.sin(2*np.pi*(0.07+0.03*k)*t+k)
        L+=g*amp*lfo*np.sin(2*np.pi*f*1.002*t+k); R+=g*amp*lfo*np.sin(2*np.pi*f*0.998*t+k*1.7)
        if k>=3: L+=g*amp*.18*lfo*np.sin(2*np.pi*f*2*t); R+=g*amp*.18*lfo*np.sin(2*np.pi*f*2.003*t)
pad=np.stack([L,R],1)*0.11
fx=np.zeros(N)
beat=0.6
for tb in np.arange(S[1],FIN,beat):   # pulso grave suave
    x=t-tb; m=(x>=0)&(x<.3); fx[m]+=0.20*np.sin(2*np.pi*(58*x[m]-28*x[m]**2*1.6))*np.exp(-x[m]/.085)
for tb in np.arange(S[2]+beat/2,FIN,beat): # shaker
    i0=int(tb*sr); k=int(.035*sr)
    if i0+k<N: nz=rng.standard_normal(k); nz=nz-np.convolve(nz,np.ones(8)/8,'same'); fx[i0:i0+k]+=0.035*nz*np.exp(-np.arange(k)/(.010*sr))
def whoosh(tc,amp=.11,w=.42):
    i0=int((tc-w*.6)*sr); k=int(w*sr)
    if i0<0 or i0+k>=N: return
    nz=rng.standard_normal(k); nz=np.convolve(nz,np.ones(24)/24,'same'); e=np.sin(np.pi*np.arange(k)/k)**2; fx[i0:i0+k]+=amp*nz*e*3
def boom(tc,amp=.5):
    x=t-tc; m=(x>=0)&(x<1.4); fx[m]+=amp*np.sin(2*np.pi*(46*x[m]-9*x[m]**2))*np.exp(-x[m]/.34); i0=int(tc*sr); k=int(.12*sr)
    if i0+k<N: fx[i0:i0+k]+=amp*.25*rng.standard_normal(k)*np.exp(-np.arange(k)/(.03*sr))
for tm in info['tomas'][1:]: whoosh(tm['t0'])
whoosh(FIN,.16,.7); boom(0.12,.5); boom(S[5]-.05,.38); boom(FIN+.05,.32)
for f,a in ((880.0,.05),(1318.5,.035),(1760.0,.02)):   # campanita del cierre
    x=t-(FIN+.25); m=x>=0; fx[m]+=a*np.sin(2*np.pi*f*x[m])*np.exp(-x[m]/.9)
mus=pad+np.stack([fx,fx],1)
fade=np.clip(t/.25,0,1)*np.clip((D-t)/.9,0,1); mus*=fade[:,None]
vr=np.sqrt(np.mean(voz[np.abs(voz)>.02]**2)); mr=np.sqrt(np.mean(mus**2)); g=(vr*10**(-17/20))/max(mr,1e-6); print('voz rms %.3f musica rms %.3f ganancia %.2f'%(vr,mr,g))
mix=mus*g+np.stack([voz,voz],1)
mix/=max(1.0,np.abs(mix).max()/0.97)
open(f'salida/reel{n}/mix.f32','wb').write(mix.astype(np.float32).tobytes())
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ar',str(sr),'-ac','2','-i',f'salida/reel{n}/mix.f32','-af','loudnorm=I=-15:TP=-1.5:LRA=11','-ar','44100','-c:a','aac','-b:a','192k',f'salida/reel{n}/audio.m4a'],check=True)
print('audio',n,'dur %.2f'%D)
