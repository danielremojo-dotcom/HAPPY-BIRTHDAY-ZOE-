(()=>{
const btn=$('#enter');if(!btn)return;let on=false;
const SCENES=[
 {t:'Once upon a time…',c:'m-n',d:2400},
 {t:'there were years<br>that felt like forever,',c:'m-n',d:2800},
 {t:'and then they slipped by<br>like frames on a reel.',c:'m-n',d:3000},
 {t:'But the little moments<br>stayed.',c:'m-n',d:2700},
 {t:'Soft. Golden.<br>Yours.',c:'m-n m-g',d:2500,burst:1},
 {t:'And now, the story<br>turns…',c:'m-n',d:2300}
];

function run(){
 if(on)return;on=true;
 const M=el('div','','');M.id='montage';
 M.innerHTML='<div class="m-float"></div><div class="film" aria-hidden="true"><i class="fg"></i><i class="fv"></i><i class="fl"></i><i class="fd"></i><i class="fs l"></i><i class="fs r"></i><i class="fb t"></i><i class="fb b"></i><i class="fp"></i></div><svg class="m-ring" viewBox="0 0 120 120" aria-hidden="true"><circle class="r1" cx="60" cy="60" r="56"/><circle class="r2" cx="60" cy="60" r="46"/><path class="tick" d="M60 2v8M60 110v8M2 60h8M110 60h8"/></svg><div class="m-stage"></div><button class="m-skip" aria-label="Skip">Skip ›</button>';
 document.body.append(M);
 const fl=$('.m-float',M),stage=$('.m-stage',M);
 let ac=null,out=null;
 try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){ac=new AC();out=ac.createGain();out.gain.value=.5;
  const dl=ac.createDelay(1),fb=ac.createGain(),lp=ac.createBiquadFilter();dl.delayTime.value=.34;fb.gain.value=.32;lp.type='lowpass';lp.frequency.value=2400;
  out.connect(ac.destination);out.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(ac.destination);
  const t0=ac.currentTime+.05;[220,329.63,440,554.37].forEach((f,i)=>[-6,6].forEach(dt=>{const o=ac.createOscillator(),g=ac.createGain();o.type='sine';o.frequency.value=f;o.detune.value=dt;
   g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.022,t0+3.5);g.gain.setValueAtTime(.022,t0+13);g.gain.linearRampToValueAtTime(0,t0+19);o.connect(g);g.connect(out);o.start(t0);o.stop(t0+19.5)}))}}catch(e){ac=null}
 const bell=(f,at,v=.09,len=2.6)=>{if(!ac)return;const t=ac.currentTime+at;[[1,1],[2.01,.3],[3.98,.1]].forEach(([k,a])=>{const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f*k;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*a,t+.01);g.gain.exponentialRampToValueAtTime(.0005,t+len/Math.pow(k,.4));o.connect(g);g.connect(out);o.start(t);o.stop(t+len+.1)})};
 const NOTES=[659.25,783.99,880,987.77,1174.66,1318.5];

 if(!reduced)for(let i=0;i<24;i++){const e=el('i','','');const z=2+Math.random()*4;e.style.cssText=`left:${Math.random()*96}%;--s:${z}px;animation-duration:${6+Math.random()*7}s;animation-delay:${Math.random()*8}s`;fl.append(e)}
 requestAnimationFrame(()=>M.classList.add('on'));
 const intro=$('#intro');intro.classList.add('m-go');document.body.classList.add('reel');
 const timers=[];const T=(ms,f)=>timers.push(setTimeout(f,ms));
 let t=500,finished=false;
 const sc=reduced?[SCENES[4],SCENES[5]]:SCENES;
 sc.forEach((s,si)=>{T(t,()=>{bell(NOTES[si%NOTES.length],0);if(si>1)bell(NOTES[si%NOTES.length]/2,.35,.05);stage.innerHTML='';const d=el('div','m-card '+s.c,s.t.split('<br>').map((l,i)=>`<span style="--i:${i}">${l}</span>`).join(''));d.style.animationDuration=s.d+'ms';stage.append(d);
   if(s.burst&&window.sparkle)sparkle.burst(innerWidth/2,innerHeight/2,40,.9,1);
   if(window.sfx&&sfx.play)try{sfx.play('tap')}catch(e){}});t+=s.d});
 // finale: giant 18 zooms toward the camera and swallows the screen, site appears underneath
 T(t,()=>{[523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>bell(f,i*.08,.1,3.4));stage.innerHTML='<div class="m-18">18</div>';M.classList.add('zoom');if(window.sparkle)sparkle.burst(innerWidth/2,innerHeight/2,120,1.6,1)});
 T(t+900,()=>{document.body.classList.remove('reel');if(window.revealSite)revealSite();document.body.classList.add('zoomed')});
 T(t+1900,()=>{M.classList.add('gone')});
 T(t+3000,()=>{finish()});
 function finish(){if(finished)return;finished=true;document.body.classList.remove('reel');try{setTimeout(()=>ac&&ac.close(),3500)}catch(e){}M.remove();document.body.classList.remove('zoomed')}
 $('.m-skip',M).onclick=e=>{e.stopPropagation();timers.forEach(clearTimeout);document.body.classList.remove('reel');if(window.revealSite)revealSite();M.classList.add('gone');document.body.classList.add('zoomed');setTimeout(finish,1100)};
}
btn.addEventListener('click',run);
})();
