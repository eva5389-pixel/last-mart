(function(host){
'use strict';
const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x));
const chargeMs=660,bufferMs=510;
function pressMachine(){
 let hold=null,queued=null;
 return {
  begin(id,now){if(hold)return false;hold={id,at:now};return true;},
  release(id,now){if(hold?.id!==id)return false;queued={power:clamp((now-hold.at-250)/(chargeMs-250)),expires:now+bufferMs};hold=null;return true;},
  cancel(id){if(id===undefined||hold?.id===id)hold=null;if(id===undefined)queued=null;},
  progress(now){return hold?clamp((now-hold.at)/chargeMs):0;},
  isHeld(){return !!hold;},
  queue(now,power=0){queued={power,expires:now+bufferMs};},
  take(now,ready){if(queued&&now>queued.expires)queued=null;if(!ready||!queued)return null;const next=queued;queued=null;return next;}
 };
}
function clock(read){
 let held=null,offset=0;
 return {
  now(){return (held??read())-offset;},
  pause(){if(held===null)held=read();},
  resume(){if(held!==null){offset+=Math.max(0,read()-held);held=null;}},
  paused(){return held!==null;}
 };
}
function moveFilter(){
 let x=0,z=0;
 return {
  clear(){x=z=0;},
  update(tx,tz,dt){
   dt=clamp(dt,0,.10);
   const gain=1-Math.exp(-dt*(Math.hypot(tx,tz)<.001?24:16));
   x+=(tx-x)*gain;z+=(tz-z)*gain;
   if(Math.abs(x)<.012&&Math.abs(tx)<.001)x=0;
   if(Math.abs(z)<.012&&Math.abs(tz)<.001)z=0;
   return {x:x*dt,z:z*dt};
  }
 };
}
function dragDelta(delta,extent){
 if(!Number.isFinite(delta)||!Number.isFinite(extent)||extent<=0)return 0;
 const sensitivity=clamp(100/extent,.16,.26);
 return clamp(delta,-80,80)*sensitivity;
}
function sampleFrames(){
 let seconds=0,frames=0,slow=0;
 return {
  reset(){seconds=frames=slow=0;},
  add(dt){
   if(!Number.isFinite(dt)||dt<=0)return null;
   seconds+=dt;frames++;if(dt>1/40)slow++;
   if(seconds<3)return null;
   const result={fps:Math.round(frames/seconds),slow:Math.round(100*slow/frames),frames};
   this.reset();return result;
  }
 };
}
function aim(list,{x,z,yaw,limit=1.50,cone=26,visible}){
 let best=null;
 for(const candidate of list){
  if(candidate.hp<=0||candidate.down||candidate.e?.enabled===false||!candidate.sculpt)continue;
  const dx=candidate.x-x,dz=candidate.z-z,d=Math.hypot(dx,dz);
  if(d<.28||d>limit)continue;
  const wanted=Math.atan2(-dx,-dz)*180/Math.PI;
  const delta=((wanted-yaw+540)%360+360)%360-180;
  if(Math.abs(delta)>cone||!visible(candidate))continue;
  if(!best||d<best.distance)best={candidate,delta,distance:d};
 }
 return best;
}
const ICON={
  f:'M4 15l3-3 2-5 2 .5V5.5L13 5l1 3V6l2-.5 1 3 .7-1.4 2 1.4v5.3L16 19H9z',
  g:'M12 3l7 3v6c0 4-4 7-7 9-3-2-7-5-7-9V6z',
  e:'M5 8h14v12H5zm0 0 3-4h8l3 4m-7 2v6m-3-3 3 3 3-3',
  q:'M5 13h14v7H5zm7-10v7m-3-3 3 3 3-3',
  jump:'M12 3v13m-5-8 5-5 5 5M5 20h14',
  c:'M5 9h14m-7 0v10m-5-5 5 5 5-5',
  run:'M15 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM5 13l4-5 4 1 3 4h4M6 20l5-5 4 2v4M9 12l4-3',
  move:'M12 3v18M3 12h18m-11-7 2-2 2 2m-2 16-2-2m2 2 2-2m-9-9-2 2 2 2m14-4 2 2-2 2',
  look:'M2 12s3-5 10-5 10 5 10 5-3 5-10 5S2 12 2 12zm10-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z'
};
function glyph(key){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
 path.setAttribute('d',ICON[key]||ICON.move);svg.append(path);return svg;
}
const tutorial=[
 ['move','移動與轉視角','拖左下搖桿走幾步，滑右側空白轉視角。'],
 ['f','試著揮拳','點一下攻擊。想蓄力，按住再放開。'],
 ['g','練習格擋','按住格擋約半秒，放開就會解除。'],
 ['e','到商品架拾取','找附近有金色底標的道具。靠近時「拾取」會亮，再點一下拿起。']
];
if(typeof module==='object'&&module.exports)module.exports={pressMachine,clock,aim,chargeMs,moveFilter,dragDelta,sampleFrames};
else host.MallMobile=Object.freeze({pressMachine,clock,aim,glyph,tutorial,chargeMs,moveFilter,dragDelta,sampleFrames});
})(typeof globalThis!=='undefined'?globalThis:this);
