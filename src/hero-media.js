import {heroMediaRegistered,fallbackPoster,heroPoster,heroSources} from "./hero-registry.js";
// Session-only preference survives SPA navigation; never writes to a learner's saved data.
const sessionPreference={paused:false};
export function mountHeroMedia(root=document,{registered=heroMediaRegistered,preference=sessionPreference}={}){
 const clean=[];
 for(const host of root.querySelectorAll("[data-hero-media]")){
  const v=host.querySelector("[data-hero-video]"),button=host.querySelector("[data-hero-toggle]"),poster=host.querySelector("[data-hero-poster]");
  if(!v||!button||!poster)continue;
  const prefix=host.dataset.heroPrefix==="../"?"../":"./";
  if(!registered){button.hidden=true;continue;}
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)"),mobile=window.matchMedia("(max-width: 680px)");
  let mode=null,retry=false,disposed=false,inView=true,epoch=0,pending=false;
  const cleanup=[],on=(target,type,handler)=>{if(!target?.addEventListener)return;target.addEventListener(type,handler);cleanup.push(()=>target.removeEventListener(type,handler));};
  const allowed=()=>!reduced.matches&&!navigator.connection?.saveData&&navigator.onLine!==false;
  const eligible=()=>allowed()&&!preference.paused&&!retry&&!document.hidden&&inView;
  const desiredMode=()=>mobile.matches?"mobile":"desktop";
  const hide=()=>host.classList.remove("hero-is-playing");
  function update(){button.hidden=!allowed();button.textContent=retry?"動画を再試行":preference.paused?"動画を再生":"動画を停止";button.setAttribute("aria-pressed",String(preference.paused));}
  function halt(){epoch++;pending=false;v.pause();hide();}
  function unload(){halt();mode=null;v.removeAttribute("src");v.replaceChildren();v.load();}
  function load(){
   const wanted=desiredMode();if(mode===wanted)return;
   if(mode!==null)unload();
   mode=wanted;v.muted=true;v.defaultMuted=true;v.loop=true;v.playsInline=true;v.preload="none";
   for(const [name,type] of heroSources[wanted]){const x=document.createElement("source");x.src=prefix+"assets/hero/"+name;x.type=type;v.append(x);}v.load();
  }
  function fail(n){if(disposed||n!==epoch)return;retry=true;halt();update();}
  function sync(){
   if(disposed)return;update();
   if(!allowed()){if(mode!==null)unload();else halt();return;}
   if(!eligible()){halt();return;}
   load();if(pending||v.paused===false)return;
   const n=++epoch;pending=true;
   try{Promise.resolve(v.play()).then(()=>{if(!disposed&&n===epoch)pending=false;},()=>fail(n));}catch{fail(n);}
  }
  on(poster,"error",()=>{if(!poster.src.endsWith(fallbackPoster))poster.src=prefix+fallbackPoster;});
  if(!poster.getAttribute("src")?.endsWith(heroPoster))poster.src=prefix+heroPoster;
  on(v,"playing",()=>{if(!disposed&&eligible())host.classList.add("hero-is-playing");else{v.pause();hide();}});
  on(v,"pause",hide);
  on(v,"error",()=>{if(!disposed&&mode!==null)fail(epoch);});
  on(button,"click",()=>{
   if(!allowed()||disposed)return;
   if(retry){retry=false;preference.paused=false;unload();}
   else preference.paused=!preference.paused;
   sync();
  });
  on(mobile,"change",()=>{if(mode!==null&&mode!==desiredMode())unload();sync();});
  on(reduced,"change",sync);on(document,"visibilitychange",sync);on(window,"offline",sync);
  on(window,"online",()=>{if(retry){retry=false;unload();}sync();});on(navigator.connection,"change",sync);
  let observer;if(typeof IntersectionObserver==="function"){observer=new IntersectionObserver(entries=>{inView=entries.some(e=>e.isIntersecting);sync();},{threshold:0});observer.observe(host);}
  sync();clean.push(()=>{disposed=true;observer?.disconnect();cleanup.forEach(fn=>fn());unload();});
 }
 return ()=>clean.forEach(fn=>fn());
}
if(typeof document!=="undefined"&&document.querySelector("[data-museum-guide]"))mountHeroMedia(document);
