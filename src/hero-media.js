import {heroMediaRegistered,fallbackPoster,heroPoster,heroSources} from "./hero-registry.js";
// Static fallback until the complete reviewed asset set is registered. Never fetch unregistered media.
export function mountHeroMedia(root=document,{registered=heroMediaRegistered}={}){
 const clean=[];
 for(const host of root.querySelectorAll("[data-hero-media]")){
  const v=host.querySelector("[data-hero-video]"),button=host.querySelector("[data-hero-toggle]"),poster=host.querySelector("[data-hero-poster]");
  if(!v||!button||!poster)continue;
  const prefix=host.dataset.heroPrefix==="../"?"../":"./";
  if(!registered){button.hidden=true;continue;}
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)"),mobile=window.matchMedia("(max-width: 680px)");
  let loaded=false,userPaused=false,blocked=false,disposed=false,inView=true,attempt=0;
  const cleanup=[];const on=(target,type,handler)=>{if(!target?.addEventListener)return;target.addEventListener(type,handler);cleanup.push(()=>target.removeEventListener(type,handler));};
  const allowed=()=>!reduced.matches&&!navigator.connection?.saveData&&navigator.onLine!==false&&!blocked;
  const hide=()=>host.classList.remove("hero-is-playing");
  function update(){button.hidden=!allowed();button.textContent=userPaused?"動画を再生":"動画を停止";button.setAttribute("aria-pressed",String(userPaused));}
  function load(){if(loaded)return;loaded=true;v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload="none";for(const [name,type] of heroSources[mobile.matches?"mobile":"desktop"]){const x=document.createElement("source");x.src=prefix+"assets/hero/"+name;x.type=type;v.append(x);}v.load();}
  function sync(){if(disposed)return;update();if(!allowed()||userPaused||document.hidden||!inView){attempt++;v.pause();hide();return;}load();const n=++attempt;try{v.play()?.catch(()=>{if(disposed||n!==attempt)return;blocked=true;hide();update();});}catch{blocked=true;hide();update();}}
  on(poster,"error",()=>{if(!poster.src.endsWith(fallbackPoster))poster.src=prefix+fallbackPoster;});
  if(!poster.getAttribute("src")?.endsWith(heroPoster))poster.src=prefix+heroPoster;
  on(v,"playing",()=>{if(allowed()&&!userPaused&&!document.hidden&&inView)host.classList.add("hero-is-playing");});
  on(v,"error",()=>{blocked=true;hide();update();});
  on(button,"click",()=>{userPaused=!userPaused;sync();});
  on(reduced,"change",sync);on(document,"visibilitychange",sync);on(window,"offline",sync);on(window,"online",()=>{if(blocked){loaded=false;v.replaceChildren();}blocked=false;sync();});on(navigator.connection,"change",sync);
  let observer;if(typeof IntersectionObserver==="function"){observer=new IntersectionObserver(entries=>{inView=entries.some(e=>e.isIntersecting);sync();},{threshold:0});observer.observe(host);}
  sync();clean.push(()=>{disposed=true;attempt++;observer?.disconnect();cleanup.forEach(fn=>fn());v.pause();v.removeAttribute("src");v.replaceChildren();v.load();});
 }
 return ()=>clean.forEach(fn=>fn());
}
if(typeof document!=="undefined"&&document.querySelector("[data-museum-guide]"))mountHeroMedia(document);
