"""Original instrumental loops for ECOS. No third-party recordings or melodies."""
import numpy as np
from pathlib import Path
import tempfile, subprocess
from scipy.io.wavfile import write
SR=44100
rng=np.random.default_rng(1985)
def render(name,bpm,roots,mel,style):
    beat=60/bpm; bars=8; sec=bars*4*beat
    frames=int(sec*SR); a=np.zeros((frames,2))
    def add(signal,start,pan=0):
        i=int(start*SR)%frames
        l=len(signal); gains=np.sqrt([(1-pan)/2,(1+pan)/2])
        ix=(np.arange(l)+i)%frames
        np.add.at(a,ix,signal[:,None]*gains)
    def note(m,d,shape='lead'):
        t=np.arange(int(d*SR))/SR; f=440*2**((m-69)/12); ph=2*np.pi*f*t
        if shape=='bass':
            y=.68*np.sin(ph)+.25*np.sin(ph*2)+.08*np.sin(ph*3); env=np.minimum(t/.009,1)*np.exp(-t*3)
        elif shape=='pad':
            y=.36*np.sin(ph)+.23*np.sin(ph*1.003)+.17*np.sin(ph*2)+.12*np.sin(ph*.997);env=np.minimum(t/.16,1)*np.minimum((d-t)/.18,1)
        else:
            y=.52*np.sin(ph+.16*np.sin(2*np.pi*5*t))+.22*np.sin(ph*2)+.13*np.sin(ph*3)+.09*np.sin(ph*4);env=np.minimum(t/.012,1)*np.exp(-t*2.7)
        env*=np.minimum((d-t)/.025,1)
        return y*env
    for b in range(bars):
        root=roots[b%len(roots)]; minor=(b%4 in (0,3)) if style!=2 else b%4==1
        chord=[root+24,root+24+(3 if minor else 4),root+31,root+36]
        for j,m in enumerate(chord):
            add(.075*note(m,beat*3.94,'pad'),b*4*beat,(-.7+j*.46))
        for k in range(8):
            m=root+[0,0,12,0,7,0,12,7][k]
            add(.22*note(m,beat*.44,'bass'),(b*4+k*.5)*beat,-.08)
        for k in range(4):
            t=np.arange(int(.27*SR))/SR
            kick=np.sin(2*np.pi*(44*t+34*(1-np.exp(-t*24))/24))*np.exp(-t*17)
            add(.34*kick,(b*4+k)*beat)
            if k in (1,3):
                t=np.arange(int(.20*SR))/SR;noise=rng.normal(0,1,len(t))
                sn=(np.diff(noise,prepend=0)*.47+np.sin(2*np.pi*165*t)*.35)*np.exp(-t*18)
                add(.14*sn,(b*4+k)*beat,.1);add(.035*sn,(b*4+k)*beat+.045,-.5)
            for q in (0,.5):
                t=np.arange(int(.065*SR))/SR;noise=rng.normal(0,1,len(t))
                hat=np.diff(noise,prepend=0)*np.exp(-t*55)
                add(.047*hat,(b*4+k+q)*beat,.46)
        for k,v in enumerate(mel[b%len(mel)]):
            if v is not None:
                m=root+24+v
                n=.17*note(m,beat*.42)
                pos=(b*4+k*.5)*beat
                add(n,pos,-.18);add(n*.28,pos+beat*.72,.59)
    a=np.tanh(a*1.9);a=a/np.max(np.abs(a))*.83
    with tempfile.TemporaryDirectory() as tmp:
        path=Path(tmp)/'loop.wav';write(path,SR,(a*32767).astype(np.int16))
        subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(path),'-codec:a','libmp3lame','-b:a','112k','-metadata','title='+name,'-metadata','artist=ECOS - original composition','mus/'+name+'.mp3'],check=True)
render('tv80_neon',124,[45,41,48,43],[[7,12,None,10,7,3,7,None],[12,7,5,None,3,5,7,10],[4,7,12,None,14,12,7,4],[12,None,10,7,5,7,3,None]],0)
render('tv80_noche',108,[47,43,50,45],[[None,7,10,12,None,7,5,3],[7,10,None,7,4,7,12,None],[2,5,9,None,12,9,5,2],[5,7,10,None,12,10,7,None]],1)
render('tv80_fiesta',132,[48,45,41,43],[[4,7,9,7,None,4,0,4],[3,7,10,7,3,None,7,12],[4,5,9,12,9,5,None,4],[7,9,12,14,12,7,4,None]],2)
