(()=>{
 const audio=new Audio();
 audio.preload='none';
 audio.loop=false;
 audio.volume=0;
 let current=-1, request=0;
 const list=$('#mList'),toggle=$('#mBtn'),panel=$('#mPanel'),play=$('#mPlay'),mute=$('#mMute'),volume=$('#mVol'),title=$('#mTitle'),note=$('#mNote');
 const MUSIC_SCALE=.5;                 
 let userVol=Number(volume.value);
 const S={fade:0,duck:1},raf={};
 const apply=()=>{audio.volume=Math.min(1,Math.max(0,userVol*MUSIC_SCALE*S.fade*S.duck))};
 const tween=(k,to,ms)=>new Promise(res=>{
   cancelAnimationFrame(raf[k]);const from=S[k],t0=performance.now();
   if(ms<=0||from===to){S[k]=to;apply();return res()}
   const step=n=>{const p=Math.min(1,(n-t0)/ms),e=p*p*(3-2*p);S[k]=from+(to-from)*e;apply();if(p<1)raf[k]=requestAnimationFrame(step);else res()};
   raf[k]=requestAnimationFrame(step);
 });
 window.musicDuck=()=>{};
 const buttons=[];
 const paint=()=>{
   const playing=!audio.paused&&!audio.ended;
   toggle.classList.toggle('playing',playing);
   play.textContent=playing?'❚❚':'▶';
   play.setAttribute('aria-label',playing?'Pause music':'Play music');
   mute.textContent=audio.muted?'🔇':'🔊';
   buttons.forEach((b,i)=>{
     const active=i===current;
     b.classList.toggle('on',active);
     b.setAttribute('aria-current',active?'true':'false');
     b.setAttribute('aria-pressed',active?'true':'false');
   });
 };
 const select=async i=>{
   if(i<0||i>=TRACKS.length)return;
   const token=++request,track=TRACKS[i];
   if(!audio.paused&&audio.currentTime>0)await tween('fade',0,350);
   if(token!==request)return;
   audio.pause();
   S.fade=0;apply();
   try{audio.currentTime=0}catch(e){}
   current=i;
   title.textContent=track.title;
   note.textContent='Loading…';
   paint();
   audio.src=track.src;
   audio.load();
   try{
     await audio.play();
     if(token!==request)return;
     note.textContent='';
     tween('fade',1,1800);
   }catch(err){
     if(token!==request)return;
     note.textContent='Could not play this track. Check that the MP3 exists at '+track.src;
   }
   paint();
 };
 TRACKS.forEach((track,i)=>{
   const li=el('li'),b=el('button','',track.title);
   b.type='button';
   b.dataset.track=String(i);
   b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();select(i)});
   li.append(b);list.append(li);buttons.push(b);
 });
 list.addEventListener('click',e=>{
   const b=e.target.closest('button[data-track]');
   if(b&&!buttons.includes(b))select(Number(b.dataset.track));
 });
 toggle.addEventListener('click',e=>{
   e.preventDefault();e.stopPropagation();
   panel.hidden=!panel.hidden;
   toggle.setAttribute('aria-expanded',String(!panel.hidden));
 });
 panel.addEventListener('click',e=>e.stopPropagation());
 play.addEventListener('click',async()=>{
   if(current<0){await select(0);return}
   if(audio.paused){
     try{S.fade=0;apply();await audio.play();note.textContent='';tween('fade',1,1200)}catch(e){note.textContent='Could not resume this track.'}
   }else{await tween('fade',0,500);audio.pause()}
   paint();
 });
 mute.addEventListener('click',()=>{audio.muted=!audio.muted;paint()});
 volume.addEventListener('input',()=>{userVol=Number(volume.value);apply();if(userVol>0&&audio.muted)audio.muted=false;paint()});
 audio.addEventListener('play',paint);
 audio.addEventListener('pause',paint);
 audio.addEventListener('ended',paint);
 audio.addEventListener('error',()=>{note.textContent=current<0?'':`Track unavailable: ${TRACKS[current].src}`;paint()});
 window.startMusic=async()=>{
   if(current>=0||!TRACKS.length)return;
   userVol=Number(volume.value);
   await select(0);
 };
 window.musicPlayer={select,get current(){return current},get audio(){return audio}};
 paint();
})();