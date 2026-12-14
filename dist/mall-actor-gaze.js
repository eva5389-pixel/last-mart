/* PlayCanvas cosmetic character attention. No gameplay state mutations.
   Use after animation evaluation, ideally app 'postupdate'. World target in meters. */
(function(global) {
 'use strict';
 const tuning=Object.freeze({ botWalkMetersPerSecond:.82, walkRateAtNominalSpeed:.85,
  nominalSpeed:.82, speedDeadzone:.075, transitionSeconds:.18 });
 const clamp=(v,m)=>Math.max(-m,Math.min(m,v));
 const RAD=180/Math.PI;
 function create(modelRoot,facingRoot,pc=global.pc){
  const head=modelRoot.findByName('head');
  if(!head) return null;
  const eyes=['V2FemaleEyeLeft','V2FemaleEyeRight','V2YouthEyeLeft','V2YouthEyeRight'].map(name=>modelRoot.findByName(name)).filter(Boolean);
  const isYouth=eyes.some(n=>n.name.startsWith('V2Youth'));
  const bones=[head,...eyes].map(node=>({node,base:new pc.Quat(),last:new pc.Quat(),applied:false}));
  const direction=new pc.Vec3(), local=new pc.Vec3(), forwardQ=new pc.Quat(), inverse=new pc.Quat();
  const offset=new pc.Quat(), space=new pc.Quat(), localDelta=new pc.Quat(), result=new pc.Quat(), a=new pc.Quat();
  let yaw=0,pitch=0,eyeYaw=0,eyePitch=0;
  function apply(b,y,p){
   const q=b.node.getLocalRotation(), last=b.last;
   const dot=Math.abs(q.x*last.x+q.y*last.y+q.z*last.z+q.w*last.w);
   // If no animation track refreshed this joint, reuse its unmodified base, not last overlay.
   if(!b.applied||dot<1-1e-8) b.base.copy(q);
   offset.setFromEulerAngles(p,y,0);
   space.copy(b.node.parent.getRotation());
   inverse.copy(space).invert();
   a.mul2(forwardQ,offset).mul(new pc.Quat().copy(forwardQ).invert());
   localDelta.mul2(inverse,a).mul(space);
   result.mul2(localDelta,b.base).normalize();
   b.node.setLocalRotation(result);
   last.copy(result);b.applied=true;
  }
  function update(worldTarget,dt,options={}){
   if(!Number.isFinite(dt)||dt<=0)return;
   forwardQ.copy(facingRoot.getRotation());
   let targetYaw=0,targetPitch=0,targetEyeYaw=0,targetEyePitch=0;
   if(worldTarget&&options.visible!==false){
    direction.sub2(worldTarget,head.getPosition());
    inverse.copy(forwardQ).invert().transformVector(direction,local);
    const planar=Math.hypot(local.x,local.z);
    const angle=Math.atan2(local.x,local.z)*RAD;
    if(planar>.12&&Math.abs(angle)<94){
     // Gentle taper near profile; do not twist to stare behind the body.
     const weight=1-Math.max(0,(Math.abs(angle)-56)/38);
     const reduced=options.motion==='Guard'||/Punch|Swing/.test(options.motion||'');
     const elevation=-Math.atan2(local.y,planar)*RAD;
     targetYaw=clamp(angle*.76,reduced?10:24)*weight;
     targetPitch=clamp(elevation*.7,reduced?7:13)*weight;
     if(isYouth)targetPitch=Math.max(-4,targetPitch);
     targetEyeYaw=clamp(angle-targetYaw,10)*weight;
     targetEyePitch=clamp(elevation-targetPitch,7)*weight;
     if(isYouth)targetEyePitch=Math.max(-3,targetEyePitch);
    }
   }
   const step=1-Math.exp(-Math.min(dt,.12)*10);
   yaw+=(targetYaw-yaw)*step;pitch+=(targetPitch-pitch)*step;
   eyeYaw+=(targetEyeYaw-eyeYaw)*step;eyePitch+=(targetEyePitch-eyePitch)*step;
   apply(bones[0],yaw,pitch);
   for(let i=1;i<bones.length;i++)apply(bones[i],eyeYaw,eyePitch);
  }
  return Object.freeze({update,head,eyes});
 }
 function walkRate(metersPerSecond){
  return Math.max(.64,Math.min(1.08,tuning.walkRateAtNominalSpeed*metersPerSecond/tuning.nominalSpeed));
 }
 global.MallActorGaze=Object.freeze({create,tuning,walkRate});
})(globalThis);
