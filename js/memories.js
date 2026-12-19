(()=>{const field=$('#gifts'),L=[];
 /* sky-lantern artwork is drawn once here and reused by all 18 lanterns (<use>), so it stays light */
 document.body.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><radialGradient id="skU" cx="50%" cy="82%" r="75%"><stop offset="0" stop-color="#a98ae0"/><stop offset=".55" stop-color="#5f3aa3"/><stop offset="1" stop-color="#2a1458"/></radialGradient><radialGradient id="skL" cx="50%" cy="82%" r="75%"><stop offset="0" stop-color="#fff9dc"/><stop offset=".3" stop-color="#ffd86e"/><stop offset=".68" stop-color="#ff9f3c"/><stop offset="1" stop-color="#c25a22"/></radialGradient><linearGradient id="skS" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".38"/><stop offset=".28" stop-color="#fff" stop-opacity="0"/><stop offset=".72" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient><g id="skUg"><path d="M50 3C66 3 75 14 83 32C93 54 94 80 80 102L75 113L25 113L20 102C6 80 7 54 17 32C25 14 34 3 50 3Z" fill="url(#skU)"/><path d="M50 3C42 34 36 80 33 113M50 3C46 34 43 80 42 113M50 3V113M50 3C54 34 57 80 58 113M50 3C58 34 64 80 67 113M19 30C40 38 60 38 81 30M14 96C38 104 62 104 86 96" fill="none" stroke="#f5cf4d" stroke-opacity=".38" stroke-width="1"/><g fill="none" stroke="#f5cf4d" stroke-opacity=".75" stroke-width="2" stroke-linecap="round"><circle cx="50" cy="58" r="6.5"/><path d="M60.0 58.0L65.0 58.0M58.7 63.0L63.0 65.5M55.0 66.7L57.5 71.0M50.0 68.0L50.0 73.0M45.0 66.7L42.5 71.0M41.3 63.0L37.0 65.5M40.0 58.0L35.0 58.0M41.3 53.0L37.0 50.5M45.0 49.3L42.5 45.0M50.0 48.0L50.0 43.0M55.0 49.3L57.5 45.0M58.7 53.0L63.0 50.5"/></g><path d="M50 3C66 3 75 14 83 32C93 54 94 80 80 102L75 113L25 113L20 102C6 80 7 54 17 32C25 14 34 3 50 3Z" fill="url(#skS)"/><ellipse cx="50" cy="113" rx="25" ry="5" fill="#7a4a14"/><ellipse cx="50" cy="112.4" rx="21" ry="3.4" fill="#1a0b33"/><circle cx="50" cy="3" r="2.6" fill="none" stroke="#f5cf4d" stroke-width="1.4"/></g><g id="skLg"><path d="M50 3C66 3 75 14 83 32C93 54 94 80 80 102L75 113L25 113L20 102C6 80 7 54 17 32C25 14 34 3 50 3Z" fill="url(#skL)"/><path d="M50 3C42 34 36 80 33 113M50 3C46 34 43 80 42 113M50 3V113M50 3C54 34 57 80 58 113M50 3C58 34 64 80 67 113M19 30C40 38 60 38 81 30M14 96C38 104 62 104 86 96" fill="none" stroke="#b3541a" stroke-opacity=".4" stroke-width="1"/><g fill="none" stroke="#a3430f" stroke-opacity=".9" stroke-width="2" stroke-linecap="round"><circle cx="50" cy="58" r="6.5"/><path d="M60.0 58.0L65.0 58.0M58.7 63.0L63.0 65.5M55.0 66.7L57.5 71.0M50.0 68.0L50.0 73.0M45.0 66.7L42.5 71.0M41.3 63.0L37.0 65.5M40.0 58.0L35.0 58.0M41.3 53.0L37.0 50.5M45.0 49.3L42.5 45.0M50.0 48.0L50.0 43.0M55.0 49.3L57.5 45.0M58.7 53.0L63.0 50.5"/></g><path d="M50 3C66 3 75 14 83 32C93 54 94 80 80 102L75 113L25 113L20 102C6 80 7 54 17 32C25 14 34 3 50 3Z" fill="url(#skS)"/><ellipse cx="50" cy="113" rx="25" ry="5" fill="#8a4f10"/><ellipse cx="50" cy="112.4" rx="21" ry="3.4" fill="#fff3b0"/><circle cx="50" cy="3" r="2.6" fill="none" stroke="#c9871f" stroke-width="1.4"/></g></defs></svg>`);
let finished=false;

 const lit=()=>L.filter(x=>x.classList.contains('lit')).length;

 /* a golden thread joins the lit lanterns in order — drawn once per new link (cheap SVG lines, no filters) */
 const sectionEl=$('#eighteen');if(sectionEl)new IntersectionObserver(es=>sectionEl.classList.toggle('live-on',es[0].isIntersecting)).observe(sectionEl);
 const NS='http://www.w3.org/2000/svg',cn=document.createElementNS(NS,'svg');cn.setAttribute('class','cn');cn.setAttribute('aria-hidden','true');field.prepend(cn);
 const seen=new Set();
 const link=()=>{if(reduced)return;cn.textContent='';const ids=L.map((x,k)=>k).filter(k=>L[k].classList.contains('lit'));
  for(let q=1;q<ids.length;q++){const a=L[ids[q-1]],b=L[ids[q]],key=ids[q-1]+'-'+ids[q],ln=document.createElementNS(NS,'line');
   ln.setAttribute('x1',a.offsetLeft);ln.setAttribute('y1',a.offsetTop+a.offsetHeight*.5);ln.setAttribute('x2',b.offsetLeft);ln.setAttribute('y2',b.offsetTop+b.offsetHeight*.5);ln.setAttribute('pathLength','1');
   if(!seen.has(key)){seen.add(key);ln.setAttribute('class','new')}cn.append(ln)}};
 if(window.ResizeObserver)new ResizeObserver(()=>{seen.clear();link()}).observe(field);
 
 const open=i=>{const g=GIFTS[i];if(window.sfx)sfx.play('lantern');L[i].classList.add('lit');L[i].classList.remove('ignite');void L[i].offsetWidth;L[i].classList.add('ignite');setTimeout(()=>L[i].classList.remove('ignite'),1000);const n=lit();link();
 
  $('#count').textContent=n===18?'Eighteen lights, one for every year ✦':n+' / 18 lit';
  
  const media=g.type==='photo'?`<img src="${g.src}" alt="">`:g.type==='video'&&g.src?`<video src="${g.src}" controls playsinline onerror="this.remove()"></video>`:'';
  
  $('#gBody').innerHTML=`<button class="x" data-close aria-label="Close">×</button><span class="big">${i+1}</span><h3>${g.title}</h3><p>${g.text}</p>${media}<button class="btn nx">Next light</button>`;
  
  $('.nx',$('#gBody')).onclick=()=>{const u=L.map((x,k)=>k).filter(k=>!L[k].classList.contains('lit'));open(u.length?(u.find(k=>k>i)??u[0]):(i+1)%18)};
  
  $('#giftModal').hidden=false;const r=L[i].getBoundingClientRect();sparkle.burst(r.left+r.width/2,r.top+40,26,.9);
  
  if(n===18&&!finished){finished=true;setTimeout(()=>{$('#giftModal').hidden=true;field.classList.add('all');fireworks(5000)},3500)}};
  
 GIFTS.forEach((g,i)=>{const b=el('button','lan',`<span class="gl"></span><span class="rg"></span><svg class="sk" viewBox="0 -8 100 140" aria-hidden="true"><use href="#skUg"/><use class="l" href="#skLg"/><text class="n" x="50" y="97" text-anchor="middle">${i+1}</text></svg><span class="fm"></span>`),c=i%3,r=i/3|0;b.setAttribute('aria-label','Light '+(i+1));
 
  b.style.cssText=`left:${15+c*32+(r%2?7:-3)+Math.sin(i*2.3)*5}%;top:${r*16.2+Math.cos(i*1.7)*2}%;--d:${(i%5)*.7}s;--i:${i};--t:${(4+(i%4)*.7).toFixed(1)}s;scale:${.85+((i*7)%4)*.1}`;
  
  b.onclick=()=>open(i);L.push(b);field.append(b)});
  
 $('#surprise').onclick=()=>{const u=L.filter(x=>!x.classList.contains('lit'));(u[Math.random()*u.length|0]||L[0]).click()}})();
