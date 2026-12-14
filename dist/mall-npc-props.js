((h)=>{
'use strict';
const allowed=Object.freeze({'球棒':.43,'平底鍋':.21,'鐵管':.47,'籃球':.12,'桶子':.20,'曬衣架':.36,'滅火器':.3});
const canUse=n=>Object.hasOwn(allowed,n);
const contactRange=n=>canUse(n)?.99+(.39*allowed[n]):.98;
const triggerRange=n=>contactRange(n)-.055;
function attack(n,side,prop){
 const armed=canUse(prop);
 return {clip:armed?'NPCSwingR':side==='left'?'NPCPunchL':'NPCPunchR',started:n,hitAt:n+(armed?380:320),ends:n+(armed?850:750),spent:false,prop:armed?prop:null};
}
function pickup(ms){return {touch:ms>=550,done:ms>=970};}
const api=Object.freeze({canUse,contactRange,triggerRange,attack,pickup});
if(typeof module==='object'&&module.exports)module.exports=api;else h.MallNpcProps=api;
})(typeof globalThis!=='undefined'?globalThis:this);
