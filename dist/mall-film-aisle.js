/* Local supermarket finish. No global fog, collision changes or external assets. */
(function(g){
'use strict';
g.decorateMallFilmAisle=function({pc,app,root,mat,box,shape,blocked,pathGrid}){
 const data=app.graphicsDevice.canvas.dataset;
 const lightBudget=(typeof location!=='undefined'&&new URLSearchParams(location.search).get('mobile')==='1')
  || g.matchMedia?.('(pointer:coarse)')?.matches || (g.navigator?.maxTouchPoints||0)>0;
 if(root.findByName('青禾超市｜夜間走道'))return;
 const isReachable=pathGrid?.()||(()=>true);
 // Keep the camera in a reachable cell on the atrium side of the supermarket shelving.
 const candidates=[[-6.55,-3.66],[-6.15,-3.55],[-5.85,-3.7],[-6.6,-3.35],[-5.75,-3.15],[-6.25,-2.96]];
 const eye=candidates.find(([x,z])=>!blocked?.(x,z)&&isReachable(x,z));
 if(!eye){data.filmAisle='no-free-approach';return;}
 const grp=new pc.Entity('青禾超市｜夜間走道');root.addChild(grp);
 const b=(name,x,y,z,w,h,d,m)=>box(name,x,y,z,w,h,d,m,grp);
 function baked(name,w,h,draw,options={}){
  const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;const ctx=canvas.getContext('2d');if(!ctx)return null;draw(ctx,w,h);
  const tx=new pc.Texture(app.graphicsDevice,{width:w,height:h,mipmaps:true,addressU:pc.ADDRESS_CLAMP_TO_EDGE,addressV:pc.ADDRESS_CLAMP_TO_EDGE});tx.setSource(canvas);
  const m=new pc.StandardMaterial();
  m.diffuseMap=tx;m.opacityMap=tx;m.opacityMapChannel='a';
  m.blendType=pc.BLEND_NORMAL;m.depthWrite=false;m.cull=pc.CULLFACE_NONE;
  m.useLighting=false;m.gloss=.24;
  if(options.emit){m.diffuse=new pc.Color(0,0,0);m.emissiveMap=tx;m.emissive=new pc.Color(1,1,1);m.emissiveIntensity=options.emit;}
  m.update(); return m;
 }
 function rect(name,x,y,z,w,h,m,rx=0,ry=0,order=4){
  const e=shape('plane',name,[x,y,z],[w,1,h],m,grp);
  e.setLocalEulerAngles(rx,ry,0);e.render.meshInstances.forEach(mi=>mi.drawOrder=order);return e;
 }
 function point(name,x,y,z,hex,warm,range){
  const e=new pc.Entity(name);grp.addChild(e);e.setLocalPosition(x,y,z);
  e.addComponent('light',{type:'omni',color:new pc.Color(((hex>>16)&255)/255,((hex>>8)&255)/255,(hex&255)/255),intensity:warm,range,castShadows:false});
  return e;
 }
 // Palette the existing front trim and adjacent supermarket racks in place.
 // These are local material instances: shared mall-wide materials remain untouched.
 const painted=mat(0x52675d), trim=mat(0x797568), metal=mat(0x525a54);
 const glassTone=mat(0x4d5a55), remnants=[mat(0x777465),mat(0x5c685d),mat(0x806b56)];
 const localMap={'店面結構柱 青禾超市':painted,'店內陳列背景':painted,'剝落的門楣':trim,
  '積塵櫥窗':glassTone,'櫥窗底框':metal,'金屬貨架骨架':metal,'貨架層板':metal};
 let localCount=0;
 for(const e of root.children||[]){
  if(!e.render)continue;
  const {x,z}=e.getLocalPosition();
  if(x< -8.65||x> -3.35||z< -7.75||z> -2.25)continue;
  if(Object.hasOwn(localMap,e.name)){e.render.material=localMap[e.name];localCount++;}
  else if(e.name==='殘留商品'){
   const slot=((Math.round(x*7+z*13)%3)+3)%3;
   e.render.material=remnants[slot];localCount++;
  }
 }
 // A muted warm entrance light directs the eye; the existing far fixture reads as a cooler accent.
 // Phones use only one local omni, with both fixture glows and the baked floor accent intact.
 if(!lightBudget)point('青綠冷光｜貨架尾端',-7.78,2.12,-5.55,0x80b6ac,.62,2.50);
 point('暖色應急燈｜食品架前',-6.45,2.44,-3.97,0xffc084,lightBudget?1.18:1.40,2.62);
 const gray=mat(0x4d5750), rail=mat(0x5f6256), amber=mat(0xf0ae75,.86),teal=mat(0x83b7aa,.62),dust=mat(0x545e55);
 // Mount against existing soffit, well above player height; not a hanging sign.
 function lightBar(name,x,y,z,len,body,glass){
  b(name+'金屬安裝底板',x,y+.032,z,len+.11,.049,.21,body);
  b(name+'發光燈罩',x,y+.004,z,len,.031,.083,glass);
  for(const s of [-1,1])b(name+'端蓋',x+s*(len*.50),y+.008,z,.042,.057,.101,body);
 }
 lightBar('暖琥珀維修燈',-6.45,2.69,-4.02,1.17,gray,amber);
 lightBar('殘留青綠冷藏燈',-7.90,2.68,-5.56,.76,rail,teal);
 const pools=baked('走道積水｜燈條非即時倒影',lightBudget?128:256,lightBudget?64:128,(ctx,w,h)=>{
  const image=ctx.createImageData(w,h),pi=Math.PI, n=(x,y)=>Math.sin(x*31.2+y*13.9)*44114.35%1;
  function ellipse(x,z,cx,cz,rx,rz){return ((x-cx)/rx)**2+((z-cz)/rz)**2;}
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const x=i/(w-1),z=j/(h-1),idx=(j*w+i)*4;
   let r=ellipse(x,z,.43,.43,.32,.35), r2=ellipse(x,z,.77,.76,.19,.16),
       wv=.95+.085*Math.sin(48*x+31*z)+.063*Math.sin(71*z-35*x),
       edge=Math.max(0,1-r*wv),edge2=Math.max(0,1-r2*wv);
   const grain=Math.abs(n(i,j));
   const wet=Math.pow(edge,.45)*.53+Math.pow(edge2,.53)*.29;
   const str=Math.max(0,1-((x-.42-.024*Math.sin(z*14))/.023)**2)*Math.pow(Math.max(0,1-((z-.43)/.29)**2),3)*(.47+.53*grain);
   const str2=Math.max(0,1-((x-.57+.012*Math.sin(z*17))/.018)**2)*Math.pow(Math.max(0,1-((z-.57)/.33)**2),2)*(.65+.35*grain);
   const tint=Math.min(.75,wet*.63)+.30;
   const peak=Math.pow(edge,.7)*(str*.92+str2*.48);
   image.data[idx]=Math.min(255,38+peak*191+grain*11);
   image.data[idx+1]=Math.min(255,49+peak*125+str2*22+grain*10);
   image.data[idx+2]=Math.min(255,47+peak*68+str2*28+grain*10);
   image.data[idx+3]=Math.min(199,238*(wet*(.57+.13*grain)+peak*tint)*(Math.sin(x*pi)*Math.sin(z*pi))**.45);
  }
  ctx.putImageData(image,0,0);
 });
 // Local fake reflection and mottled rim; floor stays walkable and no extra scene camera is needed.
 if(pools)rect('局部積水｜商品架前倒映',-6.72,.018,-4.28,2.29,1.43,pools,0,9,1);
 const veil=!lightBudget&&baked('局部遠端濕冷空氣',128,128,(ctx,w,h)=>{
  const grad=ctx.createRadialGradient(w*.49,h*.64,0,w*.51,h*.55,w*.49);
  for(const [i,a] of [[0,.105],[.33,.084],[.66,.046],[1,0]])grad.addColorStop(i,'rgba(91,161,154,'+a+')');
  ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 });
 if(veil)rect('青色空氣層｜貨架後方',-7.85,1.00,-5.81,2.28,1.47,veil,90,0,3);
 // Recessed footprints from supporting hardware add layering without placing floor obstacles.
 for(let i=0;i<3;i++){
  b('牆內冷藏電管',-7.90+i*.19,2.62,-5.56,.022,.028,.62,dust);
 }
 data.filmAisle='active';data.filmAisleProfile=lightBudget?'mobile':'desktop';data.filmAisleSurfaces=String(localCount);data.filmAisleApproach=eye.join(',');data.filmAisleTarget='-7.3,-4.85';
 return {eye:[eye[0],1.48,eye[1]],target:[-7.3,1.37,-4.85]};
};
})(globalThis);
