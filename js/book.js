(()=>{
const bk=$('#book'),sec=$('#fromme');if(!bk||!sec)return;
const N=BOOK.length;let i=-1,busy=false,max=-1;

const laurel=()=>{let s='';[-1,1].forEach(side=>{for(let k=0;k<6;k++){const t=(k+.5)/6,x=70+side*(36-14*Math.sin(Math.PI*t)),y=84-68*t,a=side*(-55+k*18);

 s+=`<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7.5" ry="3" fill="#c9a24b" opacity="${(.55+k*.07).toFixed(2)}" transform="rotate(${a} ${x.toFixed(1)} ${y.toFixed(1)})"/>`}});return s};

const ART=[

 `<svg viewBox="0 0 140 100"><g class="bob"><path d="M48 58C52 74 64 80 70 96M70 52C68 70 71 82 70 96M92 58C88 74 76 80 70 96" fill="none" stroke="#c9a24b" stroke-width="1.4"/><ellipse cx="48" cy="36" rx="17" ry="21" fill="#e98fb5"/><path d="M48 57l-3 5h6z" fill="#e98fb5"/><ellipse cx="41" cy="28" rx="4" ry="7" fill="#fff" opacity=".35"/><ellipse cx="70" cy="30" rx="17" ry="21" fill="#f5cf4d"/><path d="M70 51l-3 5h6z" fill="#f5cf4d"/><ellipse cx="63" cy="22" rx="4" ry="7" fill="#fff" opacity=".4"/><ellipse cx="92" cy="36" rx="17" ry="21" fill="#b48cf0"/><path d="M92 57l-3 5h6z" fill="#b48cf0"/><ellipse cx="85" cy="28" rx="4" ry="7" fill="#fff" opacity=".35"/></g><path class="tw2" d="M16 24l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f5cf4d"/><path class="tw2" style="animation-delay:.7s" d="M124 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff3b0"/></svg>`,

 `<svg viewBox="0 0 100 100"><g class="bob2"><rect x="41" y="46" width="18" height="40" rx="3" fill="#fff0d0"/><path d="M41 56l18-6M41 68l18-6M41 80l18-6" stroke="#e8b92a" stroke-width="3"/><path class="fk" d="M50 14c-10 14-9 24 0 28c10-4 10-14 0-28z" fill="#ffc95a"/><path class="fk" d="M50 26c-4 8-3 12 0 14c4-2 4-8 0-14z" fill="#fff4d0"/></g><circle cx="50" cy="30" r="26" fill="#ffd27a" opacity=".16" class="hb"/><path class="tw2" d="M18 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f5cf4d"/><path class="tw2" style="animation-delay:.9s" d="M82 44l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff3b0"/></svg>`,

 `<svg viewBox="0 0 100 100"><g class="bob3"><g class="spin">${[0,60,120,180,240,300].map(a=>`<ellipse cx="50" cy="28" rx="8" ry="16" fill="${a%120?'#f4b6d2':'#e98fb5'}" transform="rotate(${a} 50 50)"/>`).join('')}</g><circle cx="50" cy="50" r="9" fill="#f5cf4d"/><circle cx="50" cy="50" r="4" fill="#fff3b0"/></g><path class="tw2" d="M12 20l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f5cf4d"/><path class="tw2" style="animation-delay:.5s" d="M88 78l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff3b0"/></svg>`,

 `<svg viewBox="0 0 120 100"><g class="shoot"><path d="M12 82L70 40" stroke="#f5cf4d" stroke-width="2" stroke-linecap="round" stroke-dasharray="3 5" opacity=".7"/><path d="M26 76L72 44" stroke="#fff3b0" stroke-width="1.4" stroke-linecap="round" opacity=".6"/></g><g class="bob"><path d="M80 18l6 13 14 1.6-10.5 9.4 3 14-12.5-7-12.5 7 3-14L60 32.6 74 31z" fill="#f5cf4d" stroke="#b8861f" stroke-width="1"/></g><path class="tw2" d="M18 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff3b0"/><path class="tw2" style="animation-delay:.8s" d="M104 76l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f5cf4d"/><circle class="tw2" style="animation-delay:.4s" cx="40" cy="14" r="2" fill="#fff"/></svg>`,

 `<svg viewBox="0 0 120 100"><g class="hb"><path d="M60 88C10 54 26 10 60 36C94 10 110 54 60 88z" fill="#e98fb5" stroke="#c9638f" stroke-width="1.5"/><ellipse cx="42" cy="34" rx="6" ry="9" fill="#fff" opacity=".4" transform="rotate(-30 42 34)"/></g><path class="bob" d="M16 40c-6-5-4-10 0-7c4-3 6 2 0 7z" fill="#f5cf4d"/><path class="bob2" d="M104 30c-6-5-4-10 0-7c4-3 6 2 0 7z" fill="#b48cf0"/><path class="bob3" d="M100 78c-5-4-3-9 0-6c3-3 5 2 0 6z" fill="#f4b6d2"/></svg>`,

 `<svg viewBox="0 0 140 100">${laurel()}<g class="bob3"><text x="70" y="68" text-anchor="middle" font-family="Playfair Display,serif" font-weight="600" font-size="50" fill="#d9a21b" stroke="#8a5f0f" stroke-width=".7">18</text></g><path class="hb" d="M70 22C58 12 62 3 70 8C78 3 82 12 70 22z" fill="#e98fb5"/><path class="tw2" d="M20 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#f5cf4d"/><path class="tw2" style="animation-delay:.6s" d="M122 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff3b0"/></svg>`
];

const fx=el('div','bk-fx');fx.setAttribute('aria-hidden','true');
for(let k=0;k<16;k++){const f=el('i','ff');f.style.cssText=`--x:${(k*41+7)%96}%;--y:${(k*29+11)%90}%;--dx:${(k%2?1:-1)*(20+(k*7)%50)}px;--dy:${-30-(k*11)%70}px;--t:${6+(k%5)*1.7}s;--b:${((k*.37)%2.5).toFixed(2)}s`;fx.append(f)}
sec.prepend(fx);

const fl=el('div','bk-float'),wrap=el('div','bk-wrap'),stage=el('div','stage'),pg=el('div','page'),sh=el('div','pshade'),

 curl=el('button','curl'),dots=el('div','bdots'),nv=el('div','bnav'),prev=el('button','arrow','‹'),next=el('button','arrow','›'),n=el('span','pn');
 
curl.type='button';curl.setAttribute('aria-label','Turn the page');

prev.setAttribute('aria-label','Previous page');

fl.append(wrap);wrap.append(stage);stage.append(pg,sh,curl);

for(let k=0;k<N;k++){const d=el('button','dot');d.type='button';d.setAttribute('aria-label','Page '+(k+1));d.onclick=()=>{if(k<=max)goTo(k)};dots.append(d)}

nv.append(prev,n,next);bk.append(fl,dots,nv);

const STARS=Array.from({length:11},(_,k)=>`<i class="cs" style="left:${(k*37+9)%88+4}%;top:${(k*53+6)%86+5}%;--d:${(k*.41%2.4).toFixed(2)}s;font-size:${9+(k%4)*4}px">✦</i>`).join('');

const paint=(e,k,anim)=>{
 
 if(k<0){e.className='page cover';e.innerHTML=`<div class="cv-in"><i class="cv-ring"></i><i class="orn">❦</i><small>A story for</small><h3>Zoe</h3><i class="rule"></i><p>Chapter 18</p><button class="btn" type="button">Open the book</button></div>${STARS}`;return}
 
 const P=BOOK[k],len=P.x.length,words=P.x.split(' '),step=Math.min(.06,3.4/words.length);
 
 e.className='page'+(P.end?' end':'')+(len>420?' s3':len>240?' s2':'');
 
 e.innerHTML=`<div class="pbody"><div class="pin"><div class="art">${ART[P.end?5:k%5]}</div>${P.t?`<h4>${P.t}</h4><i class="rule"></i>`:''}<p>${words.map((w,j)=>`<span${anim?` style="animation-delay:${(.5+j*step).toFixed(2)}s"`:''}>${w}</span>`).join('')}</p></div></div><footer>${P.end?'— The End —':'❦ '+(k+1)+' ❦'}</footer>`};

const ui=()=>{n.textContent=i<0?'':`${i+1} / ${N}`;prev.disabled=i<0||busy;next.disabled=busy;

 const end=i===N-1;next.textContent=end?'↺':'›';next.setAttribute('aria-label',end?'Read it again':'Next page');
 
 curl.hidden=i<0||end||busy;
 $$('.dot',dots).forEach((d,k)=>{d.classList.toggle('on',k===i);d.classList.toggle('seen',k<=max)})};
 
const fit=e=>{const b=$('.pbody',e);if(!b)return;let s=1.45;b.style.fontSize=s+'rem';while(b.scrollHeight>b.clientHeight+1&&s>1){s-=.07;b.style.fontSize=s+'rem'}};

const show=(k,anim)=>{paint(pg,k,anim);fit(pg);const b=$('.btn',pg);if(b)b.onclick=e=>{e.stopPropagation();goTo(0)}};

const rain=(c=10)=>{if(reduced)return;const fr=fx.getBoundingClientRect(),sr=stage.getBoundingClientRect();

 for(let k=0;k<c;k++){const h=el('i','bkh',['♥','✦','✿'][k%3]);h.style.cssText=`left:${sr.left-fr.left+Math.random()*sr.width}px;top:${sr.bottom-fr.top-30}px;--s:${12+Math.random()*16}px;--dx:${(Math.random()-.5)*90}px;animation-delay:${(Math.random()*.7).toFixed(2)}s`;fx.append(h);setTimeout(()=>h.remove(),4400)}};
 
const dust=(fwd)=>{if(reduced||!window.sparkle)return;const r=stage.getBoundingClientRect();sparkle.burst(r.left+r.width*(fwd?.62:.38),r.top+r.height*.5,26,.8,1)};

const goTo=to=>{const from=i;if(busy||to===from||to<-1||to>=N)return;busy=true;const fwd=to>from;
 if(window.sfx)sfx.play(from<0?'cover':'turn');
 
 const leaf=el('div'),dur=reduced?1:1000,ease='cubic-bezier(.45,.05,.25,1)';i=to;max=Math.max(max,to);ui();
 
 const done=()=>{leaf.remove();busy=false;ui();if(!reduced&&to>=0)rain(to===N-1?22:8);if(BOOK[to]&&BOOK[to].end&&!reduced)setTimeout(()=>fireworks(7000),300)};
 dust(fwd);
 
 if(fwd){paint(leaf,from,false);leaf.classList.add('leaf');stage.append(leaf);fit(leaf);show(to,true);
 
  leaf.animate([{transform:'rotateY(0)',opacity:1,filter:'brightness(1)'},{transform:'rotateY(-72deg)',opacity:1,filter:'brightness(.8)',offset:.55},{transform:'rotateY(-128deg)',opacity:0,filter:'brightness(.6)'}],{duration:dur,easing:ease,fill:'forwards'}).onfinish=done;
  
  sh.animate([{opacity:.7},{opacity:0}],{duration:dur,easing:'ease-out',fill:'forwards'})}
  
 else{paint(leaf,to,false);leaf.classList.add('leaf');stage.append(leaf);fit(leaf);
 
  leaf.animate([{transform:'rotateY(-128deg)',opacity:0,filter:'brightness(.6)'},{transform:'rotateY(-72deg)',opacity:1,filter:'brightness(.8)',offset:.4},{transform:'rotateY(0)',opacity:1,filter:'brightness(1)'}],{duration:dur,easing:ease,fill:'forwards'}).onfinish=()=>{show(to,false);done()};
  
  sh.animate([{opacity:0},{opacity:.7,offset:.65},{opacity:0}],{duration:dur,fill:'forwards'})}};

prev.onclick=()=>goTo(i-1);

next.onclick=()=>{if(i===N-1)goTo(-1);else goTo(i+1)};

curl.onclick=e=>{e.stopPropagation();goTo(i+1)};

stage.addEventListener('click',e=>{if(e.target.closest('button'))return;const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width;

 if(x>.6&&i<N-1)goTo(i+1);else if(x<.25&&i>-1)goTo(i-1)});
show(-1);ui();

let sx=0;bk.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});

bk.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50){if(d<0&&i<N-1)goTo(i+1);else if(d>0)goTo(i-1)}});

addEventListener('keydown',e=>{if(!sec.classList.contains('pg-on'))return;if(e.key==='ArrowRight'&&i<N-1)goTo(i+1);if(e.key==='ArrowLeft')goTo(i-1)});

if(!reduced&&matchMedia('(hover:hover)').matches){let raf=0;

 addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||!sec.classList.contains('pg-on'))return;const nx=e.clientX/innerWidth-.5,ny=e.clientY/innerHeight-.5;
 
  if(!raf)raf=requestAnimationFrame(()=>{raf=0;wrap.style.setProperty('--ry',(nx*12).toFixed(2)+'deg');wrap.style.setProperty('--rx',(-ny*8).toFixed(2)+'deg')})},{passive:true})}
  
})();
