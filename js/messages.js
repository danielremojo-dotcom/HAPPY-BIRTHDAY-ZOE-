const openMsg=m=>{$('#letterModal .letter').classList.remove('gold');$('#lBody').innerHTML=`<p>${m.text}</p>${m.photo?`<img src="${m.photo}" alt="">`:''}<b>— ${m.name}</b>`;$('#letterModal').hidden=false;if(window.sfx)sfx.play('page')};
const litSec=$('#little');if(litSec)new IntersectionObserver(es=>{const v=es[0].isIntersecting;litSec.classList.toggle('live-on',v);if(v)litSec.classList.add('in')},{threshold:.12}).observe(litSec);
MESSAGES.forEach((m,k)=>{const long=m.text.length>(m.photo?55:90);const ini=(m.name||'?').trim().charAt(0).toUpperCase();
 const c=flipCard('hang'+(long?' long':''),`<i class="sh"></i><span class="mono">${ini}</span><span class="nm">${m.name}</span><span class="dv">✦ ❦ ✦</span><span class="tp">tap to open</span>`,`<span class="mt">${m.text}</span>${long?'<button type="button" class="more">Read all ✦</button>':(m.photo?`<img src="${m.photo}" alt="">`:'')}<small class="sig">— ${m.name}</small>`);
 const mb=$('.more',c);if(mb){mb.onclick=e=>{e.stopPropagation();openMsg(m)};mb.onkeydown=e=>e.stopPropagation()}
 c.style.setProperty('--k',k);
 c.addEventListener('click',()=>{if(c.classList.contains('on')&&!reduced){const r=c.getBoundingClientRect();try{sparkle.burst(r.left+r.width/2,r.top+r.height*.45,18,.7,1)}catch(e){}}});
 $('#messages').append(c)});
