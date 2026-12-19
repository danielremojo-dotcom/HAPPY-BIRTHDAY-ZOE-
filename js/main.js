window.$=(s,r=document)=>r.querySelector(s);

window.$$=(s,r=document)=>[...r.querySelectorAll(s)];

window.el=(t,c,h)=>{const e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e};

window.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

window.ph=(t,h=30)=>'data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 500"><rect width="400" height="500" fill="hsl(${h},35%,28%)"/><text x="200" y="260" fill="#e8d5a8" font-family="serif" font-size="26" text-anchor="middle">${t}</text></svg>`);

window.flipCard=(cls,front,back)=>{const c=el('div','flip '+cls);c.tabIndex=0;c.setAttribute('role','button');

 c.innerHTML=`<div class="fi"><div class="face front">${front}</div><div class="face back">${back}</div></div>`;
 
 const t=()=>{c.classList.toggle('on');if(window.sfx)sfx.play('flip')};c.onclick=t;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}};return c};
 
window.particles=(cv,count=40)=>{const x=cv.getContext('2d');let P=[],run=false,vis=true,W=0,H=0;const MAX=360;

 /* size is cached and only re-read on resize (reading offsetWidth every frame forced a layout each tick) */
 const sz=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};sz();
 if(window.ResizeObserver)new ResizeObserver(sz).observe(cv);else addEventListener('resize',sz);

 const mk=(a,b)=>({x:a??Math.random()*W,y:b??Math.random()*H,r:Math.random()*2+.5,vx:(Math.random()-.5)*.3,vy:-Math.random()*.4-.1,a:Math.random()*.6+.2,l:1});

 for(let i=0;i<count;i++)P.push(mk());

 const loop=()=>{x.clearRect(0,0,W,H);let burst=false,n=0;

  for(let i=0;i<P.length;i++){const p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.b){p.vy+=.04;p.l-=.012;burst=true}else if(p.y<-5){p.y=H+5;p.x=Math.random()*W}

   if(p.b&&p.l<=0)continue;
   x.fillStyle=`rgba(${p.c||'250,210,90'},${(p.a*p.l).toFixed(3)})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill();P[n++]=p}
  P.length=n;

  if(vis&&(burst||(!reduced&&P.length)))requestAnimationFrame(loop);else run=false};

 const start=()=>{if(!run){run=true;loop()}};start();new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)start()}).observe(cv);

 return{burst(a=W/2,b=H/2,n=80,k=1,col){
   const lite=document.documentElement.classList.contains('lite');if(lite)n=Math.ceil(n*.5);
   /* cap the number of live burst particles so a pile of fireworks can never choke the frame rate */
   const over=P.length+n-MAX;if(over>0){let d=over;P=P.filter(p=>!(p.b&&d-->0))}
   for(let i=0;i<n;i++){const p=mk(a,b),g=Math.random()*6.28,s=Math.random()*4+1;Object.assign(p,{c:col?['250,210,90','200,170,255','255,235,150','170,130,240','255,255,255'][Math.random()*5|0]:0,vx:Math.cos(g)*s*k,vy:Math.sin(g)*s*k-2*k,b:1,a:.9,r:p.r+1});P.push(p)}start()}}};

particles($('#introParticles'),35);
window.revealSite=()=>{const i=$('#intro');if(!i||i.dataset.done)return;i.dataset.done=1;i.classList.add('out');document.body.classList.remove('locked');

 $('#site').hidden=false;$('#nav').hidden=false;$('#pager').hidden=false;initStars();scrollTo(0,0);setTimeout(()=>i.remove(),1300)};
 
const nav=$('#nav');$$('section[data-title]').forEach(s=>{const a=el('a','',s.dataset.title);a.href='#'+s.id;nav.append(a)});

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)$$('a',nav).forEach(a=>{const on=a.hash==='#'+e.target.id;a.classList.toggle('on',on);if(on)nav.scrollTo({left:a.offsetLeft-60,behavior:'smooth'})})}),{threshold:.35});

$$('section[data-title]').forEach(s=>io.observe(s));

$$('.overlay').forEach(o=>o.addEventListener('click',e=>{if(e.target===o||e.target.hasAttribute('data-close'))o.hidden=true}));
addEventListener('keydown',e=>{if(e.key==='Escape')$$('.overlay').forEach(o=>o.hidden=true)});

function initStars(){}

window.sparkle=particles($('#fx'),0);

if(!reduced){let t=0;addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&e.timeStamp-t>110&&!document.body.classList.contains('show')){t=e.timeStamp;sparkle.burst(e.clientX,e.clientY,2,.4)}},{passive:true});

 addEventListener('pointerdown',e=>sparkle.burst(e.clientX,e.clientY,12,.7))}

window.fireworks=(ms=6000)=>{if(reduced)return;const t=setInterval(()=>sparkle.burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.15+Math.random()*.4),42,1.3,1),520);setTimeout(()=>clearInterval(t),ms)};

let kb='';addEventListener('keydown',e=>{kb=(kb+e.key).toLowerCase().slice(-3);if(kb==='zoe')fireworks(5000)});

addEventListener('scroll',()=>{$('#progress').style.width=scrollY/(document.documentElement.scrollHeight-innerHeight||1)*100+'%'},{passive:true});

const ring=$('#ring');let rq=0,rx=0,ry=0,rt=null;addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;rx=e.clientX;ry=e.clientY;rt=e.target;if(rq)return;rq=requestAnimationFrame(()=>{rq=0;ring.style.opacity=1;ring.style.transform=`translate(${rx}px,${ry}px)`;ring.classList.toggle('big',!!(rt.closest&&rt.closest('button,a,.flip,.pol,.env,.yr')))})},{passive:true});

$('#intro').addEventListener('pointermove',e=>{if(reduced)return;const i=$('.intro-inner');i.style.transform=`perspective(700px) rotateY(${(e.clientX/innerWidth-.5)*14}deg) rotateX(${(.5-e.clientY/innerHeight)*10}deg)`});

$$('#site section').forEach((s,i)=>{if(i)s.before(el('div','divider','✦ ❦ ✦'))});

if((navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=3)document.documentElement.classList.add('lite');

addEventListener('error',e=>{const t=e.target;if(!t||t.tagName!=='IMG')return;const src=t.getAttribute('src')||'';if(src.startsWith('data:'))return;

 const m=src.match(/^(.*)\.(jpe?g|png|webp|JPG|JPEG|PNG|WEBP)$/),ex=['jpg','jpeg','png','webp','JPG','JPEG','PNG','WEBP'];let fi=+(t.dataset.fi||0);
 if(m){while(fi<ex.length&&ex[fi]===m[2])fi++;if(fi<ex.length){t.dataset.fi=fi+1;t.src=m[1]+'.'+ex[fi];return}}
 if(!t.dataset.f){t.dataset.f=1;t.src=ph('Add photo here')}},true);

(()=>{let h='';
 for(let i=0;i<14;i++)h+=`<i class="sp" style="left:${(i*37+11)%94}%;top:${(i*53+7)%92}%;--d:${(i*.37%2.6).toFixed(2)}s;--sz:${10+(i%4)*5}px">✦</i>`;
 
 for(let i=0;i<7;i++)h+=`<i class="ht" style="left:${(i*29+8)%90}%;top:${(i*41+18)%80}%;--d:-${i}s;--sz:${14+(i%3)*5}px">♥</i>`;
 
 $('#bg').insertAdjacentHTML('beforeend',h)})();

window.enterSfx=()=>{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;

 const x=new AC(),t=x.currentTime,out=x.createGain(),dl=x.createDelay(),fb=x.createGain();
 
 out.gain.value=.45;dl.delayTime.value=.24;fb.gain.value=.35;dl.connect(fb);fb.connect(dl);out.connect(x.destination);out.connect(dl);dl.connect(x.destination);
 
 [523.25,659.25,783.99,1046.5,1318.5,1567.98].forEach((f,i)=>{const s=t+.25+i*.12;[1,2].forEach((mul,k)=>{const o=x.createOscillator(),g=x.createGain();o.type='sine';o.frequency.value=f*mul;g.gain.setValueAtTime(0,s);g.gain.linearRampToValueAtTime(k?.08:.3,s+.02);g.gain.exponentialRampToValueAtTime(.001,s+1.8);o.connect(g);g.connect(out);o.start(s);o.stop(s+1.9)})});
 
 const n=x.sampleRate*1.4,buf=x.createBuffer(1,n,x.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
 
 const src=x.createBufferSource(),bp=x.createBiquadFilter(),ng=x.createGain();src.buffer=buf;bp.type='bandpass';bp.Q.value=1.5;bp.frequency.setValueAtTime(250,t);bp.frequency.exponentialRampToValueAtTime(6000,t+1.1);
 
 ng.gain.setValueAtTime(0,t);ng.gain.linearRampToValueAtTime(.22,t+.6);ng.gain.linearRampToValueAtTime(0,t+1.4);src.connect(bp);bp.connect(ng);ng.connect(out);src.start(t);setTimeout(()=>x.close(),4500)};
 
function toast(t){const e=el('div','toast',t);document.body.append(e);setTimeout(()=>e.remove(),4400)}

$('#enter').addEventListener('click',()=>{enterSfx();if(window.startMusic)startMusic();

 const f=el('div','flash');document.body.append(f);setTimeout(()=>f.remove(),1400);
 
 const r=$('#enter').getBoundingClientRect();sparkle.burst(r.left+r.width/2,r.top+r.height/2,90,1.4,1);fireworks(2200);
 
 setTimeout(()=>{$('#mBtn').classList.add('hint');setTimeout(()=>$('#mBtn').classList.remove('hint'),6000)},9500);
 
 setTimeout(()=>toast('♪ Music is playing — tap the note to change songs'),10500)});

(()=>{const credits=$('.credits');if(!credits)return;
 const reveal=()=>credits.classList.add('revealed');
 if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){reveal();observer.disconnect()}},{threshold:.18});observer.observe(credits)}
 else reveal();
})();
