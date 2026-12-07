(()=>{
const mobile=matchMedia('(max-width:680px)');
for(const [selector,label] of [['#colourway-gallery','Model looks'],['#use-gallery','Other uses'],['#products','Fabric collections']]){
 const track=document.querySelector(selector);if(!track)continue;
 const controls=document.createElement('div');controls.className='mobile-slider-controls';
 const status=document.createElement('span');status.className='slider-status';status.setAttribute('aria-live','polite');
 const meter=document.createElement('div');meter.className='slider-meter';meter.setAttribute('aria-hidden','true');meter.innerHTML='<span></span>';
 const buttons=document.createElement('div');buttons.className='slider-buttons';
 const prev=document.createElement('button'),next=document.createElement('button');prev.type=next.type='button';prev.textContent='Previous';next.textContent='Next';prev.setAttribute('aria-label','Previous '+label.toLowerCase());next.setAttribute('aria-label','Next '+label.toLowerCase());buttons.append(prev,next);controls.append(status,meter,buttons);track.after(controls);
 let index=0,scheduled=false;
 const cards=()=>Array.from(track.children);
 function update(){scheduled=false;const slides=cards();if(!slides.length){controls.hidden=true;return}controls.hidden=slides.length<2;const center=track.scrollLeft+track.clientWidth/2;let distance=Infinity;slides.forEach((slide,i)=>{const midpoint=slide.offsetLeft-track.offsetLeft+slide.offsetWidth/2;const d=Math.abs(midpoint-center);if(d<distance){distance=d;index=i}});slides.forEach((slide,i)=>{slide.classList.toggle('is-slide-active',i===index);if(mobile.matches){slide.setAttribute('role','group');slide.setAttribute('aria-roledescription','slide');slide.setAttribute('aria-label',label+' '+(i+1)+' of '+slides.length)}else{slide.removeAttribute('role');slide.removeAttribute('aria-roledescription');slide.removeAttribute('aria-label')}});status.textContent=(index+1)+' / '+slides.length;meter.style.setProperty('--slide-progress',(index+1)/slides.length);prev.disabled=index===0;next.disabled=index===slides.length-1;track.tabIndex=mobile.matches?0:-1;track.setAttribute('aria-label',label+(mobile.matches?' — swipe to explore':''));}
 function move(delta){const slides=cards(),target=slides[Math.max(0,Math.min(slides.length-1,index+delta))];if(!target)return;const left=target.offsetLeft-track.offsetLeft-(track.clientWidth-target.clientWidth)/2;track.scrollTo({left:Math.max(0,left),behavior:window.motionPaused?'instant':'smooth'})}
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);track.addEventListener('keydown',e=>{if(!mobile.matches||e.target!==track)return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}});
 track.addEventListener('scroll',()=>{if(!scheduled){scheduled=true;requestAnimationFrame(update)}},{passive:true});
 new MutationObserver(()=>{track.scrollLeft=0;index=0;requestAnimationFrame(update)}).observe(track,{childList:true});
 new ResizeObserver(update).observe(track);mobile.addEventListener('change',update);update();
 if(selector==='#colourway-gallery'){
  let visible=false,touching=false,resumeAt=0;
  status.setAttribute('aria-live','off');
  const defer=()=>{resumeAt=Date.now()+8000};
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting},{threshold:.35}).observe(track);
  track.addEventListener('pointerdown',()=>{touching=true;defer()});
  document.addEventListener('pointerup',()=>{touching=false});
  document.addEventListener('pointercancel',()=>{touching=false});
  controls.addEventListener('click',defer);track.addEventListener('keydown',defer);
  setInterval(()=>{
   const focused=document.activeElement;
   const keyboardFocus=focused?.matches?.(':focus-visible')&&(track.contains(focused)||controls.contains(focused));
   if(!mobile.matches||!visible||document.hidden||window.motionPaused||touching||keyboardFocus||Date.now()<resumeAt||document.querySelector('dialog[open]'))return;
   if(cards().length>1)move(index===cards().length-1?-index:1);
  },4500);
 }
}
})();
