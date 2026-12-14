((host)=>{
  'use strict';
  const chapters=Object.freeze([
    { at:0, label:'進入商場', sub:'男角第一人稱。前方一位對手會先出拳，另一位會先撿道具。' },
    { at:1.25, label:'看對手出拳，用前臂格擋', sub:'注意對手抬手、出拳和收手；擋到時，自己的手會回彈。', keys:['g'] },
    { at:4.55, label:'慢走靠近道具', sub:'按住 Alt，配合 A 往左慢走。', keys:['alt','a'] },
    { at:5.74, label:'拾起附近道具', sub:'用 E 拾取，左上方會顯示手持物品。', action:'pick' },
    { at:6.82, label:'用手上的道具揮擊', sub:'看手帶著道具揮出、再收回。', action:'item-swing' },
    { at:7.68, label:'把道具放回地上', sub:'用 Q 丟下，之後可以再撿起來。', action:'drop' },
    { at:8.18, label:'進入走道', sub:'用 W 往前走。角色會跟玩家和貨架保持距離。', keys:['w'] },
    { at:8.7, label:'舉手格擋', sub:'按住 G，兩手會抬起來握緊。', keys:['g'] },
    { at:9.55, label:'放開格擋，空手出拳', sub:'用 F 出拳。空揮不會讓對手掉血。', action:'punch' },
    { at:10.68, label:'注意對手手上的道具', sub:'對手也會撿地上的道具，再換成持物揮擊。', keys:['g'], action:'see-npc-item' },
    { at:13.4, label:'轉頭看商場', sub:'也可以用方向鍵轉視角。', keys:['arrowright'] },
    { at:14.25, label:'蹲下往前走', sub:'按 C 蹲下，再用 W 往前走。', keys:['w','alt'], action:'crouch' },
    { at:16.4, label:'示範結束', sub:'可以重播，或切回正常遊玩。', action:'end' }
  ]);
  function make(onStep){
    let elapsed=0,index=-1,done=false;
    function tick(dt){
      if(done)return;
      elapsed+=Math.min(.10,Math.max(0,Number(dt)||0));
      while(index+1<chapters.length&&elapsed>=chapters[index+1].at){
        const step=chapters[++index];onStep(step,elapsed);
        if(step.action==='end')done=true;
      }
    }
    return {tick,state:()=>({elapsed,index,done})};
  }
  const api=Object.freeze({make,chapters});
  if(typeof module==='object'&&module.exports)module.exports=api;else host.MallWatch=api;
})(typeof globalThis!=='undefined'?globalThis:this);
