(()=>{

 const bg=$('#bg'),cv=el('canvas');cv.id='amb';bg.append(cv);

 const c=cv.getContext('2d'),rnd=(a,b)=>a+Math.random()*(b-a);

 let hf=0,W=0,H=0,dpr=1,stars=[],motes=[],shoot=null,nextShoot=performance.now()+4000,px=0,py=0,tx=0,ty=0,boost=0,last=0,raf=0,low=false,warm=0,fAcc=0,fN=0;


 const mk=f=>{const s=document.createElement('canvas');s.width=s.height=32;f(s.getContext('2d'));return s};
 
 const glow=col=>mk(g=>{const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,`rgba(${col},1)`);r.addColorStop(.28,`rgba(${col},.5)`);r.addColorStop(1,`rgba(${col},0)`);g.fillStyle=r;g.fillRect(0,0,32,32)});
 
 const star=col=>mk(g=>{const r=g.createRadialGradient(16,16,0,16,16,16);r.addColorStop(0,`rgba(${col},.55)`);r.addColorStop(1,`rgba(${col},0)`);g.fillStyle=r;g.fillRect(0,0,32,32);
  
  g.fillStyle=`rgba(${col},1)`;g.beginPath();g.moveTo(16,3);g.quadraticCurveTo(17.2,14.8,29,16);g.quadraticCurveTo(17.2,17.2,16,29);g.quadraticCurveTo(14.8,17.2,3,16);g.quadraticCurveTo(14.8,14.8,16,3);g.fill()});
 
 const heart=col=>mk(g=>{g.fillStyle=`rgba(${col},.9)`;g.beginPath();g.moveTo(16,27);g.bezierCurveTo(2,17,6,6,16,12);g.bezierCurveTo(26,6,30,17,16,27);g.fill()});
 
 const petal=col=>mk(g=>{g.translate(16,16);g.rotate(-.6);g.fillStyle=`rgba(${col},.85)`;g.beginPath();g.ellipse(0,0,13,6.5,0,0,6.28);g.fill()});

 const SP=[[glow('255,222,130'),1],[glow('214,184,255'),1],[glow('255,246,214'),1],[glow('160,196,255'),1],[glow('255,190,110'),1],[petal('255,170,205'),.75],[heart('255,150,190'),.7],[star('255,226,140'),1.05]];

 const MOODS=[
  {up:1, spd:1.5,sw:1,  n:1,  sh:.7,k:[7,0,2]},
  {up:-1,spd:.55,sw:1.5,n:.75,sh:1.2,k:[4,4,2]},
  {up:-1,spd:.75,sw:2,  n:.7, sh:1.3,k:[5,6,5]},
  {up:1, spd:.8, sw:2.2,n:1,  sh:.9,k:[0,0,7]},
  {up:-1,spd:.5, sw:1,  n:.7, sh:1.2,k:[3,1,2]},
  {up:1, spd:.5, sw:1.3,n:.9, sh:.8,k:[7,1,0]},
  {up:1, spd:1.1,sw:1.6,n:1,  sh:.5,k:[7,0,6,2]}
 ];
 
 let target=MOODS[0];const cur={up:1,spd:1.5,sw:1,n:1};

 const pick=a=>a[Math.random()*a.length|0];

 const setMood=i=>{target=MOODS[i]||MOODS[0];for(const m of motes){m.ph=1;m.wait=rnd(0,1.6)}};

 new MutationObserver(()=>setMood(+document.body.dataset.mood||0)).observe(document.body,{attributes:true,attributeFilter:['data-mood']});

 const build=()=>{dpr=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);

  const small=W<600,ns=(small?46:80)>>(low?1:0),nm=(small?18:30)>>(low?1:0);

  stars=Array.from({length:ns},(_,i)=>({x:Math.random()*W,y:Math.random()*H,r:rnd(.5,1.5),d:rnd(.2,1),f:rnd(.6,2.2),p:Math.random()*6.28,big:i%9===0}));

  motes=Array.from({length:nm},(_,i)=>({x:Math.random()*W,y:Math.random()*H,s:rnd(7,18),v:rnd(8,22),a:rnd(12,34),f:rnd(.2,.6),p:Math.random()*6.28,k:pick(target.k),d:rnd(.4,1),ph:0,wait:0,fa:1,vis:i/nm<=target.n?1:0,r:i/nm}))};

 const frame=now=>{

  if((window.ambHeld||window.ambBusy)&&(hf^=1)){raf=requestAnimationFrame(frame);return}
  const dt=Math.min(.05,(now-last)/1000||.016);last=now;const t=now/1000;

  if(++warm>150&&!low){fAcc+=dt;if(++fN===90){if(fAcc/90>.036){low=true;document.documentElement.classList.add('lite');motes.length>>=1;stars.length>>=1}fAcc=0;fN=0}}

  px+=(tx-px)*.04;py+=(ty-py)*.04;boost=Math.max(0,boost-dt*.9);

  const e=1-Math.exp(-dt*1.4);cur.up+=(target.up-cur.up)*e;cur.spd+=(target.spd-cur.spd)*e;cur.sw+=(target.sw-cur.sw)*e;
 
  c.clearRect(0,0,W,H);
 
  for(const s of stars){const a=.25+.75*(.5+.5*Math.sin(t*s.f+s.p)),x=s.x+px*8*s.d,y=s.y+py*8*s.d;

   c.globalAlpha=a*(.4+s.d*.6);c.fillStyle='#fff';c.fillRect(x,y,s.r*1.6,s.r*1.6);

   if(s.big){c.globalAlpha=a*.7;c.fillRect(x-4,y+s.r*.6,9,.8);c.fillRect(x+s.r*.6,y-4,.8,9)}}

  for(const m of motes){

   if(m.ph===1){m.wait-=dt;if(m.wait<=0)m.ph=2}else if(m.ph===2){m.fa-=dt*2.5;if(m.fa<=0){m.fa=0;m.k=pick(target.k);m.ph=3}}else if(m.ph===3){m.fa+=dt*2.5;if(m.fa>=1){m.fa=1;m.ph=0}}

   m.vis+=((m.r<=target.n?1:0)-m.vis)*Math.min(1,dt*2);

   m.y-=m.v*cur.up*cur.spd*(1+boost*4)*dt;if(m.y<-24)m.y=H+24;else if(m.y>H+24)m.y=-24;
 
   if(m.vis<.02)continue;

   const x=m.x+Math.sin(t*m.f+m.p)*m.a*cur.sw+px*20*m.d,a=(.3+.5*(.5+.5*Math.sin(t*m.f*1.7+m.p)))*m.fa*m.vis,sp=SP[m.k],r=m.s*sp[1];
 
   c.globalAlpha=Math.min(1,a+boost*.3*m.vis);c.drawImage(sp[0],x-r,m.y-r,r*2,r*2)}
 
  if(!shoot&&now>nextShoot){shoot={x:rnd(W*.2,W*.9),y:rnd(0,H*.35),l:rnd(110,190),t:0};nextShoot=now+rnd(7000,14000)*target.sh}

  if(shoot){shoot.t+=dt*1.6;const k=shoot.t,x=shoot.x-k*380,y=shoot.y+k*190,g=c.createLinearGradient(x,y,x+shoot.l,y-shoot.l*.5);

   g.addColorStop(0,'rgba(255,240,190,.9)');g.addColorStop(1,'rgba(255,240,190,0)');c.globalAlpha=Math.max(0,1-k);c.strokeStyle=g;c.lineWidth=1.6;c.beginPath();c.moveTo(x,y);c.lineTo(x+shoot.l,y-shoot.l*.5);c.stroke();if(k>1)shoot=null}

  c.globalAlpha=1;raf=requestAnimationFrame(frame)};

 const start=()=>{cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(frame)};

 build();

 if(reduced){motes=[];frame(performance.now());cancelAnimationFrame(raf)}else{

  start();

  document.addEventListener('visibilitychange',()=>document.hidden?cancelAnimationFrame(raf):start());

  addEventListener('pointermove',e=>{tx=e.clientX/W-.5;ty=e.clientY/H-.5},{passive:true});

  window.ambPulse=()=>{boost=1}}

 let rt=0;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(build,200)});

 
})();
