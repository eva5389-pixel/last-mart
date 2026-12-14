'use strict';
const CACHE='last-mart-app-build-16';
const SHELL=["/index.html", "/mall.webmanifest", "/mall-app-180.png", "/mall-app-192.png", "/mall-mobile.css?v=polish5", "/mall-online.css?v=app1", "/mall-pwa.css?v=stable7", "/mall-pwa.js?v=retail12", "/playcanvas.min.js", "/mall-details.js", "/mall-npc-steering.js?v=floors1", "/mall-actor-gaze.js", "/mall-watch.js?v=npc-props", "/mall-action-timing.js?v=grasp15", "/mall-film-aisle.js?v=polish5", "/mall-npc-props.js", "/mall-mobile.js?v=polish5", "/mall-peer.js?v=1", "/mall-online.js?v=ball11", "/mall-hit-cue.js?v=owner7", "/mall-demo-recorder.js?v=1", "/mall-floors.js?v=1", "/mall-basketball.js?v=2", "/mall-contact.js?v=1", "/mall-spatial.js?v=1", "/afterMall.js?v=walk16", "/mall-app-512.png", "/mall-app-mask-512.png"];
const GAME=["/MallFinalYouth.mobile.glb?v=1", "/MallFinalExplorer.mobile.glb?v=1", "/FP_Youth.glb?v=soft-elbow", "/FP_Explorer.glb?v=soft-elbow", "/T_Mall_BackpackCanvas_MeshyReuse.png", "/props/SM_Mall_BaseballBat.glb?v=unreal1", "/props/SM_Mall_Basketball.glb?v=unreal1", "/props/SM_Mall_FoamTagToy.glb?v=unreal1", "/props/SM_Mall_FryingPan.glb?v=unreal1", "/props/SM_Mall_FruitKnife_Visual.glb?v=unreal1", "/mall-erhu-canon.mp3?v=1", "/props/RetailCellAA.glb?v=unreal1", "/props/RetailClothingRack.glb?v=unreal1", "/props/RetailPlasticHanger.glb?v=unreal1", "/props/RetailDrinkCup.glb?v=unreal1", "/props/RetailFoldedTee.glb?v=unreal1", "/props/RetailFoodCan.glb?v=unreal1", "/props/RetailHangingTee.glb?v=unreal1", "/props/RetailOatsBox.glb?v=unreal1", "/props/RetailStockedShelf.glb?v=unreal1", "/props/SM_Mall_FireExtinguisher.glb?v=unreal1", "/props/SM_Mall_WineBottle.glb?v=unreal1"];
const ALLOW=new Set([...SHELL,...GAME].map(s=>new URL(s,'https://mall.test').pathname));
const KEY='/index.html';
const isOk=(r)=>r&&r.ok&&r.status===200&&!r.redirected&&r.type!=='opaque';
const isHtml=r=>String(r.headers.get('content-type')||'').includes('text/html');
const put=(cache,key,r)=>{const p=cache.put(key,r);return p.catch(()=>{});};
self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  await cache.addAll(SHELL.map(s=>new Request(s,{cache:'reload',credentials:'same-origin'})));
  await self.skipWaiting();
 })());
});
self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const current=await caches.open(CACHE);
  const older=(await caches.keys()).filter(k=>k.startsWith('last-mart-app-build-')&&k!==CACHE).reverse();
  let retained=true;
  for(const url of GAME){
   if(await current.match(url))continue;
   for(const name of older){
    const previous=await caches.open(name),asset=await previous.match(url);
    if(!isOk(asset)||isHtml(asset))continue;
    // These assets share the exact same versioned URLs across releases.
    try{await current.put(url,asset);}catch(_){retained=false;}
    break;
   }
  }
  if(retained)for(const name of older)await caches.delete(name);
  await self.clients.claim();
 })());
});
function audioRange(r,range){
 return r.arrayBuffer().then(b=>{
  const size=b.byteLength;const m=/^bytes=(\d*)-(\d*)$/i.exec(range.trim());const r416=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  if(!m||(!m[1]&&!m[2])||!size)return r416();
  let start=m[1]?Number(m[1]):Math.max(size-Number(m[2]),0);
  let end=m[1]&&m[2]?Math.min(Number(m[2]),size-1):size-1;
  if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start>=size||start>end)return r416();
  return new Response(b.slice(start,end+1),{status:206,headers:{
   'Content-Type':r.headers.get('content-type')||'audio/mpeg','Content-Range':'bytes '+start+'-'+end+'/'+size,
   'Content-Length':String(end-start+1),'Accept-Ranges':'bytes'
  }});
 });
}
async function navigation(req){
 const cache=await caches.open(CACHE);
 try{
  const r=await fetch(req,{cache:'no-cache'});
  if(isOk(r)&&isHtml(r))await put(cache,KEY,r.clone());
  return r;
 }catch(e){
  return await cache.match(KEY)||new Response('目前離線，請先連線下載《末日超市》的離線檔。',{status:503,headers:{'Content-Type':'text/plain;charset=utf-8'}});
 }
}
async function file(req,u){
 const cache=await caches.open(CACHE);
 const range=req.headers.get('Range'), media=/\.(?:mp3|glb|png)$/i.test(u.pathname);
 if(media){
  const local=await cache.match(req.url);
  if(local)return range?audioRange(local,range):local;
  if(GAME.some(key=>new URL(key,self.location.origin).href===req.url)){
   for(const name of (await caches.keys()).reverse()){
    if(name===CACHE||!name.startsWith('last-mart-app-build-'))continue;
    const former=await (await caches.open(name)).match(req.url);
    if(isOk(former)&&!isHtml(former))return range?audioRange(former,range):former;
   }
  }
 }
 try{
  const r=await fetch(req,/\.(?:js|css|webmanifest)$/i.test(u.pathname)?{cache:'no-cache'}:undefined);
  if(isOk(r)&&!isHtml(r)&&!range)await put(cache,req.url,r.clone());
  return r;
 }catch(e){
  const r=await cache.match(req.url)||await cache.match(u.pathname,{ignoreSearch:true});
  if(r)return range?audioRange(r,range):r;
  return new Response('',{status:503,statusText:'Asset not downloaded'});
 }
}
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin)return;
 if(r.mode==='navigate'&&(u.pathname==='/'||u.pathname===KEY)){event.respondWith(navigation(r));return;}
 if(ALLOW.has(u.pathname)&&u.pathname!==KEY)event.respondWith(file(r,u));
});
self.addEventListener('message',event=>{
 if(!event.ports?.[0]||event.data?.type!=='MALL_SAVE_OFFLINE')return;
 const port=event.ports[0];
 event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  let done=0;
  const all=[...new Set([...SHELL,...GAME])],total=all.length;
  try{
   for(const key of all){
    if(!(await cache.match(key))){
     const r=await fetch(new Request(key,{cache:'reload',credentials:'same-origin'}));
     if(!isOk(r)||(key!==KEY&&isHtml(r)))throw new Error(key);
     await cache.put(key,r);
    }
    port.postMessage({type:'progress',done:++done,total});
   }
   for(const key of all)if(!await cache.match(key))throw new Error('storage');
   port.postMessage({type:'downloaded'});
  }catch(e){port.postMessage({type:'error'});}
 })());
});
