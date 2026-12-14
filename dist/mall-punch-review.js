(() => {
 const el=id=>document.getElementById(id);
 const [canvas,role,side,speed,play,frame,status,problem]=['review','role','side','speed','play','frame','status','problem'].map(el);
 const markers=[...document.querySelectorAll('[data-frame]')];
 let app,playing=false,time=0,actor=null,activeLayer=null,loadKey=0,lastPhase='',duration=.62;
 try{
  app=new pc.Application(canvas,{graphicsDeviceOptions:{antialias:true,alpha:false}});
 }catch(e){problem.hidden=false;problem.textContent='這個瀏覽器目前沒有可用的 WebGL。請用支援 WebGL 的桌面 Chrome 或 Safari 開啟驗收頁。';status.textContent='3D 驗收未啟動';return;}
 const resize=()=>app.setCanvasResolution(pc.RESOLUTION_FIXED,Math.max(1,canvas.clientWidth),Math.max(1,canvas.clientHeight));
 app.graphicsDevice.maxPixelRatio=Math.min(1.5,window.devicePixelRatio||1);
 resize();window.addEventListener('resize',resize);
 app.scene.ambientLight=new pc.Color(.45,.45,.43);
 const bg=new pc.Color(.099,.138,.124),cam=new pc.Entity('驗收視角');
 cam.addComponent('camera',{projection:pc.PROJECTION_ORTHOGRAPHIC,orthoHeight:1.0,clearColor:bg,nearClip:.05,farClip:15});
 app.root.addChild(cam);
 const angle=el('angle'),angleLabel=el('angle-label');
 function view(){
  const side=angle.value==='side';
  cam.setPosition(side?-3.5:0,.88,side?.20:3.5);
  cam.lookAt(0,.88,side?.20:0);
  angleLabel.textContent=side?'側面':'正面';
 }
 angle.onchange=view;view();
 for(const [rx,ry,n] of [[34,-24,1.55],[42,115,.58],[-38,190,.48]]){
  const e=new pc.Entity('驗收照明');e.addComponent('light',{type:'directional',intensity:n,color:new pc.Color(.97,.96,.93)});app.root.addChild(e);e.setEulerAngles(rx,ry,0);
 }
 const floor=new pc.Entity('比例地面');floor.addComponent('render',{type:'box'});floor.setLocalScale(4,.04,4);floor.setPosition(0,-.027,0);app.root.addChild(floor);
 const mat=new pc.StandardMaterial();mat.diffuse.set(.13,.20,.16);mat.update();floor.render.material=mat;
 function setPlay(v){playing=v;play.textContent=v?'暫停':'播放';play.setAttribute('aria-pressed',String(v));}
 function seek(t){
  time=Math.max(0,Math.min(1,t));frame.value=String(Math.round(time*1000));
  if(activeLayer)activeLayer.activeStateCurrentTime=Math.min(duration-.0006,time*duration);
  const phase=time<.23?'① 預備':time<.535?'② 前伸':time<=.60?'③ 停頓':'④ 收拳';
  if(phase!==lastPhase||!playing){status.textContent=phase+'　'+(time*duration).toFixed(2)+' 秒';lastPhase=phase;}
 }
 function choosePunch(){
  if(!actor)return;setPlay(false);const clip=side.value==='P'?'Swing':'Punch'+side.value;
  activeLayer=actor.anim.baseLayer;
  activeLayer.play(clip);activeLayer.pause();
  duration=activeLayer.activeStateDuration||.62;
  seek(0);
 }
 const assets=new Map();
 function chooseRole(){
  const seq=++loadKey,key=role.value,name='MallFinal'+key;
  setPlay(false);frame.disabled=play.disabled=true;activeLayer=null;status.textContent='正在載入'+(key==='Youth'?'男角':'女角')+'…';problem.hidden=true;
  let a=assets.get(key);
  if(!a){a=new pc.Asset(name,'container',{url:name+'.glb?v=avatar-fists',filename:name+'.glb'});app.assets.add(a);assets.set(key,a);}
  const start=()=>{
   if(seq!==loadKey)return;
   if(actor)actor.destroy();
   actor=a.resource.instantiateRenderEntity();app.root.addChild(actor);
   actor.addComponent('anim',{activate:true,speed:0});
   let found=0;
   for(const i of a.resource.animations||[]){const tr=i.resource||i;const clip=tr.name||i.name;if(/^Punch[RL]$/.test(clip)||clip==='Swing'){actor.anim.assignAnimation(clip,tr,undefined,1,false);found++;}}
   if(found!==3){problem.hidden=false;problem.textContent='模型已載入，但找不到完整的動作。';return;}
   frame.disabled=play.disabled=false;choosePunch();
  };
  if(a.resource)start();else{
   a.once('load',start);
   a.once('error',()=>{if(seq===loadKey){problem.hidden=false;problem.textContent='模型載入失敗，請重新整理再試。';}});
   app.assets.load(a);
  }
 }
 app.on('update',dt=>{if(playing&&activeLayer){let t=time+Math.min(.05,dt)*Number(speed.value)/duration;seek(t>1?0:t);}});
 play.onclick=()=>{if(!playing&&time>=1)seek(0);setPlay(!playing);};
 frame.oninput=()=>{setPlay(false);seek(Number(frame.value)/1000);};
 markers.forEach(b=>b.onclick=()=>{if(activeLayer){setPlay(false);seek(Number(b.dataset.frame));}});
 role.onchange=chooseRole;side.onchange=choosePunch;app.start();chooseRole();
})();