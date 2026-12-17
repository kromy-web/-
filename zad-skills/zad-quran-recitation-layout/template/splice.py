import sys, subprocess, numpy as np
def load(f):
    raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','2','-ar','48000','-f','f32le','-'],capture_output=True).stdout
    return np.frombuffer(raw,dtype=np.float32).reshape(-1,2)
new=load(sys.argv[1]); old=load(sys.argv[2]); out=sys.argv[3]
SR=48000; off=7.8567; start=7.70; xf=int(0.02*SR)
a=new[int(start*SR):int(off*SR)+xf].copy()
b=old[:int(100.0*SR)].copy()
r=np.linspace(0,1,xf)[:,None]
a[-xf:]=a[-xf:]*(1-r)+b[:xf]*r
y=np.concatenate([a,b[xf:]])
fo=int(0.5*SR); y[-fo:]*=np.linspace(1,0,fo)[:,None]**1.5
fi=int(0.05*SR); y[:fi]*=np.linspace(0,1,fi)[:,None]
p=subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar','48000','-ac','2','-i','-','-c:a','pcm_s16le',out],input=y.astype(np.float32).tobytes())
print('dur',len(y)/SR)
