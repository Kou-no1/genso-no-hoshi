// Independent first-pass renderer. No persistence or learning/answer logic.
// Coordinates are supplied by the caller; colors/radii are presentation only.
let threePromise;
export function loadThree(){
 if(!threePromise)threePromise=import("../vendor/three/three.module.min.js").catch(e=>{threePromise=null;throw e;});
 return threePromise;
}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const defaultView=()=>({yaw:30,pitch:15,zoom:1,quality:"low",selected:null});
export function viewAction(state,action,value){
 const n=Number(value);
 switch(action){
 case "yaw":return Number.isFinite(n)?{...state,yaw:((state.yaw+n)%360+360)%360}:state;
 case "pitch":return Number.isFinite(n)?{...state,pitch:clamp(state.pitch+n,-90,90)}:state;
 case "zoom":return Number.isFinite(n)&&n>0?{...state,zoom:clamp(n,.7,1.6)}:state;
 case "front":return {...state,yaw:0,pitch:0};
 case "side":return {...state,yaw:90,pitch:0};
 case "top":return {...state,yaw:0,pitch:90};
 case "reset":return {...defaultView(),quality:state.quality,...(Object.hasOwn(state,"wire")?{wire:state.wire}:{})};
 case "wire":return Object.hasOwn(state,"wire")?{...state,wire:!state.wire}:state;
 case "quality":return ["low","normal"].includes(value)?{...state,quality:value}:state;
 case "select":return value===null||Number.isInteger(value)&&value>=0?{...state,selected:value}:state;
 default:return state;
 }
}
export function createModelViewer(THREE,host,model,{onView=()=>{},onFailure=()=>{},initial=defaultView()}={}){
 const atoms=model.atoms;
 if(!Array.isArray(atoms)||!atoms.length||atoms.length>256||atoms.some(a=>![a.x,a.y,a.z,a.radius].every(Number.isFinite)||a.radius<=0))throw Error("invalid model");
 let state={...initial,...(model.edges?.length?{wire:model.showEdges!==false}:{})},renderer=null,scene=null,group=null,observer=null,frame=0,disposed=false,failed=false;
 const geometries=new Set(),materials=new Set(),textures=new Set(),meshes=[],pointers=new Map(),selectedLabels=new Map();
 const listen=[];let dragMoved=false;
 const bind=(target,type,fn,options)=>{target.addEventListener(type,fn,options);listen.push(()=>target.removeEventListener(type,fn,options));};
 const vec=a=>new THREE.Vector3(a.x,a.y,a.z);
 const material=(color,opts={})=>{const m=new THREE.MeshStandardMaterial({color,roughness:.43,metalness:.06,...opts});materials.add(m);return m;};
 const geom=g=>{geometries.add(g);return g;};
 let camera,highlight,wire,lastWidth=0,lastHeight=0,lastDpr=0;
 function dispose(){
  if(disposed)return;disposed=true;cancelAnimationFrame(frame);observer?.disconnect();for(const fn of listen)fn();pointers.clear();
  for(const mesh of meshes)if(mesh.isInstancedMesh)mesh.dispose();
  for(const t of textures)t.dispose();for(const m of materials)m.dispose();for(const g of geometries)g.dispose();
  if(renderer){renderer.dispose();renderer.forceContextLoss();renderer.domElement.remove();}
 }
 function fail(){if(failed||disposed)return;failed=true;dispose();onFailure();}
 function draw(){
  frame=0;if(disposed||document.hidden)return;
  try{
   const w=Math.max(1,host.clientWidth),h=Math.max(1,host.clientHeight),aspect=w/h;
   if(w<2||h<2)return;
   const dpr=Math.min(window.devicePixelRatio||1,state.quality==="normal"?1.5:1);
   if(dpr!==lastDpr){renderer.setPixelRatio(dpr);lastDpr=dpr;lastWidth=0;}
   if(w!==lastWidth||h!==lastHeight){renderer.setSize(w,h,false);lastWidth=w;lastHeight=h;}
   const half=1.62,wide=Math.max(1,aspect),tall=Math.max(1,1/aspect);
   camera.left=-half*wide;camera.right=half*wide;camera.top=half*tall;camera.bottom=-half*tall;camera.zoom=state.zoom;camera.updateProjectionMatrix();
   group.rotation.set(THREE.MathUtils.degToRad(state.pitch),THREE.MathUtils.degToRad(state.yaw),0,"XYZ");
   const chosen=atoms[state.selected];
   highlight.visible=!!chosen;
   if(chosen){highlight.position.copy(vec(chosen));highlight.scale.setScalar(chosen.radius*1.13);}
   if(wire)wire.visible=state.wire;
   for(const [symbol,sprite] of selectedLabels){sprite.visible=!!chosen&&chosen.label===symbol;if(sprite.visible){sprite.position.copy(vec(chosen));sprite.position.y+=chosen.radius+.08;}}
   renderer.render(scene,camera);
   host.dataset.drawCalls=String(renderer.info.render.calls);host.dataset.triangles=String(renderer.info.render.triangles);host.dataset.modelSites=String(atoms.length);
  }catch{fail();}
 }
 function schedule(){if(!disposed&&!frame&&!document.hidden)frame=requestAnimationFrame(draw);}
 function update(action,value){
  if(disposed)return state;
  if(action==="select"&&value!==null&&(!Number.isInteger(value)||value>=atoms.length))return state;
  state=viewAction(state,action,value);onView({...state});schedule();return state;
 }
 function labelSprite(a,visible=true){
  const c=document.createElement("canvas");c.width=128;c.height=64;
  const ctx=c.getContext("2d");if(!ctx)return;
  ctx.font="bold 36px sans-serif";ctx.textAlign="center";ctx.textBaseline="middle";ctx.lineWidth=6;ctx.strokeStyle="#132e43";ctx.fillStyle="#ffffff";
  ctx.strokeText(a.label,64,32);ctx.fillText(a.label,64,32);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;textures.add(t);
  const mat=new THREE.SpriteMaterial({map:t,transparent:true,depthTest:true,depthWrite:false});materials.add(mat);
  const sprite=new THREE.Sprite(mat);sprite.position.copy(vec(a));sprite.position.y+=a.radius+.12;sprite.scale.set(a.labelScale??.46,(a.labelScale??.46)/2,1);sprite.visible=visible;group.add(sprite);return sprite;
 }
 try{
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:"low-power"});
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.setClearColor(0x122a40,1);
  renderer.domElement.setAttribute("aria-hidden","true");renderer.domElement.style.touchAction="none";host.append(renderer.domElement);
  scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-2,2,2,-2,.1,30);camera.position.set(0,0,7);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xf4f8ff,0x516779,2.1));const key=new THREE.DirectionalLight(0xffffff,2.6);key.position.set(3,4,5);scene.add(key);
  const fill=new THREE.DirectionalLight(0x8fcaff,1.2);fill.position.set(-4,1,-2);scene.add(fill);
  group=new THREE.Group();scene.add(group);
  const sphere=geom(new THREE.SphereGeometry(1,20,14));
  const cylinder=geom(new THREE.CylinderGeometry(1,1,1,10));
  const bondMat=material(0xb5c9d9),resMat=material(0xe6bc70);
  for(const [i,j,order] of model.bonds){
   const a=vec(atoms[i]),b=vec(atoms[j]),diff=b.clone().sub(a),len=diff.length();
   if(!len)continue;const axis=diff.clone().normalize();
   const ref=Math.abs(axis.y)<.9?new THREE.Vector3(0,1,0):new THREE.Vector3(1,0,0),perp=new THREE.Vector3().crossVectors(axis,ref).normalize();
   const n=order===1.5?1:order, offsets=n===3?[-.095,0,.095]:n===2?[-.06,.06]:[0];
   for(const offset of offsets){const rod=new THREE.Mesh(cylinder,order===1.5?resMat:bondMat);rod.position.copy(a).add(b).multiplyScalar(.5).addScaledVector(perp,offset);rod.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),axis);rod.scale.set(.042,len,.042);group.add(rod);}
  }
  const atomMaterials=new Map();
  if(model.instanced){
   // One draw call per particle color. Geometry is the same as individual spheres.
   const groups=new Map();
   atoms.forEach((a,i)=>{if(!groups.has(a.color))groups.set(a.color,[]);groups.get(a.color).push(i);});
   for(const [color,indices] of groups){
    const mesh=new THREE.InstancedMesh(sphere,material(color),indices.length),dummy=new THREE.Object3D();
    indices.forEach((i,j)=>{const a=atoms[i];dummy.position.copy(vec(a));dummy.scale.setScalar(a.radius);dummy.updateMatrix();mesh.setMatrixAt(j,dummy.matrix);});
    mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere();mesh.userData.indices=indices;group.add(mesh);meshes.push(mesh);
   }
  }else{
   atoms.forEach((a,i)=>{if(!atomMaterials.has(a.color))atomMaterials.set(a.color,material(a.color));const mesh=new THREE.Mesh(sphere,atomMaterials.get(a.color));mesh.position.copy(vec(a));mesh.scale.setScalar(a.radius);mesh.userData.index=i;group.add(mesh);meshes.push(mesh);});
  }
  for(const a of atoms){
   if(model.labelMode==="selected"){if(!selectedLabels.has(a.label)){const sprite=labelSprite(a,false);if(sprite)selectedLabels.set(a.label,sprite);}}
   else labelSprite(a);
  }
  if(model.edges?.length){
   const positions=model.edges.flatMap(([a,b])=>[a.x,a.y,a.z,b.x,b.y,b.z]);
   const line=geom(new THREE.BufferGeometry());line.setAttribute("position",new THREE.Float32BufferAttribute(positions,3));
   const lm=new THREE.LineBasicMaterial({color:0xa4c4da,transparent:true,opacity:.75});materials.add(lm);
   wire=new THREE.LineSegments(line,lm);wire.visible=state.wire;group.add(wire);
  }
  const hmat=new THREE.MeshBasicMaterial({color:0xffd17a,wireframe:true});materials.add(hmat);highlight=new THREE.Mesh(sphere,hmat);highlight.visible=false;group.add(highlight);
  const canvas=renderer.domElement,ray=new THREE.Raycaster();
  const pairDistance=()=>{const a=[...pointers.values()];return a.length===2?Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y):0;};
  bind(canvas,"pointerdown",e=>{if(pointers.size>=2)return;if(!pointers.size)dragMoved=false;else dragMoved=true;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture?.(e.pointerId);});
  bind(canvas,"pointermove",e=>{
   const last=pointers.get(e.pointerId);if(!last)return;const before=pairDistance(),dx=e.clientX-last.x,dy=e.clientY-last.y;
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(Math.abs(dx)+Math.abs(dy)>1)dragMoved=true;
   if(pointers.size===2){const after=pairDistance();if(before>0&&after>0)update("zoom",state.zoom*after/before);}
   else if(dx||dy){state=viewAction(viewAction(state,"yaw",dx*.45),"pitch",dy*.45);onView({...state});schedule();}
  });
  bind(canvas,"pointerup",e=>{
   if(pointers.has(e.pointerId)&&!dragMoved&&pointers.size===1){const r=canvas.getBoundingClientRect();scene.updateMatrixWorld(true);ray.setFromCamera(new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),camera);const hit=ray.intersectObjects(meshes,false)[0];if(hit){const index=hit.object.isInstancedMesh?hit.object.userData.indices[hit.instanceId]:hit.object.userData.index;if(Number.isInteger(index))update("select",index);}}
   pointers.delete(e.pointerId);
  });
  for(const type of ["pointercancel","lostpointercapture"])bind(canvas,type,e=>pointers.delete(e.pointerId));
  bind(canvas,"webglcontextlost",e=>{e.preventDefault();fail();});
  bind(host,"keydown",e=>{const map={ArrowLeft:["yaw",-15],ArrowRight:["yaw",15],ArrowUp:["pitch",15],ArrowDown:["pitch",-15],"+":["zoom",state.zoom+.1],"=":["zoom",state.zoom+.1],"-":["zoom",state.zoom-.1],Home:["reset"]};if(map[e.key]){e.preventDefault();update(...map[e.key]);}});
  bind(document,"visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else schedule();});
  if(typeof ResizeObserver!=="undefined"){observer=new ResizeObserver(schedule);observer.observe(host);}else bind(window,"resize",schedule);
  onView({...state});draw();
  if(disposed)throw Error("renderer failed");
  return {update,dispose,get state(){return {...state};}};
 }catch(e){dispose();throw e;}
}
