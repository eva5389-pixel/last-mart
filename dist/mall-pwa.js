(function(host){
'use strict';
const stableSize=(prev,w,h,handheld)=>{
 w=Math.round(w);h=Math.round(h);
 if(w<80||h<80)return prev;
 if(handheld&&prev&&Math.abs(prev.w-w)<3)return prev;
 if(prev&&prev.w===w&&prev.h===h)return prev;
 return {w,h};
};
function renderCap(w,h,handheld,fast=false,dpr=1){
 if(!handheld)return 1;
 const size=Math.max(1,w*h),pixelBudget=fast?700000:1250000;
 return Math.min(dpr,fast?1.15:1.62,Math.max(1,Math.sqrt(pixelBudget/size)));
}
function nextDensity(current,cap,fast,fps,streak){
 const floor=Math.min(cap,fast?.90:1.04);
 if(fps<41){const bad=Math.min(2,Math.max(0,-streak)+1);return {ratio:bad===2?Math.max(floor,current-.10):current,streak:bad===2?0:-bad};}
 if(fps>=57){const good=Math.max(0,streak)+1;return {ratio:good>=3?Math.min(cap,current+.10):current,streak:good>=3?0:good};}
 return {ratio:current,streak:0};
}
if(typeof module==='object'&&module.exports){module.exports={stableSize,renderCap,nextDensity};return;}
const q=new URLSearchParams(location.search);
const handheld=q.get('mobile')==='1'||matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
const high=q.get('quality')==='hd';
const installed=()=>matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches||navigator.standalone===true;
// Lock the game app's viewport at launch; leave normal web-page zoom available.
if(handheld&&installed()){
 const viewport=document.querySelector('meta[name="viewport"]');
 if(viewport)viewport.content=viewport.content+', maximum-scale=1, user-scalable=no';
}

let prompt=null,regTask=null,modal=null,measureTask=0,renderSize=null,boundApp=null,lobbyButton=null;
const element=(tag,content)=>{const el=document.createElement(tag);if(content)el.textContent=content;return el;};
function root(){return document.getElementById('mall-surface')||document.body;}
function resizeResolution(app=boundApp){
 if(!app||!renderSize)return;
 app.setCanvasResolution(pc.RESOLUTION_FIXED,renderSize.w,renderSize.h);
}
function qualityCap(){
 const p=renderSize||{w:host.innerWidth||390,h:host.innerHeight||844};
 return renderCap(p.w,p.h,handheld,!high,host.devicePixelRatio||1);
}
function measure(){
 const meter=document.getElementById('mall-viewport-meter');
 if(!meter||(handheld&&host.visualViewport&&Math.abs(host.visualViewport.scale-1)>.03))return;
 const b=meter.getBoundingClientRect(),next=stableSize(renderSize,b.width,b.height,handheld);
 if(!next||next===renderSize)return;
 renderSize=next;
 const stage=root();stage.style.setProperty('--mall-width',next.w+'px');stage.style.setProperty('--mall-height',next.h+'px');
 resizeResolution();
 host.dispatchEvent(new CustomEvent('mallviewportchange',{detail:{width:next.w,height:next.h}}));
}
function queueMeasure(){clearTimeout(measureTask);measureTask=setTimeout(measure,handheld?105:30);}
function connect(app){
 boundApp=app;app.setCanvasFillMode(pc.FILLMODE_NONE);
 app.graphicsDevice.maxPixelRatio=Math.min(qualityCap(),high?1.33:1.03);
 measure();resizeResolution();
}
function setPlaying(on){document.body.classList.toggle('mall-playing',Boolean(on));}
function blockGameZoom(e){
 if(!document.body.classList.contains('mall-playing'))return;
 if(e.target?.closest?.('#game,#mall-mobile')&&(!e.touches||e.touches.length>1)&&e.cancelable)e.preventDefault();
}
for(const type of ['gesturestart','gesturechange','dblclick'])document.addEventListener(type,blockGameZoom,{capture:true,passive:false});
function offlineNetwork(){return navigator.onLine!==false;}
function prepareWorker(){
 if(!('serviceWorker'in navigator)||!isSecureContext)return Promise.resolve(null);
 if(!regTask)regTask=navigator.serviceWorker.register('./mall-worker.js',{scope:'./',updateViaCache:'none'}).catch(()=>null);
 return regTask;
}
if('serviceWorker'in navigator&&isSecureContext)prepareWorker();
function record(){
 try{return localStorage.getItem('mall-offline-ready-pwa1')==='yes';}catch{return false;}
}
function setRecord(){
 try{localStorage.setItem('mall-offline-ready-pwa1','yes');}catch{}
}
function open(){
 if(!modal)buildDialog();
 modal.view.hidden=false;
 modal.instructions.textContent=installed()?'已從主畫面開啟。想離線玩 NPC 模式，可以先下載遊戲檔。':(/iPhone|iPad|iPod/i.test(navigator.userAgent)||(/Mac/.test(navigator.userAgent)&&navigator.maxTouchPoints>1))?'在 Safari 點分享圖示，選「加入主畫面」，保留「以網頁 App 開啟」，再點「加入」。之後從主畫面的《末日超市》圖示開啟。':handheld?'在 Chrome 點右上選單，選「安裝應用程式」或「加入主畫面」。也可以點下方「安裝 App」。':'用手機開這個網址後加入主畫面。也可以在支援的桌面瀏覽器安裝。';
 modal.install.hidden=!prompt||installed();
 modal.output.textContent=record()?'這個瀏覽器已下載離線檔。可重新下載確認。':'離線檔約 30 MB；和朋友連線仍需要網路。';
 modal.save.disabled=!offlineNetwork();
 modal.close.focus({preventScroll:true});
}
function buildDialog(){
 const view=element('div'),box=element('div'),title=element('h2','把《末日超市》裝到主畫面'),instructions=element('p'),actions=element('div'),close=element('button','關閉'),install=element('button','安裝 App'),save=element('button','下載離線檔'),output=element('output'),progress=element('progress');
 view.id='mall-install-panel';view.hidden=true;view.setAttribute('role','dialog');view.setAttribute('aria-modal','true');view.setAttribute('aria-label','安裝末日超市');
 box.className='install-box';actions.className='install-actions';install.className='install-main';close.type=install.type=save.type='button';progress.hidden=true;output.setAttribute('role','status');
 actions.append(install,save,close);box.append(title,instructions,actions,progress,output);view.append(box);root().append(view);
 close.onclick=()=>{view.hidden=true;lobbyButton?.focus({preventScroll:true});};
 view.addEventListener('keydown',e=>{if(e.key==='Escape'){view.hidden=true;lobbyButton?.focus({preventScroll:true});}});
 install.onclick=async()=>{
  if(!prompt)return;const p=prompt;prompt=null;install.hidden=true;
  try{await p.prompt();const result=await p.userChoice;output.textContent=result?.outcome==='accepted'?'已送出安裝。之後從主畫面開啟。':'你仍可以從瀏覽器選單加入主畫面。';}catch{output.textContent='請從瀏覽器選單選擇加入主畫面。';}
 };
 save.onclick=async()=>{
  if(!offlineNetwork()){output.textContent='請先連線再下載。';return;}
  save.disabled=true;progress.hidden=false;progress.removeAttribute('value');output.textContent='正在準備下載…';
  const stop=(msg)=>{output.textContent=msg;save.disabled=false;progress.hidden=true;};
  try{
   const reg=await prepareWorker();if(!reg)throw new Error('unavailable');
   const ready=await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(()=>reject(new Error('worker')),8000))]);
   const worker=ready.active;if(!worker)throw new Error('worker');
   const port=new MessageChannel();let end=false,lastTimer=0;
   const complete=(msg)=>{if(end)return;end=true;clearTimeout(lastTimer);port.port1.close();stop(msg);};
   const timer=()=>{clearTimeout(lastTimer);lastTimer=setTimeout(()=>complete('下載暫時沒有回應，請檢查網路後重試。'),35000);};
   port.port1.onmessage=e=>{
    const m=e.data;if(!m||end)return;timer();
    if(m.type==='progress'){progress.max=m.total;progress.value=m.done;output.textContent='正在下載遊戲檔：'+m.done+'／'+m.total;}
    if(m.type==='downloaded'){setRecord();complete('已下載。離線可進入 NPC 模式；玩家連線仍需網路。');}
    if(m.type==='error')complete('離線下載未完成。請確認儲存空間及網路，再按一次。');
   };
   timer();worker.postMessage({type:'MALL_SAVE_OFFLINE'},[port.port2]);
  }catch{stop('這個瀏覽器沒有啟用離線下載。請用 Safari 或 Chrome 開啟再試。');}
 };
 modal={view,instructions,install,save,output,close};
}
function bind(button){lobbyButton=button;button.id='mall-install-entry';button.textContent=installed()?'離線下載':'安裝到主畫面';button.onclick=open;}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e;if(modal&&!modal.view.hidden)modal.install.hidden=false;});
addEventListener('appinstalled',()=>{prompt=null;if(lobbyButton)lobbyButton.textContent='離線下載';if(modal){modal.install.hidden=true;modal.output.textContent='已加入主畫面。';}});
addEventListener('resize',queueMeasure,{passive:true});
addEventListener('orientationchange',queueMeasure,{passive:true});
addEventListener('pageshow',queueMeasure,{passive:true});
document.addEventListener('DOMContentLoaded',()=>{
 if(!renderSize)measure();
 if(q.get('install')==='1')open();
});
host.MallPWA=Object.freeze({connect,resizeResolution,open,bind,installed,setPlaying});
})(typeof globalThis!=='undefined'?globalThis:this);
