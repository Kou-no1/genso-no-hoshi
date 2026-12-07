// The browser controls install eligibility. No forced reload while studying.
let installPrompt=null,registration=null;
const pwaNotify=()=>window.dispatchEvent(new Event("genso-pwa-change"));
export const canInstall=()=>Boolean(installPrompt);
export const hasUpdate=()=>Boolean(registration?.waiting&&typeof navigator!=="undefined"&&navigator.serviceWorker?.controller);
export const offlineReady=()=>Boolean(typeof navigator!=="undefined"&&navigator.serviceWorker?.controller);
export async function requestInstall(){if(!installPrompt)return false;const prompt=installPrompt;installPrompt=null;pwaNotify();await prompt.prompt();return (await prompt.userChoice).outcome==="accepted"}
export function requestUpdate(){if(!hasUpdate())return false;registration.waiting.postMessage({type:"SKIP_WAITING"});return true}
export function initPwa(){
 window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();installPrompt=e;pwaNotify()});
 window.addEventListener("appinstalled",()=>{installPrompt=null;pwaNotify()});
 if(!("serviceWorker" in navigator)||!window.isSecureContext)return;
 let reloadRequested=false;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{pwaNotify();if(reloadRequested)location.reload()});
 window.addEventListener("genso-update-accepted",()=>{reloadRequested=true});
 navigator.serviceWorker.register("./sw.js",{scope:"./"}).then(reg=>{
 registration=reg;pwaNotify();reg.addEventListener("updatefound",()=>{const worker=reg.installing;worker?.addEventListener("statechange",()=>{if(worker.state==="installed")pwaNotify()})});
 }).catch(()=>{});
}
