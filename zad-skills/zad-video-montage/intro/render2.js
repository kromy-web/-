// Usage: node render.js <page.html> <outDir> <fps> <t0> <t1> [step]   -> writes outDir/f00000.jpg ...
// or     node render.js <page.html> <outDir> stills <t,t,t...>
const {spawn}=require('child_process');const fs=require('fs');const path=require('path');const os=require('os');
const CHROME='C:/Program Files/Google/Chrome/Application/chrome.exe';
const [,,page,out,mode,...rest]=process.argv;
fs.mkdirSync(out,{recursive:true});
const port=9300+Math.floor(Math.random()*500);
const prof=fs.mkdtempSync(path.join(os.tmpdir(),'zadr-'));
const ch=spawn(CHROME,['--headless=new',`--remote-debugging-port=${port}`,'--hide-scrollbars','--disable-gpu-vsync','--force-color-profile=srgb',`--user-data-dir=${prof}`,'--window-size=1080,1920','about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
 let list;for(let k=0;k<40;k++){try{list=await (await fetch(`http://127.0.0.1:${port}/json`)).json();if(list.find(x=>x.type==='page'))break}catch(e){}await sleep(250)}
 const ws=new WebSocket(list.find(x=>x.type==='page').webSocketDebuggerUrl);
 let id=0;const pend=new Map();const waiters=[];
 ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id&&pend.has(d.id)){pend.get(d.id)(d);pend.delete(d.id)}else if(d.method){waiters.forEach(w=>w(d))}};
 await new Promise(r=>ws.onopen=r);
 const send=(method,params={})=>new Promise(r=>{const i=++id;pend.set(i,r);ws.send(JSON.stringify({id:i,method,params}))});
 await send('Page.enable');
 await send('Emulation.setDeviceMetricsOverride',{width:1080,height:1920,deviceScaleFactor:+(process.env.DSF||1),mobile:false});
 const loaded=new Promise(r=>waiters.push(d=>{if(d.method==='Page.loadEventFired')r()}));
 await send('Page.navigate',{url:'file:///'+path.resolve(page).replace(/\\/g,'/')});
 await loaded;
 await send('Runtime.evaluate',{expression:'document.fonts.ready.then(()=>1)',awaitPromise:true});
 await sleep(300);
 const shot=async(t,file)=>{
  const r=await send('Runtime.evaluate',{expression:`render(${t});1`});
  if(r.result&&r.result.exceptionDetails){console.error('JS error',JSON.stringify(r.result.exceptionDetails).slice(0,400));}
  const s=await send('Page.captureScreenshot',{format:'jpeg',quality:+(process.env.JQ||92),clip:{x:0,y:0,width:1080,height:1920,scale:1}});
  fs.writeFileSync(file,Buffer.from(s.result.data,'base64'));
 };
 if(mode==='stills'){const ts=rest[0].split(',').map(Number);for(const t of ts)await shot(t,path.join(out,`t_${t.toFixed(2)}.jpg`));}
 else{const fps=+mode,t0=+rest[0],t1=+rest[1];const n0=Math.round(t0*fps),n1=Math.round(t1*fps);
  for(let f=n0;f<n1;f++){const fn=path.join(out,'f'+String(f).padStart(5,'0')+'.jpg');if(fs.existsSync(fn)&&fs.statSync(fn).size>1000)continue;await shot(f/fps,path.join(out,'f'+String(f).padStart(5,'0')+'.jpg'));if(f%60==0)console.log('frame',f);}}
 ws.close();ch.kill();
 try{fs.rmSync(prof,{recursive:true,force:true})}catch(e){}
 process.exit(0);
})().catch(e=>{console.error(e);ch.kill();process.exit(1)});
