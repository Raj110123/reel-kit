import sys
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter,sosfilt
sr=44100;D=float(sys.argv[1]);o=np.zeros(int(sr*D));R=np.random.default_rng(3)
def add(t,x,v):
    i=int(t*sr);x=x[:len(o)-i];o[i:i+len(x)]+=v*x
T=lambda d:np.arange(int(sr*d))/sr
def filt(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=sr,output='sos'),x)
def key():
    t=T(.035);return filt(R.normal(size=len(t)),1200+R.uniform(0,900),6000)*np.exp(-t*170)
def pop(f=520):
    t=T(.12);return np.sin(2*np.pi*(f*t+f*.9*(1-np.exp(-t*30))/30))*np.exp(-t*34)*np.minimum(1,t*600)
def ding():
    t=T(.7);return sum(a*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,a,k in[(880,.6,7),(1320,.5,8),(1760,.2,12)])*np.minimum(1,t*400)
def whoosh(d):
    t=T(d);n=R.normal(size=len(t));e=np.sin(np.pi*t/d)**2;return (filt(n,300,1400)*(1-t/d)+filt(n,1200,5000)*(t/d))*e
def hit():
    t=T(1.1);return np.sin(2*np.pi*(46*t+70*(1-np.exp(-t*18))/18))*np.exp(-t*4.2)+.25*filt(R.normal(size=len(t)),80,900)*np.exp(-t*22)
# EXAMPLE: add(second, sound, loudness). Sounds: key() pop(pitch) ding() whoosh(length) hit()
for i in range(3):add(.5+i*.35,pop(440+i*70),.35)
add(2.9,whoosh(.35),.45);add(3.05,hit(),.5);add(3.9,ding(),.45)
o*=.8/np.abs(o).max();o=np.tanh(o*1.3)/1.1
wavfile.write('sfx.wav',sr,(np.repeat(o[:,None],2,1)*32767*.95).astype('int16'))
