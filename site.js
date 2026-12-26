// Videos on screen play silently from light copies. Tapping one loads the full version, restarts it with sound and silences the rest.
const tiles=[...document.querySelectorAll('.t')];
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const play=v=>v.play().catch(()=>{});
function sound(t,on){
  t.classList.toggle('live',on);
  t.querySelector('video').muted=!on;
  t.setAttribute('aria-label',(on?'Turn sound off: ':'Play with sound: ')+t.dataset.name);
}
tiles.forEach(t=>{
  const v=t.querySelector('video'),bar=t.querySelector('.b');
  v.muted=true;
  t.onclick=()=>{
    const on=v.muted;
    tiles.forEach(o=>o!==t&&sound(o,false));
    sound(t,on);
    if(on){
      if(v.dataset.full){v.src=v.dataset.full;delete v.dataset.full}
      v.currentTime=0;
    }
    play(v);
  };
  v.ontimeupdate=()=>{bar.style.width=(v.duration?100*v.currentTime/v.duration:0)+'%'};
});
const io=new IntersectionObserver(es=>es.forEach(e=>{
  const v=e.target.querySelector('video');
  if(e.isIntersecting){if(!calm)play(v)}
  else{v.pause();sound(e.target,false)}
}),{threshold:.25});
tiles.forEach(t=>io.observe(t));
