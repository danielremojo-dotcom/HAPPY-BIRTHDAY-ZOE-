(()=>{const v=$('#viewer');let m=0,p=0;

 const vi=$('#vImg'),cnt=el('small','vcount');cnt.id='vCount';$('#vDate').after(cnt);
 const show=()=>{const X=MEMORIES[m];vi.dataset.fi='';delete vi.dataset.f;vi.src=X.photos[p];cnt.textContent=X.photos.length>1?`Photo ${p+1} / ${X.photos.length}  ·  tap the photo for the next one`:'';$('#vTitle').textContent=X.title;$('#vDate').textContent=X.date;$('#vDesc').textContent=X.desc;
 
  const t=$('#vThumbs');t.innerHTML='';if(X.photos.length>1)X.photos.forEach((s,i)=>{const im=el('img',i===p?'on':'');im.src=s;im.alt='Photo '+(i+1);im.onclick=()=>{if(window.sfx)sfx.play('photo');p=i;show()};t.append(im)});
  
  const f=$('figure',v);f.style.animation='none';vi.style.animation='none';f.offsetWidth;f.style.animation='';vi.style.animation=''};
  
 vi.onclick=()=>{const n=MEMORIES[m].photos.length;if(n>1){if(window.sfx)sfx.play('photo');p=(p+1)%n;show()}};
 let sx0=0;vi.addEventListener('touchstart',e=>sx0=e.touches[0].clientX,{passive:true});vi.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx0,n=MEMORIES[m].photos.length;if(Math.abs(d)>40&&n>1){e.preventDefault();p=(p+(d<0?1:n-1))%n;if(window.sfx)sfx.play('photo');show()}});
 const step=d=>{m=(m+d+MEMORIES.length)%MEMORIES.length;p=0;show()};
 
 MEMORIES.forEach((X,i)=>{const n=X.photos.length,dt=X.date&&!/goes here/i.test(X.date)?X.date:'',b=el('button','pol'+(n>1?' multi':''),`<span class="ph"><img src="${X.photos[0]}" alt="${X.title}">${n>1?`<i class="cnt">${n}</i>`:''}<i class="no">${String(i+1).padStart(2,'0')}</i></span><span class="cap">${X.title}</span>${dt?`<small class="dt">${dt}</small>`:''}`);b.style.setProperty('--r',((i%5)-2)*1.6+'deg');b.style.setProperty('--i',i);
 
  b.onclick=()=>{if(window.sfx)sfx.play('photo');m=i;p=0;
   if(reduced){show();v.hidden=false;return}
   /* pluck the polaroid up with a camera flash, then open it */
   const r=b.getBoundingClientRect();try{sparkle.burst(r.left+r.width/2,r.top+r.height*.4,22,.8,1)}catch(e){}
   b.classList.add('picked');
   setTimeout(()=>{show();v.hidden=false;b.classList.remove('picked')},430)};$('#gallery').append(b)});
  
 $('.prev',v).onclick=()=>{if(window.sfx)sfx.play('page');step(-1)};$('.next',v).onclick=()=>{if(window.sfx)sfx.play('page');step(1)};
 
 addEventListener('keydown',e=>{if(v.hidden)return;if(e.key==='ArrowLeft')step(-1);if(e.key==='ArrowRight')step(1)})})();
 
(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('dev')),{threshold:.3});let z=10;

 $$('.pol').forEach(b=>{io.observe(b);let d=null;
 
  b.addEventListener('pointerdown',e=>{if(e.pointerType==='touch')return;d={x:e.clientX,y:e.clientY,ox:+b.dataset.x||0,oy:+b.dataset.y||0,m:0};b.setPointerCapture(e.pointerId);b.style.zIndex=++z});
  
  b.addEventListener('pointermove',e=>{if(!d)return;const dx=e.clientX-d.x,dy=e.clientY-d.y;if(Math.hypot(dx,dy)>5)d.m=1;if(d.m){b.dataset.x=d.ox+dx;b.dataset.y=d.oy+dy;b.style.translate=`${d.ox+dx}px ${d.oy+dy}px`}});
  
  b.addEventListener('pointerup',()=>setTimeout(()=>d=null,60));
  b.addEventListener('click',e=>{if(d&&d.m)e.stopImmediatePropagation()},true)})})();
$('#gallery').classList.toggle('wide',MEMORIES.some(x=>x.title.length>26));
