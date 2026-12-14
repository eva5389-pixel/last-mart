/* Captures only the game canvas, never the display, camera, microphone, or other apps. */
((host)=>{
'use strict';
function add({app,canvas,button,status,restart,state,label}) {
 const capture=document.createElement('canvas');
 if(!capture.captureStream||!host.MediaRecorder){button.disabled=true;status.textContent='這個瀏覽器不支援錄製遊戲畫面。';return;}
 let recorder=null;
 button.onclick=()=>{
  if(recorder?.state==='recording')return;
  const width=844,height=390;capture.width=width;capture.height=height;
  const ctx=capture.getContext('2d',{alpha:false});
  if(!ctx){status.textContent='錄影畫布無法啟動。';return;}
  const stream=capture.captureStream(30);
  const chunks=[];
  let lastFrame=0,timeout=0,failed=false;
  function paint(){
   const now=performance.now();if(now-lastFrame<30)return;lastFrame=now;
   const edge=Math.min(width/canvas.width,height/canvas.height),w=canvas.width*edge,h=canvas.height*edge;
   ctx.fillStyle='#101813';ctx.fillRect(0,0,width,height);ctx.drawImage(canvas,(width-w)/2,(height-h)/2,w,h);
   ctx.fillStyle='#101a15da';ctx.fillRect(14,height-50,width-28,36);
   ctx.fillStyle='#fff3cf';ctx.font='600 17px system-ui';ctx.fillText('《末日超市》  '+label(),25,height-26,width-50);
   if(state()?.done&&recorder?.state==='recording')recorder.stop();
  }
  function clean(){app.off('postrender',paint);clearTimeout(timeout);stream.getTracks().forEach(t=>t.stop());button.disabled=false;}
  try{
   const type=['video/mp4','video/webm;codecs=vp8','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
   recorder=new MediaRecorder(stream,type?{mimeType:type,videoBitsPerSecond:2100000}:{videoBitsPerSecond:2100000});
  }catch(_){clean();status.textContent='無法啟動錄影編碼。';return;}
  recorder.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data);};
  recorder.onerror=()=>{failed=true;status.textContent='錄影未完成，請再試一次。';clean();};
  recorder.onstop=()=>{
   clean();if(failed||!chunks.length){status.textContent='沒有錄到遊戲畫面。';return;}
   const type=recorder.mimeType||chunks[0].type,blob=new Blob(chunks,{type}),url=URL.createObjectURL(blob);
   const link=document.createElement('a');link.href=url;link.download='Last-Mart-18-gameplay.'+(type.includes('mp4')?'mp4':'webm');
   link.textContent='下載遊戲錄影';link.style.color='#ffdb8e';status.replaceChildren(link);
   link.addEventListener('click',()=>setTimeout(()=>URL.revokeObjectURL(url),60000),{once:true});
  };
  button.disabled=true;status.textContent='正在錄製 3D 遊戲畫面（無麥克風）。';
  app.on('postrender',paint);restart();recorder.start(400);
  timeout=setTimeout(()=>{if(recorder.state==='recording')recorder.stop();},23000);
 };
}
host.MallDemoRecorder=Object.freeze({add});
})(globalThis);
