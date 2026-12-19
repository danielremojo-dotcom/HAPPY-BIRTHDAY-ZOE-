(()=>{
 const root=document.documentElement;
 const wide=()=>innerWidth>=900&&innerWidth/innerHeight>=1.25;

 /* 0 · very large screens scale up proportionally (zoom is applied in desktop.css) */
 const tag=()=>document.querySelectorAll('#site section>*').forEach(e=>{if(!e.__z){e.__z=1;const p=getComputedStyle(e).position;if(p==='absolute'||p==='fixed')e.classList.add('nz')}});
 const big=()=>innerWidth>=2200&&innerWidth/innerHeight>=1.25&&(CSS.supports&&CSS.supports('zoom','2'));
 const scale=()=>{
  if(!big()){root.classList.remove('uz');['--uz','--vh1','--vw1'].forEach(k=>root.style.removeProperty(k));return}
  tag();
  const z=Math.max(1,Math.min(2.4,Math.min(innerWidth/1700,innerHeight/900)));
  root.style.setProperty('--uz',z.toFixed(3));
  root.style.setProperty('--vh1',(innerHeight/z).toFixed(1)+'px');
  root.style.setProperty('--vw1',(innerWidth/z).toFixed(1)+'px');
  root.classList.add('uz')};

 /* 1 · background swooshes keep their phone thickness at any size */
 const strokes=()=>{const s=Math.max(innerWidth/400,innerHeight/800);root.style.setProperty('--ss',(1/Math.max(1,s)).toFixed(4))};

 /* 2 · 18 lights: 6 across x 3 down on wide screens, the original 3 x 6 on phones */
 const lights=()=>{
  const L=[...document.querySelectorAll('#gifts .lan')];if(!L.length)return;
  const w=wide();
  L.forEach((b,i)=>{
   const cols=w?6:3,c=i%cols,r=i/cols|0;
   const left=w?9+c*16.4+(r%2?4.5:-2)+Math.sin(i*2.3)*2.6:15+c*32+(r%2?7:-3)+Math.sin(i*2.3)*5;
   const top=w?5+r*30+Math.cos(i*1.7)*3.5:r*16.2+Math.cos(i*1.7)*2;
   b.style.left=left+'%';b.style.top=top+'%';
  });
 };

 /* 3 · keyboard: ← → move between chapters (the book and photo viewer keep their own arrow keys) */
 addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;
  const t=e.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;
  if(document.body.classList.contains('show')||document.body.classList.contains('reel'))return;
  if([...document.querySelectorAll('.overlay,#viewer')].some(o=>!o.hidden&&getComputedStyle(o).display!=='none'))return;
  const on=document.querySelector('#site section.pg-on');if(!on||on.id==='fromme')return;
  const b=document.getElementById(e.key==='ArrowRight'?'pNext':'pBack');
  if(b&&!b.hidden&&!b.disabled){e.preventDefault();b.click()}
 });

 /* 4 · keep layout-dependent bits in sync with the window */
 let rt=0;const sync=()=>{scale();strokes();lights()};
 addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(sync,120)},{passive:true});
 scale();strokes();
 /* lanterns are built by memories.js; lay them out once they exist */
 const t0=performance.now();(function wait(){if(document.querySelector('#gifts .lan'))lights();else if(performance.now()-t0<4000)requestAnimationFrame(wait)})();
})();
