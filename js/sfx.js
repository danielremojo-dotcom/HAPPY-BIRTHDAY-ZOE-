(()=>{
 const AC=window.AudioContext||window.webkitAudioContext;
 let ctx=null,master=null,last={};
 const cooldown={envelope:180,book:180,page:100,flip:110,lantern:90,photo:140,wish:1500,tap:70,turn:350,cover:600};
 const init=()=>{
   if(!AC)return null;
   if(!ctx){
     ctx=new AC();
     master=ctx.createGain();
     master.gain.value=1.25;
     const lim=ctx.createDynamicsCompressor();lim.threshold.value=-16;lim.knee.value=12;lim.ratio.value=5;lim.attack.value=.002;lim.release.value=.2;
     master.connect(lim);lim.connect(ctx.destination);
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{});
   return ctx;
 };
 const tone=(freq,start,duration,peak,type='sine',detune=0)=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.type=type;osc.frequency.setValueAtTime(freq,start);osc.detune.value=detune;
   gain.gain.setValueAtTime(.0001,start);
   gain.gain.exponentialRampToValueAtTime(Math.max(.0002,peak),start+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
   osc.connect(gain);gain.connect(master);osc.start(start);osc.stop(start+duration+.02);
 };
 const noise=(start,duration,peak,frequency)=>{
   const length=Math.max(1,Math.floor(ctx.sampleRate*duration));
   const buffer=ctx.createBuffer(1,length,ctx.sampleRate),data=buffer.getChannelData(0);
   for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*(1-i/length);
   const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
   source.buffer=buffer;filter.type='bandpass';filter.frequency.value=frequency;filter.Q.value=.8;
   gain.gain.setValueAtTime(peak,start);gain.gain.exponentialRampToValueAtTime(.0001,start+duration);
   source.connect(filter);filter.connect(gain);gain.connect(master);source.start(start);source.stop(start+duration);
 };
 const swish=(start,duration,peak,f0,f1)=>{
   const length=Math.max(1,Math.floor(ctx.sampleRate*duration));
   const buffer=ctx.createBuffer(1,length,ctx.sampleRate),data=buffer.getChannelData(0);
   for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/length);
   const source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
   source.buffer=buffer;filter.type='bandpass';filter.Q.value=.9;filter.frequency.setValueAtTime(f0,start);filter.frequency.exponentialRampToValueAtTime(f1,start+duration);
   gain.gain.value=peak;source.connect(filter);filter.connect(gain);gain.connect(master);source.start(start);source.stop(start+duration);
 };
 const patterns={
   envelope:t=>{noise(t,.13,.19,1250);tone(620,t+.025,.19,.065,'sine');tone(880,t+.09,.18,.05)},
   book:t=>{noise(t,.16,.14,520);tone(392,t+.04,.22,.06);tone(587.33,t+.1,.2,.05)},
   page:t=>{noise(t,.095,.13,1900);tone(740,t+.025,.11,.04)},
   flip:t=>{tone(523.25,t,.12,.05);tone(783.99,t+.045,.15,.045)},
   lantern:t=>{tone(880,t,.25,.065);tone(1174.66,t+.055,.32,.055);tone(1567.98,t+.11,.38,.04)},
   wish:t=>{noise(t,.9,.11,700);[523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((f,i)=>tone(f,t+.12+i*.12,.9,.05));tone(2093,t+1,1.3,.03)},
   turn:t=>{swish(t,.42,.22,600,3400);swish(t+.14,.3,.09,2800,1200);noise(t+.4,.07,.1,380)},
   cover:t=>{swish(t,.6,.22,260,1500);tone(98,t+.38,.3,.14);noise(t+.36,.1,.14,300);tone(659.25,t+.52,.5,.035);tone(987.77,t+.6,.6,.03)},
   tap:t=>{tone(660,t,.07,.1,'triangle');noise(t,.03,.09,3200)},
   photo:t=>{noise(t,.075,.15,2400);tone(1046.5,t+.025,.18,.05);tone(1318.5,t+.08,.2,.04)}
 };
 const play=name=>{
   if(!patterns[name])return;
   const now=performance.now();
   if(now-(last[name]||0)<(cooldown[name]||100))return;
   last[name]=now;
   if(!init())return;
   try{patterns[name](ctx.currentTime+.008)}catch(e){}
 };
 document.addEventListener('pointerdown',init,{once:true,capture:true,passive:true});
 document.addEventListener('keydown',init,{once:true,capture:true});
 window.sfx={play,init};
})();