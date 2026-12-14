(function(root){
'use strict';
const prefix='MALL1-',SIGNAL_MAX=40000,PACKET_MAX=8192,HOUR=3600000,STUN='stun:stun.cloudflare.com:3478';
const utf8=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
function packSignal(payload){
 const data=utf8.encode(JSON.stringify(payload));
 if(data.length>SIGNAL_MAX*.70)throw new Error('連線碼太長，請重新建立房間。');
 return prefix+btoa(Array.from(data,v=>String.fromCharCode(v)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
}
function readSignal(value,wanted){
 const s=String(value??'').trim();
 if(s.length>SIGNAL_MAX||!s.startsWith(prefix)||!/^[\w-]+$/.test(s.slice(prefix.length)))throw new Error('這不是有效的《末日超市》連線碼。');
 let x;
 try{x=JSON.parse(decoder.decode(Uint8Array.from(atob(s.slice(prefix.length).replace(/-/g,'+').replace(/_/g,'/')),v=>v.charCodeAt(0))));}
 catch{throw new Error('連線碼讀取失敗，請重新複製完整內容。');}
 if(x?.v!==1||x?.kind!==wanted||!/^[a-z0-9-]{20,50}$/i.test(x?.id||'')||typeof x?.sdp!=='string'||!/^v=0\r?\n/.test(x.sdp)||!Number.isSafeInteger(x?.at))throw new Error('連線碼種類不正確，請確認是邀請碼或回覆碼。');
 if(x.at<Date.now()-HOUR||x.at>Date.now()+5*60000)throw new Error('這個連線碼已過期，請建立新房間。');
 return x;
}
class MallPeer extends EventTarget {
 constructor(){
  super();this.computer=null;this.channel=null;this.id='';this.role='';this.connected=false;this.voiceEnabled=false;
  this.voiceStream=null;this.voiceVersion=0;this.sender=null;this.remoteAudio=null;this.ended=false;this.started=false;this.clickBudget={count:0,at:0};this.rate={count:0,at:0};
 }
 emit(name,detail=null){this.dispatchEvent(new CustomEvent(name,{detail}));}
 newConnection(){
  if(this.started||this.ended)throw new Error('請離開目前的房間再建立連線。');
  if(typeof RTCPeerConnection!=='function')throw new Error('此瀏覽器不支援 WebRTC，請試著用 Safari 或 Chrome 開啟安全網址。');
  this.started=true;
  const pc=new RTCPeerConnection({iceServers:[{urls:STUN}],bundlePolicy:'max-bundle'});this.computer=pc;
  pc.addEventListener('connectionstatechange',()=>{
   if(this.ended)return; const state=pc.connectionState;this.emit('state',state);
   if(state==='failed'||state==='closed')this.close();
  });
  pc.addEventListener('iceconnectionstatechange',()=>{
   if(!this.ended&&pc.iceConnectionState==='failed')this.close();
  });
  pc.addEventListener('datachannel',event=>this.bind(event.channel));
  pc.addEventListener('track',event=>{
   if(this.ended||event.track.kind!=='audio')return;
   this.remoteAudio=event.streams[0]||new MediaStream([event.track]);this.emit('audio',this.remoteAudio);
  });
  return pc;
 }
 bind(channel){
  if(this.channel||this.ended||channel.label!=='mall-friends-v1'){channel.close();return;}
  this.channel=channel;
  channel.addEventListener('open',()=>{if(this.ended||this.connected)return;this.connected=true;this.emit('open');});
  channel.addEventListener('close',()=>this.close());
  channel.addEventListener('error',()=>{if(!this.ended)this.emit('error',new Error('遊戲連線中斷，請重新交換連線碼。'));});
  channel.addEventListener('message',event=>{
   if(this.ended||typeof event.data!=='string'||event.data.length>PACKET_MAX||utf8.encode(event.data).length>PACKET_MAX)return;
   const now=Date.now();if(now-this.rate.at>=1000){this.rate.at=now;this.rate.count=0;}
   if(++this.rate.count>90)return;
   let payload;try{payload=JSON.parse(event.data);}catch{return;}
   if(!payload||typeof payload!=='object'||Array.isArray(payload))return;
   this.emit('message',payload);
  });
 }
 async gather(pc){
  if(pc.iceGatheringState==='complete')return;
  await new Promise(resolve=>{
   const done=()=>{clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',check);pc.removeEventListener('connectionstatechange',check);resolve();};
   const check=()=>{if(pc.iceGatheringState==='complete'||this.ended)done();};
   const timer=setTimeout(done,6500);pc.addEventListener('icegatheringstatechange',check);pc.addEventListener('connectionstatechange',check);check();
  });
  if(this.ended)throw new Error('已離開房間。');
 }
 async createInvite(){
  const pc=this.newConnection();this.role='host';this.id=crypto.randomUUID();
  try{
   this.sender=pc.addTransceiver('audio',{direction:'sendrecv'}).sender;
   this.bind(pc.createDataChannel('mall-friends-v1',{ordered:true}));
   await pc.setLocalDescription(await pc.createOffer());await this.gather(pc);
   return packSignal({v:1,kind:'offer',id:this.id,at:Date.now(),sdp:pc.localDescription.sdp});
  }catch(e){this.close();throw e;}
 }
 async acceptInvite(code){
  const x=readSignal(code,'offer');const pc=this.newConnection();this.role='guest';this.id=x.id;
  try{
   await pc.setRemoteDescription({type:'offer',sdp:x.sdp});
   const audio=pc.getTransceivers().find(t=>t.receiver?.track?.kind==='audio');
   if(audio){audio.direction='sendrecv';this.sender=audio.sender;}
   await pc.setLocalDescription(await pc.createAnswer());await this.gather(pc);
   return packSignal({v:1,kind:'answer',id:x.id,at:Date.now(),sdp:pc.localDescription.sdp});
  }catch(e){this.close();throw e;}
 }
 async acceptAnswer(code){
  const x=readSignal(code,'answer'),pc=this.computer;
  if(this.role!=='host'||this.ended||!pc||pc.signalingState!=='have-local-offer')throw new Error('請先建立房間。');
  if(x.id!==this.id)throw new Error('回覆碼屬於不同房間。');
  await pc.setRemoteDescription({type:'answer',sdp:x.sdp});
 }
 send(payload){
  if(this.ended||!this.connected||!this.channel||this.channel.readyState!=='open'||this.channel.bufferedAmount>65536)return false;
  let data;try{if(!payload||typeof payload!=='object'||Array.isArray(payload))return false;data=JSON.stringify(payload);}catch{return false;}
  if(!data||data.length>PACKET_MAX||utf8.encode(data).length>PACKET_MAX)return false;
  try{this.channel.send(data);return true;}catch{return false;}
 }
 async setVoice(on){
  const seq=++this.voiceVersion;
  if(!on){
   const stream=this.voiceStream;this.voiceStream=null;this.voiceEnabled=false;
   for(const t of stream?.getTracks()||[])t.stop();
   if(this.sender&&!this.ended){try{await this.sender.replaceTrack(null);}catch{}}
   this.emit('voice',false);return false;
  }
  if(this.voiceEnabled)return true;
  if(!this.connected||!this.sender||this.ended)throw new Error('連線後才能開啟麥克風。');
  if(!navigator.mediaDevices?.getUserMedia)throw new Error('這個頁面無法使用麥克風。請用支援的瀏覽器開啟安全網址。');
  const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
  const track=stream.getAudioTracks()[0];
  if(seq!==this.voiceVersion||this.ended||!track){for(const t of stream.getTracks())t.stop();return false;}
  try{await this.sender.replaceTrack(track);}catch(e){for(const t of stream.getTracks())t.stop();throw e;}
  if(seq!==this.voiceVersion||this.ended){for(const t of stream.getTracks())t.stop();return false;}
  this.voiceStream=stream;this.voiceEnabled=true;
  track.addEventListener('ended',()=>{if(this.voiceStream===stream)void this.setVoice(false);},{once:true});
  this.emit('voice',true);return true;
 }
 close(){
  if(this.ended)return;
  this.ended=true;this.connected=false;this.voiceVersion++;this.voiceEnabled=false;
  for(const t of this.voiceStream?.getTracks()||[])t.stop();this.voiceStream=null;
  try{this.channel?.close();}catch{}
  try{this.computer?.close();}catch{}
  this.emit('close');
 }
}
if(typeof module==='object'&&module.exports)module.exports={MallPeer,packSignal,readSignal};
else root.MallPeer=MallPeer;
})(typeof globalThis!=='undefined'?globalThis:this);
