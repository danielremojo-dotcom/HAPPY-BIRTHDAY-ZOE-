(()=>{
 
 const sel='.btn,.more,.mrow button';
 
 const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
 
 /* the gold fill blooms outward from the point where the pointer enters the button */
 document.addEventListener('pointerover',e=>{const b=e.target.closest&&e.target.closest('.btn');if(!b||e.pointerType==='touch')return;
  const r=b.getBoundingClientRect();b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
 
 document.addEventListener('pointerdown',e=>{
  
  const b=e.target.closest&&e.target.closest(sel);
  
  if(!b||b.disabled)return;
  
  if(window.sfx)sfx.play('tap');
  
  if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}
  if(reduced)return;
  
  const r=b.getBoundingClientRect(),s=document.createElement('span');
  b.style.setProperty('--mx',(e.clientX-r.left)+'px');b.style.setProperty('--my',(e.clientY-r.top)+'px');
  s.className='rip';
  
  s.style.left=(e.clientX-r.left)+'px';
  s.style.top=(e.clientY-r.top)+'px';
  s.style.setProperty('--s',Math.max(r.width,r.height)/6);
  
  b.appendChild(s);
  
  setTimeout(()=>s.remove(),750);
  
 },{passive:true});
 
})();
