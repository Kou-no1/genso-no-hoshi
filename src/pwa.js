// The browser controls install eligibility. No forced reload while studying.
let installPrompt=null,registration=null,phase="preparing",reloadRequested=false;
const pwaNotify=()=>window.dispatchEvent(new Event("genso-pwa-change"));
const supported=()=>typeof navigator!=="undefined"&&"serviceWorker" in navigator&&typeof window!=="undefined"&&window.isSecureContext;
export const canInstall=()=>Boolean(installPrompt);
export const ownController=()=>{try{return supported()&&navigator.serviceWorker.controller?.scriptURL===new URL("./sw.js",location.href).href}catch{return false}};
export const offlineReady=()=>Boolean(ownController());
export const hasUpdate=()=>Boolean(registration?.waiting&&ownController());
export const pwaStatus=()=>hasUpdate()?"update":offlineReady()?"ready":!supported()?"unsupported":phase;
export async function requestInstall(){if(!installPrompt)return false;const prompt=installPrompt;installPrompt=null;pwaNotify();await prompt.prompt();return (await prompt.userChoice).outcome==="accepted"}
export function requestUpdate(){if(!hasUpdate())return false;reloadRequested=true;registration.waiting.postMessage({type:"SKIP_WAITING"});return true}
export async function prepareOffline(){
 if(!supported()){phase="unsupported";pwaNotify();return false}
 phase="preparing";pwaNotify();
 try{
  const reg=await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"});
  registration=reg;
  const watch=worker=>{if(!worker)return;const changed=()=>{if(worker.state==="redundant"&&!ownController())phase="failed";pwaNotify()};worker.addEventListener("statechange",changed);changed()};
  watch(reg.installing);reg.addEventListener("updatefound",()=>watch(reg.installing));
  if(!reg.installing&&!reg.waiting&&!reg.active)phase="failed";
  pwaNotify();return true;
 }catch{phase="failed";pwaNotify();return false}
}
export function initPwa(){
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;pwaNotify()});
 window.addEventListener("appinstalled",()=>{installPrompt=null;pwaNotify()});
 if(!supported()){phase="unsupported";pwaNotify();return}
 navigator.serviceWorker.addEventListener("controllerchange",()=>{pwaNotify();if(reloadRequested&&ownController())location.reload()});
 prepareOffline();
}
