/* Exact nearby-rectangle index for the mall's static collision boxes. */
((root)=>{
'use strict';
const SIZE=.85,PAD=.20,EMPTY=Object.freeze([]),cell=x=>Math.floor(x/SIZE);
function build(rects){
 const grid=new Map();
 const key=(x,z)=>x*8192+z;
 for(const r of rects){
  const [x0,x1,z0,z1]=r;
  for(let x=cell(x0-PAD);x<=cell(x1+PAD);x++){
   for(let z=cell(z0-PAD);z<=cell(z1+PAD);z++){
    const k=key(x,z),list=grid.get(k);
    if(list)list.push(r);else grid.set(k,[r]);
   }
  }
 }
 function point(x,z,pad=.17,cutY=Infinity){
  const list=pad>PAD?rects:(grid.get(key(cell(x),cell(z)))??EMPTY);
  for(const [a,b,c,d,h] of list){
   if(x>a-pad&&x<b+pad&&z>c-pad&&z<d+pad&&(cutY===Infinity||cutY<(h??1.32)))return true;
  }
  return false;
 }
 return {point,rectCount:rects.length};
}
const api=Object.freeze({build});
if(typeof module==='object'&&module.exports)module.exports=api;else root.MallSpatial=api;
})(globalThis);
