(()=>{
 
const S=$$('#site section'),nxt=$('#pNext'),back=$('#pBack'),hint=$('#pHint'),last=S.length-1;

const seen={mem:new Set(),msg:new Set(),let:new Set()},done=S.map(()=>false);let cur=0,reach=0;

const N=(n,l)=>Math.min(n,l);

const G=[
 {c:()=>$('#cake.off')?1:0,n:1,t:'Blow out the candle'},
 
 {c:()=>seen.mem.size,n:N(3,MEMORIES.length),t:'Open 3 memories'},
 
 {c:()=>seen.msg.size,n:N(3,MESSAGES.length),t:'Flip 3 little notes'},
 
 {c:()=>$$('.lan.lit').length,n:5,t:'Light 5 lights'},
 
 
 
 {c:()=>seen.let.size,n:LETTERS.length,t:'Open every letter'},
 
 {c:()=>$('#book .page.end')?1:0,n:1,t:'Read the whole letter'},
 
 {c:()=>1,n:1,t:''}
];
$('#honorList').innerHTML=HONORS.map((h,i)=>`<div class="hon" style="--i:${i}"><small>${h.role||'With gratitude'}</small><b>${h.name||'A very special person'}</b><span>${h.note||''}</span></div>`).join('');
{const cr=$('#honors');
 cr.addEventListener('credits-in',()=>HONORS.forEach((_,i)=>setTimeout(()=>window.sfx&&sfx.play('lantern'),400+i*220)))}

const upd=()=>{const g=G[cur],was=done[cur];if(g.c()>=g.n)done[cur]=true;const ok=done[cur];

 reach=0;while(done[reach]&&reach<last)reach++;
 
 nxt.hidden=cur===last||!ok;nxt.disabled=!ok;nxt.classList.toggle('ready',ok);back.hidden=cur===0||!ok;
 
 hint.textContent=cur===last?'':ok?'Chapter complete ✦':`${g.t} (${Math.min(g.c(),g.n)}/${g.n})`;
 
 $$('#nav a').forEach((a,i)=>{a.classList.toggle('lock',i>reach);a.classList.toggle('on',i===cur)});
 
 if(ok&&!was){const r=nxt.getBoundingClientRect();sparkle.burst(r.left+r.width/2,r.top,40,1,1)}};
 
let tok=0,busyT=0,settleT=0;
const flash=()=>{const f=$('#pgFlash');if(!f)return;try{f.getAnimations().forEach(a=>a.cancel());f.animate([{opacity:0},{opacity:1,offset:.25},{opacity:0}],{duration:reduced?10:1000,easing:'ease-out'})}catch(e){}};

/* A chapter change is done in two steps so it never hitches:
   1) the new chapter is mounted invisibly (layout / paint / layer raster happen in a frame nobody can see),
   2) once that frame is done, the new chapter animates in on the GPU (the old one is already leaving) (opacity + transform only). */
const go=(i,instant)=>{const p=S[cur],n=S[i],my=++tok,B=document.body;

 if(instant||i===cur){
  cur=i;B.dataset.mood=i;S.forEach(s=>{if(s!==n)s.classList.remove('pg-on','pg-out','pg-pre')});n.classList.remove('pg-out','pg-pre');n.classList.add('pg-on');n.scrollTop=0;upd();return}

 if(window.sfx)sfx.play('page');
 cur=i;B.dataset.mood=i;if(window.ambPulse)ambPulse();

 /* while chapters swap, soften the always-on background work (blurred bars, redrawn swooshes, ambient canvas) */
 B.classList.add('pg-busy');window.ambBusy=true;clearTimeout(busyT);busyT=setTimeout(()=>{B.classList.remove('pg-busy');window.ambBusy=false},1250);

 S.forEach(s=>{if(s!==n&&s!==p)s.classList.remove('pg-on','pg-out','pg-pre')});
 n.classList.remove('pg-out','pg-on','pg-settled');n.classList.add('pg-pre');
 /* instant feedback: the old chapter starts leaving and the glow starts the moment you tap (both run on the GPU) */
 if(p.classList.contains('pg-pre'))p.classList.remove('pg-pre');else{p.classList.remove('pg-on','pg-settled');p.classList.add('pg-out')}flash();
 setTimeout(()=>{if(S[cur]!==p)p.classList.remove('pg-out')},640);
 upd();

 const start=()=>{if(my!==tok)return;
  n.classList.remove('pg-pre');n.classList.add('pg-on');n.scrollTop=0;
  clearTimeout(settleT);settleT=setTimeout(()=>{if(my===tok)n.classList.add('pg-settled')},1100);
  if(i===last){$('#honors').dispatchEvent(new Event('credits-in'));if(!reduced)fireworks(4000)}};
 requestAnimationFrame(()=>requestAnimationFrame(start))};

document.addEventListener('click',e=>{const t=e.target;

 let p;if(p=t.closest('.pol'))seen.mem.add(p);if(p=t.closest('#messages .flip'))seen.msg.add(p);if(p=t.closest('.env'))seen.let.add(p);
 
 setTimeout(upd,60)});
 
new MutationObserver(upd).observe($('#count'),{childList:true,characterData:true,subtree:true});

new MutationObserver(upd).observe($('#cake'),{attributes:true,attributeFilter:['class']});

new MutationObserver(upd).observe($('#book'),{attributes:true,childList:true,subtree:true});

nxt.onclick=()=>{if(done[cur]&&cur<last)go(cur+1)};back.onclick=()=>{if(cur>0)go(cur-1)};

$('#replay').onclick=()=>go(0);

$('#nav').addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();const i=$$('#nav a').indexOf(a);if(i<=reach)go(i)});



go(0,true);

 
})();
