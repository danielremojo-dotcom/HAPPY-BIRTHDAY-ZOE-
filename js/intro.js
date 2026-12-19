(()=>{

const tap=$('#tapStart'),I=$('#intro'),cam=$('#cam'),blk=$('#blk'),AC=window.AudioContext||window.webkitAudioContext;let x,out,wet,go=false;

const setup=()=>{x=new AC();const lim=x.createDynamicsCompressor();lim.threshold.value=-20;lim.knee.value=24;lim.ratio.value=8;lim.attack.value=.003;lim.release.value=.3;lim.connect(x.destination);out=x.createGain();out.gain.value=.45;out.connect(lim);

 const cv=x.createConvolver(),n=x.sampleRate*2.4,b=x.createBuffer(2,n,x.sampleRate);

 for(let c=0;c<2;c++){const d=b.getChannelData(c);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}
 
 cv.buffer=b;const lp=x.createBiquadFilter();lp.type='lowpass';lp.frequency.value=3200;wet=x.createGain();wet.gain.value=.2;wet.connect(cv);cv.connect(lp);lp.connect(out)};

const env=(g,t,a,pk,d)=>{g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(pk,t+a);g.gain.exponentialRampToValueAtTime(.0008,t+a+d)};

const noise=len=>{const b=x.createBuffer(1,x.sampleRate*len,x.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;const s=x.createBufferSource();s.buffer=b;return s};

const click=t=>{[[0,.03,2200,.5],[.07,.05,1400,.4]].forEach(([o,l,f,v])=>{const s=noise(l+.05),bp=x.createBiquadFilter(),g=x.createGain();bp.type='bandpass';bp.frequency.value=f;bp.Q.value=.9;env(g,t+o,.002,v,l);s.connect(bp);bp.connect(g);g.connect(out);s.start(t+o);s.stop(t+o+l+.05)});

 const th=x.createOscillator(),g=x.createGain();th.frequency.setValueAtTime(140,t);th.frequency.exponentialRampToValueAtTime(50,t+.09);env(g,t,.003,.3,.1);th.connect(g);g.connect(out);th.start(t);th.stop(t+.15)};

const bell=(f,t,v=.2,d=2)=>[[1,1],[2.01,.35],[3.98,.12]].forEach(([m,a])=>{const o=x.createOscillator(),g=x.createGain();o.frequency.value=f*m;env(g,t,.004,v*a,d/Math.pow(m,.4));o.connect(g);g.connect(out);g.connect(wet);o.start(t);o.stop(t+d+.1)});

const P=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1568];

const harp=(t,from=0,step=.07)=>P.slice(from).forEach((f,i)=>bell(f,t+i*step,.16,2.4));

const whir=(t,len)=>{const s=noise(len),bp=x.createBiquadFilter(),g=x.createGain(),l=x.createOscillator(),lg=x.createGain();bp.type='bandpass';bp.frequency.value=200;bp.Q.value=.8;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.025,t+.8);g.gain.linearRampToValueAtTime(0,t+len);l.frequency.value=17;lg.gain.value=.01;l.connect(lg);lg.connect(g.gain);s.connect(bp);bp.connect(g);g.connect(out);s.start(t);l.start(t);l.stop(t+len)};

const whoosh=t=>{const s=noise(2.4),bp=x.createBiquadFilter(),g=x.createGain();bp.type='bandpass';bp.Q.value=.8;bp.frequency.setValueAtTime(300,t);bp.frequency.exponentialRampToValueAtTime(5000,t+1.8);env(g,t,.9,.1,1.3);s.connect(bp);bp.connect(g);g.connect(out);g.connect(wet);s.start(t)};

const chord=(t,fs,len)=>fs.forEach(f=>[-5,5].forEach(dt=>{const o=x.createOscillator(),g=x.createGain();o.frequency.value=f;o.detune.value=dt;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.04,t+1.2);g.gain.setValueAtTime(.04,t+len-.2);g.gain.linearRampToValueAtTime(0,t+len+1.4);o.connect(g);g.connect(out);g.connect(wet);o.start(t);o.stop(t+len+1.5)}));

const run=(t,ns,sp,v)=>ns.forEach((f,i)=>bell(f,t+i*sp,v,1.7));

const lull=t=>run(t,[783.99,659.25,783.99,1046.5,987.77,880,783.99],.36,.17);

const song=t=>{const u=.32;

 [[659.25,0],[783.99,1],[1046.5,2],[987.77,4],[783.99,5],[659.25,6],[587.33,8],[698.46,9],[880,10],[783.99,12]].forEach(([f,k])=>bell(f,t+k*u,.15,k===12?2.6:1.5));
 
 [[261.63,0],[329.63,1],[392,2],[196,4],[246.94,5],[293.66,6],[174.61,8],[220,9],[261.63,10],[261.63,12],[329.63,13],[392,14],[523.25,15]].forEach(([f,k])=>bell(f,t+k*u,.06,1.6))};
 
const fl=(ms,dur,n)=>setTimeout(()=>{cam.dataset.n=n;if(!reduced)cam.animate([{opacity:0},{opacity:.9,offset:.15},{opacity:.5,offset:.45},{opacity:0}],{duration:dur})},ms);

/* The title-card chimes follow the REAL animations: each one fires from the browser's own "this animation just
   started" event, so the sound stays locked to the picture even if a frame hitches. (Fixed times can't do that.)
   Output latency is subtracted so the sound reaches the speaker as the picture appears (Bluetooth included). */
const dings=()=>{
 const L=Math.min(.3,x.outputLatency||x.baseLatency||0);
 const ding=(after,f,v,d)=>{if(!x)return;bell(f,Math.max(x.currentTime+.005,x.currentTime+after-L),v,d)};
 const notes=[1046.5,1174.7,1318.5,null,1568,1760,2093,2349.3];                 /* Z O E _ G A L E  ->  C D E _ G A C D */
 I.addEventListener('animationstart',e=>{
  if(!x||x.state==='closed')return;const n=e.animationName,el=e.target;
  if(n==='finTitle'&&el.classList.contains('big18'))ding(.3,1046.5,.14,2);                         /* the 18 appears */
  else if(n==='finLetter'){const i=[...el.parentNode.children].indexOf(el),f=notes[i];if(f)ding(.25,f,i===7?.11:.075,i===7?2.4:1.3)}  /* a soft chime per letter */
  else if(n==='finBtnIn'&&el.id==='enter')ding(.27,1318.5,.12,2.4)                                  /* the button appears */
 })};

const begin=()=>{if(go)return;go=true;tap.classList.add('gone');I.classList.add('go');try{navigator.vibrate&&navigator.vibrate(25)}catch(e){}try{AC&&setup()}catch(e){x=null}
 const t=x?x.currentTime+.1:0,S=(ms,f)=>setTimeout(f,ms);cam.dataset.n='3';
 
 if(x){whir(t,6);[2,3.3,4.6,6.2].forEach(k=>click(t+k));whoosh(t+5.4);song(t+6.3);dings();S(30000,()=>x.close())}
 
 fl(2000,300,'3');fl(3300,300,'2');fl(4600,300,'1');
 
 S(6200,()=>{cam.classList.add('hb');if(!reduced)cam.animate([{opacity:0},{opacity:1,offset:.03},{opacity:1,offset:.3},{opacity:.6,offset:.6},{opacity:0}],{duration:4000,fill:'forwards'});blk.remove()});
 
 S(10000,()=>I.classList.add('reveal'));S(17700,()=>I.classList.add('ready'))};
 
tap.onclick=begin;

})();
