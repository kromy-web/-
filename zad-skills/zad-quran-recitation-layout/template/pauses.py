import sys, subprocess, numpy as np
f=sys.argv[1]
raw=subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
x=np.frombuffer(raw,dtype=np.float32)
w=800
n=len(x)//w
r=np.sqrt((x[:n*w].reshape(n,w)**2).mean(1))+1e-9
db=20*np.log10(r)
v=np.percentile(db,80)
print('voiced80',round(v,1),'p10',round(np.percentile(db,10),1))
thr=v-12
low=db<thr
i=0
while i<n:
    if low[i]:
        j=i
        while j<n and low[j]: j+=1
        if (j-i)*0.05>=0.2: print(f"pause {i*0.05:.2f}-{j*0.05:.2f} ({(j-i)*0.05:.2f}s) min {db[i:j].min():.1f}")
        i=j
    else: i+=1
