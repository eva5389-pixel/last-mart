(() => {
'use strict';
const $=(t,label)=>{const e=document.createElement(t);if(label)e.textContent=label;return e;};
function id(){
 try{let x=localStorage.getItem('mall-friend-id-v1');if(!x){x=crypto.randomUUID();localStorage.setItem('mall-friend-id-v1',x);}return x;}catch{return crypto.randomUUID();}
}
function loadFriends(){
 try{return new Map(JSON.parse(localStorage.getItem('mall-friends-v1')||'[]').slice(0,80).filter(x=>Array.isArray(x)&&typeof x[0]==='string'&&typeof x[1]==='string'));}catch{return new Map();}
}
function copy(text,control){
 if(navigator.clipboard?.writeText)return navigator.clipboard.writeText(text).catch(()=>{control?.focus();control?.select();});
 control?.focus();control?.select();return Promise.resolve();
}
window.MallOnline={mount({ui,getName,onStart,onSnapshot,onHit,onPickup,onBall,onEnd,onPanel,onGesture}){
 const own=id(),friends=loadFriends();
 let p=null,other=null,side='',ready=false,remoteReady=false,playing=false,voice=false,incoming=false,sentFriend=false,muted=false,round=0,otherRound=-1,lastChatAt=0,lastSentChat=0;
 const root=$('section');root.id='mall-room';root.hidden=true;root.setAttribute('aria-label','玩家連線大廳');
 const status=$('p','建立邀請，或貼上朋友給你的邀請。');status.className='room-status';status.setAttribute('role','status');
 const row=()=>{const e=$('div');e.className='room-row';return e;};
 const btn=(s)=>{const e=$('button',s);e.type='button';return e;};
 const top=row(),back=btn('返回開局選單'),create=btn('建立邀請'),accept=btn('貼上邀請／回覆'),copyLink=btn('複製邀請連結'),copyOut=btn('複製連線碼'),play=btn('準備對戰'),disconnect=btn('離開連線');
 play.disabled=true;disconnect.hidden=true;copyLink.hidden=true;copyOut.hidden=true;
 top.append(create,accept,play,disconnect,back);
 const outLabel=$('div','傳給朋友的連線碼');outLabel.className='room-label';outLabel.hidden=true;
 const out=$('textarea');out.readOnly=true;out.hidden=true;out.setAttribute('aria-label','要傳給朋友的連線碼');
 const outRow=row();outRow.append(copyOut,copyLink);
 const inLabel=$('div','朋友傳來的邀請或回覆');inLabel.className='room-label';
 const input=$('textarea');input.placeholder='貼上連線碼或完整邀請連結';input.setAttribute('aria-label','朋友的連線碼');
 const friendLine=$('p');
 function listFriends(){friendLine.textContent=friends.size?'本機好友：'+[...friends.values()].slice(-10).join('、'):'本機好友：還沒加人。對方同意後才會出現在這裡。';}
 listFriends();
 root.append($('h2','朋友連線 · 1 對 1'),$('p','雙方都要保持頁面開著。房主產生邀請，朋友加入後把回覆碼貼回給房主；兩人都準備好才開局。'),status,top,outLabel,out,outRow,inLabel,input,friendLine);ui.append(root);
 const hud=$('section');hud.id='mall-match';hud.hidden=true;
 const openChat=btn('連線聊天'),openVoice=btn('開麥克風'),friend=btn('加好友'),exit=btn('離開'),relay=$('span');
 const opts=row();opts.append(openChat,openVoice,friend,exit,relay);hud.append(opts);
 const chat=$('div');chat.className='mall-chatbox';chat.hidden=true;
 const log=$('div');log.className='mall-chatlog';log.setAttribute('role','log');log.setAttribute('aria-live','polite');
 const form=$('form'), msg=$('input'), sendBtn=$('button','送出');msg.maxLength=180;msg.placeholder='傳給這局朋友';msg.setAttribute('aria-label','聊天訊息');sendBtn.type='submit';form.append(msg,sendBtn);
 const approve=btn('同意加好友'),decline=btn('略過'),friendButtons=row();friendButtons.hidden=true;friendButtons.append(approve,decline);
 const listen=btn('播放朋友語音'),mute=btn('靜音對方');listen.hidden=true;mute.hidden=true;opts.append(listen);
 const audio=$('audio');audio.autoplay=true;audio.playsInline=true;chat.append(log,form,friendButtons,mute,audio);hud.append(chat);ui.append(hud);
 const label=()=>String(getName()||'拾荒者').trim().slice(0,14)||'拾荒者';
 const tell=s=>{status.textContent=s;relay.textContent=s.length<=12?s:'';};
 const emit=x=>Boolean(p?.connected&&p.send(x));
 function note(w,s){const e=$('p',w+'：'+s);log.append(e);if(log.childElementCount>60)log.firstElementChild.remove();log.scrollTop=log.scrollHeight;}
 function clean(s){return typeof s==='string'?s.replace(/[\u0000-\u001F\u007F]/g,' ').trim().slice(0,180):'';}
 function toggleChat(v){chat.hidden=!v;hud.dataset.open=String(v);openChat.textContent=v?'收起聊天':'連線聊天';}
 function draw(){
  play.disabled=!p?.connected||ready||!other;
  play.textContent=ready?'等朋友準備':'準備對戰';
  disconnect.hidden=!p;
  hud.hidden=!p?.connected||(!playing&&root.hidden);
  const parent=root.hidden?ui:root;if(hud.parentNode!==parent)parent.append(hud);
  openVoice.textContent=voice?'關麥克風':'開麥克風';openVoice.setAttribute('aria-pressed',String(voice));friend.disabled=!other||friends.has(other.id)||sentFriend;
  friend.textContent=friends.has(other?.id)?'已是好友':sentFriend?'等待回覆':'加好友';friendButtons.hidden=!incoming;
  relay.textContent=other?other.name:'';
 }
 function tryPlay(){
  if(!ready||!remoteReady||!other||playing)return;
  playing=true;round++;root.hidden=true;out.value='';input.value='';try{history.replaceState(null,'',location.pathname+location.search);}catch{}
  draw();toggleChat(false);onStart(side);
 }
 function saveFriend(){
  if(!other)return;friends.set(other.id,other.name);
  try{localStorage.setItem('mall-friends-v1',JSON.stringify([...friends].slice(-80)));}catch{}
  incoming=false;sentFriend=false;listFriends();draw();note('系統','已加為本機好友。');
 }
 function packet(d){
  if(!d||typeof d!=='object')return;
  if(d.k==='hello'&&typeof d.id==='string'&&/^[a-f0-9-]{36}$/i.test(d.id)&&clean(d.name)){
   other={id:d.id,name:clean(d.name).slice(0,14)};tell(other.name+' 已連線。');draw();tryPlay();return;
  }
  if(!other)return;
  if(d.k==='ready'){remoteReady=true;otherRound=Number.isInteger(d.round)?d.round:0;tryPlay();}
  if(d.k==='chat'&&clean(d.text)&&performance.now()-lastChatAt>140){lastChatAt=performance.now();note(other.name,clean(d.text));}
  if(d.k==='friend'&&!friends.has(other.id)){incoming=true;toggleChat(true);note('系統',other.name+' 想加你為好友。');draw();}
  if(d.k==='friend-yes'&&sentFriend)saveFriend();
  if(d.k==='friend-no'&&sentFriend){sentFriend=false;draw();}
  if(!playing||d.r!==otherRound+1)return;
  if(d.k==='pose')onSnapshot(d);
  if(d.k==='hit')onHit(d);
  if(d.k==='loot')onPickup(d);
  if(d.k==='ball')onBall?.(d);
  if(d.k==='end'){playing=false;ready=false;remoteReady=false;onEnd(d.result);root.hidden=false;tell('這一局結束。');draw();}
 }
 function close(show=true){
  const old=p,was=playing;p=null;playing=false;ready=false;remoteReady=false;other=null;round=0;otherRound=-1;voice=false;sentFriend=false;incoming=false;side='';audio.srcObject=null;listen.hidden=true;mute.hidden=true;old?.close();
  if(was)onEnd('連線已離開');
  root.hidden=!show;out.hidden=outLabel.hidden=copyOut.hidden=copyLink.hidden=true;out.value='';tell('建立邀請，或貼上朋友給你的邀請。');draw();
 }
 function wire(role){
  const old=p;p=null;old?.close();p=new window.MallPeer();const link=p;side=role;ready=false;remoteReady=false;other=null;voice=false;round=0;otherRound=-1;sentFriend=false;incoming=false;out.value='';draw();
  link.addEventListener('open',()=>{
   if(p!==link)return;
   emit({k:'hello',id:own,name:label()});tell('已連線，正在確認對方。');draw();
  });
  link.addEventListener('message',e=>{if(p===link)packet(e.detail);});
  link.addEventListener('audio',e=>{
   if(p!==link)return;
   audio.srcObject=e.detail;audio.muted=muted;audio.volume=1;mute.hidden=false;listen.hidden=false;
   const unmute=()=>audio.play().catch(()=>{listen.hidden=false;});
   for(const track of e.detail.getAudioTracks())track.addEventListener('unmute',unmute);
   void unmute();
  });
  link.addEventListener('voice',e=>{if(p===link){voice=e.detail===true;draw();}});
  link.addEventListener('close',()=>{if(p!==link)return;const was=playing;playing=false;ready=false;remoteReady=false;voice=false;if(was)onEnd('朋友已離線');root.hidden=false;tell('連線中斷。可重新建立邀請。');draw();});
  link.addEventListener('error',()=>{if(p===link){tell('連線暫時未完成。請確認連線碼，或換網路後重試。');draw();}});
  return link;
 }
 function codeOf(value){
  const v=value.trim();
  if(!v.includes('#'))return v;
  try{return new URLSearchParams(new URL(v,location.href).hash.slice(1)).get('join')||v;}catch{return v;}
 }
 let pending=false;
 const busy=v=>{pending=v;create.disabled=accept.disabled=v;};
 create.onclick=async()=>{if(pending)return;busy(true);try{
  const link=wire('host');tell('正在建立邀請…');const code=await link.createInvite();
  if(p!==link)return;out.value=code;out.hidden=outLabel.hidden=copyOut.hidden=copyLink.hidden=false;tell('把邀請傳給朋友，等他貼回回覆碼。');
 }catch{tell('目前無法建立連線。確認瀏覽器支援 WebRTC，再重試。');}finally{busy(false);}};
 accept.onclick=async()=>{
  const code=codeOf(input.value);if(!code||pending)return;
  busy(true);try{
   if(side==='host'&&p){await p.acceptAnswer(code);tell('已貼上回覆，正在連線…');}
   else{const link=wire('guest');tell('正在加入…');const response=await link.acceptInvite(code);if(p!==link)return;out.value=response;out.hidden=outLabel.hidden=copyOut.hidden=false;copyLink.hidden=true;tell('把回覆碼複製給房主，再等待連線。');}
  }catch{tell('無法讀取這個碼。請使用對方剛建立的邀請或回覆。');}finally{busy(false);}
 };
 copyOut.onclick=()=>{copy(out.value,out);};
 copyLink.onclick=()=>{
  const u=new URL(location.href);u.search='';u.hash=new URLSearchParams({join:out.value}).toString();
  copy(u.href,out);
 };
 play.onclick=()=>{if(!p?.connected||!other)return;onGesture?.();if(emit({k:'ready',round})){ready=true;draw();tryPlay();}};
 back.onclick=()=>{close(false);onPanel(false);};
 exit.onclick=disconnect.onclick=()=>{close(false);onPanel(false);};
 openChat.onclick=()=>toggleChat(chat.hidden);
 openVoice.onclick=async()=>{
  if(!p?.connected)return;const link=p;openVoice.disabled=true;
  try{await link.setVoice(!voice);if(link!==p)return;voice=link.voiceEnabled;draw();}
  catch{note('系統','無法啟用麥克風。請確認瀏覽器允許錄音。');toggleChat(true);}
  finally{openVoice.disabled=false;}
 };
 mute.onclick=()=>{muted=!muted;audio.muted=muted;mute.textContent=muted?'取消靜音':'靜音對方';};
 listen.onclick=()=>{onGesture?.();audio.muted=false;muted=false;mute.textContent='靜音對方';audio.play().then(()=>{listen.hidden=true;}).catch(()=>{note('系統','無法自動播放。請確認對方已開麥克風，以及手機沒有靜音。');toggleChat(true);});};
 form.onsubmit=e=>{e.preventDefault();const value=clean(msg.value),now=performance.now();if(!value||now-lastSentChat<260)return;if(emit({k:'chat',text:value})){lastSentChat=now;note('你',value);msg.value='';}};
 friend.onclick=()=>{if(other&&emit({k:'friend'})){sentFriend=true;draw();}};
 approve.onclick=()=>{if(incoming&&emit({k:'friend-yes'}))saveFriend();};
 decline.onclick=()=>{incoming=false;emit({k:'friend-no'});draw();};
 addEventListener('pagehide',()=>{p?.close();});
 function open(code){root.hidden=false;onPanel(true);draw();if(code){input.value=code;tell('已收到邀請，按「貼上邀請／回覆」加入。');}}
 return {open,close,isPlaying:()=>playing,connected:()=>!!p?.connected,isOpen:()=>!root.hidden,chatActive:()=>!chat.hidden,
  sendPose:d=>playing&&emit({k:'pose',r:round,...d}),
  sendHit:d=>playing&&emit({k:'hit',r:round,...d}),
  sendBall:d=>playing&&emit({k:'ball',r:round,...d}),
  takeLoot:d=>playing&&emit({k:'loot',r:round,...d}),
  leaveRound(result){if(playing){emit({k:'end',r:round,result});playing=false;ready=false;remoteReady=false;root.hidden=false;draw();}}
 };
}};
})();