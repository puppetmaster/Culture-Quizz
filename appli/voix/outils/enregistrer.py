# Enregistre les textes de textes.json : plusieurs prises si besoin, réécoutées par un logiciel de transcription, la mieux comprise est gardée.
# Usage : python enregistrer.py 0 4  (part 0 sur 4 ; lancer une part par cœur). Reprend là où il s'est arrêté.
import sys,sherpa_onnx as s_,prononce
import onnxruntime as o,numpy as np,re,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper as E
E.set_library(espeakng_loader.get_library_path());E.set_data_path(espeakng_loader.get_data_path())
from phonemizer.backend import EspeakBackend
import logging;lg=logging.getLogger('x');lg.setLevel(50)
B=EspeakBackend('fr-fr',preserve_punctuation=True,with_stress=True,language_switch='remove-flags',logger=lg)
d='dl/kokoro-multi-lang-v1_0/';TK={}
for l in open(d+'tokens.txt',encoding='utf8'):
    a,b=l.rstrip('\n').rsplit(' ',1);TK[a or ' ']=int(b)
V=np.fromfile(d+'voices.bin','f').reshape(-1,510,1,256)[30]
def sess(n=1):
    p=o.SessionOptions();p.intra_op_num_threads=n;return o.InferenceSession(d+'model.onnx',p)
def phon(t):return re.sub(r'\s+',' ',B.phonemize([t])[0]).replace('-','').strip()
def syn(s,ph,mini=0,speed=1.):
    k=[TK[c] for c in ph if c in TK];i=min(509,max(len(k),mini))
    N=[x.name for x in s.get_inputs()]
    return s.run(None,{N[0]:np.array([[0,*k,0]],'int64'),N[1]:V[i],N[2]:np.array([speed],'f')})[0].reshape(-1)
def trim(x,sr):
    e=np.array([np.sqrt(np.mean(x[i:i+240]**2)) for i in range(0,len(x),240)]);w=np.where(e>.006)[0]
    return x[max(0,w[0]*240-480):(w[-1]+1)*240+960] if len(w) else x
def hear(r,x,sr):
    st=r.create_stream();st.accept_waveform(sr,np.concatenate([np.zeros(sr//4,'f'),x,np.zeros(sr//4,'f')]));r.decode_stream(st);return st.result.text.strip()
MODELE='dl/sherpa-onnx-nemo-parakeet-tdt-0.6b-v3-int8/'
def asr(n=1):return s_.OfflineRecognizer.from_transducer(encoder=MODELE+'encoder.int8.onnx',decoder=MODELE+'decoder.int8.onnx',joiner=MODELE+'joiner.int8.onnx',tokens=MODELE+'tokens.txt',model_type='nemo_transducer',num_threads=n)
import json,re,os,unicodedata,difflib,hashlib,time,numpy as np,soundfile as sf
w,N=int(sys.argv[1]),int(sys.argv[2]);s=sess(1);r=asr(1);K=list(json.load(open('textes.json')).items());SR=24000
fl=lambda x:re.sub('[^a-z0-9]+','',''.join(c for c in unicodedata.normalize('NFD',x.lower().replace('œ','oe')) if not unicodedata.combining(c)))
from num2words import num2words
CH={str(i):num2words(i,lang='fr') for i in range(0,3001)}
sons=lambda t:re.sub(r'[ˈˌ\s.,!?…:;ː]','',phon(re.sub(r'\d+',lambda m:CH.get(m[0],m[0]),prononce.dire(t)))).replace('ə','').replace('ɑ','a')
rt=lambda p,q:difflib.SequenceMatcher(None,p,q,autojunk=False).ratio()
def note(cle,dit,h):
    # Compare ce qui est entendu à l'écrit, puis aux sons attendus (« Meaux » entendu « Mot » est bon)
    if not re.search('[A-Za-zÀ-ÿ0-9]',h):return 0
    nb=lambda t:fl(re.sub(r'\b\d+\b',lambda m:CH.get(m[0],m[0]),t))
    return max([rt(p,q) for p in(fl(cle),fl(dit),nb(dit)) for q in(fl(h),nb(h))]+[rt(sons(dit),sons(h))])
def coupe(y):
    e=np.array([np.sqrt(np.mean(y[i:i+240]**2)) for i in range(0,len(y)-240,240)]);on=np.where(e>.02)[0][0];i=on+80;b=None
    while i<min(len(e),on+220):
        if e[i]<.012:
            j=i
            while j<len(e) and e[j]<.012:j+=1
            if j-i>=8 and j<len(e)-15 and (b is None or j-i>b[0]*1.3):b=(j-i,j)
            i=j
        i+=1
    return y[max(0,b[1]*240-1200):] if b else None
def fin(t):
    t=prononce.dire(t);return t if t[-1] in '.!?…' else (t[:-1] if t[-1] in ',:;' else t)+'.'
def prises(d):
    f=fin(d);n=len(d)
    if n<=26:
        yield 'direct',lambda:syn(s,phon(f),0,.95)
        yield 'elan',lambda:coupe(syn(s,phon('Voici la bonne réponse. '+f),0,.97))
        yield 'excl',lambda:syn(s,phon(f[:-1]+' !'),0,1.)
        yield 'elan2',lambda:coupe(syn(s,phon('Et maintenant, voici la suite. '+f),0,.95))
        yield 'lent',lambda:syn(s,phon(f),0,.88)
        yield 'phrase',lambda:coupe(syn(s,phon('La réponse, la voici. '+f),0,.95))
        yield 'vif',lambda:syn(s,phon(f),0,1.05)
    else:
        yield 'direct',lambda:syn(s,phon(f),0,.95)
        yield 'lent',lambda:syn(s,phon(f),0,.88)
        yield 'vif',lambda:syn(s,phon(f),0,1.02)
for i,(k,d) in enumerate(K):
    if i%N!=w:continue
    h=hashlib.md5(k.encode()).hexdigest()[:12];p=f'clips/{h}.json'
    if os.path.exists(p):continue
    b=None;seuil=.95 if len(d)<=26 else .86
    try:
        for m,f in prises(d):
            y=f()
            if y is None or len(y)<2400:continue
            y=trim(y,SR);t=hear(r,y,SR);q=note(k,d,t)
            if b is None or q>b[0]+.02:b=(q,m,t,y)
            if q>=seuil:break
        sf.write(f'clips/{h}.flac',b[3],SR);json.dump(dict(k=k,d=d,q=round(b[0],3),m=b[1],t=b[2],s=round(len(b[3])/SR,2)),open(p,'w'),ensure_ascii=False)
    except Exception as x:print('ERR',k,repr(x)[:200],flush=True)
print('FIN',w,flush=True)
