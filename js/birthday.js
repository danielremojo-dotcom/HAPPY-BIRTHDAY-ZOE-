(()=>{const sec=$('#wish'),cake=$('#cake'),btn=$('#wishBtn'),g=$('#greet');let out=false,live=[];const rnd=(a,b)=>a+Math.random()*(b-a);

 /* ---- the section only animates while it is on screen, and the cake "builds" the first time you arrive ---- */
 new IntersectionObserver(es=>es.forEach(e=>{sec.classList.toggle('live',e.isIntersecting);if(e.isIntersecting)sec.classList.add('in')}),{threshold:.12}).observe(sec);

 /* ================= BALLOON BOUQUET ================= */
 const B=$('#balloons'),msg=$('#balloonMsg');
 const POS=[{x:46,y:132,r:-14,c:['#c9a0ff','#7a45d4']},{x:104,y:74,r:-6,c:['#ffe066','#d9a21c']},{x:158,y:44,r:0,c:['#ff9ec0','#d94f7a']},{x:212,y:76,r:6,c:['#8fd3ff','#3d82d6']},{x:262,y:134,r:14,c:['#fff1d6','#d9b98a']}];
 const AX=150,AY=246;
 let str='<svg class="bstr" viewBox="0 0 300 270" aria-hidden="true">';
 POS.forEach(p=>{const kx=p.x,ky=p.y+45;str+=`<path d="M${kx} ${ky}Q${(kx+AX)/2+(kx<AX?-10:10)} ${(ky+AY)/2+16} ${AX} ${AY}" fill="none" stroke="#e8d5ff" stroke-opacity=".7" stroke-width="1.1"/>`});
 str+=`<path d="M${AX} ${AY}C${AX-26} ${AY-18} ${AX-38} ${AY+6} ${AX-18} ${AY+10}C${AX-8} ${AY+12} ${AX-2} ${AY+4} ${AX} ${AY}M${AX} ${AY}C${AX+26} ${AY-18} ${AX+38} ${AY+6} ${AX+18} ${AY+10}C${AX+8} ${AY+12} ${AX+2} ${AY+4} ${AX} ${AY}" fill="#f5cf4d" stroke="#a97b1e" stroke-width=".8"/><circle cx="${AX}" cy="${AY}" r="4.5" fill="#fff0a8" stroke="#a97b1e" stroke-width=".8"/><path d="M${AX-2} ${AY+4}L${AX-12} ${AY+22}M${AX+2} ${AY+4}L${AX+12} ${AY+22}" stroke="#f5cf4d" stroke-width="3" stroke-linecap="round"/></svg>`;
 B.innerHTML=str;
 const balSVG=(i,c)=>`<svg viewBox="0 0 100 125" aria-hidden="true"><defs><radialGradient id="bg${i}" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".3" stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></radialGradient></defs><path d="M50 2C78 2 96 24 96 52C96 84 72 106 52 113L48 113C28 106 4 84 4 52C4 24 22 2 50 2Z" fill="url(#bg${i})"/><path d="M50 111L42 124H58Z" fill="${c[1]}"/><ellipse cx="31" cy="34" rx="9" ry="15" transform="rotate(-25 31 34)" fill="#fff" opacity=".55"/><ellipse cx="24" cy="60" rx="3" ry="5.5" fill="#fff" opacity=".3"/><path d="M84 40C90 56 86 74 74 90" stroke="#fff" stroke-opacity=".18" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
 const shreds=(x,y,col)=>{for(let k=0;k<16;k++){const d=el('i','shred');d.style.cssText=`left:${x}px;top:${y}px;background:${col}`;document.body.append(d);const a=rnd(0,6.28),s=rnd(40,120);d.animate([{transform:'translate(0,0) rotate(0) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*s}px,${Math.sin(a)*s+rnd(30,80)}px) rotate(${rnd(-300,300)}deg) scale(.6)`,opacity:0}],{duration:rnd(700,1300),easing:'cubic-bezier(.2,.7,.3,1)'}).onfinish=()=>d.remove()}};
 BALLOON_WISHES.forEach((w,i)=>{const p=POS[i%POS.length],b=el('button','bln');
  b.style.cssText=`--l:${((p.x-35)/300*100).toFixed(2)}%;--t:${((p.y-44)/270*100).toFixed(2)}%;--r:${p.r};--sw:${(3.4+i*.55).toFixed(2)}s;--d:-${(i*.9).toFixed(1)}s`;
  b.setAttribute('aria-label','Balloon '+(i+1));b.innerHTML=balSVG(i,p.c);
  b.onclick=()=>{if(b.classList.contains('pop'))return;const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.42;
   try{sparkle.burst(cx,cy,34,1,1)}catch(e){}shreds(cx,cy,p.c[0]);
   b.classList.remove('back');b.classList.add('pop');msg.textContent=w;msg.classList.remove('bm-in');void msg.offsetWidth;msg.classList.add('bm-in');
   if(window.sfx)try{sfx.play('tap')}catch(e){}
   setTimeout(()=>{b.classList.remove('pop');b.classList.add('back')},4200)};
  B.append(b)});

 /* ================= SKY LANTERNS (appear mid-screen, then float up) ================= */
 if(!$('#lgrad')){const d=document.createElement('div');d.innerHTML='<svg id="lgradwrap" width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="lgrad" cx=".5" cy=".88" r=".95"><stop offset="0" stop-color="#fffbe6"/><stop offset=".32" stop-color="#ffd36b"/><stop offset=".72" stop-color="#ff9f3d"/><stop offset="1" stop-color="#d9622b"/></radialGradient></defs></svg>';document.body.append(d.firstChild)}
 const LSVG='<svg viewBox="0 0 80 104" aria-hidden="true"><path d="M22 10C9 30 4 60 12 84H68C76 60 71 30 58 10Z" fill="url(#lgrad)"/><path d="M40 9V84M31 10C23 34 22 60 26 84M49 10C57 34 58 60 54 84" stroke="#b3601f" stroke-opacity=".3" fill="none"/><ellipse cx="40" cy="9" rx="19" ry="4.5" fill="#7a4a1c"/><ellipse cx="40" cy="9" rx="15" ry="2.6" fill="#ffd36b" opacity=".55"/><ellipse cx="40" cy="85" rx="28" ry="5" fill="#a8631f"/><ellipse cx="40" cy="85" rx="22" ry="3" fill="#ffefb0"/><path class="ln-f" d="M40 68C33 77 35 84 40 87C45 84 47 77 40 68Z" fill="#fff6c8"/></svg>';
 const clamp=v=>Math.max(0,Math.min(1,v));
 const lan=(x,y,w,dur,delay,o,rise,amp)=>{
  const e=el('div','ln');e.style.cssText=`width:${w}px;height:${w*1.3}px;left:${x-w/2}px;top:${y-w*.65}px`;e.innerHTML='<i class="ln-g"></i>'+LSVG;document.body.append(e);live.push(e);
  const dx=rnd(-70,90),ph=rnd(0,6.28),N=18,K=[];
  for(let k=0;k<=N;k++){const p=k/N,ap=clamp(p/.12),ease=1-Math.pow(1-ap,3),lift=Math.max(0,(p-.16)/.84),sw=Math.min(1,lift*3),
   yy=-rise*Math.pow(lift,1.5)+Math.sin(p*20+ph)*2.2*(1-sw),xx=dx*lift+Math.sin(p*6.5+ph)*amp*sw,rot=Math.cos(p*6.5+ph)*4*sw,
   sc=(.3+.7*ease)*(1-.5*Math.max(0,(p-.3)/.7)),op=o*ease*(p>.85?(1-p)/.15:1);
   K.push({offset:p,opacity:op,transform:`translate(${xx}px,${yy}px) rotate(${rot}deg) scale(${sc})`})}
  e.animate(K,{duration:dur,delay,fill:'both',easing:'linear'}).onfinish=()=>{e.remove();live=live.filter(v=>v!==e)};
  /* the moment it "lights up": a soft ring of light */
  setTimeout(()=>{if(!e.isConnected)return;const r=el('div','ln-ring');r.style.cssText=`left:${x}px;top:${y}px;width:${w*3.2}px;height:${w*3.2}px;margin:${-w*1.6}px 0 0 ${-w*1.6}px`;document.body.append(r);live.push(r);
   r.animate([{opacity:0,transform:'scale(.2)'},{opacity:.9,offset:.3},{opacity:0,transform:'scale(1.25)'}],{duration:1600,easing:'ease-out'}).onfinish=()=>{r.remove();live=live.filter(v=>v!==r)}},delay);
  return e};

 const launch=()=>{if(reduced)return;live.splice(0).forEach(e=>e.remove());
  const W=innerWidth,H=innerHeight,cx=W/2,cy=H*.5,U=W>=2200?Math.max(1,Math.min(2.4,W/1700,H/900)):1;
  /* dim the room so the lanterns glow */
  const veil=el('div','ln-veil');document.body.append(veil);live.push(veil);
  document.body.classList.add('show');window.ambHeld=true;veil.animate([{opacity:0},{opacity:1,offset:.08},{opacity:1,offset:.86},{opacity:0}],{duration:17000,easing:'ease-in-out'}).onfinish=()=>{veil.remove();document.body.classList.remove('show');window.ambHeld=false};
  /* hero lantern: ignites right in the middle of the screen */
  const bloom=el('div','ln-bloom');bloom.style.cssText=`left:${cx}px;top:${cy}px`;document.body.append(bloom);live.push(bloom);
  bloom.animate([{opacity:0,transform:'translate(-50%,-50%) scale(.3)'},{opacity:1,offset:.25},{opacity:0,transform:'translate(-50%,-60%) scale(1.6)'}],{duration:7000,easing:'ease-out'}).onfinish=()=>bloom.remove();
  const hw=Math.min(128*U,W*.32),hero=lan(cx,cy,hw,15500,500,1,cy+hw+120,18);hero.classList.add('hero');
  let n=0;const iv=setInterval(()=>{if(!hero.isConnected||++n>55){clearInterval(iv);return}const q=hero.getBoundingClientRect();if(q.bottom>0&&q.top<H)try{sparkle.burst(q.left+q.width/2,q.bottom-8,2,.35)}catch(e){}},280);
  /* the rest light up one by one around it, then drift upward */
  const lite=document.documentElement.classList.contains('lite'),T=[[2,20,30,19000,.55,10],[3,34,48,16000,.85,20],[3,54,72,13500,1,30]],spec=[];T.forEach(t=>{for(let j=0;j<(lite?Math.ceil(t[0]/2):t[0])*(W>=900&&W/H>=1.25?2:1);j++)spec.push(t)});
  spec.sort(()=>Math.random()-.5);const xs=spec.map((_,i)=>i).sort(()=>Math.random()-.5);
  spec.forEach((t,i)=>{const w=rnd(t[1],t[2])*U;let x=((xs[i]+rnd(.1,.9))/spec.length)*W,y=H*rnd(.3,.84);
   if(Math.abs(x-cx)<hw*1.1&&Math.abs(y-cy)<hw*1.2)x+=(x<cx?-1:1)*(hw*1.3);x=Math.max(w,Math.min(W-w,x));
   lan(x,y,w,t[3]+rnd(-1200,1200),1800+i*600+rnd(0,500),t[4],y+w*2+200,t[5])});
  if(window.sfx){setTimeout(()=>sfx.play('lantern'),900);setTimeout(()=>sfx.play('lantern'),4200)}};

 const go=()=>{out=!out;cake.classList.toggle('off',out);g.classList.toggle('show',out);btn.textContent=out?'Make Another Wish':'Make a Wish';
  if(out){const r=cake.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height*.2;sparkle.burst(x,y,70,1.2,1);setTimeout(()=>sparkle.burst(x-90,y-30,36),300);setTimeout(()=>sparkle.burst(x+90,y-50,36),600);fireworks(2400);
   /* let the button/cake react first, then start the heavy lantern show on a later frame */
   if(window.sfx)sfx.play('wish');setTimeout(launch,160)}};
 btn.onclick=go;$('#flameHit').onclick=$('#flame').onclick=()=>{if(!out)go()};

 $('#micBtn').onclick=async()=>{if(out)return;const mb=$('#micBtn');try{const s=await navigator.mediaDevices.getUserMedia({audio:true}),ac=new AudioContext(),an=ac.createAnalyser();an.fftSize=512;ac.createMediaStreamSource(s).connect(an);const d=new Uint8Array(an.fftSize);mb.textContent='Blow on your mic…';
  const stop=()=>{s.getTracks().forEach(t=>t.stop());ac.close();mb.textContent='Blow it out 🎤'};
  (function tick(){an.getByteTimeDomainData(d);let m=0;d.forEach(v=>m=Math.max(m,Math.abs(v-128)));if(m>70){stop();go()}else if(!out)requestAnimationFrame(tick);else stop()})()}catch(e){mb.textContent='Mic blocked — tap the flame'}}
})();
