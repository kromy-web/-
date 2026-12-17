import sys, subprocess, numpy as np
from scipy.signal import correlate
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32)
a=load(sys.argv[1]); b=load(sys.argv[2])  # a=new, b=old
seg=b[16000*1:16000*6]
c=correlate(a,seg,mode='valid',method='fft')
k=int(np.argmax(c)); off=k/16000-1.0
nrm=np.sqrt((seg**2).sum()*(a[k:k+len(seg)]**2).sum())
print("old t=0 is at new t=%.4f  corr=%.3f"%(off,c[k]/nrm))
