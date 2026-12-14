/* Arcade basketball props. No runtime dependency on a renderer. */
((root)=>{
'use strict';
const R=.135, LIMIT=300;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
const isThrowProp=name=>name==='籃球'||name==='曬衣架';
function pose(t,name){
 const sm=x=>{x=clamp(x,0,1);return x*x*(3-2*x);};
 const wind=sm(t/.25)*(1-sm((t-.25)/.23));
 const follow=sm((t-.25)/.24)*(1-sm((t-.56)/.44));
 const hanger=name==='曬衣架';
 return {raise:wind*(hanger?.19:.14)+follow*(hanger?.14:.11),back:wind*(hanger?.17:.125)-follow*.065,side:wind*(hanger?.085:.034)-follow*.047,angle:wind*(hanger?24:19)-follow*16};
}
function make(x,y,z,yaw,power,pitch,floor,name='籃球'){
 const rad=yaw*Math.PI/180,k=clamp(power,0,1),speed=(name==='籃球'?4.4:3.7)+.9*k;
 return {x,y,z,vx:-Math.sin(rad)*speed,vy:2.05+clamp(pitch,-23,23)*.055,vz:-Math.cos(rad)*speed,floor,age:0,bounces:0,landed:false,name};
}
function advance(b,dt,wall,onStep){
 const contact=b.name==='曬衣架'?.035:R;
 let left=clamp(dt,0,.10);
 while(left>1e-6&&!b.landed){
  const t=Math.min(left,1/90);left-=t;b.age+=t;
  let x=b.x+b.vx*t,z=b.z+b.vz*t,y=b.y+b.vy*t;
  b.vy-=9.4*t;
  if(wall(x,z,y,b.floor)){
   const sx=wall(x,b.z,y,b.floor),sz=wall(b.x,z,y,b.floor);
   if(sx||!sz){x=b.x;b.vx*=-.42;}
   if(sz||!sx){z=b.z;b.vz*=-.42;}
  }
  if(y<=b.floor+contact){
   y=b.floor+contact;b.bounces++;
   if(b.bounces>=(b.name==='曬衣架'?2:3)||Math.abs(b.vy)<.65)b.landed=true;
   else{b.vy=Math.abs(b.vy)*.44;b.vx*=.63;b.vz*=.63;}
  }
  b.x=x;b.y=y;b.z=z;
  onStep?.(b);
  if(b.age>=2.8){b.landed=true;b.y=b.floor+contact;}
 }
 return b;
}
function handSupport(hasMesh,male=true){return hasMesh?[0,male?.165:.151,-.085]:[0,.169,-.095];}
const api=Object.freeze({R,LIMIT,make,advance,handSupport,isThrowProp,pose});
if(typeof module==='object'&&module.exports)module.exports=api;else root.MallBasketball=api;
})(globalThis);
