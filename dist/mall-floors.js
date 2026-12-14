/* Walkable 1F→2F topology for the NPC exploration map. */
((root)=>{
'use strict';
const LOW=.88, HIGH=5.37, TOP=3.33, Z=-.16, HALF=.68, EDGE=3.30, BACK=9.37, F=Object.freeze;
const clamp=(x,l,h)=>Math.max(l,Math.min(x,h));
const ground=()=>({kind:'ground',y:0});
const rise=x=>TOP*clamp((x-LOW)/(HIGH-LOW),0,1);
const inside=z=>Math.abs(z-Z)<=HALF;
function entry(x,z,nx,nz){
 return x<=LOW&&nx>=LOW&&inside(z)&&inside(nz)?{kind:'stair',y:rise(nx)}:ground();
}
const column=(x,z)=>x<5.99&&(Math.abs(z+2.18)<.36||Math.abs(z-2.14)<.36);
function move(kind,x,z,dx,dz){
 // The stair runs east. Its lower end is the only way back to the ground.
 if(kind==='stair'){
  const nx=clamp(x+dx,LOW-.20,HIGH+.22),nz=clamp(z+dz,Z-HALF,Z+HALF);
  return {x:nx,z:nz,y:rise(nx),kind:nx<LOW?'ground':nx>=HIGH?'deck':'stair'};
 }
 let nx=clamp(x+dx,inside(z)&&inside(z+dz)?HIGH-.20:HIGH+.12,BACK),nz=clamp(z+dz,-EDGE,EDGE);
 if(nx<HIGH)return {x:nx,z:nz,kind:'stair',y:rise(nx)};
 if(column(nx,nz)){if(!column(nx,z))nz=z;else if(!column(x,nz))nx=x;else{nx=x;nz=z;}}
 return {x:nx,z:nz,kind:'deck',y:TOP};
}
function npcDown(fatal,n,yaw){return {at:n,fatal,yaw,until:fatal?n+7200:Infinity};}
function canAid(b,n){return !!b?.down&&!b.down.fatal&&!b.down.riseAt&&n>=b.down.at+540;}
function revive(b,n){
 if(!canAid(b,n))return false;
 b.hp=Math.max(2,b.hp);b.down.riseAt=n;b.down.until=n+660;return true;
}
const api=F({LOW,HIGH,TOP,Z,HALF,EDGE,BACK,rise,ground,entry,move,npcDown,canAid,revive});
if(typeof module==='object'&&module.exports)module.exports=api;else root.MallFloors=api;
})(globalThis);
