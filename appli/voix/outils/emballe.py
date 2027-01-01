# Égalise le volume, compresse en Opus et range les sons dans des paquets de 1 Mo environ.
# Les paquets existants ne bougent pas : seuls les sons nouveaux ou refaits vont dans de nouveaux paquets. « tout » en 2e argument : tout refaire.
import json,os,sys,hashlib,subprocess,numpy as np,soundfile as sf
from concurrent.futures import ThreadPoolExecutor
out=sys.argv[1];K=json.load(open('textes.json'));ix=f'{out}/index.json';I={}
flac=lambda k:'clips/'+hashlib.md5(k.encode()).hexdigest()[:12]+'.flac'
def un(k):
    p=flac(k)
    if not os.path.exists(p):return None
    x,_=sf.read(p,dtype='float32');e=np.array([np.sqrt(np.mean(x[i:i+480]**2)) for i in range(0,len(x),480)]);a=e[e>max(e)*.15];x=x*min(.095/np.sqrt(np.mean(a**2)),.95/max(abs(x)))
    n=120;x[:n]*=np.linspace(0,1,n);x[-n:]*=np.linspace(1,0,n)
    r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libopus','-b:a','24k','-application','voip','-frame_duration','40','-map_metadata','-1','-fflags','+bitexact','-f','ogg','-'],input=x.astype('<f4').tobytes(),capture_output=True);return r.stdout
os.makedirs(out,exist_ok=True)
if 'tout' in sys.argv[2:]:[os.remove(f'{out}/{f}') for f in os.listdir(out) if f.endswith(('.bin','.json'))]
elif os.path.exists(ix):
    t=os.path.getmtime(ix);I={k:v for k,v in json.load(open(ix)).items() if k in K and not(os.path.exists(flac(k)) and os.path.getmtime(flac(k))>t)}
n=1+max([int(f[:-4]) for f in os.listdir(out) if f.endswith('.bin')],default=-1);N=[k for k in K if k not in I];b=bytearray();m=0
def ecrit():
    global b,n
    if b:open(f'{out}/{n}.bin','wb').write(b);b=bytearray();n+=1
with ThreadPoolExecutor(4) as ex:
    for k,d in zip(N,ex.map(un,N)):
        if not d:m+=1;continue
        if len(b)+len(d)>1_000_000:ecrit()
        I[k]=[n,len(b),len(d)];b+=d
ecrit();json.dump(I,open(ix,'w'),ensure_ascii=False,separators=(',',':'));print(len(I),'sons, dont',len(N)-m,'nouveaux,',m,'absents,',n,'paquets')
