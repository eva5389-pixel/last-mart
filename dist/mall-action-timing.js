((host)=>{
 'use strict';
 const timings=Object.freeze({hitMs:355,clipMs:660,retryMs:1530});
 const clamp=v=>Math.min(1,Math.max(0,v));
 const smooth=v=>{const k=clamp(v);return k*k*(3-2*k);};
 function start(n,side){
  return {clip:side==='left'?'PunchL':'PunchR',started:n,hitAt:n+timings.hitMs,ends:n+timings.clipMs,spent:false};
 }
 function frame(a,n){
  if(!a)return {playing:false,due:false,clip:null};
  const due=!a.spent&&n>=a.hitAt;
  if(due)a.spent=true;
  return {playing:n<a.ends,due,clip:a.clip};
 }
 function blockPose(n,raisedAt,contactAt){
  const lift=(n-raisedAt)/310,t=n-contactAt;
  const push=lift>0&&lift<1?Math.sin(Math.PI*lift)**2:0;
  const absorb=t<0||t>143?0:smooth(t/49)*(1-smooth((t-49)/94));
  const returnPush=t<75||t>284?0:smooth((t-75)/49)*(1-smooth((t-124)/160));
  return {push,absorb,returnPush};
 }
 const spread=(isMale,strike)=>isMale?.130*(1-clamp(strike)):0;
 const setback=(isMale,strike)=>isMale?.055*(1-clamp(strike)):0;
 function reach(t,from,peak,hold){
  return t<from?0:t<peak?smooth((t-from)/(peak-from)):t<hold?1:1-smooth((t-hold)/(1-hold));
 }
 const playerFistBeat=Object.freeze({prepare:.20,reach:.47,pause:.65,seconds:.620});
 function playerFist(t){
  t=clamp(t);
  const b=playerFistBeat;
  const prep=t<b.prepare?smooth(t/b.prepare):1-smooth((t-b.prepare)/.29);
  const turn=t<b.prepare?-.28*smooth(t/b.prepare):t<b.reach?-.28+1.28*smooth((t-b.prepare)/(b.reach-b.prepare)):t<=b.pause?1:1-smooth((t-b.pause)/(1-b.pause));
  const u=reach(t,b.prepare,b.reach,b.pause);
  return {chest:prep,load:0,u,sweep:0,turn};
 }
 function gesture(t,kind){
  if(!kind)return playerFist(t);
  const load=t<.245?smooth(t/.245):t<.29?1:1-smooth((t-.29)/.23);
  const u=reach(t,kind==='quick'?.25:.29,.52,.62);
  const sweep=kind==='arc'?.11:kind==='heavy'?.072:.04;
  return {chest:0,load,u,sweep};
 }
 const pickupMs=690,pickupContact=.42;
 function pickup(n,started){
  const t=clamp((n-started)/pickupMs);
  const look=.78*smooth(t/.24)*(1-smooth((t-.63)/.37));
  const reach=smooth(t/pickupContact)*(1-smooth((t-.58)/.42));
  // Hold the open hand on the contact pose while fingers visibly close.
  const grip=smooth((t-pickupContact)/.16);
  const lift=smooth((t-.58)/.42);
  return {t,look,reach,lift,grip,touch:t>=pickupContact,done:t>=1};
 }
 function viewTo(dx,dy,dz,yaw,pitch,weight){
  const d=Math.hypot(dx,dz),targetYaw=d<.09?yaw:Math.atan2(-dx,-dz)*180/Math.PI;
  const change=((targetYaw-yaw+540)%360+360)%360-180;
  const targetPitch=Math.max(-83,Math.min(0,Math.atan2(dy,Math.max(.07,d))*180/Math.PI));
  return {yaw:yaw+change*weight,pitch:pitch+(targetPitch-pitch)*weight};
 }
 function firstBodyContact(ax,az,bx,bz,x,z,r){
  const sx=ax-x,sz=az-z,dx=bx-ax,dz=bz-az;
  const aa=dx*dx+dz*dz,bb=sx*dx+sz*dz,cc=sx*sx+sz*sz-r*r;
  if(aa<1e-9)return cc<0?0:1;
  if(cc<=0)return 0;
  const disc=bb*bb-aa*cc;
  if(disc<0)return 1;
  const t=(-bb-Math.sqrt(disc))/aa;
  return t<0||t>1?1:t;
 }
 const activeHand=(side,chosen,progress)=>side===chosen?clamp(progress):0;
 // Evaluate reach and elbow flex separately; the inactive arm stays in its guard lane.
 function fistPose(side,chosen,progress,chest){
  const reach=activeHand(side,chosen,progress);
  const draw=side===chosen?clamp(chest):0;
  return {reach,draw,forearmFlex:.42+reach*.33+draw*.16};
 }
 // A distinct preparation silhouette for the game prop, before active contact.
 function propWindup(t,kind){
  if(t<=0||t>=.27)return 0;
  return Math.sin(Math.PI*t/.27)**2*(kind==='arc'?1:kind==='heavy'?.82:.36);
 }
 // A small visual-only easing tail, after the existing contact window.
 function propSettle(t,kind){
  if(t<=.68||t>=1)return 0;
  const k=(t-.68)/.32;
  return Math.sin(Math.PI*k)**2*(kind==='heavy'?1:kind==='arc'?.82:.36);
 }
 // Scrub the visible rig against the existing NPC event clock, not a separate timer.
 function propClipTime(n,started,hit,ends,seconds=.82){
  const phase=n<=hit?.52*clamp((n-started)/Math.max(1,hit-started)):.52+.48*clamp((n-hit)/Math.max(1,ends-hit));
  return Math.min(seconds-.001,phase*seconds);
 }
 function handGrip(stance,guard,held,pickup){
  if(pickup)return .09+.90*pickup.grip;
  if(held)return .99;
  return .52+.48*Math.max(clamp(stance),clamp(guard));
 }
 function pickupTarget(items,x,z,angle,max,eligible,visible){
  const a=angle*Math.PI/180,fx=-Math.sin(a),fz=-Math.cos(a);
  let best=null,bestScore=Infinity;
  for(const q of items){
   if(!eligible(q))continue;
   const dx=q.x-x,dz=q.z-z,d=Math.hypot(dx,dz);
   if(d>max)continue;
   // Looking at one reachable object should beat an almost equally near object behind it.
   const score=d+.41*(1-fx*dx/Math.max(d,.01)-fz*dz/Math.max(d,.01))*(d<.52?.40:1);
   if(score<bestScore&&visible(q)){best=q;bestScore=score;}
  }
  return best;
 }
 function readyBlend(t,initial=0){return initial+(1-initial)*smooth(t/.18);}
 function fistPath(t,reach){
  if(t<=0||t>=1)return {curve:0,retract:0};
  return {curve:Math.sin(Math.PI*reach),retract:Math.sin(Math.PI*clamp((t-.65)/.35))**2};
 }
 const api=Object.freeze({pickupTarget,readyBlend,fistPath,handGrip,propWindup,propSettle,propClipTime,timings,start,frame,blockPose,spread,setback,gesture,pickup,pickupContact,viewTo,firstBodyContact,activeHand,fistPose,playerFist,playerFistBeat});
 if(typeof module==='object'&&module.exports)module.exports=api;else host.MallActionTiming=api;
})(typeof globalThis!=='undefined'?globalThis:this);
