/* forgiving contact volume for close-up 3D game animations */
((root)=>{
'use strict';
function span(tip=0){return tip>0?Math.min(1.68,1.04+tip*1.44):1.15;}
function overlaps(previous,current){return previous<=.66&&current>=.30;}
function assess(from,b,limit){
 const dx=b.x-from.x,dz=b.z-from.z,r=from.yaw*Math.PI/180,s=Math.sin(r),c=Math.cos(r);
 const f=-dx*s-dz*c,side=Math.abs(dx*c-dz*s),distance=Math.hypot(dx,dz);
 if(f<.16||side>.32+Math.min(.10,distance*.07))return null;
 const centerHeight=from.y+Math.tan(Math.max(-75,Math.min(73,from.pitch))*Math.PI/180)*f;
 if(centerHeight<.34||centerHeight>1.91)return null;
 return {distance,side,forward:f,near:distance<=limit};
}
const api=Object.freeze({span,overlaps,assess});
if(typeof module==='object'&&module.exports)module.exports=api;else root.MallContact=api;
})(globalThis);
