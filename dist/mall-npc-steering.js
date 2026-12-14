/* Fictional character motion for the mall game. No renderer or browser dependencies. */
(function(root, build){
  const api=build();
  if(typeof module==="object"&&module.exports) module.exports=api;
  else root.MallNpcSteering=api;
})(typeof globalThis!=="undefined"?globalThis:this, function(){
  "use strict";
  const hypot=Math.hypot, EPS=1e-7, TAU=Math.PI*2;
  const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  const CARD=[[1,0],[0,1],[-1,0],[0,-1],[1,1],[-1,1],[-1,-1],[1,-1]];
  return function create({blocked=()=>false,bots=[],botRadius=.28,playerRadius=.27,margin=.045,wallPad=.075,
                          stepSize=.064,grid=.34,bounds=[-10.2,10.2,-8.4,8.4]}={}){
    const states=new WeakMap(); let player=null;
    const [minx,maxx,minz,maxz]=bounds;
    function st(b){
      let v=states.get(b);
      if(!v){v={vx:0,vz:0,pace:0,walking:false,yaw:null,route:null,nextPlan:0,mode:'idle',escape:null,lastDistance:Infinity,stalled:0};states.set(b,v);}
      return v;
    }
    function alive(b){return b&&b.hp>0&&b.e?.enabled!==false;}
    function wall(x,z){
      return x<minx||x>maxx||z<minz||z>maxz||blocked(x,z)||(wallPad>0&&(
        blocked(x+wallPad,z)||blocked(x-wallPad,z)||blocked(x,z+wallPad)||blocked(x,z-wallPad)||
        blocked(x+wallPad*.71,z+wallPad*.71)||blocked(x+wallPad*.71,z-wallPad*.71)||
        blocked(x-wallPad*.71,z+wallPad*.71)||blocked(x-wallPad*.71,z-wallPad*.71)));
    }
    const playerWall=(x,z)=>x<minx||x>maxx||z<minz||z>maxz||blocked(x,z)||
      blocked(x+.026,z)||blocked(x-.026,z)||blocked(x,z+.026)||blocked(x,z-.026);
    function peers(self,isPlayer){
      const list=[];
      if(!isPlayer&&player)list.push({x:player.x,z:player.z,d:botRadius+playerRadius+margin});
      for(const b of bots)if(b!==self&&alive(b))list.push({x:b.x,z:b.z,d:botRadius+(isPlayer?playerRadius:botRadius)+margin});
      return list;
    }
    function valid(x,z,ox,oz,list,isWall){
      if(isWall(x,z))return false;
      for(const p of list){
        const start=hypot(p.x-ox,p.z-oz),clear=hypot(p.x-x,p.z-z);
        const ax=x-ox,az=z-oz,aa=ax*ax+az*az;
        const u=aa>EPS?clamp(((p.x-ox)*ax+(p.z-oz)*az)/aa,0,1):0;
        const nearest=hypot(p.x-ox-u*ax,p.z-oz-u*az);
        if(start>=p.d-EPS){if(nearest<p.d-EPS)return false;}
        // An actor already touching may only push out, never push deeper or through.
        else if(clear<=start+EPS||nearest<start-EPS)return false;
      }
      return true;
    }
    function sweep(ox,oz,dx,dz,list=[],isWall=wall){
      // Keep the step smaller than the collision margin at reload spikes.
      const amount=hypot(dx,dz), steps=Math.max(1,Math.ceil(amount/stepSize));
      let x=ox,z=oz;
      const sx=dx/steps,sz=dz/steps;
      for(let i=0;i<steps;i++){
        if(valid(x+sx,z+sz,x,z,list,isWall)){x+=sx;z+=sz;continue;}
        // Slide along geometry or one neighboring actor without teleporting.
        const axes=Math.abs(sx)>=Math.abs(sz)?[[sx,0],[0,sz]]:[[0,sz],[sx,0]];
        for(const [u,v] of axes)
          if((u||v)&&valid(x+u,z+v,x,z,list,isWall)){x+=u;z+=v;break;}
      }
      return {x,z,dx:x-ox,dz:z-oz};
    }
    function freeAt(x,z,list,isWall=wall){return !isWall(x,z)&&list.every(p=>hypot(x-p.x,z-p.z)>=p.d-EPS);}
    function nearest(x,z,list=[],isWall=wall){
      if(freeAt(x,z,list,isWall))return {x,z};
      for(let r=.10;r<=2.11;r+=.10)for(let k=0;k<20;k++){
        const a=(k+((Math.round(r*10)&1)*.5))*TAU/20,u=x+r*Math.cos(a),v=z+r*Math.sin(a);
        if(freeAt(u,v,list,isWall))return {x:u,z:v};
      }
      return null;
    }
    function beginFrame(x,z){player=x==null?null:{x,z};}
    function movePlayer(x,z,dx,dz){
      const list=peers(null,true);
      const p=sweep(x,z,dx,dz,list,playerWall);player={x:p.x,z:p.z};return p;
    }
    function placePlayer(x,z){
      const p=nearest(x,z,peers(null,true),playerWall);
      if(p) player=p;
      return p;
    }
    function spawn(b,x=b.homeX,z=b.homeZ){
      const p=nearest(x,z,peers(b,false));
      if(!p)return false;
      b.x=p.x;b.z=p.z;states.delete(b);return true;
    }
    function displace(b,dx,dz){
      const move=sweep(b.x,b.z,dx,dz,peers(b,false));
      b.x=move.x;b.z=move.z;return move;
    }
    // Used once at round start or after developer teleports, not to move live actors each frame.
    function repair(x,z){
      placePlayer(x,z);
      for(let i=0;i<bots.length;i++){
        const b=bots[i];if(!alive(b))continue;
        const list=[];
        if(player)list.push({...player,d:botRadius+playerRadius+margin});
        for(let j=0;j<i;j++)if(alive(bots[j]))list.push({x:bots[j].x,z:bots[j].z,d:2*botRadius+margin});
        const p=nearest(b.x,b.z,list);if(p){b.x=p.x;b.z=p.z;states.delete(b);}
      }
      return player;
    }
    function line(x,z,gx,gz){
      const d=hypot(gx-x,gz-z),n=Math.max(1,Math.ceil(d/.09));
      for(let i=1;i<=n;i++)if(wall(x+(gx-x)*i/n,z+(gz-z)*i/n))return false;
      return true;
    }
    // Bounded-grid A*: only needed for blocked routes, tapers final direction by taking
    // the farthest visible waypoint rather than walking each square edge.
    function path(x,z,gx,gz){
      const a=nearest(x,z), b=nearest(gx,gz); if(!a||!b)return null;
      if(line(x,z,b.x,b.z))return [b];
      const NX=Math.floor((maxx-minx)/grid)+1,NZ=Math.floor((maxz-minz)/grid)+1;
      const X=i=>minx+(i%NX)*grid,Z=i=>minz+Math.floor(i/NX)*grid;
      function idx(u,v,ix,iz){
        let found=-1, best=Infinity;
        for(let r=0;r<=3;r++)for(let ox=-r;ox<=r;ox++)for(let oz=-r;oz<=r;oz++){
          const px=ix+ox,pz=iz+oz,k=pz*NX+px;
          if(px<0||px>=NX||pz<0||pz>=NZ||wall(X(k),Z(k))||!line(u,v,X(k),Z(k)))continue;
          const d=hypot(u-X(k),v-Z(k));
          if(d<best){found=k;best=d;}
        }
        return found;
      }
      const toIndex=p=>idx(p.x,p.z,Math.round((p.x-minx)/grid),Math.round((p.z-minz)/grid));
      const start=toIndex(a),end=toIndex(b);if(start<0||end<0)return null;
      const known=new Float32Array(NX*NZ).fill(Infinity),came=new Int32Array(NX*NZ).fill(-1),seen=new Uint8Array(NX*NZ);
      const heap=[];
      function push(p){let j=heap.length;heap.push(p);while(j){const k=(j-1)>>1;if(heap[k][1]<=p[1])break;heap[j]=heap[k];j=k;}heap[j]=p;}
      function pop(){const out=heap[0],p=heap.pop();if(!heap.length)return out;let j=0;for(;;){let k=j*2+1;if(k>=heap.length)break;
        if(k+1<heap.length&&heap[k+1][1]<heap[k][1])k++;if(heap[k][1]>=p[1])break;heap[j]=heap[k];j=k;}heap[j]=p;return out;}
      const h=n=>hypot(X(end)-X(n),Z(end)-Z(n));
      known[start]=0;push([start,h(start)]);
      let checked=0;
      while(heap.length&&checked++<1100){
        const [q]=pop();if(seen[q])continue;seen[q]=1;
        if(q===end){const arr=[b];for(let j=q;j!==-1;j=came[j])arr.push({x:X(j),z:Z(j)});return arr.reverse();}
        const cx=q%NX,cz=Math.floor(q/NX);
        for(const [dx,dz] of CARD){
          const ix=cx+dx,iz=cz+dz,j=iz*NX+ix;
          if(ix<0||ix>=NX||iz<0||iz>=NZ||seen[j]||!line(X(q),Z(q),X(j),Z(j)))continue;
          const c=known[q]+grid*(dx&&dz?Math.SQRT2:1);
          if(c+EPS>=known[j])continue;known[j]=c;came[j]=q;push([j,c+h(j)]);
        }
      }
      return null;
    }
    function waypoint(b,v,tx,tz,now){
      if(line(b.x,b.z,tx,tz)){v.route=null;return {x:tx,z:tz};}
      if(!v.route||hypot(tx-v.route.x,tz-v.route.z)>.63||now>v.nextPlan||v.stalled>.48){
        v.route={x:tx,z:tz,steps:path(b.x,b.z,tx,tz)};
        v.nextPlan=now+(v.route.steps?1100:500);v.stalled=0;
      }
      if(v.route.steps?.length){
        for(let i=v.route.steps.length-1;i>=0;i--){const q=v.route.steps[i];
          if(hypot(q.x-b.x,q.z-b.z)>.062&&line(b.x,b.z,q.x,q.z))return q;
        }
      }
      return {x:tx,z:tz};
    }
    function onHit(b,now,options={}){
      // A brief, non-persistent sidestep toward free floor; no action/combat decisions.
      const v=st(b), cover=options.waypoints||[];
      const ref=options.from||player, maxDist=options.maxDist??1.85;
      let a=[],order=0;
      for(const g of cover){
        const x=Array.isArray(g)?g[0]:g.x,z=Array.isArray(g)?g[1]:g.z,d=hypot(x-b.x,z-b.z);
        if(d>=.4&&d<=maxDist&&line(b.x,b.z,x,z)){
          const gain=ref?hypot(x-ref.x,z-ref.z)-hypot(b.x-ref.x,b.z-ref.z):0;
          a.push({x,z,score:gain*.16-Math.abs(d-.90)*.16+.35,order:order++});
        }
      }
      const dir=ref?Math.atan2(b.z-ref.z,b.x-ref.x):0;
      for(const k of [1,-1,2,-2,0,3,-3])for(const d of [.66,.98]){
        const th=dir+k*Math.PI*.26,x=b.x+Math.cos(th)*d,z=b.z+Math.sin(th)*d;
        if(line(b.x,b.z,x,z))a.push({x,z,score:-Math.abs(Math.abs(k)-1)*.16,order:order++});
      }
      const list=peers(b,false);a=a.filter(q=>freeAt(q.x,q.z,list)).sort((l,r)=>r.score-l.score||l.order-r.order);
      v.escape=a.length?{x:a[0].x,z:a[0].z,until:now+980}:null;return v.escape;
    }
    function moveBot(b, o={}){
      const v=st(b), fdt=clamp(o.dt||0,0,.10), now=o.now||0;
      if(!fdt)return {yaw:v.yaw,walking:v.walking,speed:v.pace,mode:v.mode};
      if(!v.escape||v.escape.until<=now||hypot(v.escape.x-b.x,v.escape.z-b.z)<.12)v.escape=null;
      let tx=v.escape?.x??o.x??b.x,tz=v.escape?.z??o.z??b.z;
      const goalDist=hypot(tx-b.x,tz-b.z), stop=v.escape?.until? .10:(o.stop??.40);
      const aim=waypoint(b,v,tx,tz,now), ax=aim.x-b.x,az=aim.z-b.z,d=hypot(ax,az);
      let target=v.escape?(o.dodgeSpeed??1.48):(o.speed??.96);
      target*=clamp((goalDist-stop)/.32,0,1);
      if(aim.x!==tx||aim.z!==tz)target*=clamp(d/.25,.30,1);
      if(d<.055||o.hold)target=0;
      const list=peers(b,false);
      let ux=d>EPS?ax/d:0,uz=d>EPS?az/d:0;
      if(target>0){
        const ang=Math.atan2(uz,ux);
        // Deterministic direction testing; previous velocity softly resists rapid left/right chatter.
        const pref=(bots.indexOf(b)&1)?-1:1;
        let best=-Infinity,bAngle=ang;
        for(const deg of [0,26*pref,-26*pref,51*pref,-51*pref,78*pref,-78*pref,103*pref,-103*pref]){
          const a=ang+deg*Math.PI/180,x=Math.cos(a),z=Math.sin(a),probe=Math.min(.29,Math.max(.095,Math.min(d+.04,goalDist-stop)));
          const r=sweep(b.x,b.z,x*probe,z*probe,list);
          const dist=hypot(r.dx,r.dz);
          const progress=(r.dx*ux+r.dz*uz)/probe;
          const turn=(x*v.vx+z*v.vz)*.09;
          let room=0;
          for(const p of list)room+=Math.min(.2,Math.max(0,p.d+.14-hypot(p.x-r.x,p.z-r.z)));
          const score=1.62*dist/probe+.80*progress+turn-room*1.8-Math.abs(deg)*.002;
          if(score>best){best=score;bAngle=a;}
        }
        ux=Math.cos(bAngle);uz=Math.sin(bAngle);
      }
      const blend=1-Math.exp(-fdt*(target?8:12));
      v.vx+=(ux*target-v.vx)*blend;v.vz+=(uz*target-v.vz)*blend;
      const m=o.hold?sweep(b.x,b.z,0,0,list):displace(b,v.vx*fdt,v.vz*fdt);
      const speed=hypot(m.dx,m.dz)/fdt;
      v.pace+=(speed-v.pace)*(1-Math.exp(-fdt*10));
      if(o.hold){v.vx=v.vz=0;}
      if(target>.15&&speed<.08)v.stalled+=fdt;else v.stalled=Math.max(0,v.stalled-fdt*2);
      v.walking=v.walking?v.pace>.105:v.pace>.195;
      let fy=(speed>.095)?Math.atan2(m.dx,m.dz)*180/Math.PI:null;
      if(o.face&&hypot(o.face.x-b.x,o.face.z-b.z)>.07)fy=Math.atan2(o.face.x-b.x,o.face.z-b.z)*180/Math.PI;
      if(fy!==null){
        if(v.yaw===null)v.yaw=fy;
        else {const diff=((fy-v.yaw+540)%360)-180;v.yaw+=clamp(diff,-fdt*210,fdt*210);}
      }
      v.mode=v.escape?'sidestep':v.walking?'walk':'idle';
      return {yaw:v.yaw,walking:v.walking,speed:v.pace,mode:v.mode,distance:goalDist};
    }
    function endFrame(){return {x:player?.x,z:player?.z};}
    return {beginFrame,movePlayer,placePlayer,spawn,repair,displace,moveBot,onHit,endFrame,
            // Test/debug helpers deliberately do not mutate the live list.
            path,wall, inspect:b=>({...st(b)})};
  };
});
