(()=>{
 /* decode photos off the main thread, ahead of time, so opening a memory / chapter never stalls on image decoding */
 const prep=img=>{if(img.__p)return;img.__p=1;img.decoding='async';
  if(img.complete&&img.decode){const go=()=>img.decode().catch(()=>{});(window.requestIdleCallback||setTimeout)(go,{timeout:1500})}
  else img.addEventListener('load',()=>{img.decode&&img.decode().catch(()=>{})},{once:true})};
 const all=()=>document.querySelectorAll('#site img,#viewer img').forEach(prep);
 const idle=window.requestIdleCallback||(f=>setTimeout(f,300));
 idle(all);
 new MutationObserver(m=>{for(const r of m)r.addedNodes.forEach(n=>{if(n.nodeType!==1)return;if(n.tagName==='IMG')prep(n);else n.querySelectorAll&&n.querySelectorAll('img').forEach(prep)})})
  .observe(document.body,{childList:true,subtree:true});

 /* pause everything decorative when the tab is hidden, resume on return (saves battery, avoids catch-up jumps) */
 document.addEventListener('visibilitychange',()=>document.documentElement.classList.toggle('tab-hidden',document.hidden));
})();
