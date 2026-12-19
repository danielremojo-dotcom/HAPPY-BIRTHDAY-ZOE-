/* THE LETTERS — a chain of sealed envelopes.
   · only the first letter is open; reading one (and closing it) unlocks the next
   · the people closest to the heart live in their own sealed "Inner Circle" vault below;
     the seal breaks once the first group has been read, then a golden thread connects them one by one */
(()=>{
 const reg=LETTERS.filter(l=>!l.close),close=LETTERS.filter(l=>l.close),order=[...reg,...close];
 const box=$('#mailbox'),ibox=$('#innerbox'),inner=$('#inner'),modal=$('#letterModal'),dots=$('#ldots'),cap=$('#lcap');
 const LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2.2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/><circle cx="12" cy="15.5" r="1.1" fill="currentColor" stroke="none"/></svg>';
 let unlocked=1,pending=false,sealed=close.length>0&&reg.length>0;const opened=new Set(),envs=[];
 if(close.length)inner.hidden=false;if(!sealed)inner.classList.remove('sealed');

 order.forEach((l,i)=>{
  const b=el('button','env'+(l.close?' gold':'')+(i?' locked':' next'));
  b.innerHTML=`<span class="bk"></span><span class="pp"></span><span class="fp"></span><span class="pk"></span><span class="sl">${l.close?'♛':l.from[0]}</span><span class="shine"></span><span class="tag">${l.tag||'Closest to my heart'}</span><i class="stamp">${l.close?'♛':'✉'}</i><span class="fr">${i?'· · ·':l.from}</span><span class="dim" aria-hidden="true"></span><span class="lk" aria-hidden="true">${LOCK}</span><span class="lt" aria-hidden="true">${i===reg.length&&sealed?'Opens with the seal':'Read letter '+i+' first'}</span><span class="cue" aria-hidden="true"></span>`;
  b.dataset.i=l.close?'♛':l.from[0];b.style.setProperty('--r',(Math.random()*6-3).toFixed(1)+'deg');
  b.setAttribute('aria-label',i?'Locked letter':'Letter from '+l.from);if(i)b.setAttribute('aria-disabled','true');
  b.onclick=()=>{
   if(window.sfx){sfx.play('envelope');if(l.close)setTimeout(()=>sfx.play('lantern'),350)}
   if(l.close){const r=b.getBoundingClientRect();sparkle.burst(r.left+r.width/2,r.top+r.height/2,50,1,1)}
   if(!opened.has(i)){opened.add(i);dot(i);if(i===unlocked-1&&unlocked<order.length)pending=true}
   b.classList.remove('next');caption();
   b.classList.add('open');setTimeout(()=>{$('#lBody').innerHTML=`<p>Dear Zoe,</p><p>${l.text.split(' ').map((w,k)=>`<span style="animation-delay:${k*.06}s">${w}</span>`).join('')}</p>${l.photo?`<img src="${l.photo}" alt="">`:''}<b>— ${l.from}</b>`;$('#letterModal .letter').classList.toggle('gold',!!l.close);modal.hidden=false;setTimeout(()=>{b.classList.remove('open');b.classList.add('closing');setTimeout(()=>b.classList.remove('closing'),800)},400)},650)};
  envs.push(b);(l.close?ibox:box).append(b);
  const d=document.createElement('i');d.className='pd'+(l.close?' c':'')+(i?'':' un');dots.append(d)});
 const dot=i=>{const d=dots.children[i];if(d){d.classList.add('on');d.classList.remove('un')}};
 const caption=()=>{
  const n=opened.size,t=order.length;
  cap.textContent=
   n>=t?'Every letter, read. Thank you for letting them in ♡':
   n===0?'Open the first letter — every one you read unlocks the next.':
   sealed&&n===reg.length?'The seal on the Inner Circle is breaking…':
   unlocked>n?`${n} of ${t} read · a new letter is waiting ✦`:
   `${n} of ${t} read · close this letter to unlock the next`};

 /* tapping a locked envelope just wobbles it */
 [box,ibox].forEach(c=>c.addEventListener('click',e=>{const b=e.target.closest('.env.locked');if(!b)return;e.stopImmediatePropagation();e.preventDefault();
  b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
  if(c===ibox&&sealed){inner.classList.remove('rattle');void inner.offsetWidth;inner.classList.add('rattle')}},true));

 /* ---- unlocking ---- */
 const NS='http://www.w3.org/2000/svg',mk=c=>{const e=document.createElementNS(NS,'path');e.setAttribute('class',c);return e};
 const segs=[],nodes=[];
 const thread=()=>{
  const st=ibox.parentElement,svg=$('#inThread');if(!st||!close.length)return;
  const sr=st.getBoundingClientRect(),w=st.offsetWidth,h=st.offsetHeight;if(!sr.width||!w)return;
  const z=sr.width/w;svg.setAttribute('viewBox',`0 0 ${w} ${h}`);
  const E=envs.slice(reg.length);if(E.length<2)return;
  if(!segs.length){E.forEach((_,k)=>{if(k<E.length-1){const q=mk('seg');$('#thrS').append(q);segs.push(q)}const n=mk('nd');$('#thrN').append(n);nodes.push(n)})}
  /* the constellation runs just above each envelope, so it is never hidden behind them */
  const P=E.map(b=>{const r=b.getBoundingClientRect();return[(r.left+r.width/2-sr.left)/z,(r.top-sr.top)/z-26]});
  const seg=(a,b)=>{const dx=(b[0]-a[0])/2;return `M${a[0]} ${a[1]} C${a[0]+dx} ${a[1]-22} ${b[0]-dx} ${b[1]-22} ${b[0]} ${b[1]}`};
  let all=`M${P[0][0]} ${P[0][1]}`;P.forEach((q,k)=>{if(k){const a=P[k-1],dx=(q[0]-a[0])/2;all+=` C${a[0]+dx} ${a[1]-22} ${q[0]-dx} ${q[1]-22} ${q[0]} ${q[1]}`}});
  $('#thr0').setAttribute('d',all);
  const inn=sealed?0:Math.max(0,unlocked-reg.length);
  segs.forEach((q,k)=>{q.setAttribute('d',seg(P[k],P[k+1]));const L=q.getTotalLength();q.style.strokeDasharray=L;q.style.strokeDashoffset=inn>=k+2?0:L});
  nodes.forEach((n,k)=>{const[x,y]=P[k];n.setAttribute('d',`M${x} ${y-11}Q${x+1.8} ${y-1.8} ${x+11} ${y}Q${x+1.8} ${y+1.8} ${x} ${y+11}Q${x-1.8} ${y+1.8} ${x-11} ${y}Q${x-1.8} ${y-1.8} ${x} ${y-11}Z`);n.classList.toggle('on',inn>=k+1)})};
 if(window.ResizeObserver&&close.length)new ResizeObserver(thread).observe(ibox.parentElement);
 addEventListener('resize',thread,{passive:true});

 const reveal=i=>{
  const b=envs[i],l=order[i];unlocked=i+1;
  b.classList.remove('locked');b.classList.add('unlocking','fresh','next');b.removeAttribute('aria-disabled');b.setAttribute('aria-label','Letter from '+l.from);
  b.querySelector('.fr').textContent=l.from;dots.children[i].classList.add('un');
  setTimeout(()=>b.classList.remove('unlocking','fresh'),1300);
  if(window.sfx)sfx.play('lantern');
  const r=b.getBoundingClientRect();sparkle.burst(r.left+r.width/2,r.top+r.height/2,l.close?46:26,1,1);
  try{b.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
  caption();thread()};
 const breakSeal=cb=>{
  inner.classList.add('breaking');caption();
  try{inner.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}
  if(window.sfx)sfx.play('wish');
  setTimeout(()=>{const g=$('#inSeal .sg').getBoundingClientRect();sparkle.burst(g.left+g.width/2,g.top+g.height/2,90,1.4,1)},650);
  setTimeout(()=>{sealed=false;inner.classList.remove('sealed','breaking');thread();cb&&setTimeout(cb,500)},1500)};
 const unlockNext=()=>{const i=unlocked;if(i>=order.length)return;
  if(sealed&&i===reg.length)breakSeal(()=>reveal(i));else reveal(i)};
 new MutationObserver(()=>{if(modal.hidden&&pending){pending=false;setTimeout(unlockNext,450)}}).observe(modal,{attributes:true,attributeFilter:['hidden']});
 /* envelopes (and the vault) only animate while they're actually on screen */
 if(window.IntersectionObserver){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('vis',e.isIntersecting)),{rootMargin:'80px'});envs.forEach(b=>io.observe(b));io.observe(inner)}
 else{envs.forEach(b=>b.classList.add('vis'));inner.classList.add('vis')}
 if(!sealed&&close.length&&reg.length===0)thread();
 caption();
})();
