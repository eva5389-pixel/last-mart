var AfterMall = pc.createScript('afterMall');
AfterMall.prototype.initialize=function(){
const pageMode=new URLSearchParams(location.search),joinCode=new URLSearchParams(location.hash.slice(1)).get('join'),isAislePage=pageMode.get('aisle')==='1';
const mobileNative=pageMode.get('mobile')==='1'||matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0;
const gameClock=MallMobile.clock(()=>performance.now()),gameNow=()=>gameClock.now();let isWatchPage=pageMode.get('demo')==='1';
const app=this.app,root=new pc.Entity('AFTER LIGHTS OUT · 熄燈後');app.root.addChild(root);for(const n of ['Box','Plane']){const e=app.root.findByName(n);if(e)e.enabled=false;}
const c=(h)=>new pc.Color(((h>>16)&255)/255,((h>>8)&255)/255,(h&255)/255); const mats={};
const mat=(hex,glow=0)=>{const key=hex+':'+glow;if(mats[key])return mats[key];const m=new pc.StandardMaterial();m.diffuse=c(hex);m.gloss=.32;if(glow){m.emissive=c(hex);m.emissiveIntensity=glow}m.update();return mats[key]=m;};
const shape=(type,name,p,s,m,parent=root)=>{const e=new pc.Entity(name);e.addComponent('render',{type,castShadows:false});e.render.material=m;parent.addChild(e);e.setLocalPosition(...p);e.setLocalScale(...s);return e;};
const box=(n,x,y,z,w,h,d,m,g)=>shape('box',n,[x,y,z],[w,h,d],m,g);
const orb=(n,x,y,z,w,h,d,m,g)=>shape('sphere',n,[x,y,z],[w,h,d],m,g);
const solids=[];let spatial=null; const solid=(n,x,y,z,w,h,d,m)=>{solids.push([x-w/2,x+w/2,z-d/2,z+d/2,y+h/2]);return box(n,x,y,z,w,h,d,m)};
const floors=MallFloors, basketball=MallBasketball;let level=floors.ground();
let npcPractice=true;try{npcPractice=localStorage.getItem('mall-npc-level')!=='standard';}catch{}
const PRACTICE=Object.freeze({notice:5200,pace:.68,sight:4.4,windup:180,rest:2300,fist:.65,held:1.0});
const STANDARD=Object.freeze({notice:3600,pace:.84,sight:5.25,windup:0,rest:1470,fist:1,held:1.6});
function npcSettings(){return npcPractice&&!isWatchPage?PRACTICE:STANDARD;}
const steel=mat(0x535b59),cream=mat(0x8c8a78),floor=mat(0x75716a),oak=mat(0x826b55),black=mat(0x282d2c),redSeat=mat(0x70464e),lightMat=mat(0xd9edce,.6), gold=mat(0xddb979,.45);
app.scene.ambientLight=new pc.Color(.48,.49,.45);
const cam=this.entity;cam.camera.clearColor=new pc.Color(.12,.14,.13);cam.camera.fov=77;cam.camera.farClip=80;cam.setPosition(-1.92,1.45,4.69);cam.setEulerAngles(24,-12,0);
box('磨石地板',0,-.11,0,22,.2,18,floor);
const tile=[0x77726a,0x746f67,0x7c776e,0x706b63,0x79736a].map(x=>mat(x));for(let x=-10;x<=10;x+=2)for(let z=-8;z<=8;z+=2){box('磨損地磚',x,.003,z,1.992,.014,1.992,tile[((x*13+z*7)%5+5)%5]);if((x+z)%6===0){const paper=box('散落票據',x+.25,.015,z-.13,.16,.008,.22,cream);paper.setEulerAngles(0,x*51,0);}}
solid('外牆',0,1.6,-9,22,3.2,.30,cream);for(const x of [-11,11])solid('外牆',x,1.6,0,.32,3.2,18,cream);
for(const s of [-1,1])solid('外牆',s*6.8,1.60,9,8.40,3.2,.34,cream);box('入口上緣結構',0,3.06,9,5.20,.28,.33,cream);

const shops=[{x:-6,z:-5,m:mat(0x65796b),n:'GREENMART',zh:'青禾超市'},{x:6,z:-5,m:mat(0x645769),n:'STARLIGHT CINEMA',zh:'星光影城'},{x:-6,z:5,m:mat(0x826552),n:'FOOD HALL',zh:'森町食集'},{x:6,z:5,m:mat(0x536875),n:'MAINTENANCE',zh:'設備維修'}];
function makeSign(words,sub,x,z,yaw){const a=document.createElement('canvas');a.width=512;a.height=130;const p=a.getContext('2d');p.fillStyle='#25322f';p.fillRect(0,0,512,130);p.strokeStyle='#baa779';p.lineWidth=5;p.strokeRect(5,5,502,120);p.textAlign='center';p.fillStyle='#eee1bc';p.font='bold 55px sans-serif';p.fillText(words,256,63);p.fillStyle='#d2b27a';p.font='bold 24px sans-serif';p.fillText(sub,256,104);const tex=new pc.Texture(app.graphicsDevice,{width:512,height:130,mipmaps:false});tex.setSource(a);const m=new pc.StandardMaterial();m.diffuseMap=tex;m.emissiveMap=tex;m.emissive=new pc.Color(.55,.51,.42);m.update();const e=shape('plane','店招 '+words,[x,2.54,z],[3.3,1,.83],m);e.setEulerAngles(90,yaw,0);}
for(let i=0;i<shops.length;i++){const q=shops[i],f=Math.sign(q.z),side=Math.sign(q.x),front=q.z-f*2.68;
 for(const dx of [-2.35,2.35]){solid('店面結構柱 '+q.zh,q.x+dx,1.4,front,.28,2.8,.33,q.m);const glass=mat(0x4f6567);box('積塵櫥窗',q.x+dx*.69,1.43,front,.96,1.53,.08,glass);box('櫥窗底框',q.x+dx*.69,.62,front,1.18,.10,.16,steel);}
 box('剝落的門楣',q.x,2.67,front,4.96,.56,.27,cream);
 box('店內陳列背景',q.x,1.48,q.z+2.61*f,4.92,2.94,.12,q.m);
 for(const dx of [-1.75,1.75]) if(i===1){for(let j=0;j<3;j++){let x=q.x+dx+j*.45*side;const z=q.z+.65*f;solid('影城座椅底座',x,.22,z,.44,.42,.49,black);box('褪色坐墊',x,.49,z,.42,.14,.45,redSeat);box('影城靠背',x,.73,z+.18*f,.40,.43,.12,redSeat);}}else if(i===2){const x=q.x+dx,z=q.z+.45*f;solid('美食街餐桌',x,.37,z,.90,.74,.70,oak);for(const d of [-.31,.31])box('不鏽鋼桌腳',x+d,.25,z,.05,.51,.05,steel);}else{const x=q.x+dx,z=q.z+.88*f;solid('金屬貨架骨架',x,.63,z,.76,1.24,.49,steel);for(let row=0;row<3;row++){const y=.21+row*.41;box('貨架層板',x,y,z,.87,.035,.61,steel);for(let k=0;k<3;k++){box('殘留商品',x+(k-1)*.22,y+.105,z-f*.22,.14,.17,.14,[redSeat,cream,q.m][(row+k)%3]);}}}
}

// South entrance, reconstructed as walkable geometry from the supplied indoor-to-outdoor reference.
const entrance=new pc.Entity('廢棄超市南側入口');root.addChild(entrance);
const frameEnt=mat(0x5c5548), shelfEnt=mat(0x6e6f61), shopGreen=mat(0x415b52), tileEnt=mat(0x8c8779), steelEnt=mat(0x4b4440),tarmac=mat(0x7b817f),edgeLine=mat(0x9c927e,.05),airWall=mat(0xcdd7d4,.29);
const glassEnt=new pc.StandardMaterial();glassEnt.diffuse=c(0x9fbbc5);glassEnt.opacity=.19;glassEnt.blendType=pc.BLEND_NORMAL;glassEnt.depthWrite=false;glassEnt.gloss=.77;glassEnt.update();
function brace(n,p,q,w,m,g=entrance){const a=new pc.Vec3(...p),b=new pc.Vec3(...q),d=new pc.Vec3().sub2(b,a),o=new pc.Vec3().add2(a,b).mulScalar(.5);const e=box(n,o.x,o.y,o.z,w,w,d.length(),m,g);const v=e.getPosition();const at=new pc.Vec3().add2(v,g.getWorldTransform().transformVector(d));e.lookAt(at);return e;}
for(const x of [-2.42,-.98,.98,2.42])box('鋁框立柱',x,1.44,9.01,.096,2.89,.145,frameEnt,entrance);
for(const y of [2.23,2.94])box('入口鋁門橫樑',0,y,9.01,4.9,.10,.16,frameEnt,entrance);
for(const s of [-1,1]){solid('入口玻璃側框',s*1.70,.050,9.02,1.39,.10,.20,frameEnt);box('灰塵與裂紋玻璃',s*1.70,1.12,9.025,1.40,2.17,.02,glassEnt,entrance);box('玻璃門推桿',s*1.63,1.02,8.91,1.30,.065,.072,frameEnt,entrance);const x=s*1.90;for(const [dx,y] of [[-.25,.30],[.42,.45],[.12,.91],[-.33,.72],[.37,1.11]])brace('白色玻璃裂痕',[x,.54,8.998],[x+dx,y,8.998],.006,edgeLine);}
for(const s of [-1,1])box('高處氣窗玻璃',s*1.20,2.58,9.04,2.32,.61,.027,glassEnt,entrance);box('氣窗中柱',0,2.58,9.02,.070,.67,.13,frameEnt,entrance);
for(const s of [-1,1]){for(let i=0;i<4;i++){const z=7.2+i*.62;box('空貨架背板',s*2.7,1.27,z,.08,2.14,.605,shelfEnt,entrance);for(let j=0;j<4;j++){box('局部變形鋼層板',s*2.45,.25+j*.49,z,.54,.035,.62,steelEnt,entrance).setLocalEulerAngles((i+j)%4===1?-2:0,0,0);box('褪色貨架邊',s*2.17,.27+j*.49,z,.038,.059,.62,shelfEnt,entrance);}}solids.push([s>0?2.14:-2.94,s>0?2.94:-2.14,6.86,9.18]);}
const till=solid('綠漆褪色收銀台',1.77,.50,6.48,.76,1.0,1.42,shopGreen);till.setEulerAngles(0,-6,0);box('剝落收銀台黑膠檯面',1.77,1.012,6.48,.82,.065,1.47,steelEnt,entrance).setEulerAngles(0,-6,0);
for(let x=-2.0;x<2.4;x+=.74)for(let z=6.55;z<9.15;z+=.60){if(Math.round(x*83+z*27)%5===0)continue;box('部分脫落的吸音天花板',x,2.90,z,.72,.042,.58,((Math.round(x*10+z*11)%3)?tileEnt:shelfEnt),entrance);}
brace('垂落的舊天花骨架',[-2.1,2.57,8.80],[1.9,2.80,8.85],.043,frameEnt);brace('舊鋁條',[-1.7,2.43,8.68],[1.4,2.60,8.72],.032,frameEnt);
const cart=new pc.Entity('側翻的鐵網推車');entrance.addChild(cart);cart.setPosition(-.78,.43,7.60);cart.setEulerAngles(0,32,73);const coords=[-.29,.29];for(const x of coords){for(const y of [0,.44])brace('推車長框',[x,y,-.36],[x,y,.36],.030,steelEnt,cart);for(const z of [-.36,.36])brace('推車立邊',[x,0,z],[x,.44,z],.026,steelEnt,cart);for(let j=1;j<5;j++)brace('推車水平鐵網',[x,j*.088,-.36],[x,j*.088,.36],.012,steelEnt,cart);for(let j=1;j<9;j++)brace('推車直鐵網',[x,0,-.36+.08*j],[x,.44,-.36+.08*j],.012,steelEnt,cart);for(const z of [-.3,.3])orb('推車舊橡膠輪',x,-.10,z,.112,.13,.13,black,cart);}for(const z of [-.36,.36])for(const y of [0,.44])brace('推車短框',[-.29,y,z],[.29,y,z],.024,steelEnt,cart);
for(let i=0;i<48;i++){const sx=(Math.sin(i*36.713+2)*.5+.5),sz=(Math.cos(i*32.119+1)*.5+.5),x=(i%2?1:-1)*(.78+sx*1.83),z=6.22+sz*3.25,h=.009+(i%7)*.006;box(i%3?'門口散落紙片':'門口碎灰泥',x,h*.56,z,.06+(i%5)*.035,h,.05+(i%7)*.023,i%3?tileEnt:frameEnt,entrance).setEulerAngles(0,i*89,0);}solids.push([-1.22,-.38,7.26,7.97]);box('門口磨石門檻',0,.010,9.02,1.96,.035,.37,tileEnt,entrance);box('門外水泥前廊',0,-.09,10.68,5.14,.17,3.15,tileEnt,entrance);box('門外瀝青路面',0,-.15,16.7,26,.21,9,tarmac,entrance);box('臨街明亮霧幕',0,2.3,20.65,27,4.9,.18,airWall,entrance);for(const s of [-1,1])solids.push([s>0?2.25:-11,s>0?11:-2.25,9.18,12.05]);solids.push([-11,11,11.77,12.1]);
const spillEnt=new pc.Entity('大門外漫射日光');spillEnt.addComponent('light',{type:'omni',color:c(0xdce9e8),intensity:4.8,range:5.8});entrance.addChild(spillEnt);spillEnt.setPosition(0,2.4,10.44);
// Four-story department store atrium, interpreted from the supplied reference.
function agedSurface(hex,steps){const key='weathered'+hex;const a=document.createElement('canvas');a.width=a.height=256;const p=a.getContext('2d');p.fillStyle='#'+hex.toString(16).padStart(6,'0');p.fillRect(0,0,256,256);for(let n=0;n<3200;n++){const f=Math.sin(n*53.87+hex)*14234.731,x=(f-Math.floor(f))*256;const v=Math.sin(n*99.03+hex)*9352.683,y=(v-Math.floor(v))*256;p.fillStyle=n%3?'#17150e17':'#e0ded223';p.fillRect(x,y,1+n%4,1+n%3)}for(let j=0;j<22;j++){const x=j*139%256,y=j*59%256;const sh=p.createRadialGradient(x,y,1,x,y,15+j%21);sh.addColorStop(0,'#281e165e');sh.addColorStop(1,'#281e1600');p.fillStyle=sh;p.fillRect(x-35,y-35,70,70)}for(let j=0;j<steps;j++){p.beginPath();p.moveTo(j*61%256,j*39%256);p.lineTo(j*61%256+17,j*39%256-5);p.lineTo(j*61%256+21,j*39%256+3);p.strokeStyle='#20180e72';p.lineWidth=.8;p.stroke()}const t=new pc.Texture(app.graphicsDevice,{width:256,height:256,mipmaps:true});t.setSource(a);const m=new pc.StandardMaterial();m.diffuseMap=t;m.gloss=.18;m.update();return mats[key]=m;}
const concrete=agedSurface(0x7b7462,8), edgeMat=agedSurface(0x8b806a,4), soffit=agedSurface(0x504b42,4), shutter=agedSurface(0x353433,5), shaftMat=agedSurface(0x645747,1), rusty=mat(0x4a3328), darkGlass=mat(0x252827), rail=mat(0x3c3b33), roofD=agedSurface(0x3c382f,5);
app.scene.ambientLight=new pc.Color(.255,.242,.215);const upper=new pc.Entity('挑高三層迴廊和天井');root.addChild(upper);

// Rounded concrete returns turn each straight rail into the reference's wrapped balcony.
function curvedReturn(parent,y,sx,sz){
 const cx=sx*4.02,cz=sz*3.73,R=1.43,seg=13;
 for(let j=0;j<seg;j++){const a=j/seg*Math.PI/2,b=(j+1)/seg*Math.PI/2,mid=(a+b)/2;
 const x=(cx+sx*Math.cos(mid)*R),z=(cz+sz*Math.sin(mid)*R);
 const yaw=-Math.atan2(sz*(Math.sin(b)-Math.sin(a)),sx*(Math.cos(b)-Math.cos(a)))*180/Math.PI;
 box('轉角弧形混凝土梁',x,y-.115,z,.193,.40,.245,edgeMat,parent).setEulerAngles(0,yaw,0);
 box('迴廊轉角石檐',x,y-.315,z,.200,.065,.275,concrete,parent).setEulerAngles(0,yaw,0);
 box('弧形扶手',x,y+.814,z,.190,.042,.056,rail,parent).setEulerAngles(0,yaw,0);
 if(j%2===0)box('弧形護欄立柱',x,y+.465,z,.035,.746,.037,rail,parent);
 for(let k=1;k<5;k++){const outside=k*.21;box('弧形樓板填角',x+sx*Math.cos(mid)*outside,y+.024,z+sz*Math.sin(mid)*outside,.248,.168,.390,soffit,parent).setEulerAngles(0,yaw,0);}
 }
}

for(const Y of [3.18,5.80,8.42]){
 for(const a of [-1,1])for(const b of [-1,1])curvedReturn(upper,Y,a,b);
 for(const x of [-8.15,8.15]){box('迴廊混凝土樓板',x,Y,0,5.65,.30,17.6,soffit,upper);box('磨損樓板立面',x+(x<0?2.71:-2.71),Y-.17,0,.22,.40,17.6,edgeMat,upper);}
 for(const z of [-7.05,7.12]){box('短廊橋與樓板',0,Y,z,10.9,.30,3.95,soffit,upper);box('挑空中庭邊緣',0,Y-.15,z+(z<0?1.95:-1.95),8.04,.38,.19,edgeMat,upper);}
 for(const x of [-5.45,5.45]){
  const opening=Y===3.18&&x>0;
  for(const [a,b] of opening?[[-3.72,-1.06],[.76,3.78]]:[[-3.72,3.78]]){
   box('水平鐵欄杆',x,Y+.87,(a+b)/2,.06,.05,b-a,rail,upper);box('水平鐵欄杆',x,Y+.35,(a+b)/2,.045,.055,b-a,rail,upper);
   for(let z=a;z<=b;z+=.46)box('細欄杆立柱',x,Y+.49,z,.043,.73,.040,rail,upper);
  }
 }
 for(const z of [-5.14,5.17]){box('水平鐵欄杆',0,Y+.87,z,8.05,.049,.05,rail,upper);for(let x=-4.0;x<4.1;x+=.46)box('中庭護欄立柱',x,Y+.50,z,.040,.72,.041,rail,upper);}
 for(const side of [-1,1])for(let z=-7.5;z<=8;z+=3.1){box('樓上熄燈店鋪',side*10.06,Y+1.13,z,1.18,2.12,2.76,shutter,upper);if(z<6.7)box('舊招牌背板',side*9.41,Y+1.74,z,.06,.26,2.15,edgeMat,upper);}
}
const stairs=new pc.Entity('東側樓梯｜1F 至 2F');root.addChild(stairs);
const sx=floors.LOW,ex=floors.HIGH,sz=floors.Z,dy=floors.TOP/19,dxSt=(ex-sx)/19;
for(let i=0;i<19;i++){
 const x=sx+(i+.5)*dxSt,y=(i+1)*dy;
 box('磨石踏階',x,y-.09,sz,dxSt+.010,.18,1.76,concrete,stairs);
 box('防滑踏階邊',x-dxSt*.38,y+.006,sz,.040,.020,1.73,i===0||i===18?gold:rail,stairs);
}
for(const z of [sz-.84,sz+.84]){
 brace('樓梯扶手',[sx,.91,z],[ex,floors.TOP+.91,z],.063,rail,stairs);
 brace('樓梯側鋼梁',[sx,.08,z],[ex,floors.TOP-.10,z],.12,steel,stairs);
 for(let i=0;i<=6;i++){
  const x=sx+(ex-sx)*i/6,y=floors.rise(x);
  box('樓梯護欄立柱',x,y+.46,z,.05,.92,.05,rail,stairs);
 }
 // Keeps the first few steps from being entered through the railing.
 solids.push([sx+.16,ex+.09,z-.022,z+.022,3.32]);
}
for(const z of [-3.45,3.45]){
 box('二樓封閉區護欄',7.36,floors.TOP+.89,z,4.06,.057,.057,rail,stairs);
 for(let x=5.43;x<9.50;x+=.52)box('二樓封閉區欄杆',x,floors.TOP+.45,z,.052,.86,.06,rail,stairs);
}
box('二樓封閉店面矮隔欄',9.49,floors.TOP+.43,0,.09,.86,6.96,soffit,stairs);
makeSign('2F','東側樓梯 · 物資區',1.70,sz-1.03,90);
for (const x of [-9.55,-5.58,5.58,9.52])for(const z of [-6.9,-2.18,2.14,6.87]){box('承重柱',x,5.47,z,.43,10.94,.54,concrete,upper);box('石踢腳',x,.27,z,.51,.54,.63,soffit,upper);if(Math.abs(x)<6)solids.push([x-.25,x+.25,z-.29,z+.29]);}
for(const x of [-10.75,10.75])box('上層外牆',x,6.92,0,.46,8.15,18,concrete,upper);for(const z of [-8.78,8.78])box('上層外牆',0,6.99,z,22,8,.42,concrete,upper);
const ceilingY=11.1;box('屋頂殘板',-5.8,ceilingY,0,10.4,.21,18,roofD,upper);box('屋頂殘板',8.1,ceilingY,0,5.8,.21,18,roofD,upper);box('後側屋頂殘板',2.15,ceilingY,-6.85,5.9,.22,4.31,roofD,upper);box('入口上方屋頂',2.15,ceilingY,5.82,5.9,.23,6.35,roofD,upper);
for(let z=-5.6;z<3.8;z+=1.3)box('天井外露屋架',2.16,10.89,z,6.1,.105,.083,rusty,upper);for(let x=-.55;x<5.12;x+=1.32)box('天井縱向鐵樑',x,10.91,-.65,.11,.113,9,rusty,upper);
const sky=mat(0xb1c7c3,1.58);const openSky=shape('plane','破損天井的戶外天光',[2.2,15,-.52],[15,1,16],sky,upper);openSky.setEulerAngles(0,0,180);
for(let j=0;j<8;j++){const n=box('垂落的老吊頂板',-1.2+j*.77,10.78-j%3*.21,3.09+(j%2)*.49,.63,.075,.75+(.15*(j%3)),j%2?roofD:soffit,upper);n.setEulerAngles(j%2?7:-8,j*17,j%2?-25:16);}
const sun=new pc.Entity('從右上破天窗落下的冷光');sun.addComponent('light',{type:'spot',color:c(0xe1e7dc),intensity:3.6,range:23,innerConeAngle:21,outerConeAngle:39,castShadows:!mobileNative,shadowResolution:mobileNative?512:1024,shadowBias:.12,normalOffsetBias:.04});upper.addChild(sun);sun.setPosition(2.7,10.52,-2.0);sun.lookAt(-1.6,0,1.8);sun.rotateLocal(-90,0,0);
const bounce=new pc.Entity('天井下的柔和反光');bounce.addComponent('light',{type:'omni',color:c(0xd6dfd8),range:10,intensity:1.3,castShadows:false});upper.addChild(bounce);bounce.setPosition(2.7,5.6,-1.7);
const shaftX=2.78,shaftZ=-3.83;solid('老式景觀電梯外殼',shaftX,5.32,shaftZ,1.43,10.64,1.22,shaftMat);box('垂直電梯軌道',shaftX,5.39,shaftZ+.634,.90,10.2,.15,darkGlass,upper);for(const dx of [-.36,.36])box('細長升降導軌',shaftX+dx,5.3,shaftZ+.74,.04,10.1,.045,rail,upper);for(const y of [1.0,3.88,6.42,9.02]){box('電梯樓層接縫',shaftX,y,shaftZ+.755,.84,.068,.14,rusty,upper);box('電梯門金屬縫',shaftX,y+.69,shaftZ+.771,.033,1.26,.028,rail,upper);}orb('舊電梯圓拱頂',shaftX,10.21,shaftZ+.27,1.49,.91,1.31,shaftMat,upper);
for(const [x,z,w,d,yaw] of [[-3.72,.82,1.64,.82,-8],[3.7,1.5,1.96,.77,7],[-4.25,3.2,1.55,.68,10],[4.46,3.71,1.26,.61,-13],[-2.8,-2.05,1.36,.77,-5]]){const kiosk=solid('廢棄的中庭展櫃',x,.43,z,w,.85,d,concrete);kiosk.setEulerAngles(0,yaw,0);const top=box('展示檯剝落檯面',x,.89,z,w+.15,.078,d+.12,soffit,upper);top.setEulerAngles(0,yaw,0);box('掉漆的展櫃飾板',x,.41,z+d/2+.022,w*.74,.47,.039,roofD,upper).setEulerAngles(0,yaw,0);}
for(let j=0;j<45;j++){const x=(j*3.071)%17-8.5,z=(j*7.171)%13-6.5;if(Math.abs(x)<.8&&Math.abs(z)<3.1)continue;const e=box('碎木與剝落石片',x,.026,z,.056+(j%6)*.032,.018+(j%3)*.009,.055+(j%5)*.023,j%2?concrete:soffit,upper);e.setEulerAngles(5*(j%2),j*53,10*(j%3));}

for(const z of [-5,5])for(const x of [-6,6]){box('老化格柵燈',x,3.09,z,1.46,.18,.34,black);if((x+z)%4!==1){box('殘存日光燈',x,2.985,z,1.12,.04,.13,lightMat);const e=new pc.Entity('低照度日光燈');e.addComponent('light',{type:'omni',color:c(x===0?0xfbe6ad:0xcfe8e1),intensity:.49,range:5.5,castShadows:false});root.addChild(e);e.setPosition(x,2.5,z);}}
box('撤離台',0,.17,0,1.45,.32,1.28,oak);const oldTitle=document.createElement('canvas');oldTitle.width=512;oldTitle.height=128;const titleCtx=oldTitle.getContext('2d');titleCtx.fillStyle='#737065';titleCtx.fillRect(0,0,512,128);titleCtx.font='bold 74px sans-serif';titleCtx.textAlign='center';titleCtx.fillStyle='#5b4640';titleCtx.fillText('遠 東 百 貨',256,91);for(let n=0;n<120;n++){titleCtx.fillStyle='#7e786a66';titleCtx.fillRect(n*37%512,n*57%128,2+n%10,1+n%5);}const tt=new pc.Texture(app.graphicsDevice,{width:512,height:128});tt.setSource(oldTitle);const faded=new pc.StandardMaterial();faded.diffuseMap=tt;faded.update();shape('plane','斑駁遠東百貨舊字',[-5.38,3.44,-.3],[3.45,1,.86],faded,upper).setEulerAngles(90,90,0);for(const x of [-.82,.82])box('地面撤離標線',x,.032,0,.045,.019,1.7,gold);
const coats=[mat(0xb39261),mat(0x69877b),mat(0x75647c)],skin=[mat(0xbe977c),mat(0xe0b59a),mat(0x805a49)],pants=mat(0x414945),hair=mat(0x3a2c25),sleeve=mat(0x635d4d);
const allVariants=[
 {name:'青年拾荒者',age:'adult',gender:1,outer:0x484b48,skin:0xb5947d,hair:0x2c2724,width:1.0,size:1.02,kit:'pack'},
 {name:'中年搜救者',age:'adult',gender:1,outer:0x706c5b,skin:0xa88773,hair:0x3f342c,width:1.10,size:1.01,kit:'vest'},
 {name:'老倉管',age:'elder',gender:1,outer:0x5a554c,skin:0xb0937c,hair:0xacaa98,width:.91,size:.93,kit:'hood'},
 {name:'年輕探索者',age:'adult',gender:0,outer:0x3d4343,skin:0xc8a18c,hair:0x312720,width:.84,size:.98,kit:'pony'},
 {name:'長外套照護者',age:'adult',gender:0,outer:0x6b6051,skin:0xb88f78,hair:0x3c2d26,width:.91,size:.96,kit:'coat'},
 {name:'背包男孩',age:'child',gender:1,outer:0x656661,skin:0xb99880,hair:0x302824,width:.87,size:.74,kit:'pack'},
 {name:'粉帽小女孩',age:'child',gender:0,outer:0x946f6b,skin:0xc49d83,hair:0x4a342a,width:.83,size:.68,kit:'pigtail'},
 {name:'黑旗袍倖存者',age:'adult',gender:0,outer:0x222026,skin:0xc7a289,hair:0x27201e,width:.87,size:1.00,kit:'coat'}
];
const variants=[allVariants[0],allVariants[7]];
function extraLook(g,v,style){
 const coat=mat(v.outer),trim=mat(0x716354),dark=mat(v.hair);
 if(v.kit==='vest'){for(const x of [-.13,.13])for(const y of [1.04,1.21]){box('背心工具袋',x,y,.159,.112,.148,.083,trim,g);box('工具袋蓋',x,y+.066,.209,.102,.032,.02,coat,g);}}
 if(v.kit==='coat'||v.kit==='pony'){for(const x of [-.12,.12])orb('外套下擺',x,.80,-.001,.18,.57,.21,coat,g);}
 if(!style.hair&&v.kit==='hood')orb('老人的布帽兜',0,1.584,-.041,.253,.237,.151,coat,g);
 if(!style.hair&&(v.kit==='pony'||v.kit==='coat'))orb('長髮',.048,1.461,-.096,.157,.402,.091,dark,g);
 if(!style.hair&&v.kit==='pigtail')for(const sign of [-1,1])orb('側馬尾',sign*.118,1.508,-.034,.080,.193,.074,dark,g);
 if(v.age==='elder'){box('下巴淺鬍鬚',0,1.527,.105,.102,.050,.025,mat(0x9b9282),g);}
 g.setLocalScale(v.width,v.size,v.width);return g;
}
const skinTones=[null,0xf0c3a7,0xd6a585,0xb98162,0x925940,0x623e32];
function model(ix,style={}){const g=new pc.Entity('立體拾荒者 '+(ix+1));root.addChild(g);const v=variants[ix]||variants[0],col=mat(v.outer),face=mat(skinTones[style.skin]||v.skin),hair=mat(v.hair);
 orb('外套胸身',0,1.20,0,.46,.58,.27,col,g);orb('肩部',0,1.39,0,.53,.20,.29,col,g);orb('帆布背包',0,1.21,-.18,.31,.41,.17,sleeve,g);box('斜背胸帶',.103,1.22,.135,.045,.36,.026,sleeve,g).setLocalEulerAngles(0,0,22);
 orb('頭部',0,1.61,.018,.225,.29,.20,face,g);const hs=style.hair||0;
 if(hs===1){orb('寸頭',0,1.701,-.018,.211,.092,.194,hair,g);}
 else if(hs===2){orb('短髮髮頂',-.013,1.717,-.003,.237,.121,.209,hair,g);orb('側分瀏海',.037,1.673,.088,.153,.062,.061,hair,g).setLocalEulerAngles(0,0,-21);}
 else if(hs===3){orb('高馬尾髮頂',0,1.701,-.028,.221,.115,.179,hair,g);orb('束髮髮圈',0,1.704,-.110,.077,.067,.081,trimHair());orb('長馬尾',0,1.529,-.141,.089,.325,.115,hair,g).setLocalEulerAngles(14,0,-7);}
 else if(hs===4){orb('及肩髮頂',0,1.706,0,.239,.134,.219,hair,g);for(const s of [-1,1])orb('及肩髮束',s*.104,1.559,.018,.066,.277,.147,hair,g);}
 else if(hs===5){orb('雙馬尾髮頂',0,1.704,-.012,.239,.123,.20,hair,g);for(const s of [-1,1])orb('雙馬尾髮束',s*.139,1.521,-.035,.082,.239,.103,hair,g).setLocalEulerAngles(0,0,s*13);}
 else orb('髮型',0,1.693,-.006,.23,.122,.207,hair,g);
 function trimHair(){return mat(0x936c4e);}
 const makeup=style.makeup||0;
 if(makeup){const lips=mat([0,0x975454,0x793443,0x554452][makeup]),cheeks=mat(makeup===1?0xc17f76:0xa45d58),lined=mat(makeup===3?0x282132:0x70464e);orb('妝容・唇色',0,1.56,.116,.060,.018,.011,lips,g);for(const s of [-1,1]){if(makeup!==3)orb('妝容・腮紅',s*.070,1.593,.104,.041,.025,.014,cheeks,g);if(makeup>1)orb('妝容・眼線',s*.047,1.640,.112,.042,.013,.010,lined,g).setLocalEulerAngles(0,0,s*11);}}orb('鼻',0,1.599,.113,.032,.051,.042,face,g);
 for(const s of [-1,1]){orb('眼睛',s*.045,1.627,.104,.025,.015,.026,black,g);orb('上臂',s*.24,1.22,.014,.14,.32,.15,col,g).setLocalEulerAngles(0,0,s*12);orb('前臂',s*.284,1.015,.052,.112,.26,.12,col,g);orb('手套',s*.29,.89,.073,.083,.111,.080,black,g);orb('褲管',s*.11,.60,0,.17,.67,.173,pants,g);orb('靴子',s*.11,.126,.045,.163,.16,.29,black,g);}
 if(ix===1&&!style.hair)orb('髮束',.067,1.55,-.105,.07,.28,.075,hair,g);
 if(ix===2){if(!style.hair)orb('布帽兜',0,1.642,-.06,.26,.25,.16,col,g);box('反光帶',-.102,1.29,.132,.10,.028,.016,gold,g);}
 return extraLook(g,v,style);}

// Interior merchandising sampled from the supplied department snapshots. No hanging signs.
const clutterRoot=new pc.Entity('陳列雜物・五個品類');root.addChild(clutterRoot);
const retailSwaps=[];
const dusty=[0x4e5552,0x625b50,0x7e6a59,0x534548,0x424d55,0x86745b,0x7a7364].map(x=>mat(x));const wrapper=[0xa27e48,0x79534d,0x54706c,0x928169,0x797b42,0xaa7b58].map(x=>mat(x));
const metalPot=mat(0x7f837f),darkPot=mat(0x3c4141),lid=mat(0x555850),canvasTent=mat(0x6b6e59),paperbox=mat(0x786547);
const pack=(x,y,z,co,g=clutterRoot)=>{orb('登山包主袋',x,y,z,.35,.56,.24,co,g);orb('登山包上蓋',x,y+.22,z-.046,.30,.15,.24,co,g);orb('登山包前袋',x,y-.07,z+.115,.252,.26,.12,dusty[2],g);for(const dx of [-.095,.095]){box('織帶',x+dx,y+.04,z+.14,.028,.42,.025,steel,g);box('扣具',x+dx,y-.03,z+.162,.052,.042,.033,metalPot,g);}};
function garment(x,y,z,co,n,rackYaw=0){const q=new pc.Entity('衣架與衣物');clutterRoot.addChild(q);q.setLocalPosition(x,y,z);q.setEulerAngles(0,(n%4-1.5)*8,0);retailSwaps.push(['吊掛上衣',q,{parentYaw:90+rackYaw+(n%4-1.5)*5}]);box('衣架',0,.015,0,.36,.022,.043,metalPot,q);orb('衣領',0,-.06,0,.17,.112,.08,dusty[(n+2)%7],q);orb('垂墜布料',0,-.31,0,.29,.54+(n%2)*.12,.102,co,q);for(const a of [-1,1])orb('垂落衣袖',a*.145,-.263,0,.106,.342,.071,co,q).setLocalEulerAngles(0,0,-a*18);}
function clothingRack(x,z,yaw){const q=new pc.Entity('落地衣架');q.setPosition(x,0,z);q.setEulerAngles(0,yaw,0);clutterRoot.addChild(q);retailSwaps.push(['落地衣架',q]);box('生鏽吊衣橫桿',0,1.52,0,2.28,.040,.045,metalPot,q);for(const x0 of [-1.06,1.06]){box('衣架立柱',x0,.76,0,.043,1.52,.045,steel,q);box('掉漆腳座',x0,.045,0,.12,.07,.64,steel,q);}for(let j=0;j<12;j++){const d=(j-5.5)*.169,ang=yaw*Math.PI/180;garment(x+d*Math.cos(ang),1.51,z-d*Math.sin(ang),dusty[j%7],j,yaw);}solids.push([x-(yaw? .30:1.02),x+(yaw?.30:1.02),z-(yaw?1.02:.29),z+(yaw?1.02:.29)]);}
clothingRack(-7.4,4.55,0);clothingRack(-8.75,6.05,90);clothingRack(-6.3,7.14,0);
for(const [a,b,k] of [[-6.3,4.1,2],[-8.8,5.7,4],[-5.36,7.9,1]]){
 const cloth=new pc.Entity('摺疊衣物堆');clutterRoot.addChild(cloth);cloth.setPosition(a,.011,b);cloth.setEulerAngles(0,37+k*5,0);
 orb('堆在地上的舊衣',0,.057,0,.48,.114,.38,dusty[k],cloth);
 retailSwaps.push(['摺疊衣物',cloth,{scale:[1.36,1.5,1.38]}]);
}
const tent=shape('cone','倒塌展示帳篷',[8.15,.65,-6.63],[1.72,1.29,1.54],canvasTent,clutterRoot);tent.setEulerAngles(0,22,0);box('鋪開的帳篷地布',8.15,.04,-6.63,1.91,.038,1.73,dusty[0],clutterRoot);for(let j=0;j<5;j++)pack(5.23+j*.46,1.17,-7.56,dusty[(j+2)%7]);
for(let j=0;j<12;j++){const a=j/12*2*Math.PI,u=.18+.025*(j%2);orb('掛著的登山繩圈',5.69+Math.cos(a)*u,1.22+Math.sin(a)*u,-7.67,.068,.065,.045,dusty[2],clutterRoot);}for(const [x,z,i] of [[6.65,-6.15,3],[8.83,-5.57,1],[7.28,-7.44,4]])pack(x,.31,z,dusty[i]);
function displayShelf(x,z,len,kind){const q=new pc.Entity('商品展示架 '+kind);q.setPosition(x,0,z);clutterRoot.addChild(q);if(kind==='食品')retailSwaps.push(['食品展示貨架',q,{scale:[len/2/1.22,.82,1.18],offsets:[-len/4,len/4]}]);const col=kind==='食品'?mat(0x7a6a5d):mat(0x727571);for(const xc of [-len/2+.04,len/2-.04])for(const zz of [-.27,.26])box('貨架立柱',xc,.73,zz,.035,1.47,.043,col,q);
 for(let j=0;j<3;j++){const y=.17+j*.44;box('貨架層板與刮痕',0,y,0,len,.043,.60,edgeMat,q);box('貨架前緣',0,y+.027,.301,len,.047,.032,kind==='食品'?dusty[3]:col,q);for(let k=0;k<Math.floor(len/.21);k++){const xx=-len/2+.15+k*.21;if((k+j)%8===0)continue;if(kind==='食品'&&k%3!==0){const cc=wrapper[(k+j)%6];shape('cylinder','褪色包裝食品罐',[xx,y+.12,.11],[.127,.188,.127],cc,q);shape('cylinder','罐頭金屬上蓋',[xx,y+.219,.11],[.134,.020,.134],metalPot,q);box('罐頭標籤',xx,y+.14,.178,.093,.083,.006,wrapper[(k+j+2)%6],q);}else if(kind==='玩具'&&j===2&&k%3===1){orb('娃娃臉',xx,y+.258,.08,.134,.141,.118,skin[0],q);orb('布娃娃衣身',xx,y+.118,.08,.17,.19,.13,wrapper[(k+2)%6],q);}else {box(kind==='玩具'?'破損玩具盒':'受潮食品紙盒',xx,y+.114,.07,.16,.169,.18,wrapper[(j+k*2)%6],q).setLocalEulerAngles(0,k%3*9-8,0);}}}
 solids.push([x-len/2,x+len/2,z-.32,z+.32]);return q;}
displayShelf(-7.85,-5.2,2.8,'食品');displayShelf(-6.8,-6.22,2.35,'食品');displayShelf(-7.8,-7.44,2.65,'食品');displayShelf(5.35,-3.72,1.92,'玩具');displayShelf(5.75,-4.81,2.21,'玩具');
for(let j=0;j<4;j++){const x=4.64+j*.43,z=-3.17;box('玩具小卡車車體',x,.125,z,.31,.107,.167,wrapper[j],clutterRoot);box('玩具小卡車車頭',x+.069,.216,z,.115,.12,.164,wrapper[j+2],clutterRoot);for(const a of [-.106,.103])for(const b of [-.085,.085])orb('玩具車輪',x+a,.074,z+b,.075,.078,.038,darkPot,clutterRoot);}
function pot(x,y,z,r,n){shape('cylinder','用舊的不鏽鋼鍋',[x,y+.09,z],[r,.16,r],n%2?metalPot:darkPot,clutterRoot);shape('cylinder','金屬鍋蓋',[x,y+.181,z],[r+.04,.027,r+.04],lid,clutterRoot);orb('鍋蓋把手',x,y+.221,z,.065,.059,.071,darkPot,clutterRoot);for(const a of [-1,1])box('鍋耳',x+a*r*.55,y+.107,z,.075,.042,.065,metalPot,clutterRoot);}
for(const [x,z] of [[5.25,4.65],[8.3,5.73],[7.4,7.15]]){const q=solid('家用雜貨層架',x,.60,z,1.53,1.2,.44,shutter);for(const y of [.3,.67,1.10]){box('鍋具架層板',x,y,z,1.58,.047,.55,edgeMat,clutterRoot);for(let j=y===1.10?2:0;j<4;j++)pot(x+(j-1.5)*.36,y+.024,z+.036,.22+j*.014,j);}}
for(const [x,z] of [[5.25,4.65],[8.3,5.73],[7.4,7.15]]){
 const cups=new pc.Entity('廚具架物件｜杯子');clutterRoot.addChild(cups);cups.setPosition(x-.17,1.125,z+.15);
 shape('cylinder','褪色杯子',[0,.054,0],[.088,.108,.088],metalPot,cups);
 retailSwaps.push(['杯子',cups,{offsets:[-.095,.095]}]);
}
const boxDisplay=new pc.Entity('食集架旁原創紙盒');clutterRoot.addChild(boxDisplay);boxDisplay.setPosition(-6.89,.013,-5.86);boxDisplay.setEulerAngles(0,6,0);
retailSwaps.push(['包裝商品',boxDisplay]);
for(let j=0;j<7;j++){const x=5.98+j*.26,z=7.83;box('懸掛鍋鏟手柄',x,.99,z,.037,.27,.027,metalPot,clutterRoot);orb('鍋鏟與湯杓',x,.849,z,.087,.104,.025,lid,clutterRoot);}
for(let j=0;j<3;j++){const x=6.0+j*.29,z=5.95;box('斜靠牆面的掃把柄',x,.62,z,.034,1.15,.034,paperbox,clutterRoot).setEulerAngles(14,0,-12-j*7);box('掃把鬚與刷頭',x-.11,.11,z-.12,.215,.185,.063,dusty[2],clutterRoot);}
for(const [x,z] of [[-8.0,6.07],[-7.0,-5],[6.2,-6.65],[7.3,-4.6],[7,6.73]]){const pane=box('低矮店內掉落天花板',x,2.81,z,2.35,.084,1.49,soffit,clutterRoot);pane.setEulerAngles(0,4,0);box('店內壞日光燈座',x,2.73,z,.95,.04,.14,steel,clutterRoot);}

const bot=[0,1].map((slot,i)=>{const e=new pc.Entity('電腦對手 '+(i+1));root.addChild(e);return {e,slot,x:i?6:-6,z:i?4:-4,homeX:i?6:-6,homeZ:i?4:-4,hp:5,cool:0,bank:0,carry:0,step:i*.9,respawn:0};});for(const b of bot)b.e.setPosition(b.x,0,b.z);
let hp=5,score=0,bag=0,weapon='',ammo=0,bbAmmo=0,active=false,yaw=0,pitch=0,sec=basketball.LIMIT,fireAt=0,comboAt=0,damageAt=0,turn=0,arena=[],particles=[],keys=new Set(),soundOn=true,ac=null,beatTimer=0,step=0,viewX=0,viewZ=6,foot=0,vY=0,hEye=1.48,low=false,mobileRun=false;
// CC0 ambientCG Concrete 042 C — only structural concrete, with original fallbacks.
function enableAtriumConcrete(){
 const fields={color:'color',normalgl:'normal',roughness:'gloss',ambientocclusion:'ao',metalness:'metalness'},found={};
 for(const a of app.assets.list()){if(a.type!=='texture')continue;const m=String(a.name).toLowerCase().match(/^concrete042c_1k-jpg_(color|normalgl|roughness|ambientocclusion|metalness)(?:\.[a-z0-9]+)?$/);if(m)found[fields[m[1]]]=a;}
 if(!found.color)return;
 const read=a=>a.resource?Promise.resolve(a.resource):new Promise((resolve,reject)=>{a.once('load',q=>resolve(q.resource));a.once('error',reject);app.assets.load(a);});
 Promise.all(Object.entries(found).map(async ([key,a])=>[key,await read(a).catch(()=>null)])).then(pairs=>{
 const maps=Object.fromEntries(pairs);if(!maps.color||!root.parent)return;
 const make=(u,v,shade,seed)=>{const m=new pc.StandardMaterial();m.diffuse.set(shade,shade*.974,shade*.925);m.useMetalness=true;m.metalness=1;m.gloss=.30;if(maps.color)m.diffuseMap=maps.color;if(maps.normal){m.normalMap=maps.normal;m.bumpiness=.64;}if(maps.gloss){m.glossMap=maps.gloss;m.glossMapChannel='r';m.glossInvert=true;m.gloss=1;}if(maps.ao){m.aoMap=maps.ao;m.aoMapChannel='r';}if(maps.metalness){m.metalnessMap=maps.metalness;m.metalnessMapChannel='r';}else m.metalness=.06;
 for(const k of ['diffuse','normal','gloss','ao','metalness'])if(m[k+'Map']){m[k+'MapTiling']=new pc.Vec2(u,v);m[k+'MapOffset']=new pc.Vec2(seed,(seed*.73)%1);}m.update();return m;};
 const bank={};let surfaces=0;const visit=e=>{const k=e.name==='承重柱'?'column':e.name==='外牆'||e.name==='上層外牆'?'wall':null;if(k&&e.render){const s=e.getLocalScale(),u=k==='wall'?Math.max(s.x,s.z)/2.25:.68,v=s.y/1.9,key=k+':'+u.toFixed(2)+':'+v.toFixed(2)+':'+surfaces%4;e.render.material=bank[key]||(bank[key]=make(u,v,k==='wall'?.84:.94,(surfaces%4)*.223));surfaces++;}for(const ch of e.children)visit(ch);};visit(root);app.graphicsDevice.canvas.dataset.concrete042c=String(surfaces);
 });
}
enableAtriumConcrete();
// Distinct, believable store fixtures centered on the existing walkable departments.
const shopFittings=new pc.Entity('五個部門的陳列設計');root.addChild(shopFittings);
const mutedOak=mat(0x655949),brushed=mat(0x585851),rug=mat(0x474740),tentCloth=mat(0x62634a),tentSeam=mat(0x363c31),curtainCloth=mat(0x575156),railFact=mat(0x65635d),plastic=mat(0x735447);
// Clothing: paired fitting bays with partially open fabric curtains.
for(let bay=0;bay<2;bay++){const x=-9.48+bay*.86,z=7.97;box('試衣間落塵隔板',x-.42,1.06,z,.056,2.12,.77,mutedOak,shopFittings);box('試衣間矮門檻',x,.041,z-.37,.80,.08,.075,railFact,shopFittings);box('試衣間布簾掛軌',x,1.95,z-.37,.81,.053,.042,railFact,shopFittings);for(let i=0;i<8;i++){const bx=x-.36+i*.067;if(bay===1&&i>3)continue;orb('試衣布簾皺摺',bx,1.02,z-.37+Math.sin(i*2)*.026,.083,1.83,.075,curtainCloth,shopFittings);}box('試衣小椅',x, .25,z+.20,.43,.075,.33,mutedOak,shopFittings);}
// Grocery: retain existing rows and add separated empty crate and torn packaging geometry.
for(let i=0;i<3;i++){const x=-9.14+i*.33,z=-7.91;const q=new pc.Entity('食品塑膠周轉箱 '+i);shopFittings.addChild(q);q.setPosition(x,.105,z);q.setEulerAngles(0,-8+i*13,0);box('周轉箱底',0,0,0,.33,.055,.44,plastic,q);for(const s of [-1,1]){box('周轉箱提手長邊',s*.156,.067,0,.032,.14,.44,plastic,q);box('周轉箱短邊',0,.067,s*.207,.33,.14,.027,plastic,q);}}
// Outdoor: open-front A-frame display tent replacing the simplified cone.
const oldTent=root.findByName('倒塌展示帳篷');if(oldTent)oldTent.enabled=false;
const tentShow=new pc.Entity('戶外區舊帆布 A 字帳');shopFittings.addChild(tentShow);tentShow.setPosition(8.15,0,-6.63);tentShow.setEulerAngles(0,16,0);box('帳篷壓扁地墊',0,.056,0,1.72,.069,1.69,rug,tentShow);for(const s of [-1,1]){box('帆布屋面',s*.45,.75,0,1.58,.027,1.84,tentCloth,tentShow).setLocalEulerAngles(0,0,-s*56);box('帳篷縫邊',s*.47,.76,.92,1.65,.017,.016,tentSeam,tentShow).setLocalEulerAngles(0,0,-s*56);box('帳篷地鉤',s*.89,.075,.84,.041,.15,.050,brushed,tentShow);}box('帳脊桿',0,1.41,0,.028,.031,1.83,tentSeam,tentShow);
// Toy displays and cookware service have different scales and materials.
for(let i=0;i<5;i++){const x=4.56+i*.29;box('玩具區褪色紙盒小展示',x,.41,-3.97,.216,.266,.152,[plastic,mutedOak,rug][i%3],shopFittings).setLocalEulerAngles(0,i*9-12,0);orb('小展示球',x,.62,-4.00,.12,.12,.12,[plastic,rug][i%2],shopFittings);}
for(let i=0;i<4;i++){const x=7.66+i*.25,z=6.08;shape('cylinder','廚具陳列疊盤',[x,.51+i*.026,z],[.198,.024,.198],brushed,shopFittings);box('鍋具掛架橫條',x,1.16,z,.23,.024,.04,railFact,shopFittings);const pan=shape('cylinder','掛架上的扁鍋',[x,.94,z],[.155,.041,.155],brushed,shopFittings);pan.setLocalEulerAngles(90,0,0);box('扁鍋吊柄',x,1.055,z,.034,.13,.021,railFact,shopFittings);}
// Entrance shelving, materials, and parking-lot dressing. All are real scene entities.
const trimEntry=mat(0x625e49),shadeEntry=mat(0x242823),dirtyWhite=mat(0xb8b4a1),parkingMark=mat(0xb5aa8b,.02);
function parkingCar(x,z,hex,angle){const e=new pc.Entity('門外覆灰的車');entrance.addChild(e);e.setPosition(x,0,z);e.setEulerAngles(0,angle,0);const body=mat(hex), glass=mat(0x3e5151),rubber=mat(0x343934);orb('車身',0,.49,0,1.38,.62,2.78,body,e);orb('積灰車窗',0,.79,-.21,1.15,.63,1.43,glass,e);box('車頂',0,1.04,-.22,.86,.07,.92,body,e);for(const x of [-.65,.65])for(const z of [-.79,.76]){const w=shape('cylinder','車輪',[x,.34,z],[.49,.145,.49],rubber,e);w.setLocalEulerAngles(0,0,90);}for(const s of [-1,1])for(const z of [-1.23,1.23])box('舊車燈',s*.42,.53,z,.26,.10,.10,dirtyWhite,e);}
parkingCar(-3.6,15.15,0x586966,-7);parkingCar(3.52,16.46,0x555963,8);box('停車場破舊路緣',0,.04,13.40,14,.15,.21,trimEntry,entrance);
for(let k=-4;k<=4;k++){const x=k*1.85;box('模糊的停車格白線',x,.008,15.90,.044,.012,3.1,parkingMark,entrance);}
for(const x of [-2.33,2.35]){shape('cylinder','掉漆防撞柱',[x,.44,11.00],[.096,.88,.096],shopGreen,entrance);box('門外防撞柱底座',x,.026,11.00,.23,.05,.23,frameEnt,entrance);}
box('收銀台抽屜',1.70,.67,5.82,.60,.24,.12,shadeEntry,entrance);box('掉漆收銀箱',1.76,1.092,6.75,.54,.136,.39,steelEnt,entrance);box('熄滅的收銀機螢幕',1.77,1.276,6.79,.39,.244,.044,shadeEntry,entrance).setLocalEulerAngles(15,0,0);box('收銀機短支臂',1.76,1.181,6.80,.058,.126,.072,frameEnt,entrance);
for(const s of [-1,1])for(let j=0;j<4;j++)for(let k=0;k<4;k++){const z=7.23+j*.61;box('貨架面小磨痕',s*(2.166+.004*(k%2)),.28+k*.49,z+(j%2)*.1,.005,.015,.16,trimEntry,entrance);}
function upgradeMallSurfaces(){const layers=[['tiles140','paving'],['metal056a','iron'],['paintedplaster003','paint']];const masks={color:'diffuse',normalgl:'normal',roughness:'gloss'},pool={};for(const a of app.assets.list()){if(a.type!=='texture')continue;const m=String(a.name).toLowerCase().match(/^(tiles140|metal056a|paintedplaster003)_1k-jpg_(color|normalgl|roughness)(?:\.[a-z0-9]+)?$/);if(m){const field=layers.find(x=>x[0]===m[1])[1];(pool[field]||(pool[field]={}))[masks[m[2]]]=a;}}
 const read=a=>a.resource?Promise.resolve(a.resource):new Promise((resolve,reject)=>{a.once('load',x=>resolve(x.resource));a.once('error',reject);app.assets.load(a);});
 const mapSurface=(name)=>/磨損地磚|磨石地板|水泥前廊|磨石門檻/.test(name)?'paving':/推車(?!舊橡膠輪)|鋁框|鋁門|貨架前緣|鋼層板|舊鋁條|墜落的金屬|扶手金屬|升降井金屬|貨架層板/.test(name)?'iron':/綠漆褪色收銀台|剝落的門楣|掉漆防撞柱/.test(name)?'paint':null;
 const visits=[];const visit=e=>{const id=e.render?mapSurface(e.name):null;if(id)visits.push([e,id]);for(const ch of e.children)visit(ch);};visit(root);
 for(const [id,assets] of Object.entries(pool)){if(!assets.diffuse)continue;Promise.all(Object.entries(assets).map(async ([k,a])=>[k,await read(a).catch(()=>null)])).then(entries=>{const mp=Object.fromEntries(entries);if(!mp.diffuse||!root.parent)return;const cache={};let n=0;for(const [e,kind] of visits){if(kind!==id)continue;const s=e.getLocalScale(),tile=e.name==='磨損地磚',countU=tile?.77:Math.max(1,Math.max(s.x,s.z)/(id==='paving'?2.35:1.8)),countV=tile?.77:Math.max(1,(id==='paving'?Math.min(s.x,s.z):s.y)/2.1),offset=(n%5)*.19,key=countU.toFixed(2)+':'+countV.toFixed(2)+':'+offset;let m=cache[key];if(!m){m=new pc.StandardMaterial();const shade=id==='paving'?.89:id==='iron'?.76:.86;m.diffuse.set(shade,shade*.98,shade*.94);m.diffuseMap=mp.diffuse;if(mp.normal){m.normalMap=mp.normal;m.bumpiness=id==='paving'?.39:.62;}if(mp.gloss){m.glossMap=mp.gloss;m.glossInvert=true;m.glossMapChannel='r';m.gloss=1;}else m.gloss=.22;m.useMetalness=true;m.metalness=id==='iron'?.43:.04;for(const k of ['diffuse','normal','gloss'])if(m[k+'Map']){m[k+'MapTiling']=new pc.Vec2(countU,countV);m[k+'MapOffset']=new pc.Vec2(offset,(offset*.733)%1);}m.update();cache[key]=m;}e.render.material=m;n++;}app.graphicsDevice.canvas.dataset['mall'+id]=String(n);});}
}
upgradeMallSurfaces();
// Close-up detail from the entrance art: perforated shelving and the original photo's distant exterior.
function pegboardFinish(){const cvs=document.createElement('canvas');cvs.width=256;cvs.height=512;const p=cvs.getContext('2d');p.fillStyle='#8d8a7a';p.fillRect(0,0,256,512);for(let i=0;i<45;i++){const x=i*67%256,y=i*221%512,g=p.createRadialGradient(x,y,0,x,y,16+i%25);g.addColorStop(0,'#483d2e58');g.addColorStop(1,'#493d2f00');p.fillStyle=g;p.fillRect(x-42,y-42,84,84);}for(let y=5;y<512;y+=12)for(let x=6;x<256;x+=12){p.fillStyle='#544c3e';p.beginPath();p.arc(x,y,1.55,0,Math.PI*2);p.fill();p.fillStyle='#aba498';p.fillRect(x-1,y+1,2,1);}p.strokeStyle='#3a332b';p.globalAlpha=.3;for(let j=0;j<56;j++){p.beginPath();p.moveTo(j*27%256,j*113%512);p.lineTo(j*27%256+12,j*113%512-1);p.stroke();}const tx=new pc.Texture(app.graphicsDevice,{width:256,height:512,mipmaps:true});tx.setSource(cvs);const m=new pc.StandardMaterial();m.diffuseMap=tx;m.gloss=.17;m.update();for(const x of entrance.children)if(x.name==='空貨架背板'&&x.render)x.render.material=m;}
pegboardFinish();
function openExteriorPhoto(){const a=app.assets.list().find(v=>v.type==='texture'&&/^mallexteriorview(?:\.jpe?g)?$/i.test(v.name));if(!a)return;const show=()=>{if(!a.resource)return;const m=new pc.StandardMaterial();m.diffuse.set(0,0,0);m.emissive.set(1,1,1);m.emissiveIntensity=.80;m.emissiveMap=a.resource;m.emissiveMapTiling=new pc.Vec2(1,-1);m.emissiveMapOffset=new pc.Vec2(0,1);m.useLighting=false;m.update();const quad=shape('plane','大門外遠景・取自參考照片',[-1.25,2.94,19.7],[23.2,1,9.58],m,entrance);quad.setLocalEulerAngles(-90,0,0);for(const x of entrance.children)if(x.name==='門外覆灰的車'||x.name==='臨街明亮霧幕')x.enabled=false;app.graphicsDevice.canvas.dataset.mallExterior='reference';};if(a.resource)show();else{a.once('load',show);app.assets.load(a);}}
openExteriorPhoto();
const ui=document.createElement('div');ui.style.cssText='position:absolute;inset:0;z-index:9999;pointer-events:none;font:16px system-ui;color:#f0ede2';document.getElementById('mall-surface').append(ui);
const header=document.createElement('div');header.id='mall-status';header.style.cssText='position:absolute;top:12px;left:12px;padding:10px;border-radius:8px;background:#171f20de';ui.append(header);
const center=document.createElement('div');center.innerHTML='+';center.style.cssText='position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);font:35px system-ui;color:#fff6ce';ui.append(center);
const actionHint=document.createElement('div');
actionHint.style.cssText='position:absolute;left:50%;top:calc(50% + 34px);transform:translateX(-50%);padding:5px 11px;border-radius:6px;background:#111b18e8;color:#fff2ca;font:600 14px system-ui;white-space:nowrap;display:none';
ui.append(actionHint);
const red=document.createElement('div');red.style.cssText='position:absolute;inset:0;box-shadow:inset 0 0 100px #a5282b;opacity:0;transition:opacity .15s;pointer-events:none';ui.append(red);
const panel=document.createElement('section');panel.id='mall-lobby';ui.append(panel);
const uiStyle=document.createElement('style');uiStyle.textContent=`#mall-lobby{box-sizing:border-box;position:absolute;left:4vw;top:50%;transform:translateY(-50%);width:min(440px,43vw);max-height:90svh;overflow:auto;background:#172222f4;padding:clamp(12px,2vw,24px);border:1px solid #8d8b6c;border-radius:12px;pointer-events:auto;box-shadow:0 25px 80px #0009;color:#f2e5cc}#mall-lobby h1{margin:0;font-size:clamp(24px,4vw,40px);line-height:1.12}#mall-lobby p{margin:8px 0;font-size:14px;line-height:1.45}#mall-lobby .mall-options{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px 11px;margin:12px 0}#mall-lobby label{display:grid;gap:4px;font-size:12px;color:#c8cab6}#mall-lobby button,#mall-lobby input,#mall-lobby select{box-sizing:border-box;min-width:0;font:inherit;font-size:14px;padding:8px 9px;background:#293c38;color:#f7e8ca;border:1px solid #819285;border-radius:5px}#mall-lobby button{cursor:pointer}#mall-lobby button[data-primary]{background:#d8b477;color:#1d211a;font-weight:700;border-color:#d8b477}#mall-lobby .mall-buttons{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}#mall-lobby dl{margin:10px 0;font-size:13px}#mall-lobby dt{color:#e7c68e;font-weight:700;margin:7px 0 1px}#mall-lobby dd{margin:0;line-height:1.42}#mall-lobby [hidden]{display:none!important}@media(max-width:680px){#mall-lobby{top:auto;bottom:9px;left:4vw;width:92vw;transform:none;max-height:57svh}#mall-lobby .mall-options{gap:5px 8px;margin:8px 0}#mall-lobby button,#mall-lobby input,#mall-lobby select{padding:6px;font-size:13px}}`;ui.append(uiStyle);
const el=(tag,s)=>{const e=document.createElement(tag);if(s)e.textContent=s;return e};
const chooser=(list,caption)=>{const x=el('select');x.setAttribute('aria-label',caption);list.forEach((s,i)=>x.append(new Option(s,i)));return x};
const choiceWrap=el('div'),guide=el('div'),title=el('h1','末日超市'),result=el('p'),grid=el('div'),chooseButtons=el('div'),guideButtons=el('div');grid.className='mall-options';chooseButtons.className=guideButtons.className='mall-buttons';panel.append(title,result,choiceWrap,guide);guide.hidden=true;
const input=el('input');input.placeholder='拾荒者';input.maxLength=14;input.setAttribute('aria-label','暱稱');const gender=chooser(['女','男','非二元','不標示'],'性別'),outfit=chooser(variants.map(v=>v.name),'角色外貌'),pickHair=chooser(['原版','寸頭','側分短髮','高馬尾','及肩髮','雙馬尾'],'髮型'),pickSkin=chooser(['原版','淺米','暖米','小麥','暖棕','深棕'],'膚色'),pickMakeup=chooser(['素顏','自然妝','霧紅唇','煙燻妝'],'妝容');gender.selectedIndex=variants[0].gender;
for(const [caption,control] of [['暱稱',input],['性別',gender],['髮型',pickHair],['膚色',pickSkin],['妝容',pickMakeup]]){const row=el('label');row.append(el('span',caption),control);if([pickHair,pickSkin,pickMakeup].includes(control))row.hidden=true;grid.append(row);}
const start=el('button','進入商場'),joinPlayers=el('button','跟玩家連線'),inspect=el('button','旋轉角色'),zoom=el('button','看臉部'),resetLook=el('button','還原造型'),nextGuide=el('button','跟 NPC 玩'),backLook=el('button','返回造型'),listenRock=el('button','試聽背景音樂'),mute=el('button','聲音：開');nextGuide.dataset.primary=start.dataset.primary='1';resetLook.hidden=true;mute.style.cssText='position:absolute;right:12px;top:12px;pointer-events:auto;padding:7px;background:#293c38;color:#f7e8ca;border:1px solid #819285;border-radius:5px';mute.id='mall-mute';ui.append(mute);
result.textContent='選擇跟 NPC 練習，或邀朋友一起對戰。';const installApp=el('button');MallPWA.bind(installApp);const difficulty=el('button',npcPractice?'NPC：練習':'NPC：標準');difficulty.setAttribute('aria-label','切換 NPC 練習與標準難度');
difficulty.onclick=()=>{npcPractice=!npcPractice;difficulty.textContent=npcPractice?'NPC：練習':'NPC：標準';try{localStorage.setItem('mall-npc-level',npcPractice?'practice':'standard');}catch{}};
chooseButtons.append(inspect,zoom,resetLook,difficulty,nextGuide,joinPlayers,installApp);choiceWrap.append(grid,chooseButtons);
guide.innerHTML='<h2 style="margin:10px 0 4px;font-size:19px">入場前：怎麼玩</h2><dl><dt>走路、跑步、蹲跳</dt><dd>W A S D 移動，長按 Alt 慢走，Shift 跑，C 蹲下／站起，空白鍵跳。</dd><dt>瞄準與攻擊</dt><dd>先點畫面鎖定滑鼠，再移動滑鼠瞄準。左鍵或 F 攻擊，沒撿道具時會出拳。按住 G 格擋減傷，放開恢復攻擊；Esc 釋放滑鼠。方向鍵也能左右轉身、上下看。</dd><dt>本局對手</dt><dd>每局從同一組角色中抽出兩個不同的電腦對手。</dd><dt>服飾區全身鏡</dt><dd>從出生點往前偏左，靠近鏡子可看自己的 3D 角色。</dd><dt>利用遮蔽</dt><dd>五個部門都有可進入的走道。蹲在隔板後，畫面會顯示「遮蔽中」；隔板擋住視線時，電腦對手不會直接看見你。</dd><dt>搜刮與撤離</dt><dd>靠近物品按 E 拾取；按 Q 丟下。手持上限一件，換道具時原本那件落地。拿著籃球或手持衣架可按 F，或點「投球／投擲」。每局最多五分鐘。回中央區按 E 存放，先存滿 12 點就能撤離。槍械要撿對應的彈藥。</dd><dt>手機／平板</dt><dd>左手拖左下搖桿移動，右手滑動畫面轉視角，兩手可以同時操作。點「攻擊」出招，按住「格擋」減傷，點「拾取」拿東西或存放，點「丟下」放下手持道具。</dd></dl>';guideButtons.append(backLook,listenRock,start);guide.append(guideButtons);
function blankPreview(){const e=new pc.Entity('等待新 3D 角色');root.addChild(e);return e;}
let mirrorPeek=false,focusedFace=false,entryView=false,manualRotate=false,preview=blankPreview(),mainHeading=result.textContent,listenUntil=0;const doorPreview=el('button','看超市大門'),mirrorButton=el('button','看全身鏡');doorPreview.hidden=true;chooseButtons.insertBefore(doorPreview,nextGuide);chooseButtons.insertBefore(mirrorButton,nextGuide);mirrorButton.onclick=()=>{if(entryView)doorPreview.click();mirrorPeek=!mirrorPeek;preview.enabled=!mirrorPeek;previewLight.enabled=!mirrorPeek;mirrorButton.textContent=mirrorPeek?'回到人物':'看全身鏡';inPreview();};doorPreview.onclick=()=>{if(mirrorPeek){mirrorPeek=false;mirrorButton.textContent='看全身鏡';}entryView=!entryView;preview.enabled=!entryView;previewLight.enabled=!entryView;doorPreview.textContent=entryView?'回到人物':'看超市大門';inPreview();};
const previewLight=new pc.Entity('角色檢視柔光');previewLight.addComponent('light',{type:'omni',color:c(0xfff5ea),intensity:2.5,range:3.3});root.addChild(previewLight);previewLight.setPosition(.58,1.86,3.31);
const faceFill=new pc.Entity('臉部中性補光');faceFill.addComponent('light',{type:'omni',color:c(0xeff5ff),intensity:1.15,range:2.35});previewLight.addChild(faceFill);faceFill.setLocalPosition(-.62,-.30,.02);
const rockMeter=el('meter');rockMeter.min=0;rockMeter.max=1;rockMeter.value=0;rockMeter.hidden=true;rockMeter.style.cssText='width:100%;height:8px;margin-top:7px';rockMeter.setAttribute('aria-label','搖滾配樂音量');guide.append(rockMeter);
function inPreview(){if(mirrorPeek){const narrow=window.innerWidth<=680;cam.setPosition(mirrorX+.13,1.42,mirrorZ+2.55);cam.lookAt(narrow?mirrorX:mirrorX-.66,narrow?.88:1.26,mirrorZ);return;}if(entryView){const narrow=window.innerWidth<=680;cam.setPosition(.60,1.48,5.62);cam.lookAt(narrow?.03:.85,narrow?1.19:1.48,9.04);return;}const phone=window.innerWidth<=680, z=focusedFace?3.10:4.38, y=focusedFace?1.61*variants[outfit.selectedIndex].size:1.02;cam.setPosition(.33,y,z);cam.lookAt(phone?.33:.33-(focusedFace?.31:.88),y-(phone?(focusedFace?.19:.46):0),2.35);}
// Individual Meshy characters; the skin/rig variant takes priority when imported.
const legacyRoleModels=[['MallPhoto01Motion','MallPhoto01','MallYouthRig','Ashes_of_Tomorrow'],['MallPhoto02','Wasteland_Wanderer'],['MallPhoto03','Among_the_Ruins'],['MallPhoto04','Resilient_Dawn'],['MallPhoto05','Amid_the_Ruins'],['MallPhoto06','Lost_Innocence'],['MallPhoto07','Silent_Aftermath'],['MallPhoto08','Elegance_in_Ruins']];
const castFiles=['MallFinalYouth','MallFinalExplorer'];
const roleModels=[legacyRoleModels[0],legacyRoleModels[7]];
const scKey=t=>String(t||'').toLowerCase().replace(/[^a-z0-9]/g,'');
const motionNames={Idle:'待機',Walk:'走路',Run:'跑步',Crouch:'蹲下',CrouchWalk:'蹲走',Jump:'跳躍',Punch:'出拳',PunchR:'右拳',PunchL:'左拳',Guard:'格擋',Swing:'道具動作',NPCPunchR:'對手右拳',NPCPunchL:'對手左拳',NPCPickup:'對手拾取',NPCSwingR:'對手持物揮擊'};
const meshButton=el('button','切回可自訂造型'),meshNote=el('p'),motionPick=el('select');motionPick.setAttribute('aria-label','角色動作');motionPick.hidden=true;meshButton.hidden=true;meshNote.hidden=true;meshNote.style.color='#acac9b';chooseButtons.append(meshButton,motionPick);choiceWrap.append(meshNote);
const moodPick=el('select');moodPick.setAttribute('aria-label','臉部表情');for(const name of ['嚴肅','開心','疼痛'])moodPick.append(new Option(name));moodPick.hidden=true;chooseButtons.append(moodPick);
let poseMorphs=[],mood=0;
function showMood(i){mood=i;for(const m of poseMorphs){for(let n=0;n<3;n++){try{m.setWeight(n,n===i?1:0);}catch{}}}}
moodPick.onchange=()=>showMood(moodPick.selectedIndex);
let youthAsset=null,youthMesh=false,wantSculpt=true,animator=null,knownMotions=[],desiredMotion='Idle';
function makeYouthPreview(){let view=null;try{const a=youthAsset,raw=a?.resource;if(!raw)return null;view=new pc.Entity('Meshy '+variants[outfit.selectedIndex].name);root.addChild(view);const modelView=raw.instantiateRenderEntity?raw.instantiateRenderEntity():raw.instantiate?raw.instantiate():null;if(!modelView){view.destroy();return null;}view.addChild(modelView);const components=[...modelView.findComponents('render'),...modelView.findComponents('model')];let bounds=null;const mattes=new Map();for(const x of components)for(const mesh of x.meshInstances||x.model?.meshInstances||[]){if(mesh.morphInstance)poseMorphs.push(mesh.morphInstance);if(/mallphoto/.test(scKey(a.name))&&mesh.material?.clone){const src=mesh.material;if(!mattes.has(src)){const mm=src.clone();mm.gloss=.22;mm.useMetalness=true;mm.metalness=0;mm.update();mattes.set(src,mm);}mesh.material=mattes.get(src);}const b=mesh.aabb;if(!bounds)bounds=b.clone();else bounds.add(b);}if(!bounds||bounds.halfExtents.y<.0001){view.destroy();return null;}const h=1.78*variants[outfit.selectedIndex].size;const size=h/(2*bounds.halfExtents.y);modelView.setLocalScale(size,size,size);modelView.setLocalPosition(-bounds.center.x*size,(bounds.halfExtents.y-bounds.center.y)*size,-bounds.center.z*size);
 const isRig=/mallfinal|malldistinct|mallclean|mallyouthrig|mallphoto01|mallmaterial01/.test(scKey(a.name));if(isRig){modelView.addComponent('anim',{activate:true});animator=modelView.anim;const actor=animator;const apply=(label,track,async=false)=>{if(animator!==actor||!track||knownMotions.includes(label))return;try{actor.assignAnimation(label,track,undefined,1,!['Jump','Punch','PunchR','PunchL','Swing','NPCPunchR','NPCPunchL','NPCPickup','NPCSwingR'].includes(label));knownMotions.push(label);if(async)meshControls();}catch(e){console.warn('動作 '+label+' 無法套用',e);}};
 for(const item of raw.animations||[]){const tr=item?.resource||item,clean=scKey(String(tr?.name||item?.name).replace(/\.glb$/i,''));const label=Object.keys(motionNames).sort((a,b)=>b.length-a.length).find(n=>clean===scKey(n)||clean.endsWith(scKey(n)));if(label)apply(label,tr);}
 for(const name of Object.keys(motionNames)){const asset=app.assets.list().find(x=>x.type==='animation'&&scKey(String(x.name).replace(/\.glb$/i,''))===scKey((/mallmaterial01/.test(scKey(a.name))?'YouthV3_':/motion/.test(scKey(a.name))?'YouthV2_':'')+name));if(!asset)continue;if(asset.resource)apply(name,asset.resource);else{asset.once('load',x=>apply(name,x.resource,true));app.assets.load(asset);}}
 }
 app.graphicsDevice.canvas.dataset.characterAsset=a.name;app.graphicsDevice.canvas.dataset.characterMaterials=String(new Set(components.flatMap(c=>(c.meshInstances||c.model?.meshInstances||[]).map(v=>v.material?.name))).size);return view;}catch(e){view?.destroy();console.warn('Meshy 試模無法載入',e);animator=null;knownMotions=[];return null;}}
function playModelMotion(name){if(!animator||!knownMotions.includes(name))return;desiredMotion=name;animator.baseLayer.play(name);}
function meshControls(){moodPick.hidden=!poseMorphs.length;if(poseMorphs.length)showMood(mood);const supported=Boolean(youthAsset?.resource);meshButton.hidden=true;meshNote.hidden=false;const rigged=youthMesh&&knownMotions.length>0,isPhoto=youthMesh&&/mallphoto0[1-8]|mallmaterial0[1-8]/.test(scKey(youthAsset?.name)),isPainted=youthMesh&&/mallyouthrig/.test(scKey(youthAsset?.name));meshNote.textContent=youthMesh?(isPhoto?(rigged?'原照投影貼皮，可選動作。':(/mallmaterial/.test(scKey(youthAsset?.name))?'臉部取自原照；皮膚、頭髮、衣料為獨立材質。':'原照投影貼皮；照片看不到的角度為補色。')):rigged?'可試播角色動作。'+(/mallfinal|malldistinct|mallclean/.test(scKey(youthAsset?.name))?'':'原始服裝模型由 Meshy AI 生成（CC BY 4.0）。'):isPainted?'角色已上色，正在讀取動畫。':'Meshy 立體模型，照片材質尚未完成。'):(supported?'模型準備中…':'正在載入角色…');for(const a of [pickHair,pickSkin,pickMakeup,resetLook])a.disabled=youthMesh;motionPick.hidden=!rigged;motionPick.replaceChildren();if(rigged){for(const name of knownMotions)motionPick.append(new Option(motionNames[name],name));motionPick.value=knownMotions.includes(desiredMotion)?desiredMotion:knownMotions[0];playModelMotion(motionPick.value);}}
motionPick.onchange=()=>playModelMotion(motionPick.value);meshButton.onclick=()=>{wantSculpt=!youthMesh;updateLook(false);};
const embeddedSlots=new Map();
function pickEmbedded(slot){if(embeddedSlots.has(slot))return embeddedSlots.get(slot);const n=String(slot+1).padStart(2,'0'),file=app.assets.list().find(a=>a.type==='binary'&&scKey(a.name).includes('mallembedded'+n));if(!file)return null;const asset=new pc.Asset('MallMaterial'+n+' Embedded','container',{url:file.getFileUrl(),filename:'MallMaterial'+n+'.glb'});app.assets.add(asset);asset.once('error',()=>{embeddedSlots.set(slot,null);if(outfit.selectedIndex===slot&&!active)findYouthAsset();});embeddedSlots.set(slot,asset);return asset;}
const finalCast=new Map();
function findFinal(slot){
 const name=castFiles[slot]; if(!name)return null;
 const k=scKey(name), all=app.assets.list();
 const container=all.find(a=>a.type==='container' && scKey(a.name).startsWith(k)); if(container)return container;
 if(finalCast.has(slot))return finalCast.get(slot);
 const file=all.find(a=>a.type==='binary' && scKey(a.name).startsWith(k)); if(!file)return null;
 const asset=new pc.Asset(name,'container',{url:file.getFileUrl(),filename:name+'.glb'});
 app.assets.add(asset); finalCast.set(slot,asset); return asset;
}
function attachCastMotion(entity,raw){
 entity.addComponent('anim',{activate:true});
 const assigned=new Set();
 for(const item of raw.animations||[]){const track=item?.resource||item;
   const n=scKey(track?.name||item?.name);
   const name=Object.keys(motionNames).sort((a,b)=>b.length-a.length).find(k=>n===scKey(k)||n.endsWith(scKey(k)));
   if(name&&track&&!assigned.has(name)){entity.anim.assignAnimation(name,track,undefined,1,!['Jump','Punch','PunchR','PunchL','Swing','NPCPunchR','NPCPunchL','NPCPickup','NPCSwingR'].includes(name));assigned.add(name);}
 }
 return {anim:entity.anim,assigned,last:null};
}
function setCastMotion(ctrl,name){
 if(ctrl&&!ctrl.assigned.has(name)){
  const fall={NPCPunchR:'PunchR',NPCPunchL:'PunchL',NPCSwingR:'PunchR',NPCPickup:'Crouch'};
  name=fall[name]||name;
 }
 if(ctrl&&!ctrl.assigned.has(name)&&['PunchR','PunchL','Swing'].includes(name))name='Punch';if(!ctrl?.assigned.has(name)||ctrl.last===name)return;
 ctrl.anim.baseLayer.transition?ctrl.anim.baseLayer.transition(name,name==='Walk'||name==='Idle'?.16:/Punch|Swing|Pickup/.test(name)?.065:.12):ctrl.anim.baseLayer.play(name);ctrl.last=name;
}
function sculptAsset(slot){const newer=findFinal(slot);if(newer)return newer;const embedded=pickEmbedded(slot===1?7:slot);if(embedded)return embedded;const pattern=roleModels[slot]||[],all=app.assets.list().filter(a=>['container','template'].includes(a.type));for(const token of pattern){const candidates=all.filter(a=>scKey(a.name).includes(scKey(token)));const a=candidates.find(a=>a.type==='container')||candidates[0];if(a)return a;}return null;}
function setBotDetail(b,d){
 if(!mobileNative||!b.sculpt)return;
 const far=b.isFar?d>5.7:d>6.4;
 if(b.isFar===far&&b.mobileLod)return;
 b.isFar=far;
 if(!b.mobileLod)b.mobileLod=b.sculpt.findComponents('render').flatMap(c=>c.meshInstances).filter(m=>/lash|brow fiber|canvas laces|shoe.?laces|cargo (?:hardware|thread)/i.test(m.material?.name||''));
 for(const m of b.mobileLod)m.visible=!far;
}
function loadBotSculpts(){for(const b of bot){if(b.sculpt){b.sculpt.destroy();b.sculpt=null;}const loadKey=b.loadKey=(b.loadKey||0)+1;const a=sculptAsset(b.slot);if(!a)continue;const set=()=>{if(b.loadKey!==loadKey)return;try{const raw=a.resource,child=raw.instantiateRenderEntity?raw.instantiateRenderEntity():raw.instantiate?.();if(!child)return;b.e.addChild(child);let bounds=null;for(const c of [...child.findComponents('render'),...child.findComponents('model')])for(const mi of c.meshInstances||c.model?.meshInstances||[]){if(!bounds)bounds=mi.aabb.clone();else bounds.add(mi.aabb);}if(!bounds||bounds.halfExtents.y<.0001){child.destroy();return;}const inv=b.e.getWorldTransform().clone().invert(),center=inv.transformPoint(bounds.center),size=1.76*variants[b.slot].size/(2*bounds.halfExtents.y);child.setLocalScale(size,size,size);child.setLocalPosition(-center.x*size,(bounds.halfExtents.y-center.y)*size,-center.z*size);b.sculpt=child;b.mobileLod=null;b.wristR=child.findByName('hand_r');b.midR=child.findByName('middle_01_r');b.gaze=window.MallActorGaze?.create(child,b.e,pc);b.gazeTarget=null;b.castMotion=/mallfinal|malldistinct|mallclean/.test(scKey(a.name))?attachCastMotion(child,raw):null;setCastMotion(b.castMotion,'Idle');app.graphicsDevice.canvas.dataset.meshyOpponents=String(bot.filter(x=>x.sculpt).length);}catch(e){console.warn('電腦角色模型讀取失敗',e);}};if(a.resource)set();else{a.once('load',set);app.assets.load(a);}}}
function chooseRandomBotCast(){const slots=variants.map((_,i)=>i);for(let i=slots.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[slots[i],slots[j]]=[slots[j],slots[i]];}bot.forEach((b,i)=>{b.slot=slots[i%slots.length]??outfit.selectedIndex;b.lastSeen=null;b.cool=0;});app.graphicsDevice.canvas.dataset.opponentCast=bot.map(b=>variants[b.slot].name).join('、');loadBotSculpts();}
function findYouthAsset(){const asset=sculptAsset(outfit.selectedIndex);youthAsset=asset;if(!asset)return;if(asset.resource){updateLook(false);}else{asset.once('load',()=>{if(youthAsset===asset&&!active)updateLook(false);});app.assets.load(asset);}}
function updateLook(save){if(mirrorPeek){mirrorPeek=false;mirrorButton.textContent='看全身鏡';previewLight.enabled=true;}if(entryView){entryView=false;previewLight.enabled=true;doorPreview.textContent='看超市大門';}const angle=preview.getLocalEulerAngles().y;preview.destroy();animator=null;knownMotions=[];poseMorphs=[];const better=makeYouthPreview();youthMesh=Boolean(better);preview=better||blankPreview();meshControls();preview.setPosition(.33,0,2.35);preview.setEulerAngles(0,angle,0);inPreview();if(save)saveLook();}
function saveLook(){if(isWatchPage)return;try{localStorage.setItem('after-mall-appearance-v1',JSON.stringify({nick:input.value,values:[gender,outfit,pickHair,pickSkin,pickMakeup].map(x=>x.selectedIndex)}));}catch{}}
try{const remembered=JSON.parse(localStorage.getItem('after-mall-appearance-v1')||'null');if(remembered?.values){input.value=String(remembered.nick||'').slice(0,14);[gender,outfit,pickHair,pickSkin,pickMakeup].forEach((x,i)=>{const j=remembered.values[i];if(Number.isInteger(j)&&j>=0&&j<x.length)x.selectedIndex=j;});}}catch{}
preview.setEulerAngles(0,-9,0);updateLook(false);findYouthAsset();outfit.onchange=()=>{manualRotate=false;youthAsset=null;youthMesh=false;wantSculpt=true;desiredMotion='Idle';gender.selectedIndex=variants[outfit.selectedIndex].gender;updateLook(true);findYouthAsset();};for(const x of [pickHair,pickSkin,pickMakeup])x.onchange=()=>updateLook(true);input.oninput=saveLook;
gender.onchange=()=>{
 const role=gender.selectedIndex===0?1:gender.selectedIndex===1?0:outfit.selectedIndex;
 if(role===outfit.selectedIndex){saveLook();return;}
 const previous=gender.selectedIndex;
 outfit.selectedIndex=role;outfit.dispatchEvent(new Event('change'));gender.selectedIndex=previous;saveLook();
};const faceFront=el('button','看正面');chooseButtons.insertBefore(faceFront,inspect);faceFront.onclick=()=>{if(entryView)doorPreview.click();manualRotate=true;preview.setEulerAngles(0,0,0);};inspect.onclick=()=>{if(entryView)doorPreview.click();manualRotate=true;preview.rotate(0,45,0);};zoom.onclick=()=>{focusedFace=!focusedFace;zoom.textContent=focusedFace?'看全身':'看臉部';if(focusedFace)preview.setEulerAngles(0,-8,0);inPreview();};resetLook.onclick=()=>{pickHair.selectedIndex=pickSkin.selectedIndex=pickMakeup.selectedIndex=0;updateLook(true);};if(isAislePage){nextGuide.textContent='進入新走道';result.textContent='青禾超市夜間走道：選角色後進場。';}
nextGuide.onclick=()=>{syncTouchLayout();if(isAislePage){start.click();return;}choiceWrap.hidden=true;guide.hidden=false;result.textContent=mobileMode?'正式開局前可先跟著手機圖示練習。':'先看操作，再開始倒數。';};backLook.onclick=()=>{listenUntil=0;choiceWrap.hidden=false;guide.hidden=true;result.textContent=mainHeading;};window.addEventListener('mallviewportchange',()=>{if(!active)inPreview();});document.title='末日超市｜PlayCanvas 試玩';
const canvas=app.graphicsDevice.canvas;canvas.style.touchAction='none';const pick=[[-2.85,4.15,'鐵管',0],[-1.30,3.72,'水果刀',0],[-.48,4.03,'酒瓶',0],[-1.08,5.34,'滅火器',0],[-7,-5,'罐頭',2],[6,-6,'電池',3],[-6,5,'水',2],[7,5,'電池',3],[-2,-2,'罐頭',2],[2,3,'水',2],[-4,-2,'曬衣架',0],[3,-4,'球棒',0],[-4,4,'籃球',0],[-7,4,'桶子',0],[-4,6,'平底鍋',0],[6,-4,'玩具槍',0],[6,6,'BB 彈槍',0],[8,6,'槍',0],[8,-5,'BB 彈',0],[7,3,'子彈',0]];
function near(x,z){return arena.filter(q=>q.y===0&&q.e.enabled&&!q.reserved&&(!matchRole||!isRanged(q.n))&&Math.hypot(q.x-x,q.z-z)<1.23).sort((a,b)=>{const d=Math.hypot(a.x-x,a.z-z)-Math.hypot(b.x-x,b.z-z);return Math.abs(d)>.045?d:(b.spawned||0)-(a.spawned||0)||d;})[0]}
function pickupCandidate(){
 const x=viewX,z=viewZ;
 return MallActionTiming.pickupTarget(arena,x,z,yaw,matchRole?1.58:1.80,
  q=>q.e.enabled&&!q.reserved&&(!matchRole||!isRanged(q.n))&&Math.abs(q.y-level.y)<.56,
  q=>level.kind==='deck'?true:clearSight(x,z,level.y+.24,q.x,q.z,q.y+.22));
}
let punchUntil=0,guardFlashUntil=-1e6,punchSide=0,pickupQueuedUntil=0,pickupNoticeUntil=0,pickupNotice='';
const hands=new pc.Entity('空手出拳與格擋視角');cam.addChild(hands);hands.enabled=false;
const glove=mat(0x393837),knuckle=mat(0x4c4943),wrist=mat(0x555249);
const skinParts=[];let lastHandTone=-1;
function gloveLeather(){const texCanvas=document.createElement('canvas');texCanvas.width=texCanvas.height=96;const ct=texCanvas.getContext('2d');ct.fillStyle='#332e2b';ct.fillRect(0,0,96,96);for(let i=0;i<1570;i++){const a=i*37%96,b=i*83%96;ct.fillStyle=i%3?'rgba(146,127,107,.14)':'rgba(8,7,6,.22)';ct.fillRect(a,b,1+(i%3),1);}const tex=new pc.Texture(app.graphicsDevice,{width:96,height:96,mipmaps:true});tex.setSource(texCanvas);const m=new pc.StandardMaterial();m.diffuseMap=tex;m.gloss=.19;m.update();return m;}
const tough=gloveLeather(),threadsHand=mat(0x736354),sleeveHand=mat(0x41453e),deepSeam=mat(0x282b27),toneHand=[0xb9886b,0xa17358,0xbd9478,0xc79f87,0xb78b70,0xbd8d6d,0xc69a80,0xd1a389];
const fistPivots=[-1,1].map(s=>{const pivot=new pc.Entity('手指與袖口 '+s);hands.addChild(pivot);const add=(name,x,y,z,w,h,d,m,rx=0,ry=0,rz=0)=>{const e=orb(name,x,y,z,w,h,d,m,pivot);e.setLocalEulerAngles(rx,ry,rz);return e;};
 add('夾克前臂',0,-.179,.052,.108,.264,.108,sleeveHand,-19,0,s*7);add('袖口縫邊',0,-.093,.034,.115,.043,.109,deepSeam,-18);add('袖口皺摺',s*.027,-.132,.080,.036,.077,.026,threadsHand,-22,0,s*17);
 skinParts.push(add('袖口外的手腕',0,-.052,.010,.085,.069,.088,mat(toneHand[0]),-11));add('半指手套掌背',0,.008,-.018,.108,.116,.107,tough,-17,0,s*6);add('掌側的厚皮墊片',s*.032,.009,-.044,.060,.092,.061,knuckle,-7,0,s*12);
 for(let i=0;i<4;i++){const x=(i-1.5)*.024,y=.052-[.005,0,.007,.017][i],z=-.071-([.002,.014,.008,-.001][i]);const r=s*(i-1.5)*4;add('每指皮革包邊',x,y-.010,z+.015,.023,.048,.032,tough,24,0,r);skinParts.push(add('露出的指節 '+i,x,y,z,.023,.035,.040,mat(toneHand[0]),26+i*3,0,r));skinParts.push(add('彎曲的指尖 '+i,x,y-.019,z-.021,.022,.036,.031,mat(toneHand[0]),-45,0,r));add('指節縫線 '+i,x,y+.009,z+.003,.012,.005,.018,threadsHand,15,0,r);}
 skinParts.push(add('收攏的拇指',s*.054,.013,-.052,.052,.082,.047,mat(toneHand[0]),-31,0,s*35));add('拇指靠掌側護片',s*.045,-.018,-.016,.042,.060,.040,tough,3,0,s*29);return [s,pivot];});
const viewHandsAssets=['FP_Youth','FP_Explorer'].map(n=>{const a=new pc.Asset(n,'container',{url:n+'.glb?v=soft-elbow',filename:n+'.glb'});app.assets.add(a);return a;});
const oldFistParts=fistPivots.map(([side,p])=>p.children.slice());let handsKey=-1,meshHandParts=[],handMorphs=[];
function loadViewHands(slot){
 if(!viewHandsAssets[slot])return;
 if(handsKey===slot&&meshHandParts.length===2)return;
 handsKey=slot;
 for(const e of meshHandParts)e.destroy();
 meshHandParts=[];handMorphs=[];
 for(const side of oldFistParts)for(const part of side)part.enabled=true;
 app.graphicsDevice.canvas.dataset.firstPersonHands='loading';
 const asset=viewHandsAssets[slot];
 const ready=()=>{
  if(handsKey!==slot||meshHandParts.length===2||!asset.resource)return;
  const rootHand=asset.resource.instantiateRenderEntity();
  const parts=['FP_Left','FP_Right'].map(n=>rootHand.findByName(n));
  if(parts.some(x=>!x)){rootHand.destroy();return;}
  parts.forEach((e,i)=>{
   e.reparent(fistPivots[i][1]);
   e.setLocalPosition(0,0,0);e.setLocalEulerAngles(0,0,0);
   const side=i===0?-1:1;
   e.setLocalEulerAngles(42,side*-4,side*5);
   for(const rr of e.findComponents('render'))for(const mi of rr.meshInstances)if(mi.morphInstance)handMorphs.push([i,mi.morphInstance]);
   for(const part of oldFistParts[i])part.enabled=false;
  });
  meshHandParts=parts;rootHand.destroy();
  app.graphicsDevice.canvas.dataset.firstPersonHands=asset.name;
 };
 if(asset.resource)ready();else{asset.once('load',ready);app.assets.load(asset);}
}
for(const a of viewHandsAssets)app.assets.load(a);
function syncHandTone(){loadViewHands(outfit.selectedIndex);const i=outfit.selectedIndex;if(i===lastHandTone)return;lastHandTone=i;for(const p of skinParts)p.render.material=mat(toneHand[i]||toneHand[0]);}
function isGuarding(){return active&&!playerDown&&keys.has('g')&&!melee&&!pickupAction;}
const flyingBalls=[];let nextPeerBall=0;
let attackFeedback='',attackFeedbackUntil=0,attackBufferedUntil=0,closeHintAt=0,closeHint='';
let melee=null,equipped=null,shakeAt=0,guardStep=null,impactAt=0;const counters={swings:0,contacts:0,blocks:0,pickups:0,drops:0};
let poseGuard=0,airLanding=0,stepCycle=0,heldType='',heldUntil=0;const clamp01=v=>Math.max(0,Math.min(1,v)),smoothStep=v=>{v=clamp01(v);return v*v*(3-2*v);};
const itemView=new pc.Entity('第一人稱手持物品');cam.addChild(itemView);itemView.enabled=false;let itemMesh=null;
// These cosmetic source meshes also appear in the prior Unreal prop scene.
const propSources={
 '水果刀':['SM_Mall_FruitKnife_Visual',1.56,-90,0],
 '籃球':['SM_Mall_Basketball',1.119,0,0],
 '玩具槍':['SM_Mall_FoamTagToy',1,0,180],
 '曬衣架':['RetailPlasticHanger',1,0,0],
 '球棒':['SM_Mall_BaseballBat',.67,0,0],
 '平底鍋':['SM_Mall_FryingPan',.62,-90,0],
 '酒瓶':['SM_Mall_WineBottle',1,0,0],
 '滅火器':['SM_Mall_FireExtinguisher',.86,0,0,180],
 '食品展示貨架':['RetailStockedShelf',1,0,0],
 '吊掛上衣':['RetailHangingTee',1,0,0],
 '落地衣架':['RetailClothingRack',1.025,0,0],
 '摺疊衣物':['RetailFoldedTee',1,0,0],
 '杯子':['RetailDrinkCup',1,0,0],
 '罐頭':['RetailFoodCan',1.65,0,0],
 '電池':['RetailCellAA',2.0,0,0],
 '包裝商品':['RetailOatsBox',1,0,0]
};
const propAssets=new Map();
function stagedProp(name,parent,options={}){
 const source=propSources[name];if(!source)return false;
 const [file,scale,rx,ry,rz=0]=source;
 let asset=propAssets.get(file);
 if(!asset){
  asset=new pc.Asset(file,'container',{url:'props/'+file+'.glb?v=unreal1',filename:file+'.glb'});
  app.assets.add(asset);propAssets.set(file,asset);
 }
 function add(){
  if(!parent.parent||!asset.resource?.instantiateRenderEntity)return false;
  try{
   const render=parent.findComponents('render')[0],placeholders=parent.children.slice(),created=[];
   for(const offset of options.offsets??[0]){
    const e=asset.resource.instantiateRenderEntity();if(!e){created.forEach(q=>q.destroy());return false;}
    e.setLocalScale(...(options.scale??[scale,scale,scale]));e.setLocalEulerAngles(rx,ry,rz);e.setLocalPosition(offset,0,0);
    for(const c of e.findComponents('render')){c.castShadows=false;if(render)c.layers=render.layers.slice();}
    created.push(e);
   }
   for(const e of created)parent.addChild(e);
   if(Number.isFinite(options.parentYaw))parent.setEulerAngles(0,options.parentYaw,0);
   for(const q of placeholders)q.destroy();
   return true;
  }catch(_){return false;}
 }
 if(asset.resource)return add();
 asset.once('load',add);if(!asset.loading)app.assets.load(asset);return false;
}
for(const [name,parent,options] of retailSwaps)stagedProp(name,parent,options);
function propGeometry(name,g){
 if(stagedProp(name,g))return;const gray=mat(0x585e59),wood=mat(0x876b49),dark=mat(0x303735),orange=mat(0xa76435),toy=mat(0xd89548),redp=mat(0x745347);
 if(name==='籃球'){orb('籃球',0,0,0,.27,.27,.27,orange,g);for(const a of [0,90]){const t=shape('torus','籃球紋',[0,0,0],[.24,.24,.24],dark,g);t.setLocalEulerAngles(a,0,0);}}
 else if(name==='平底鍋'){shape('cylinder','平底鍋底',[0,.165,0],[.235,.049,.235],gray,g);box('鍋柄',0,.056,.022,.047,.18,.053,dark,g);}
 else if(name==='桶子'){shape('cylinder','手持塑膠桶',[0,.08,0],[.22,.23,.22],redp,g);orb('桶把',0,.22,0,.19,.06,.033,gray,g);}
 else if(name==='球棒'||name==='曬衣架'){const w=name==='球棒';orb(w?'磨損球棒':'折疊曬衣支架',0,.18,0,w?.076:.039,w?.53:.42,w?.083:.043,w?wood:gray,g);if(!w)for(const s of [-1,1])box('折疊曬衣架橫條',s*.084,.29,0,.03,.26,.034,gray,g).setLocalEulerAngles(0,0,s*23);}
 else if(name==='鐵管'){shape('cylinder','遊戲道具・舊鐵管',[0,.223,0],[.038,.55,.038],gray,g);shape('cylinder','深色握帶',[0,-.005,0],[.047,.14,.047],dark,g);}
 else if(name==='水果刀'){box('廚具握柄',0,-.006,0,.038,.13,.043,dark,g);shape('cone','廚具空心裝飾',[0,.137,.007],[.052,.164,.024],gray,g);}
 else if(name==='酒瓶'){shape('cylinder','棕玻璃瓶身',[0,.135,0],[.088,.176,.088],wood,g);shape('cylinder','窄瓶頸',[0,.021,0],[.044,.108,.044],gray,g);box('褪色瓶標',0,.14,.046,.064,.064,.006,toy,g);}
 else if(name==='滅火器'){shape('cylinder','舊滅火器罐體',[0,.195,0],[.16,.30,.16],redp,g);box('頂部握把',0,.036,0,.15,.048,.08,dark,g);box('維修標籤',0,.183,.082,.104,.094,.006,toy,g);}
 else if(name){const col=name==='玩具槍'?toy:gray;box('遊戲道具本體',0,.03,-.038,.10,.12,.255,col,g);box('遊戲道具握把',0,-.045,.038,.08,.13,.085,dark,g);}
}
function holdVisual(name){if(itemMesh)itemMesh.destroy();itemMesh=new pc.Entity('手持・'+name);itemView.addChild(itemMesh);propGeometry(name,itemMesh);heldType=name;}

const MELEE=Object.freeze({'球棒':{tip:.43,kind:'arc',uses:6},'鐵管':{tip:.47,kind:'arc',uses:7},'水果刀':{tip:.20,kind:'quick',uses:5},'平底鍋':{tip:.21,kind:'heavy',uses:7},'酒瓶':{tip:.21,kind:'heavy',uses:2},'滅火器':{tip:.30,kind:'heavy',uses:5},'曬衣架':{tip:.18,kind:'throw',uses:null},'籃球':{tip:basketball.R,kind:'throw',uses:null},'桶子':{tip:.20,kind:'heavy',uses:4}});
const isRanged=n=>n==='槍'||n==='BB 彈槍'||n==='玩具槍';
const floorItems=mat(0xe0b76e,.25),fxMat=mat(0xf4cf8b,.74);
function itemRecord(x,z,n,val,once=false,remaining=null,y=0){
 const prop=MELEE[n],src=new pc.Entity(n);root.addChild(src);src.setPosition(x,y,z);
 if(prop){const marker=shape('cylinder','道具拾取提示',[0,.018,0],[.30,.016,.30],floorItems,src);const item=new pc.Entity('地上・'+n);src.addChild(item);item.setLocalPosition(0,n==='籃球'?basketball.R:n==='曬衣架'?.027:.11,basketball.isThrowProp(n)?0:-prop.tip*.32);
 if(n==='曬衣架')item.setLocalEulerAngles(90,22,0);else if(n!=='籃球')item.setLocalEulerAngles(77,20,43);propGeometry(n,item);}
 else if(n==='玩具槍'){
  const item=new pc.Entity('地上・'+n);src.addChild(item);item.setLocalPosition(0,.10,0);item.setLocalEulerAngles(0,24,86);propGeometry(n,item);
 }else if(val){
  const kind=n.includes('罐頭')?'罐頭':n.includes('電池')?'電池':'';
  if(kind){
   shape('cylinder','物資拾取提示',[0,.018,0],[.27,.018,.27],floorItems,src);
   const item=new pc.Entity('地上・'+n);src.addChild(item);item.setLocalPosition(0,.031,0);
   if(!stagedProp(kind,item,kind==='電池'?{offsets:[-.037,.037]}:{}))orb(n,0,.105,0,.15,.20,.15,gold,item);
  }else orb(n,0,.21,0,.24,.26,.24,gold,src);
 }
 else box(n,0,.18,0,.28,.13,.16,n==='玩具槍'?redSeat:steel,src);
 const q={x,z,y,n,val,e:src,until:0,once,remaining:remaining??prop?.uses??null,spawned:gameNow()};
 arena.push(q);return q;
}
for(const [x,z,n,val] of pick)itemRecord(x,z,n,val);
itemRecord(7.03,-1.47,'二樓飲用水',2,false,null,floors.TOP);itemRecord(8.19,1.82,'二樓電池',3,false,null,floors.TOP);
function walkLevel(dx,dz){
 if(level.kind==='ground'||matchRole){
  const result=npcSteer.movePlayer(viewX,viewZ,dx,dz);
  level=matchRole?floors.ground():floors.entry(viewX,viewZ,result.x,result.z);
  return result;
 }
 const next=floors.move(level.kind,viewX,viewZ,dx,dz);
 level={kind:next.kind,y:next.y};return {...next,dx:next.x-viewX,dz:next.z-viewZ};
}
function liftPhases(action,time){
 if(!action)return {t:0,u:0,load:0,chest:0,sweep:0};
 const t=clamp01((time-action.at-Math.max(0,Math.min(action.freeze||0,time-(action.freezeAt||0))))/action.len);
 return {t,...MallActionTiming.gesture(t,action.item?action.kind:'')};
}
let npcGraceUntil=0,feedbackMode='',lastGuardIntent=false,guardRaisedAt=-1e6,pickupAction=null,fistRecoverUntil=0,playerDown=null,playerDownUsed=false,roundLead=0;
const downPose=(n,at)=>smoothStep((n-at)/340);
let playerAid=null;
function aidCandidate(n){
 if(matchRole||level.y>.55||playerDown)return null;
 return bot.find(b=>floors.canAid(b,n)&&Math.hypot(b.x-viewX,b.z-viewZ)<1.42&&clearContact({x:viewX,z:viewZ},b));
}
function updatePlayerAid(n){
 if(!playerAid)return;
 const a=playerAid;
 if(!floors.canAid(a.b,n)||level.y>.55||playerDown||melee||damageAt>a.damage||Math.hypot(a.b.x-viewX,a.b.z-viewZ)>=1.45||!clearContact({x:viewX,z:viewZ},a.b)){playerAid=null;return;}
 if(n-a.since>=1700){
  floors.revive(a.b,n);
  pickupNotice='救援完成';pickupNoticeUntil=n+1050;playerAid=null;
  tone(510,.12,.055,'triangle',740);
 }
}
function downPlayer(n){
 const fatal=hp<=0;
 if(playerDown||(!fatal&&(hp>1||playerDownUsed)))return false;
 playerDownUsed=true;playerDown={at:n,until:n+(fatal?1630:1300),fatal};
 endPickup();melee=null;guardStep=null;resetJoy();keys.clear();low=false;vY=0;foot=0;punchUntil=0;
 return true;
}
function downBot(b,n){
 if(matchRole)return false;
 const fatal=b.hp<=0;
 if(b.down||(!fatal&&(b.hp>1||b.lowDownUsed)))return false;
 b.lowDownUsed=true;b.down=floors.npcDown(fatal,n,b.e.getLocalEulerAngles().y);b.help=null;
 b.swing=null;b.gazeTarget=false;b.push=null;npcCancelPickup(b);
 if(fatal){
  npcReleaseProp(b,true);
  if(b.carry){itemRecord(b.x,b.z,'掉落物資',b.carry,true);b.carry=0;}
 }
 return true;
}
function fistTip(pivot,slot,grip){
 const model=meshHandParts[slot],male=outfit.selectedIndex===0;
 const lead=model?(male?.180:.155)-(male?.032:.029)*grip:.108;
 return (model||pivot).getWorldTransform().transformPoint(new pc.Vec3(0,.016,-lead));
}
function protectViewHand(pivot,slot,grip){
 if(level.y>=.56)return null;
 if(!bot.some(b=>b.sculpt&&b.hp>0&&b.e.enabled&&Math.hypot(b.x-viewX,b.z-viewZ)<1.55))return null;
 const local=pivot.getLocalPosition();
 const lift=Math.max(0,-local.z-.145);
 if(lift<.02)return null;
 const tip=fistTip(pivot,slot,grip);
 const back=cam.getWorldTransform().transformVector(new pc.Vec3(0,0,lift));
 const sx=tip.x+back.x,sz=tip.z+back.z;
 let t=1,foe=null;
 for(const b of bot){
  if(!b.sculpt||b.hp<=0||!b.e.enabled||Math.hypot(b.x-viewX,b.z-viewZ)>=1.55)continue;
  const q=MallActionTiming.firstBodyContact(sx,sz,tip.x,tip.z,b.x,b.z,.259);
  if(q>=t)continue;
  const y=tip.y+back.y*(1-q);
  if(y<.43||y>1.76*variants[b.slot].size+.02||!clearContact({x:viewX,z:viewZ},b))continue;
  t=q;foe=b;
 }
 if(foe)pivot.setLocalPosition(local.x,local.y,local.z+Math.min(lift,lift*(1-t)+.012));
 return foe;
}
function poseHands(time,moving,running,dt){
 const {t,u,load,chest,sweep,turn=0}=liftPhases(melee,time),armed=Boolean(weapon),guarding=Number(isGuarding());
 const boxing=Boolean(melee&&!melee.item), stance=!armed&&!pickupAction? (boxing?MallActionTiming.readyBlend(t,melee.ready):smoothStep((fistRecoverUntil-time)/240)):0;
 if(guarding&&!lastGuardIntent)guardRaisedAt=time;
 lastGuardIntent=Boolean(guarding);
 poseGuard+=(guarding-poseGuard)*(1-Math.exp(-dt*(guarding?15:13)));
 if(moving&&foot<.02)stepCycle+=dt*(running?12.4:8.0);
 const guard=poseGuard;
 const propSettle=melee?.item?MallActionTiming.propSettle(t,melee.kind):0;
 const propWindup=melee?.item?MallActionTiming.propWindup(t,melee.kind):0;
 const pickupFrame=pickupAction?MallActionTiming.pickup(time,pickupAction.at):null;
 const holdingBall=weapon==='籃球'||pickupAction?.q.n==='籃球'||melee?.item==='籃球';
 const throwPose=melee?.kind==='throw'?basketball.pose(t,melee.item):null;
 const {push,absorb,returnPush}=MallActionTiming.blockPose(time,guardRaisedAt,guardFlashUntil||-1e6);
 const bob=moving?Math.sin(stepCycle)*(running?.018:.010):Math.sin(time*.003)*.005;
 hands.enabled=true;
 if(melee)melee.frontContact=null;
 for(const [side,pivot] of fistPivots){
  const striking=melee&&melee.side===side;
  const fist=MallActionTiming.fistPose(side,melee?.side,u,chest);
  const hit=fist.reach,wind=striking?load:0,cover=melee?.item&&!striking?u*.20:0;
  const draw=fist.draw,k=striking?melee.kind:'',withProp=striking&&Boolean(melee.item);
  const gripping=armed&&side===1&&guard<.4;
  pivot.enabled=true;
  const reach=side===1?(pickupFrame?.reach||0)*(holdingBall?.71:1):0;
  const activeReach=Math.max(hit,reach), male=outfit.selectedIndex===0;
  const aspect=Math.max(.45,Math.min(1,app.graphicsDevice.width/Math.max(1,app.graphicsDevice.height)));
  const spacing=MallActionTiming.spread(male,activeReach)*aspect, depth=MallActionTiming.setback(male,activeReach)*aspect;
  pivot.setLocalPosition(side*(.21+spacing-guard*.024-hit*(withProp?sweep+.055:.088)+wind*.11-draw*.023-cover*.038-.144*reach+guard*(.017*absorb-.016*push)),
   -.235+guard*(.129+.042*push-.044*absorb+.013*returnPush)+hit*(k==='heavy'?-.035:.055)+wind*(k==='heavy'?.165:.10)+draw*.133+cover*.040+bob-airLanding*.027-.116*reach,
   -.435-depth-.46*reach-hit*(withProp?(k==='quick'?.30:.27):.345)+wind*.128+draw*.144+guard*(.008-.106*push+.088*absorb-.064*returnPush)+(gripping?.072:0));
  pivot.setLocalEulerAngles(-10+guard*(29+14*push-19*absorb+9*returnPush)+hit*(withProp?(k==='heavy'?49:31):-22)-wind*(k==='heavy'?46:24)+draw*19,
   side*(10-guard*15-hit*(withProp?27:12)+wind*(k==='arc'?33:12)-reach*16),side*(9-guard*(17+9*push-11*absorb)-hit*(withProp?22:8)+wind*13+reach*11));
  if(withProp&&(propSettle>0||propWindup>0)){
   const p=pivot.getLocalPosition(),e=pivot.getLocalEulerAngles();
   pivot.setLocalPosition(p.x-.085*propSettle+.082*propWindup,p.y-.045*propSettle+.035*propWindup,p.z+.045*propSettle);
   pivot.setLocalEulerAngles(e.x+9*propSettle-11*propWindup,e.y-15*propSettle+13*propWindup,e.z-13*propSettle+10*propWindup);
  }
  if(stance && !guarding){
   if(striking && boxing){
    const xf=side*(male?.180:.164);
    const base=pivot.getLocalPosition().clone(), {curve,retract}=MallActionTiming.fistPath(t,hit);
    const target=new pc.Vec3(xf*(1-.58*hit)+side*(draw*.047+turn*.012+curve*.018),
      -.165+(male?.027:.020)*hit+.051*draw+bob-.044*retract, -.477-.314*hit+.095*draw-.025*turn+.035*retract);
    pivot.setLocalPosition(base.lerp(base,target,stance));
    const e=pivot.getLocalEulerAngles().clone();
    const desired=new pc.Quat().setFromEulerAngles(-22-12*hit+6*draw+7*retract,side*(5-6*hit+4*draw),side*(10-7*hit));
    pivot.setLocalRotation(new pc.Quat().slerp(new pc.Quat().setFromEulerAngles(e.x,e.y,e.z),desired,stance));
   }else{
    const p=pivot.getLocalPosition().clone(),e=pivot.getLocalEulerAngles().clone();
    const p2=new pc.Vec3(side*(male?.202:.180),-.166+bob+Math.abs(turn)*.014,-.488+.04*Math.abs(turn));
    p.lerp(p,p2,stance);
    pivot.setLocalPosition(p);pivot.setLocalEulerAngles(e.x+(-21-e.x)*stance,e.y+(side*5-e.y)*stance,e.z+(side*10-e.z)*stance);
   }
  }
  if(guard>0.01){
   const p=pivot.getLocalPosition(),a=pivot.getLocalEulerAngles();
   pivot.setLocalPosition(p.x*(1-.18*guard),p.y+.023*guard*(side===1?.65:1.3),p.z-.022*guard);
   pivot.setLocalEulerAngles(a.x-19*guard,a.y+side*8*guard,a.z+side*25*guard);
  }
  if(holdingBall&&side===1&&guard<.5){
   const p=pivot.getLocalPosition(),ballLaunch=striking?u:0;
   pivot.setLocalPosition(p.x+.045,p.y-.048+.17*ballLaunch,p.z+.040);
   pivot.setLocalEulerAngles(-23-16*ballLaunch,9,14);
  }
  if(throwPose&&side===1){
   const e=pivot.getLocalEulerAngles(),p=pivot.getLocalPosition();
   pivot.setLocalPosition(p.x+throwPose.side,p.y+throwPose.raise,p.z+throwPose.back);
   pivot.setLocalEulerAngles(e.x+throwPose.angle,e.y-throwPose.side*65,e.z+throwPose.side*70);
  }
  const release=throwPose&&side===1&&melee.released;
  const grip=release?.18:holdingBall&&side===1&&guard<.5?(pickupFrame?.grip!=null?.08+.16*pickupFrame.grip:.24):MallActionTiming.handGrip(stance,guard,gripping,side===1?pickupFrame:null);
  const slot=side===-1?0:1;
  for(const [j,m] of handMorphs)if(j===slot){
   m.setWeight(0,grip);
   m.setWeight(1,Math.min(.31,.20+.10*guard+.08*reach-.08*hit));
  }
  const foe=protectViewHand(pivot,side===-1?0:1,Math.min(1,grip));
  if(striking&&!withProp){
   melee.knuckle=fistTip(pivot,side===-1?0:1,Math.min(1,grip));
   if(foe&&hit>.28)melee.frontContact=foe;
  }
 }
 if(heldType!==weapon)holdVisual(weapon);
 itemView.enabled=armed&&guard<.68&&!pickupAction;
 if(itemView.enabled){
   const pivot=fistPivots[1][1],k=melee?.kind||'';
   const wrist=pivot.getLocalRotation();
   itemView.setLocalPosition(viewPropGrip(pivot,false,weapon));
   const turn=(k==='arc'?44:k==='heavy'?21:9)*u;
   const gripTilt=new pc.Quat().setFromEulerAngles(19+(k==='heavy'?38:23)*u-load*15+9*propSettle,-8-turn-10*propSettle,8+(k==='arc'?31:7)*u);
   itemView.setLocalRotation(new pc.Quat().mul2(wrist,gripTilt));
 }
}
function viewPropGrip(pivot,world,name=''){
 if(name==='籃球'){
  const hand=meshHandParts[1]||pivot;
  const point=hand.getWorldTransform().transformPoint(new pc.Vec3(...basketball.handSupport(Boolean(meshHandParts[1]),outfit.selectedIndex===0)));
  return world?point:cam.getWorldTransform().clone().invert().transformPoint(point);
 }
 if(name==='水果刀'&&meshHandParts[1]){
  const point=meshHandParts[1].getWorldTransform().transformPoint(new pc.Vec3(-.007,-.017,-.103));
  return world?point:cam.getWorldTransform().clone().invert().transformPoint(point);
 }
 const anchor=new pc.Vec3(0,.012,-(meshHandParts.length?.084:.017));
 return world?pivot.getWorldTransform().transformPoint(anchor):pivot.getLocalRotation().transformVector(anchor).add(pivot.getLocalPosition());
}
function clearContact(a,b){for(let t=.18;t<1;t+=.16)if(blocked(a.x+(b.x-a.x)*t,a.z+(b.z-a.z)*t))return false;return true;}
function sampleContact(action){
 if(action.item&&itemMesh)return [0,.36,.72,1].map(k=>itemMesh.getWorldTransform().transformPoint(new pc.Vec3(0,MELEE[action.item].tip*k,0)));
 const slot=action.side===1?1:0;return [action.knuckle||fistTip(fistPivots[slot][1],slot,.96)];
}
function crosses(a,b,npc,thick){
 const x=b.x-a.x,z=b.z-a.z,d=x*x+z*z,t=d>1e-7?clamp01(((npc.x-a.x)*x+(npc.z-a.z)*z)/d):0;
 const y=a.y+(b.y-a.y)*t;
 return y>.40&&y<1.72&&Math.hypot(a.x+x*t-npc.x,a.z+z*t-npc.z)<thick;
}
const contactPips=[];
function flashContact(x,y,z,color=fxMat){
 const q=orb('卡通碰撞光點',x,y,z,.09,.09,.09,color);contactPips.push({q,until:gameNow()+135});
}
function clearGameContact(b){
 const y=Math.max(.65,Math.min(1.82,level.y+hEye+foot));
 return clearSight(viewX,viewZ,y,b.x,b.z,1.03)&&clearSight(viewX,viewZ,y,b.x,b.z,1.26);
}
function currentCombatHint(tip=0){
 if(level.y>=.56||playerDown)return '';
 const from={x:viewX,z:viewZ,y:level.y+hEye+foot,yaw,pitch};
 const limit=MallContact.span(tip);
 let best=Infinity,reply='';
 for(const b of bot){
  if(!b.sculpt||!b.e.enabled||b.hp<=0)continue;
  const a=MallContact.assess(from,b,limit);if(!a||a.distance>2.15)continue;
  if(a.distance+a.side*.24>=best)continue;
  best=a.distance+a.side*.24;
  reply=b.down?'NPC 已倒地，需救援':!clearGameContact(b)?'有貨架或牆擋住':!a.near?'太遠，再靠近一點':'可以命中';
 }
 return reply;
}
function resolveMelee(n){
 if(!melee)return;
 const a=melee, {t}=liftPhases(a,n);
 if(a.kind==='throw'){
  if(!a.released&&t>=.48&&weapon===a.item&&basketball.isThrowProp(weapon)){
   a.released=true;
   const point=viewPropGrip(fistPivots[1][1],true,weapon);
   playerThrowBall(point,a.power,weapon);
  }
  if(t>=1)melee=null;
  return;
 }
 const pts=sampleContact(a);
 const previousT=a.lastT??0;a.lastT=t;
 if(level.y<.56&&MallContact.overlaps(previousT,t)&&!a.hit){
  const limit=MallContact.span(a.item?MELEE[a.item]?.tip:0);
  const from={x:viewX,z:viewZ,y:level.y+hEye+foot,yaw,pitch};
  const hits=[];
  for(const b of bot){
   if(!b.sculpt||!b.e.enabled||b.hp<=0||b.down)continue;
   const d=Math.hypot(b.x-viewX,b.z-viewZ);
   if(d>limit+.15||!clearGameContact(b))continue;
   const direct=t<=.66&&(a.frontContact===b||pts.some((p,i)=>crosses(a.prev?.[i]||p,p,b,.225)));
   const aimed=t>=.42&&MallContact.assess(from,b,limit)?.near;
   if(direct||aimed)hits.push({b,d});
  }
  hits.sort((l,r)=>l.d-r.d);
  for(const {b} of hits){
   a.hit=true;a.freeze=a.item?68:82;a.freezeAt=n;counters.contacts++;
   const dealt=(a.item?2:1)+(a.power>=.8?.5:0);
   if(matchRole){online?.sendHit({damage:dealt,kind:a.item?'item':'fist'});}
   else {b.hp-=dealt;actorHitEffects(b.x,b.z,b.slot,Boolean(a.item),pts[0]?.y);}
   const d=Math.hypot(b.x-viewX,b.z-viewZ)||1;
   if(!matchRole)b.push={x:(b.x-viewX)/d*(a.item?2.05:1.32),z:(b.z-viewZ)/d*(a.item?2.05:1.32)};
   b.reactAt=n;b.reactYaw=b.e.getLocalEulerAngles().y;b.reactUntil=n+(a.item?365:275);npcSteer.onHit(b,n,{from:{x:viewX,z:viewZ},waypoints:departments.map(d=>({x:d.x,z:d.blockZ+d.face*.72}))});b.cool=Math.max(b.cool,n+420);b.swing=null;npcCancelPickup(b);shakeAt=n+125;impactAt=n+360;
   const contact=pts[0];
   flashContact(b.x,Math.max(.55,Math.min(1.60,contact?.y??1.22)),b.z);
   noise(.105,.18,a.item?850:590);tone(a.item?167:127,.13,.13,'triangle',49);
   if(a.item&&equipped&&--equipped.remaining<=0){a.breaks=true;}
   downBot(b,n);
   break;
  }
 }
 a.prev=pts;
 if(t>=1){
  if(!a.hit){
   const why=currentCombatHint(a.item?MELEE[a.item]?.tip:0);
   attackFeedback=why&&why!=='可以命中'?why:'沒有命中';
   attackFeedbackUntil=n+950;
  }
  if(!a.item)fistRecoverUntil=n+1000;if(a.breaks){equipped=null;weapon='';tone(181,.12,.08,'triangle',62);}melee=null;}
}
function dropItem(quiet=false){
 if(level.kind==='stair'&&!quiet)return false;
 if(!active||playerDown||melee||!equipped||(pickupAction&&!quiet))return false;
 const f=cam.forward,x=viewX+f.x*.56,z=viewZ+f.z*.56,ok=level.kind==='ground'?!blocked(x,z):false;
 itemRecord(ok?x:viewX,ok?z:viewZ,equipped.n,0,true,equipped.remaining,level.y);
 equipped=null;weapon='';counters.drops++;if(!quiet)tone(190,.07,.045,'triangle',92);return true;
}
const reviewState=()=>{
 const a=melee?liftPhases(melee,gameNow()):null;
 return {active,assets:outfit.selectedIndex,known:knownMotions.slice(),hp,weapon,remaining:equipped?.remaining??null,guard:isGuarding(),shots:{...counters},bot:bot.map(b=>({hp:b.hp,ready:!!b.sculpt,x:b.x,z:b.z})),near:pickupCandidate()?.n,pawn:[viewX,viewZ],phase:a?.t??999};
};
// Wear-stained mirror showing your selected 3D character from a dedicated render camera.
const mirrorX=-3.16,mirrorZ=2.63,mirrorY=1.216,viewLayer=new pc.Layer({name:'Reflection • selected character'}),surfaceLayer=new pc.Layer({name:'Mirror surface only'});app.scene.layers.push(viewLayer);app.scene.layers.push(surfaceLayer);const worldMirrorLayers=cam.camera.layers.filter(id=>id!==pc.LAYERID_UI);cam.camera.layers=[...cam.camera.layers,surfaceLayer.id];
const reflection=new pc.Texture(app.graphicsDevice,{name:'Mirror color',width:256,height:384,format:pc.PIXELFORMAT_RGBA8,mipmaps:false});
const mirrorTarget=new pc.RenderTarget({name:'Mirror target',colorBuffer:reflection,depth:true});
const mirrorCam=new pc.Entity('全身鏡轉播鏡頭');mirrorCam.addComponent('camera',{layers:[...worldMirrorLayers,viewLayer.id],renderTarget:mirrorTarget,priority:-40,fov:43,nearClip:.1,farClip:12,clearColor:c(0x3b4140)});app.root.addChild(mirrorCam);mirrorCam.setPosition(mirrorX,1.45,mirrorZ-2);mirrorCam.setEulerAngles(0,180,0);mirrorCam.enabled=false;
let mirrorFrustum=null;mirrorCam.camera.calculateProjection=(mat)=>{if(!mirrorFrustum)return;mat.setFrustum(...mirrorFrustum);};
const mirLight=new pc.Entity('鏡內柔光');mirLight.addComponent('light',{layers:[viewLayer.id],type:'omni',color:c(0xebe3d8),intensity:3.0,range:6});app.root.addChild(mirLight);mirLight.setPosition(mirrorX-.7,2.2,mirrorZ+.52);
const mFrame=mat(0x494b45),mFrameHi=mat(0x7e7964);const mirrorBack=solid('全身鏡背板',mirrorX,1.21,mirrorZ,1.20,2.18,.13,mFrame);mirrorBack.render.layers=[surfaceLayer.id];
for(const x of [-.61,.61])box('全身鏡磨損金屬豎框',mirrorX+x,1.21,mirrorZ+.074,.054,2.27,.06,mFrameHi);for(const y of [.099,2.33])box('全身鏡磨損金屬橫框',mirrorX,y,mirrorZ+.074,1.27,.054,.060,mFrameHi);
const mGlass=new pc.StandardMaterial();mGlass.diffuse.set(0,0,0);mGlass.emissive.set(1,1,1);mGlass.emissiveMap=reflection;mGlass.emissiveMapTiling=new pc.Vec2(-1,-1);mGlass.emissiveMapOffset=new pc.Vec2(1,1);mGlass.useLighting=false;mGlass.cull=pc.CULLFACE_NONE;mGlass.update();const fullMirror=shape('plane','服飾區可照到自己的全身鏡',[mirrorX,1.216,mirrorZ+.081],[1.17,1,2.19],mGlass);fullMirror.setEulerAngles(90,0,0);fullMirror.render.layers=[surfaceLayer.id];
for(let k=0;k<9;k++){box('鏡框灰跡',mirrorX+(k%2?.572:-.572),.24+k*.229,mirrorZ+.096,.024,.031+(k%3)*.014,.013,mFrame);}
let mirrorActor=null,mirrorAsset=null,mirrorProp=null,mirrorName='';
function mirrorLayers(e){for(const j of [...e.findComponents('render'),...e.findComponents('model')])j.layers=[viewLayer.id];}
function ensureMirrorAvatar(){const slot=outfit.selectedIndex,src=sculptAsset(slot);if(!src?.resource||mirrorAsset===src)return;if(mirrorProp){mirrorProp.destroy();mirrorProp=null;}mirrorName='';if(mirrorActor)mirrorActor.destroy();const raw=src.resource,e=raw.instantiateRenderEntity?raw.instantiateRenderEntity():raw.instantiate?.();if(!e)return;app.root.addChild(e);let box=null;for(const comp of [...e.findComponents('render'),...e.findComponents('model')])for(const m of comp.meshInstances||comp.model?.meshInstances||[]){if(!box)box=m.aabb.clone();else box.add(m.aabb);}if(!box||box.halfExtents.y<.0001){e.destroy();return;}const f=1.75*variants[slot].size/(2*box.halfExtents.y);e.setLocalScale(f,f,f);mirrorLayers(e);mirrorActor=e;mirrorAsset=src;e.wristR=e.findByName('hand_r');e.midR=e.findByName('middle_01_r');e.castMotion=/mallfinal|malldistinct|mallclean/.test(scKey(src.name))?attachCastMotion(e,raw):null;e.mirrorBase=new pc.Vec3(-box.center.x*f,(box.halfExtents.y-box.center.y)*f,-box.center.z*f);app.graphicsDevice.canvas.dataset.mirrorCharacter=variants[slot].name;}
let playerMotion='Idle',mirrorNext=0;
function animateMirror(n){const eye=cam.getPosition(),plane=mirrorZ+.081,dx=eye.x-mirrorX,dz=eye.z-plane;const enabled=(mirrorPeek||active)&&level.y<.5&&dz>.18&&Math.hypot(dx,dz)<(mobileNative?2.8:5.0);if(!enabled){mirrorNext=0;mirrorCam.enabled=false;return;}
 if((mobileNative||mobileMode)&&active&&!mirrorPeek){
  if(n<mirrorNext){mirrorCam.enabled=false;return;}
  mirrorNext=n+61;
 }
 mirrorCam.enabled=true;ensureMirrorAvatar();if(!mirrorActor)return;setCastMotion(mirrorActor.castMotion,active?playerMotion:'Idle');
 if(active&&melee&&(/^[Pp]unch[RL]$/.test(playerMotion)||playerMotion==='Swing')){
  const layer=mirrorActor.castMotion?.anim.baseLayer;
  if(layer?.activeState===playerMotion)layer.activeStateCurrentTime=Math.min((melee.item?.82:.620)-.001,liftPhases(melee,n).t*(melee.item?.82:.620));
 }
 const near=dz+.015,scale=near/dz,dy=mirrorY-eye.y;mirrorFrustum=[(dx-.585)*scale,(dx+.585)*scale,(dy-1.095)*scale,(dy+1.095)*scale,near,38];mirrorCam.camera.nearClip=near;mirrorCam.camera.farClip=38;mirrorCam.setPosition(eye.x,eye.y,2*plane-eye.z);mirrorCam.setEulerAngles(0,180,0);
 const pos=mirrorActor.mirrorBase,lift=active?foot:0,r=active?yaw+180:180,rad=r*Math.PI/180,px=eye.x,pz=eye.z;mirrorActor.setLocalPosition(px+pos.x*Math.cos(rad)+pos.z*Math.sin(rad),pos.y+lift-(active&&low&&!mirrorActor.castMotion?.assigned.has('Crouch')?.145:0),pz-pos.x*Math.sin(rad)+pos.z*Math.cos(rad));mirrorActor.setLocalEulerAngles(active&&low&&!mirrorActor.castMotion?.assigned.has('Crouch')?10:0,r,0);mirLight.setPosition(px-.56,2.16,pz-.45);
 if(active&&weapon!==mirrorName){mirrorName=weapon;if(mirrorProp)mirrorProp.destroy();mirrorProp=null;if(weapon&&mirrorActor.wristR){mirrorProp=createWristProp(mirrorActor,weapon);mirrorLayers(mirrorProp);}}if(mirrorProp)mirrorProp.enabled=active&&!pickupAction;}
// Walkable storefront departments; cover follows game collision and eye-height visibility.
const departmentLayout=[['服飾區',-7.55,5.8,0x666f59],['食品區',-7.65,-6.05,0x676a57],['戶外用品區',8.25,-6.15,0x565c45],['玩具區',5.15,-3.75,0x686172],['廚具區',7.25,5.8,0x626566]],departments=[];
function pathGrid(){const size=41,rows=34,p=.5,startX=-10,startZ=-8.25,seen=new Set(),todo=[[20,17]],loc=(x,z)=>z*size+x;seen.add(loc(20,17));for(let i=0;i<todo.length;i++){const [x,z]=todo[i];for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1]]){const xx=x+dx,zz=z+dz,key=loc(xx,zz);if(xx<0||xx>=size||zz<0||zz>=rows||seen.has(key)||blocked(startX+xx*p,startZ+zz*p))continue;seen.add(key);todo.push([xx,zz]);}}return (x,z)=>{const ix=Math.round((x-startX)/p),iz=Math.round((z-startZ)/p);return ix>=0&&ix<size&&iz>=0&&iz<rows&&seen.has(loc(ix,iz));};}
function buildDepartmentCover(){for(const [name,cx,cz,hex] of departmentLayout){const facing=Math.sign(cz)||1;let best=null;const free=pathGrid();for(const dz of [0,.58,-.58,1.22,-1.22,-1.84,1.84]){for(const dx of [0,.67,-.67,1.35,-1.35,2,-2]){const x=cx+dx,z=cz+dz,blockZ=z-.58*facing;if(Math.abs(x)>9.75||Math.abs(z)>8.0||!free(x,z)||blocked(x,z)||[-.61,0,.61].some(v=>blocked(x+v,blockZ)))continue;const boxRect=[x-.61,x+.61,blockZ-.14,blockZ+.14,1.27];solids.push(boxRect);const after=pathGrid();solids.pop();if(!after(x,z)||!departments.every(q=>after(q.x,q.z)))continue;best={name,x,z,blockZ,face:facing};break;}if(best)break;}if(!best)continue;const b=best;departments.push(b);const shelf=mat(hex),scuff=mat(0x292d28),edge=mat(0x887b63);solid('部門遮蔽隔板・'+name,b.x,.615,b.blockZ,1.22,1.23,.26,shelf);box('部門護角',b.x,1.239,b.blockZ,1.26,.045,.295,edge);for(const s of [-1,1])box('遮蔽隔板底座',b.x+s*.49,.065,b.blockZ,.14,.13,.38,scuff);for(let j=0;j<3;j++)box('隔板磨損條',b.x,.23+j*.341,b.blockZ+.137*facing,1.08,.038,.015,scuff);}
 app.graphicsDevice.canvas.dataset.walkableDepartments=departments.map(d=>d.name).join('、');}
function clearSight(x0,z0,h0,x1,z1,h1){const d=Math.hypot(x1-x0,z1-z0),N=Math.max(2,Math.ceil(d/.125));for(let i=1;i<N;i++){const u=i/N,x=x0+(x1-x0)*u,z=z0+(z1-z0)*u,y=h0+(h1-h0)*u;if(collisionPoint(x,z,.018,y))return false;}return true;}
function departmentAt(x,z){return departments.reduce((v,q)=>{const d=Math.hypot(x-q.x,z-q.z);return d<2.45&&(!v||d<v.d)?{name:q.name,d}:v;},null);}
function behindCover(x,z){return low&&departments.some(d=>Math.abs(x-d.x)<.72&&Math.abs(z-d.z)<.64&&d.face*(z-d.blockZ)>.26);}
function collisionPoint(x,z,pad=.17,cutY=Infinity){
 if(spatial&&spatial.rectCount===solids.length)return spatial.point(x,z,pad,cutY);
 for(const [a,b,c,d,h] of solids)if(x>a-pad&&x<b+pad&&z>c-pad&&z<d+pad&&(cutY===Infinity||cutY<(h??1.32)))return true;
 return false;
}
function blocked(x,z){return collisionPoint(x,z);}
buildDepartmentCover();
const filmAisle=globalThis.decorateMallFilmAisle?.({pc,app,root,mat,box,shape,blocked,pathGrid});
const npcSteer=window.MallNpcSteering({blocked,bots:bot,margin:.115,grid:.42,bounds:[-10.85,10.85,-8.83,15.5]});
const gazeTarget=new pc.Vec3();
app.on('postupdate',dt=>{
 if(!active||cam.enabled===false)return;
 gazeTarget.set(viewX,hEye+foot,viewZ);
 for(const b of bot)if(b.gaze&&b.e.enabled&&b.hp>0)b.gaze.update(b.gazeTarget?gazeTarget:null,dt,{motion:b.castMotion?.last});
});
const dressed=typeof window.MallSceneDetails==='function'?window.MallSceneDetails({app,pc,root,box,orb,shape,solid,solids,mat,blocked,cam}):null;
spatial=MallSpatial.build(solids);
function initAudio(){if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(A)ac=new A();}if(ac?.state==='suspended')ac.resume().catch(()=>{});}
function tone(hz,len,vol,type='triangle',to=hz,delay=0,dirty=false){if(!ac||!soundOn)return;const at=ac.currentTime+delay,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(hz,at);o.frequency.exponentialRampToValueAtTime(Math.max(10,to),at+len);g.gain.setValueAtTime(vol,at);g.gain.exponentialRampToValueAtTime(.0001,at+len);o.connect(g);if(dirty){const sh=ac.createWaveShaper();sh.curve=Float32Array.from({length:128},(_,i)=>Math.tanh((i/63.5-1)*3));g.connect(sh);const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1700;sh.connect(lp);const out=ac.createGain();out.gain.value=.27;lp.connect(out).connect(ac.destination)}else g.connect(ac.destination);o.start(at);o.stop(at+len+.01);}
function noise(len,vol,hz,filter='lowpass'){if(!ac||!soundOn)return;const x=ac.createBuffer(1,Math.ceil(ac.sampleRate*len),ac.sampleRate),a=x.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=(2*Math.random()-1)*(1-i/a.length)**2;const src=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();src.buffer=x;f.type=filter;f.frequency.value=hz;g.gain.value=vol;src.connect(f).connect(g).connect(ac.destination);src.start();}
// Owner-supplied Erhu Canon; browser decodes incrementally instead of buffering the whole track.
let bgMedia=null,bgTry=0;
let audioNeedsTap=false, audioPending=false;
function audioLabel(){
 mute.textContent=!soundOn?'聲音：關':audioNeedsTap?'點一下開聲音':'聲音：開';
}
function readRock(){
 if(bgMedia)return bgMedia;
 const e=document.createElement('audio');e.src='./mall-erhu-canon.mp3?v=1';
 e.preload='metadata';e.loop=true;e.playsInline=true;e.setAttribute('playsinline','');
 e.setAttribute('aria-label','二胡卡農背景音樂');e.style.display='none';document.body.append(e);
 e.addEventListener('playing',()=>{audioNeedsTap=false;audioLabel();app.graphicsDevice.canvas.dataset.bgm='playing';});
 e.addEventListener('pause',()=>app.graphicsDevice.canvas.dataset.bgm='paused');
 e.addEventListener('error',()=>{audioPending=false;audioNeedsTap=true;audioLabel();app.graphicsDevice.canvas.dataset.bgm='asset-error';});
 bgMedia=e;return e;
}
function stopRock(){if(bgMedia&&!bgMedia.paused)bgMedia.pause();}
function playBackground(force=false){
 if(!soundOn||document.hidden||audioPending)return;
 const e=readRock();if(!force&&audioNeedsTap)return;
 e.volume=active?.56:.78;bgTry=gameNow()+1800;
 if(!e.paused&&!e.ended)return;
 audioPending=true;let job;
 try{job=e.play();}catch(_){audioPending=false;audioNeedsTap=true;audioLabel();return;}
 Promise.resolve(job).then(()=>{audioPending=false;audioNeedsTap=false;audioLabel();}).catch(err=>{
  audioPending=false;
  if(err?.name==='AbortError')return;
  audioNeedsTap=true;audioLabel();app.graphicsDevice.canvas.dataset.bgm=err?.name||'play-blocked';
 });
}
function unlockGameSound(){
 if(!soundOn)return;initAudio();audioNeedsTap=false;audioLabel();
 if(active||gameNow()<listenUntil)playBackground(true);
}
let hitVoiceMix=0,hitVoiceUntil=0;
function playHitVoice(x,z,slot,heavy){
 if(!soundOn||!ac||ac.state!=='running')return;
 const dx=x-viewX,dz=z-viewZ,d=Math.hypot(dx,dz),rad=yaw*Math.PI/180;
 const pan=d>.05?(dx*Math.cos(rad)-dz*Math.sin(rad))/d*.71:0;
 const voice=MallHitCue.play(ac,{heavy,pan,distance:d});
 if(voice)hitVoiceUntil=gameNow()+420;
}
function music(dt=1/60){
 const now=gameNow(),test=!active&&now<listenUntil,should=active||test;
 if(!should||!soundOn){stopRock();if(!active&&!test){listenRock.textContent='試聽背景音樂';rockMeter.hidden=true;}return;}
 const a=readRock();
 hitVoiceMix+=((active&&now<hitVoiceUntil?1:0)-hitVoiceMix)*(1-Math.exp(-Math.min(.1,dt)*17));
 a.volume=active?.56-.17*hitVoiceMix:.78;
 if(a.paused&&now>bgTry&&!audioNeedsTap)playBackground();
 if(test){rockMeter.value=a.paused?0:.54;rockMeter.hidden=false;}
}
listenRock.onclick=()=>{if(gameNow()<listenUntil){listenUntil=0;stopRock();listenRock.textContent='試聽背景音樂';return;}if(!soundOn)soundOn=true;listenUntil=gameNow()+17000;listenRock.textContent='停止試聽';readRock().currentTime=0;unlockGameSound();};
const marks=[];const spatterMats=[0x96282c,0x6f151c,0x5f171c,0x9a3938].map(h=>mat(h));
function actorHitEffects(x,z,slot,heavy,y=1.18,fromX=viewX,fromZ=viewZ){
 playHitVoice(x,z,slot,heavy);
 const angle=Math.atan2(fromX-x,fromZ-z),h=Math.max(.64,Math.min(1.65,y));
 const count=Math.min((mobileNative?30:52)-particles.length,mobileNative?(heavy?12:8):(heavy?18:13));
 for(let j=0;j<count;j++){
  const a=angle+(Math.random()-.5)*2.48,speed=.36+Math.random()*(heavy?1.75:1.15);
  const size=.021+Math.random()*.021,jitter=.16+Math.random()*.12;
  const dx=Math.sin(a),dz=Math.cos(a),px=x+dx*jitter,pz=z+dz*jitter,py=h+(Math.random()-.5)*.12;
  const v=orb('紅色受擊粒子',px,py,pz,size,size*1.65,size,spatterMats[j%4]);
  v.setEulerAngles(18+Math.random()*53,a*180/Math.PI,Math.random()*75);
  particles.push({v,x:px,z:pz,y:py,dx:dx*speed,dz:dz*speed,dy:.12+Math.random()*.53,t:.92,land:j%3===0});
 }
}
function markDrop(x,z,speed){if(marks.length>=25||blocked(x,z))return;const m=new pc.StandardMaterial();m.diffuse=c(0x711c23);m.opacity=.63;m.blendType=pc.BLEND_NORMAL;m.depthWrite=false;m.gloss=.41;m.update();const r=.026+Math.random()*.037;const q=orb('短暫落地痕跡',x,.019,z,r,.007,r*(1+Math.min(2,speed)*.37),m);q.setEulerAngles(0,Math.random()*360,0);marks.push({q,m,t:4.3});}
function updateSpatter(dt){particles=particles.filter(q=>{q.t-=dt;if(q.t<=0){q.v.destroy();return false;}q.x+=q.dx*dt;q.z+=q.dz*dt;q.y+=q.dy*dt;q.dy-=8.4*dt;if(q.y<.023){if(q.land)markDrop(q.x,q.z,Math.hypot(q.dx,q.dz));q.v.destroy();return false;}q.v.setPosition(q.x,q.y,q.z);return true;});let z=marks.length;while(z--){const a=marks[z];a.t-=dt;if(a.t<=0){a.q.destroy();a.m.destroy();marks.splice(z,1);}else if(a.t<1.25)a.m.opacity=.63*a.t/1.25;}}
function legacyRangedShot(){if(!active||isGuarding()||gameNow()<fireAt)return;const swingTime=gameNow();fireAt=swingTime+370;if(!weapon){punchSide=punchSide===1?-1:1;punchUntil=swingTime+300;noise(.082,.10,580,'highpass');tone(124,.087,.05,'triangle',73);}const range=weapon==='槍'||weapon==='BB 彈槍'||weapon==='玩具槍'?6:weapon==='籃球'?3:1.5;if(weapon==='槍'&&!ammo||weapon==='BB 彈槍'&&!bbAmmo){tone(205,.08,.055,'square',100);return;}if(weapon)heldUntil=swingTime+360;comboAt=gameNow()+14800;if(weapon==='槍')ammo--;if(weapon==='BB 彈槍')bbAmmo--;if(weapon==='槍'){noise(.16,.37,1300);tone(134,.16,.14,'triangle',52);}else if(weapon==='BB 彈槍'||weapon==='玩具槍'){tone(710,.07,.084,'square',280);noise(.06,.07,2700)}else if(weapon){noise(.15,.14,840);tone(233,.09,.07,'triangle',125);}
 const forward=cam.forward, nearBot=bot.filter(b=>b.hp>0).map(b=>({b,d:Math.hypot(b.x-viewX,b.z-viewZ),dot:((b.x-viewX)*forward.x+(b.z-viewZ)*forward.z)/Math.max(.05,Math.hypot(b.x-viewX,b.z-viewZ))})).filter(v=>v.d<range&&v.dot>(range>3?.92:.62)).sort((a,b)=>a.d-b.d)[0];if(!nearBot||level.y>=.56)return;const b=nearBot.b;
 for(let u=.15;u<1;u+=.14)if(blocked(viewX+(b.x-viewX)*u,viewZ+(b.z-viewZ)*u))return;
 if(weapon==='玩具槍'){b.cool=gameNow()+1400;return;}
 b.hp-=weapon==='槍'||weapon==='球棒'||weapon==='平底鍋'?2:1;actorHitEffects(b.x,b.z,b.slot,true);noise(.18,.15,390);tone(112,.18,.11,'triangle',44);downBot(b,swingTime);
}
function shot(power=0){
 const now=gameNow();
 if(!active||playerDown)return;
 if(pickupAction){pickupAction.wantsAttack=true;return;}
 if(isGuarding()){attackBufferedUntil=0;return;}
 if(melee){
  if(now-fireAt> -235)attackBufferedUntil=now+290;
  return;
 }
 if(now<fireAt)return;
 attackFeedbackUntil=0;attackBufferedUntil=0;
 if(isRanged(weapon)){if(!matchRole)legacyRangedShot();return;}
 const spec=MELEE[weapon],len=spec?.kind==='throw'?590:spec?.kind==='heavy'?635:spec?.kind==='arc'?565:620;
 punchSide=punchSide===1?-1:1;
 melee={at:now,len,ready:smoothStep((fistRecoverUntil-now)/240),item:spec?weapon:null,kind:spec?.kind||'',side:spec?1:punchSide,prev:null,hit:false,power:Math.max(0,Math.min(1,Number(power)||0))};
 punchUntil=now+len+55;fireAt=now+len;comboAt=now+14800;counters.swings++;
 noise(.078,.07,680,'highpass');
}
function npcCancelPickup(b){
 if(b.pickup){b.pickup.q.reserved=false;b.pickup.ghost?.destroy();b.pickup=null;}
 if(b.gripProp)b.gripProp.enabled=true;
}
function npcReleaseProp(b,drop=false){
 if(drop&&b.held&&b.held.remaining>0)itemRecord(b.x,b.z,b.held.n,0,true,b.held.remaining);
 b.held=null;
 if(b.gripProp){b.gripProp.destroy();b.gripProp=null;}
}
function createWristProp(owner,name){
 const item=new pc.Entity('手部綁定道具・'+name);
 owner.wristR.addChild(item);
 let aim=new pc.Vec3(.045,0,0);
 if(owner.midR)aim=owner.wristR.getWorldTransform().clone().invert().transformPoint(owner.midR.getPosition());
 if(aim.lengthSq()<.0001)aim.set(.045,0,0);
 if(name==='籃球')item.setLocalPosition(aim.clone().mulScalar(4.1).add(new pc.Vec3(0,.107,0)));
 else item.setLocalPosition(aim.clone().mulScalar(.72));
 item.setLocalRotation(new pc.Quat().setFromDirections(new pc.Vec3(0,1,0),aim.normalize()));
 propGeometry(name,item);return item;
}
function npcEquip(b,q){
 if(!b.wristR)return false;
 const item=createWristProp(b,q.n);
 b.held={n:q.n,remaining:q.remaining??4};b.gripProp=item;
 return true;
}
function npcAdvancePickup(b,n){
 const a=b.pickup;if(!a)return;
 const f=MallNpcProps.pickup(n-a.at),q=a.q;
 if(f.touch&&!a.committed){
  a.committed=true;
  if(q.e.enabled&&npcEquip(b,q)){
   const src=q.e.findByName('地上・'+q.n)||q.e.children.find(e=>e.render);
   if(src){a.from=src.getPosition().clone();a.ghost=src.clone();root.addChild(a.ghost);a.ghost.enabled=true;a.ghost.setPosition(a.from);a.ghost.setRotation(src.getRotation());b.gripProp.enabled=false;}
   q.e.enabled=false;q.until=basketball.isThrowProp(q.n)?Infinity:n+23000;
   if(q.once){q.e.destroy();arena=arena.filter(x=>x!==q);}
   tone(415,.08,.033,'triangle',510);
  }
 }
 if(a.ghost&&b.gripProp){const lift=smoothStep((n-a.at-550)/260);const to=b.gripProp.getPosition();a.ghost.setPosition(new pc.Vec3().lerp(a.from,to,lift));if(lift>=1){a.ghost.destroy();a.ghost=null;b.gripProp.enabled=true;}}
 if(f.done){npcCancelPickup(b);b.cool=Math.max(b.cool,n+245);}
}
function npcPropGoal(b){
 if(b.held||b.pickup||!b.wristR)return null;
 let target=null,d=2.32;
 for(const q of arena){
  if(q.y!==0||!q.e.enabled||q.reserved||!MallNpcProps.canUse(q.n))continue;
  const cost=Math.hypot(q.x-b.x,q.z-b.z);
  if(cost<d){target=q;d=cost;}
 }
 return target;
}
function endPickup(){
 if(!pickupAction)return;
 if(pickupAction.ghost)pickupAction.ghost.destroy();
 pickupAction.q.reserved=false;pickupAction=null;
}
function use(){
 if(!active||playerDown||pickupAction||playerAid)return;
 const aid=!melee&&aidCandidate(gameNow());
 if(aid){playerAid={b:aid,since:gameNow(),damage:damageAt};return;}
 if(melee){pickupQueuedUntil=gameNow()+460;return;}
 pickupQueuedUntil=0;
 if(level.kind==='ground'&&Math.hypot(viewX,viewZ)<1.65&&bag){score+=bag;bag=0;tone(430,.11,.075,'triangle',620);tone(680,.15,.075,'triangle',730,.08);if(score>=12){if(matchRole){online?.leaveRound('對手先完成撤離');matchRole='';finish('你先完成撤離，獲勝！');}else finish();}return;}
 const q=pickupCandidate();
 if(!q){pickupNotice='再靠近一點，或繞過貨架';pickupNoticeUntil=gameNow()+950;return;}
 pickupNoticeUntil=0;const actual=q.e.findByName('地上・'+q.n)||q.e.children.find(e=>e.render)||q.e;
 q.reserved=true;
 pickupAction={q,at:gameNow(),from:actual.getPosition().clone(),model:actual,ghost:null,committed:false};
}
function animatePickup(n){
 const a=pickupAction;if(!a)return;
 const f=MallActionTiming.pickup(n,a.at),q=a.q;
 if(f.touch&&!a.committed){
  a.committed=true;
  if(a.model!==q.e){
   a.ghost=a.model.clone();root.addChild(a.ghost);a.ghost.enabled=true;a.ghost.setPosition(a.from);a.fromRot=a.model.getRotation().clone();a.ghost.setRotation(a.fromRot);
  }
  if(matchRole&&online?.isPlaying())online.takeLoot({id:lootID(q)});
  if(q.val)bag+=q.val;
  else if(q.n==='子彈')ammo+=3;
  else if(q.n==='BB 彈')bbAmmo+=5;
  else{if(equipped)dropItem(true);weapon=q.n;equipped={n:q.n,remaining:q.remaining};counters.pickups++;}
  q.e.enabled=false;q.until=basketball.isThrowProp(q.n)&&!matchRole?Infinity:n+23000;
  if(q.once){q.e.destroy();arena=arena.filter(x=>x!==q);}tone(530,.06,.05,'sine',680);
 }
 if(a.ghost){
  const pivot=fistPivots[1][1],hand=viewPropGrip(pivot,true,q.n);
  const pos=new pc.Vec3().lerp(a.from,hand,f.lift);pos.y+=Math.sin(Math.PI*f.lift)*.045;
  a.ghost.setPosition(pos);
  const target=new pc.Quat().mul2(pivot.getRotation(),new pc.Quat().setFromEulerAngles(19,-8,8));
  a.ghost.setRotation(new pc.Quat().slerp(a.fromRot,target,f.lift));
 }
 if(f.done){pickupNotice='已拾取 '+q.n;pickupNoticeUntil=n+900;const queued=a.wantsAttack;endPickup();if(queued)shot(typeof queued==='number'?queued:0);}
}
function finish(peerOutcome=''){
 clearBallFlights();
 if(matchRole){online?.leaveRound(peerOutcome||'對戰已結束');matchRole='';}
 endTutorial(false);clearTouch();endPickup();for(const b of bot)npcCancelPickup(b);active=false;MallPWA.setPlaying(false);syncTouchLayout();preview.enabled=true;previewLight.enabled=true;inPreview();panel.style.display='block';mainHeading=result.textContent=peerOutcome|| (score>=12?'你先存滿 12 點，成功撤離！':'燈熄了。你存了 '+score+' 點；電腦最高 '+Math.max(...bot.map(b=>b.bank))+' 點。');start.textContent='再玩一局';if(document.pointerLockElement===canvas)document.exitPointerLock();}
start.onclick=()=>{const openAt=gameNow(),tune=npcSettings();attackFeedbackUntil=0;attackBufferedUntil=0;closeHintAt=0;closeHint='';clearBallFlights();nextPeerBall=0;playerAid=null;level=floors.ground();stairs.enabled=!matchRole;npcGraceUntil=openAt+tune.notice;damageAt=0;hitVoiceMix=0;hitVoiceUntil=0;pickupNoticeUntil=0;pickupQueuedUntil=0;const lead=roundLead++%bot.length;bot.forEach((b,i)=>b.startAt=openAt+(isWatchPage?0:i===lead?1400:3800));fistRecoverUntil=0;playerDown=null;playerDownUsed=false;endPickup();for(const b of bot){b.down=null;b.lowDownUsed=false;b.help=null;b.e.setLocalEulerAngles(0,b.e.getLocalEulerAngles().y,0);npcCancelPickup(b);npcReleaseProp(b);b.lootAfter=0;b.lastSeen=null;b.cool=openAt+tune.notice;}initAudio();syncHandTone();readRock();stopRock();mirrorPeek=false;mirrorButton.textContent='看全身鏡';entryView=false;doorPreview.textContent='看超市大門';saveLook();listenUntil=0;beatTimer=0;step=0;keys.clear();low=false;mobileRun=false;resetJoy();for(const k of ['c','g','run'])actButtons[k].setAttribute('aria-pressed','false');foot=0;vY=0;hEye=1.48;hp=5;score=0;bag=0;weapon='';ammo=0;bbAmmo=0;active=true;MallPWA.setPlaying(true);if(bgMedia)bgMedia.currentTime=0;unlockGameSound();sec=basketball.LIMIT;comboAt=0;viewX=-1.92;viewZ=4.69;yaw=-12;pitch=0;if(matchRole==='guest'){viewX=-1.92;viewZ=-4.69;yaw=174;pitch=0;}panel.style.display='none';preview.enabled=false;previewLight.enabled=false;punchUntil=0;guardFlashUntil=-1e6;for(const b of bot){b.hp=5;b.eliminated=false;b.bank=0;b.carry=0;b.e.enabled=true;b.x=b.homeX;b.z=b.homeZ;b.e.setPosition(b.x,0,b.z);}if(matchRole){
  const other=bot[0];other.slot=matchRole==='host'?1:0;other.snap=null;other.e.setLocalEulerAngles(0,0,0);other.hp=5;
  other.x=-1.92;other.z=matchRole==='host'?-4.69:4.69;other.e.setPosition(other.x,0,other.z);other.e.enabled=true;bot[1].e.enabled=false;
  loadBotSculpts();nextOnlineFrame=0;lastPeerHit=-1e6;
 }else chooseRandomBotCast();melee=null;equipped=null;fireAt=0;punchSide=0;shakeAt=0;guardStep=null;impactAt=0;poseGuard=0;lastGuardIntent=false;guardRaisedAt=-1e6;Object.keys(counters).forEach(k=>counters[k]=0);for(const b of bot){b.push=null;b.reactUntil=0;b.recoilOut=0;b.swing=null;b.swingSide='left';b.gazeTarget=null;}const safe=npcSteer.repair(viewX,viewZ);if(safe){viewX=safe.x;viewZ=safe.z;}
if(isAislePage&&!isWatchPage&&filmAisle){
 const eye=filmAisle.eye,t=filmAisle.target,pos=npcSteer.placePlayer(eye[0],eye[2]);
 if(pos){viewX=pos.x;viewZ=pos.z;const aim=MallActionTiming.viewTo(t[0]-viewX,0,t[2]-viewZ,0,0,1);yaw=aim.yaw;pitch=0;}
}
arena=arena.filter(q=>{if(q.once)q.e.destroy();return !q.once;});for(const q of arena){q.until=0;q.e.enabled=!matchRole||q.y===0;}clearTouch();beginTutorial();syncTouchLayout();};
mute.onclick=()=>{
 if(audioNeedsTap){soundOn=true;unlockGameSound();return;}
 soundOn=!soundOn;audioLabel();if(soundOn&&active)unlockGameSound();else if(soundOn){listenUntil=gameNow()+17000;unlockGameSound();}else stopRock();
};
let audioTouchAt=-1e6;
function audioGesture(e){
 const n=gameNow();
 if(!e.isTrusted||e.target===mute||!soundOn||n-audioTouchAt<200)return;
 if(active&&(ac?.state!=='running'||audioNeedsTap||bgMedia?.paused)){audioTouchAt=n;unlockGameSound();}
}
addEventListener('pointerup',audioGesture,{passive:true,capture:true});
addEventListener('keydown',audioGesture,{passive:true,capture:true});
function jump(){if(active&&!playerDown&&!pickupAction&&!low&&foot<=.004){vY=3.80;foot=.012;airLanding=0;tone(90,.10,.026,'triangle',41);}}
window.addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.target?.matches?.('input,select,textarea, [contenteditable=true]'))return;const k=e.key.toLowerCase();
if(isWatchPage&&!e.repeat&&['f','w','a','s','d','e','g','q','c',' ','arrowleft','arrowright','arrowup','arrowdown'].includes(k))takeWatchControl?.();
if(!active)return;if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown','e','f','g','q','shift','c',' '].includes(k))e.preventDefault();keys.add(k);if(!e.repeat&&k==='e')use();if(!e.repeat&&k==='f')shot();if(!e.repeat&&k==='q')dropItem();if(!e.repeat&&k==='c')low=!low;if(!e.repeat&&k===' ')jump()});window.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));window.addEventListener('blur',()=>keys.clear());
let lookDrag=null;
canvas.addEventListener('pointerdown',e=>{
 if(active||!preview.enabled||e.button!==0)return;
 lookDrag={id:e.pointerId,x:e.clientX};canvas.setPointerCapture(e.pointerId);
});
canvas.addEventListener('pointermove',e=>{
 if(active||lookDrag?.id!==e.pointerId)return;
 const dx=e.clientX-lookDrag.x;lookDrag.x=e.clientX;
 if(dx){manualRotate=true;preview.rotate(0,dx*.42,0);}
});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,e=>{if(lookDrag?.id===e.pointerId)lookDrag=null;});
let touchLook=null,touchAt=-1000;
function lookBy(dx,dy,sensitivity){
 if(pickupAction||playerDown||gameClock.paused()||!Number.isFinite(dx)||!Number.isFinite(dy))return;
 if(mobileMode)lastManualLook=gameNow();
 yaw-=dx*sensitivity;pitch=Math.max(-75,Math.min(73,pitch-dy*sensitivity));
}
canvas.addEventListener('pointerdown',e=>{
 if(!active||touchLook||e.button!==0||document.pointerLockElement===canvas)return;
 // HUD buttons and joystick receive their own touches. The unobstructed game canvas
 // can turn the view from either side; reserving a percentage causes dead zones.
 touchLook={id:e.pointerId,x:e.clientX,y:e.clientY,touch:e.pointerType!=='mouse'};
 if(touchLook.touch||mobileMode)touchAt=gameNow();
 try{canvas.setPointerCapture?.(e.pointerId);}catch{}
});
window.addEventListener('pointermove',e=>{
 if(!active||touchLook?.id!==e.pointerId||document.pointerLockElement===canvas)return;
 if(!touchLook.touch&&e.buttons===0){touchLook=null;return;}
 const dx=e.clientX-touchLook.x,dy=e.clientY-touchLook.y;
 if(dx||dy){
  const span=Math.min(canvas.clientWidth,canvas.clientHeight);
  lookBy(MallMobile.dragDelta(dx,span),MallMobile.dragDelta(dy,span),1);
  touchAt=gameNow();
 }
 touchLook.x=e.clientX;touchLook.y=e.clientY;
},{passive:true});
function releaseLook(e){if(touchLook?.id===e.pointerId)touchLook=null;}
window.addEventListener('pointerup',releaseLook,{passive:true});
window.addEventListener('pointercancel',releaseLook,{passive:true});
canvas.addEventListener('lostpointercapture',releaseLook);
canvas.addEventListener('click',()=>{
 if(!active||mobileMode||gameNow()-touchAt<450)return;
 initAudio();
 if(document.pointerLockElement===canvas)shot();
 else{try{canvas.requestPointerLock?.()?.catch(()=>{});}catch{}}
});
window.addEventListener('mousemove',e=>{
 if(active&&document.pointerLockElement===canvas)lookBy(e.movementX,e.movementY,.12);
});
const mobile=document.createElement('div');mobile.id='mall-mobile';mobile.setAttribute('aria-label','手遊操作');mobile.hidden=true;ui.append(mobile);
let mobileMode=mobileNative,joyId=null,joyF=0,joyR=0,lastManualLook=-1e6,touchAssist=null;
let firstTouch=true;try{firstTouch=localStorage.getItem('mall-touch-tutorial-v1')!=='done';}catch{}
let training=null,guideDoneAt=0,lastStats=0,netTipUntil=0;
const gesture=MallMobile.pressMachine(),moveFilter=MallMobile.moveFilter(),actualFrames=MallMobile.sampleFrames();
let footstepsTravel=0,lastFootstepAt=0;
const fpsBadge=el('output','本機 FPS：量測中…');fpsBadge.id='mall-fps-badge';fpsBadge.hidden=true;
const inspectPerf=new URLSearchParams(location.search).get('fps')==='1';
if(inspectPerf)ui.append(fpsBadge);
const modeBtn=el('button',mobileMode?'操控：手遊':'操控：鍵鼠');modeBtn.id='mall-mode-button';modeBtn.style.cssText='position:absolute;right:12px;top:50px;pointer-events:auto;z-index:5;padding:7px;background:#293c38;color:#f7e8ca;border:1px solid #819285;border-radius:5px';ui.append(modeBtn);
const layoutBtn=el('button','雙手操作');layoutBtn.id='mall-mobile-layout';layoutBtn.hidden=true;layoutBtn.setAttribute('aria-pressed','false');ui.append(layoutBtn);
const tip=el('div','橫放手機，視野更開闊');tip.id='mall-mobile-tip';tip.hidden=true;ui.append(tip);
const stick=el('div'),knob=el('span'),actGroup=el('div'),lookHelp=el('div','拖曳右側空白處 · 轉視角');stick.className='joystick';stick.setAttribute('aria-label','移動搖桿');actGroup.className='actions';lookHelp.className='look-label';knob.className='joy-knob';const baseGlyph=MallMobile.glyph('move');baseGlyph.classList.add('joy-base');stick.append(baseGlyph,knob);mobile.append(stick,actGroup,lookHelp);ui.style.touchAction='manipulation';
const walkthrough=el('section');walkthrough.id='mall-touch-guide';walkthrough.hidden=true;walkthrough.setAttribute('aria-label','手機操作教學');
const tutorialTitle=el('header'),tutorialText=el('p'),skipTutorial=el('button','略過教學');
walkthrough.append(tutorialTitle,tutorialText,skipTutorial);ui.append(walkthrough);
function showTutorial(){
 if(training){
  walkthrough.hidden=false;const p=MallMobile.tutorial[training.step];
  tutorialTitle.replaceChildren(MallMobile.glyph(p[0]),el('strong',(training.step+1)+'/4 '+p[1]));tutorialText.textContent=p[2];skipTutorial.hidden=false;
 }else if(guideDoneAt>gameNow()){
  walkthrough.hidden=false;tutorialTitle.replaceChildren(MallMobile.glyph('e'),el('strong','教學完成'));tutorialText.textContent='有道具時會自動切換揮擊，用「丟下」可換一件。NPC 倒地後要靠近救援才會起身。';skipTutorial.hidden=true;
 }else walkthrough.hidden=true;
}
function endTutorial(remember=true){
 if(!training)return;
 training=null;
 if(remember){
  firstTouch=false;try{localStorage.setItem('mall-touch-tutorial-v1','done');}catch{}
  const n=gameNow(),lead=(roundLead+bot.length-1)%bot.length;
  npcGraceUntil=n+Math.max(3000,npcSettings().notice-500);bot.forEach((b,i)=>b.startAt=n+(i===lead?800:3000));
  guideDoneAt=n+4500;
 }
 showTutorial();
}
function beginTutorial(){
 training=mobileMode&&firstTouch&&!isWatchPage&&!matchRole?{step:0,walk:0,guard:0,pickups:counters.pickups,swings:counters.swings}:null;
 guideDoneAt=0;netTipUntil=gameNow()+3500;showTutorial();
}
skipTutorial.onclick=()=>endTutorial();
function tickTutorial(dt){
 if(!training){if(!walkthrough.hidden&&gameNow()>=guideDoneAt)showTutorial();return;}
 const t=training,k=t.step;
 if(k===0){t.walk+=Math.hypot(joyF,joyR)*dt;if(t.walk>.23)t.step++;}
 if(k===1&&counters.swings>t.swings)t.step++;
 if(k===2){t.guard=isGuarding()?t.guard+dt:0;if(t.guard>.42)t.step++;}
 if(k===3&&counters.pickups>t.pickups){endTutorial();return;}
 if(t.step!==k)showTutorial();
}
function syncTouchLayout(){
 document.body.classList.toggle('mall-touch',mobileMode);
 mobile.hidden=!active||!mobileMode;
 layoutBtn.hidden=!active||!mobileMode;layoutBtn.style.display=layoutBtn.hidden?'none':'grid';
 const suggest=mobileMode&&matchMedia('(orientation:portrait)').matches&&(!active||(gameNow()<netTipUntil&&!training));
 tip.hidden=!suggest;
}
function resetJoy(){joyId=null;joyF=joyR=0;knob.style.transform='translate(0,0)';}
function placeJoy(e){const b=stick.getBoundingClientRect(),lim=b.width*.31,x=e.clientX-b.left-b.width/2,y=e.clientY-b.top-b.height/2,d=Math.hypot(x,y),a=d>lim?lim/d:1;knob.style.transform='translate('+x*a+'px,'+y*a+'px)';const strength=Math.max(0,(Math.min(1,d/lim)-.13)/.87);joyR=x/(d||1)*strength;joyF=-y/(d||1)*strength;}
stick.onpointerdown=e=>{if(!active||playerDown||joyId!==null||e.button!==0)return;joyId=e.pointerId;stick.setPointerCapture(joyId);placeJoy(e);e.preventDefault();};
stick.onpointermove=e=>{if(e.pointerId===joyId)placeJoy(e);};
stick.onlostpointercapture=stick.onpointercancel=stick.onpointerup=e=>{if(e.pointerId===joyId)resetJoy();};
const actButtons={},buttonPointers=new Map(),chargeBar=el('span');chargeBar.className='charge-fill';
function tapControl(k){
 if(k==='e')use();else if(k==='q')dropItem();else if(k==='jump')jump();
 else if(k==='run'){mobileRun=!mobileRun;actButtons.run.setAttribute('aria-pressed',String(mobileRun));}
 else if(k==='c'){low=!low;actButtons.c.setAttribute('aria-pressed',String(low));}
}
for(const [label,k] of [['跳躍','jump'],['蹲下','c'],['跑步','run'],['拾取','e'],['丟下','q'],['格擋','g'],['攻擊','f']]){
 const b=el('button');actButtons[k]=b;b.type='button';b.style.gridArea=k;b.setAttribute('aria-label',label);
 b.append(MallMobile.glyph(k),el('span',label));if(k==='f'){b.className='attack';b.append(chargeBar);}
 if(['c','g','run'].includes(k))b.setAttribute('aria-pressed','false');
 actGroup.append(b);
 b.onpointerdown=e=>{
  if(!active||playerDown||e.button!==0||buttonPointers.has(k))return;e.preventDefault();
  buttonPointers.set(k,e.pointerId);b.setPointerCapture(e.pointerId);b.dataset.press='1';initAudio();
  if(k==='g'){keys.add('g');b.setAttribute('aria-pressed','true');}
  else if(k==='f')gesture.begin(e.pointerId,gameNow());
  else tapControl(k);
 };
 const stop=(e,fire)=>{
  if(buttonPointers.get(k)!==e.pointerId)return;buttonPointers.delete(k);b.dataset.press='0';
  if(k==='g'){keys.delete('g');b.setAttribute('aria-pressed','false');}
  if(k==='f'){if(fire)gesture.release(e.pointerId,gameNow());else gesture.cancel(e.pointerId);}
 };
 b.onpointerup=e=>stop(e,true);b.onlostpointercapture=b.onpointercancel=e=>stop(e,false);
 b.onclick=e=>{if(e.detail!==0||!active||playerDown)return;if(k==='f')gesture.queue(gameNow());else if(k!=='g')tapControl(k);};
 b.onkeydown=e=>{if(k==='g'&&(e.key===' '||e.key==='Enter')){e.preventDefault();e.stopPropagation();keys.add('g');b.setAttribute('aria-pressed','true');}};
 b.onkeyup=e=>{if(k==='g'&&(e.key===' '||e.key==='Enter')){e.preventDefault();keys.delete('g');b.setAttribute('aria-pressed','false');}};
 b.onblur=()=>{if(k==='g'&&!buttonPointers.has(k)){keys.delete('g');b.setAttribute('aria-pressed','false');}};
}
function clearTouch(){
 moveFilter.clear();actualFrames.reset();footstepsTravel=0;lastFootstepAt=0;resetJoy();gesture.cancel();buttonPointers.clear();touchLook=null;touchAssist=null;
 for(const b of Object.values(actButtons))b.dataset.press='0';
 actButtons.g.setAttribute('aria-pressed','false');keys.delete('g');chargeBar.style.transform='scaleX(0)';
}
layoutBtn.onclick=()=>{const one=mobile.classList.toggle('is-onehand');layoutBtn.textContent=one?'單手配置':'雙手操作';layoutBtn.setAttribute('aria-pressed',String(one));clearTouch();};
modeBtn.onclick=()=>{
 mobileMode=!mobileMode;clearTouch();if(!mobileMode&&training)endTutorial(false);
 modeBtn.textContent='操控：'+(mobileMode?'手遊':'鍵鼠');
 if(mobileMode&&document.pointerLockElement===canvas)document.exitPointerLock();
 syncTouchLayout();
};
window.addEventListener('blur',clearTouch);
window.addEventListener('mallviewportchange',()=>{clearTouch();syncTouchLayout();});
let restoredRender=true;
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){
  if(gameClock.paused())return;
  gameClock.pause();clearTouch();keys.clear();restoredRender=app.autoRender;app.autoRender=false;stopRock();
 }else if(gameClock.paused()){
  gameClock.resume();app.autoRender=restoredRender;netTipUntil=gameNow()+2300;
  if(active)playBackground();
 }
});
function touchCombat(n,dt){
 if(!active||!mobileMode){touchAssist=null;return;}
 const progress=gesture.progress(n);
 chargeBar.style.transform='scaleX('+progress.toFixed(3)+')';
 actButtons.f.dataset.charged=progress>=.96&&!isRanged(weapon)?'1':'0';
 const j=gesture.take(n,!playerDown&&!melee&&!isGuarding()&&n>=fireAt);
 if(j){if(pickupAction)pickupAction.wantsAttack=j.power||true;else shot(j.power);}
 const engaged=Boolean(melee||gesture.isHeld());
 const help=level.y<.55&&!playerDown&&!pickupAction&&!isGuarding()&&!isRanged(weapon)&&engaged&&!touchLook&&n-lastManualLook>170;
 touchAssist=help?MallMobile.aim(bot,{x:viewX,z:viewZ,yaw,limit:melee?.item?1.68:1.41,cone:24,visible:b=>clearSight(viewX,viewZ,hEye+foot,b.x,b.z,1.23)&&clearContact({x:viewX,z:viewZ},b)}):null;
 if(touchAssist){
  const turn=touchAssist.delta*Math.min(.20,dt*7);
  yaw+=Math.max(-dt*66,Math.min(dt*66,turn));
  const tgt=Math.atan2(1.24-hEye-foot,Math.max(.1,touchAssist.distance))*180/Math.PI;
  const diff=tgt-pitch;
  if(Math.abs(diff)<42)pitch+=Math.max(-dt*48,Math.min(dt*48,diff*dt*4));
 }

}
function updateTouchHud(n,q){
 if(!mobileMode)return;
 const aid=aidCandidate(n);
 const attackLabel=weapon==='籃球'?'投球':weapon==='曬衣架'?'投擲':'攻擊';
 const attackButton=actButtons.f;if(attackButton.getAttribute('aria-label')!==attackLabel){attackButton.setAttribute('aria-label',attackLabel);attackButton.querySelector('span').textContent=attackLabel;}
 const canPick=!pickupAction&&!playerAid&&(!!aid||!!q||(level.kind==='ground'&&Math.hypot(viewX,viewZ)<1.65&&bag>0));
 const pickReady=canPick?'1':'0',dropReady=equipped?'1':'0';
 if(actButtons.e.dataset.ready!==pickReady)actButtons.e.dataset.ready=pickReady;
 if(actButtons.q.dataset.ready!==dropReady)actButtons.q.dataset.ready=dropReady;
 const bankReady=!pickupAction&&level.kind==='ground'&&Math.hypot(viewX,viewZ)<1.65&&bag>0;
 const label=aid?'救援倒地角色':bankReady?'存放物資':q&&canPick?'拾取：'+q.n:'拾取',caption=aid?'救援':bankReady?'存放':'拾取';
 if(actButtons.e.getAttribute('aria-label')!==label)actButtons.e.setAttribute('aria-label',label);
 const span=actButtons.e.querySelector('span');if(span.textContent!==caption)span.textContent=caption;
 if(n-lastStats>350){lastStats=n;syncTouchLayout();}

}
syncTouchLayout();
let matchRole='',nextOnlineFrame=0,lastPeerHit=-1e6;
const peerMotion=new Set(['Idle','Walk','Run','Crouch','CrouchWalk','Jump','Guard','PunchR','PunchL','Swing']);
const lootID=q=>q.n+'@'+q.x.toFixed(2)+','+q.z.toFixed(2);
function bounded(x,a,b){return typeof x==='number'&&Number.isFinite(x)&&x>=a&&x<=b;}
function receivePeer(d){
 const b=bot[0];
 if(!matchRole||![bounded(d.x,-10.5,10.5),bounded(d.z,-8.5,9.8),bounded(d.y,0,1.05),bounded(d.a,-360,360),bounded(d.hp,-2.5,5),bounded(d.down,0,1)].every(Boolean)||!peerMotion.has(d.m))return;
 if(blocked(d.x,d.z))return;
 const previousHp=b.snap?.hp;
 const name=typeof d.w==='string'&&Object.hasOwn(MELEE,d.w)?d.w:'';
 b.snap={x:d.x,z:d.z,y:d.y,yaw:d.a,hp:d.hp,down:d.down,motion:d.m,guard:d.g===true,w:name};
 b.hp=Math.max(0,d.hp);b.down=d.down>0?{remote:true}:null;
 if(active&&MallHitCue.confirmedDrop(previousHp,d.hp))
  actorHitEffects(d.x,d.z,b.slot,previousHp-d.hp>=1.75,1.16+d.y);
}
function receivePeerHit(d){
 const n=gameNow(),b=bot[0],s=b.snap;
 if(!matchRole||!active||playerDown||!s||n-lastPeerHit<235)return;
 const item=d.kind==='item';
 if((!item&&d.kind!=='fist')||!(item?[2,2.5]:[1,1.5]).includes(d.damage)||(!item&&s.w))return;
 if(Math.hypot(viewX-s.x,viewZ-s.z)>(item?2.13:1.43)||!clearContact({x:viewX,z:viewZ},s))return;
 lastPeerHit=n;
 const f=cam.forward,defending=isGuarding()&&((s.x-viewX)*f.x+(s.z-viewZ)*f.z)>.23;
 if(defending){hp=Math.max(.1,hp-.25);guardFlashUntil=n;shakeAt=n+105;counters.blocks++;tone(253,.10,.069,'triangle',149);}
 else{hp-=d.damage;playHitVoice(viewX,viewZ,outfit.selectedIndex,item);damageAt=n+210;shakeAt=n+110;tone(119,.12,.09,'triangle',48);}
 downPlayer(n);
}
function ballWall(x,z,y,floor){
 if(floor>2)return x<5.52||x>9.27||Math.abs(z)>3.25;
 if(Math.abs(x)>10.67||z< -8.65||z>10.95)return true;
 return collisionPoint(x,z,.065,y-.10);
}
function clearBallFlights(){for(const p of flyingBalls)p.e.destroy();flyingBalls.length=0;}
function launchBall(state,owner){
 if(flyingBalls.length>=8)return false;
 const e=new pc.Entity('飛行中的'+state.name);root.addChild(e);propGeometry(state.name,e);e.setPosition(state.x,state.y,state.z);
 flyingBalls.push({state,e,owner,hit:false,priorBounces:0});return true;
}
function playerThrowBall(point,power,name){
 const floor=level.kind==='deck'?floors.TOP:0;
 let x=point.x,z=point.z,y=Math.max(floor+.32,point.y);
 if(ballWall(x,z,y,floor)){x=viewX;z=viewZ;y=floor+Math.max(.9,hEye-.16);}
 const heading=((yaw+180)%360+360)%360-180;
 launchBall(basketball.make(x,y,z,heading,power,pitch,floor,name),matchRole?'sent':'local');
 if(matchRole)online?.sendBall({x,y,z,a:heading,p:power,t:pitch,prop:name});
 equipped=null;weapon='';itemView.enabled=false;noise(.10,.077,580,'highpass');tone(180,.10,.055,'triangle',100);
}
function receivePeerBall(d){
 const n=gameNow(),p=bot[0].snap,name=d.prop??'籃球';
 if(!basketball.isThrowProp(name)||!matchRole||!active||!p||p.w!==name||p.down||n<nextPeerBall)return;
 if(![bounded(d.x,-10.65,10.65),bounded(d.z,-8.75,10.95),bounded(d.y,.31,2.72),bounded(d.a,-180,180),bounded(d.p,0,1),bounded(d.t,-75,73)].every(Boolean))return;
 if(Math.hypot(d.x-p.x,d.z-p.z)>.98||ballWall(d.x,d.z,d.y,0))return;
 nextPeerBall=n+760;launchBall(basketball.make(d.x,d.y,d.z,d.a,d.p,d.t,0,name),'peer');
}
function tickBallContact(p,s,n){
 if(p.hit||s.age<.075||s.bounces>1)return;
 if(p.owner==='local'&&s.floor<.58&&s.y>.38&&s.y<1.83){
  const b=bot.find(o=>o.e.enabled&&o.hp>0&&!o.down&&Math.hypot(o.x-s.x,o.z-s.z)<.34);
  if(!b)return;
  p.hit=true;b.hp-=1;actorHitEffects(b.x,b.z,b.slot,false,s.y);
  b.reactAt=n;b.reactYaw=b.e.getLocalEulerAngles().y;b.reactUntil=n+275;b.swing=null;b.cool=Math.max(b.cool,n+500);
  counters.contacts++;impactAt=n+360;downBot(b,n);
 }else if((p.owner==='npc'||p.owner==='peer')&&!playerDown&&level.y<.54&&s.y>.22+foot&&s.y<hEye+foot+.18&&Math.hypot(viewX-s.x,viewZ-s.z)<.34){
  p.hit=true;
  if(isGuarding()&&-s.vx*cam.forward.x-s.vz*cam.forward.z>.23){guardFlashUntil=n;counters.blocks++;tone(253,.10,.069,'triangle',149);}
  else{hp-=p.owner==='npc'&&npcPractice?.70:1;damageAt=n+210;playHitVoice(viewX,viewZ,outfit.selectedIndex,false);downPlayer(n);}
 }
 if(p.hit){s.vx*=-.25;s.vz*=-.25;s.vy*=.4;tone(105,.10,.10,'triangle',60);}
}
function updateBallFlights(n,dt){
 for(let i=flyingBalls.length-1;i>=0;i--){
  const p=flyingBalls[i],s=p.state;
  basketball.advance(s,dt,ballWall,b=>tickBallContact(p,b,n));
  p.e.setPosition(s.x,s.y,s.z);p.e.setEulerAngles(s.name==='籃球'?s.age*455:s.bounces?90:s.age*610,s.age*80,s.name==='籃球'?17:0);
  if(s.bounces>p.priorBounces){p.priorBounces=s.bounces;tone(85,.093,.052,'triangle',49);}
  if(!s.landed)continue;
  p.e.destroy();flyingBalls.splice(i,1);
  if(!matchRole&&!ballWall(s.x,s.z,s.floor+.34,s.floor))itemRecord(s.x,s.z,s.name,0,true,null,s.floor);
 }
}
function receivePeerLoot(d){
 if(!matchRole||typeof d.id!=='string'||d.id.length>80)return;
 const b=bot[0],s=b.snap,q=arena.find(q=>q.e.enabled&&!q.once&&lootID(q)===d.id);
 if(!s||!q||Math.hypot(s.x-q.x,s.z-q.z)>1.65)return;
 if(pickupAction?.q===q)return;
 q.e.enabled=false;q.until=gameNow()+23000;
}
function tickPeer(n,dt){
 const b=bot[0],s=b.snap;
 if(b.sculpt&&s){
  const a=1-Math.exp(-dt*20);
  b.x+=(s.x-b.x)*a;b.z+=(s.z-b.z)*a;
  b.e.enabled=true;b.e.setPosition(b.x,s.y+.21*s.down,b.z);b.e.setLocalEulerAngles(-72*s.down,s.yaw+180,13*s.down);
  setBotDetail(b,Math.hypot(b.x-viewX,b.z-viewZ));setCastMotion(b.castMotion,s.down>0?'Crouch':s.motion);
  if((b.held?.n||'')!==s.w){
   npcReleaseProp(b,false);
   if(s.w)npcEquip(b,{n:s.w,remaining:MELEE[s.w].uses});
  }
 }
 if(n>=nextOnlineFrame){
  nextOnlineFrame=n+66;
  const a=((yaw+180)%360+360)%360-180;
  online.sendPose({x:viewX,z:viewZ,y:Math.max(0,foot),a,hp:Math.max(-2.5,hp),down:playerDown?downPose(n,playerDown.at):0,m:playerMotion,g:isGuarding(),w:Object.hasOwn(MELEE,weapon)?weapon:''});
 }
}
const online=window.MallOnline.mount({
 ui,getName:()=>input.value,onGesture:()=>unlockGameSound(),
 onStart(role){
  matchRole=role;outfit.selectedIndex=role==='host'?0:1;outfit.dispatchEvent(new Event('change'));
  panel.style.display='block';start.click();
 },
 onSnapshot:receivePeer,onHit:receivePeerHit,onPickup:receivePeerLoot,onBall:receivePeerBall,
 onEnd(message){if(matchRole){matchRole='';finish(typeof message==='string'?message.slice(0,40):'對戰已結束。');}},
 onPanel(open){panel.style.display=open?'none':'block';}
});
joinPlayers.onclick=()=>online.open();
if(joinCode&&!isWatchPage)online.open(joinCode);
if(location.hostname==='127.0.0.1'&&new URLSearchParams(location.search).has('qa'))window.mallQA={
 state:reviewState,
 actorsAt(t){npcSteer.beginFrame(viewX,viewZ);for(let i=0;i<t.length;i++){const b=bot[i];b.hp=5;b.down=null;b.lowDownUsed=false;b.e.enabled=true;b.x=t[i][0];b.z=t[i][1];b.reviewFreeze=false;b.cool=gameNow()-1;b.swing=null;b.reactUntil=0;b.push=null;}},
 forceDodge(i=0){return npcSteer.onHit(bot[i],gameNow(),{from:{x:viewX,z:viewZ},waypoints:departments.map(d=>({x:d.x,z:d.blockZ+d.face*.72}))});},
 actorsQA(){return {meshCanvas:Number(app.graphicsDevice.canvas.dataset.meshyCanvasDetail||0),bot:bot.map(b=>({x:b.x,z:b.z,mode:b.navigation||'',speed:b.stride||0,role:b.slot,eyes:b.gaze?.eyes.length||0,observing:!!b.gazeTarget,motion:b.castMotion?.last,head:b.gaze?.head?.getLocalRotation().toString(),eyesPose:b.gaze?.eyes?.map(e=>e.getLocalRotation().toString())})),player:[viewX,viewZ]};},
 handsQA(){return {role:app.graphicsDevice.canvas.dataset.firstPersonHands,parts:meshHandParts.map(m=>m.name),morphWeights:handMorphs.map(x=>x[1].getWeight(0)),named:meshHandParts.map(e=>e.findComponents('render').length)};},
 still(kind,phase,reset){
   if(reset){app.autoRender=true;return;}
   app.autoRender=false;
   if(kind!==this.stillKind){
    this.stillKind=kind;melee=null;fireAt=0;keys.delete('g');weapon='';equipped=null;poseGuard=0;
    if(kind==='guard')keys.add('g');
    if(kind==='pan'){itemRecord(viewX,viewZ,'平底鍋',0,true);use();}
    if(kind!=='guard')shot();this.stillAction=melee;
   }
   if(kind!=='guard')melee=this.stillAction;
   const n=melee?melee.at+melee.len*phase:gameNow();
   cam.setPosition(viewX,hEye,viewZ);cam.setEulerAngles(pitch,yaw,0);poseHands(n,false,false,.18);
   header.textContent='末日超市 ｜動作影格檢視・'+(kind==='pan'?'平底鍋揮動':kind==='guard'?'格擋':'空手出拳');
   app.render();
   return canvas.toDataURL('image/jpeg',.92);
 },

 select(i){outfit.selectedIndex=i;outfit.dispatchEvent(new Event('change'));},
 angle(y){manualRotate=true;preview.setEulerAngles(0,y,0);panel.style.opacity='.14';},
 frame(){return {draw:app.stats.drawCalls.total,mir:mirrorCam.enabled,fps:app.stats.frame.fps};},
 start(){start.click();},
 place(x,z,y=0,v=0){viewX=x;viewZ=z;yaw=y;pitch=v;},
 botNear(x,z){const b=bot[0];b.x=x;b.z=z;b.hp=5;b.e.enabled=true;b.cool=gameNow()+1400;b.swing=null;const other=bot[1];other.x=8;other.z=7;},
 propAt(n,x,z){itemRecord(x,z,n,0,true);},
 freezeBot(v){for(const b of bot)b.reviewFreeze=v;},
};
let replay=null,watchJointsReady=false,takeWatchControl=null;
if(isWatchPage&&window.MallWatch){
 const watchPanel=el('div');watchPanel.id='mall-watch-panel';
 watchPanel.style.cssText='position:absolute;z-index:10;bottom:max(20px,env(safe-area-inset-bottom));left:50%;transform:translateX(-50%);width:min(92vw,560px);box-sizing:border-box;color:#fff3db;background:#19221fea;border:1px solid #c3ad75;border-radius:12px;padding:12px 15px;box-shadow:0 10px 38px #000a;font:14px/1.42 system-ui;pointer-events:auto';
 watchPanel.setAttribute('role','region');watchPanel.setAttribute('aria-label','自動試玩示範');
 const badge=el('small','《末日超市》｜自動試玩'),title=el('strong','載入角色和商場中…'),detail=el('div','示範會自行開始。也可以按 F 或移動鍵，直接接手。'),actions=el('div');
 badge.style.cssText='display:block;color:#ddba79;letter-spacing:.06em';
 title.style.cssText='display:block;margin:3px 0;font-size:17px';
 detail.style.cssText='margin-bottom:6px;min-height:20px;color:#ece1cd';
 actions.style.cssText='display:flex;gap:8px;align-items:center';
 const again=el('button','重播示範'),take=el('button','換我來玩');
 for(const b of [again,take])b.style.cssText='border:1px solid #94805f;border-radius:5px;background:#384239;color:#fff3d7;padding:4px 10px;font:inherit';
 actions.append(again,take);watchPanel.append(badge,title,detail,actions);ui.append(watchPanel);
 detail.setAttribute('aria-live','polite');
 takeWatchControl=()=>{
  if(!isWatchPage)return;
  isWatchPage=false;replay=null;keys.clear();low=false;
  clearInterval(readyCheck);watchPanel.remove();
  const url=new URL(location.href);url.searchParams.delete('demo');history.replaceState(null,'',url.href);
  if(!active)start.click();
 };
 take.onclick=takeWatchControl;
 again.disabled=true;
 function beginWatch(){
  again.disabled=false;outfit.selectedIndex=0;outfit.dispatchEvent(new Event('change'));
  if(!active&&mobileMode&&!mobileNative)mobileMode=false;
  start.click();pitch=0;yaw=0;
  const spot=npcSteer.placePlayer(0,6.42);if(spot){viewX=spot.x;viewZ=spot.z;}
  npcSteer.beginFrame(viewX,viewZ);
  npcSteer.spawn(bot[0],.02,5.26);npcSteer.spawn(bot[1],1.32,4.95);
  bot[0].cool=gameNow()+1830;bot[1].cool=gameNow()+5100;
  bot[0].lootAfter=gameNow()+7800;bot[1].lootAfter=gameNow()+400;
  itemRecord(viewX-.90,viewZ-.16,'平底鍋',0,true);
  itemRecord(bot[1].x+.23,bot[1].z+.12,'球棒',0,true);
  for(const b of bot)b.e.setPosition(b.x,0,b.z);
  replay=window.MallWatch.make(step=>{
   for(const k of ['alt','a','w','g','arrowright'])keys.delete(k);
   for(const k of step.keys||[])keys.add(k);
   title.textContent=step.label;detail.textContent=step.sub;
   if(step.action==='pick'){
    use();
    if(pickupAction)detail.textContent='低頭看'+pickupAction.q.n+'，伸手拿起，再抬頭。';
    else detail.textContent='靠近道具後按 E，就會看到拾取動作。';
   }
   if(step.action==='drop')dropItem();
   if(step.action==='punch')shot();
   if(step.action==='item-swing'){
    if(weapon){shot();detail.textContent='用手上的'+weapon+'揮擊，手和道具會一起移動。';}
    else detail.textContent='先靠近道具按 E 拾取，再用 F 揮擊。';
   }
   if(step.action==='see-npc-item'){
    const target=bot[1];if(target?.e.enabled){
     const aim=MallActionTiming.viewTo(target.x-viewX,1.32-hEye,target.z-viewZ,yaw,pitch,1);yaw=aim.yaw;pitch=aim.pitch;
    }
   }
   if(step.action==='crouch')low=true;
  });
 }
 if(pageMode.get('capture')==='1'&&window.MallDemoRecorder){
  const record=el('button','錄製遊戲示範'),recStatus=el('small');
  record.style.cssText=again.style.cssText;actions.append(record,recStatus);
  MallDemoRecorder.add({app,canvas,button:record,status:recStatus,restart:beginWatch,state:()=>replay?.state(),label:()=>title.textContent});
 }
 again.onclick=beginWatch;
 const readyCheck=setInterval(()=>{
  if(!isWatchPage){clearInterval(readyCheck);return;}
  if(youthAsset?.resource&&viewHandsAssets[0]?.resource){
   clearInterval(readyCheck);watchJointsReady=true;beginWatch();
  }
 },125);
 setTimeout(()=>{
  if(isWatchPage&&!watchJointsReady){clearInterval(readyCheck);title.textContent='模型還在讀取';detail.textContent='可以稍等，或按重播示範再試。';again.disabled=false;}
 },15000);
}
this.tickMall=function(dt){
 if(gameClock.paused())return;
 const frameSeconds=dt;
 dt=Math.min(.1,Math.max(0,dt));
 if(isWatchPage&&replay?.state().done)return;
 if(replay)replay.tick(dt);
 animateMirror(gameNow());if(!active){if(preview.enabled&&!focusedFace&&!manualRotate)preview.rotate(0,dt*9,0);hands.enabled=false;itemView.enabled=false;if(!mobile.hidden)syncTouchLayout();center.style.display='none';actionHint.style.display='none';header.style.display='none';fpsBadge.hidden=true;music(dt);return}if(mobile.hidden===mobileMode)syncTouchLayout();center.style.display='block';header.style.display='block';if(!training)sec-=dt;if(sec<=0){finish();return;}const n=gameNow();
 if(playerDown&&n>=playerDown.until){
  if(playerDown.fatal){
   if(matchRole){
    online?.leaveRound('你贏了這一局');matchRole='';finish('這一局由對手獲勝。');return;
   }
   hp=5;bag=0;playerDownUsed=false;level=floors.ground();npcGraceUntil=n+3000;for(const b of bot){b.swing=null;b.cool=Math.max(b.cool,n+3000);}const p=npcSteer.placePlayer(0,6);viewX=p?.x??0;viewZ=p?.z??6;
  }
  playerDown=null;keys.clear();resetJoy();
 }
 touchCombat(n,dt);if(keys.has('arrowleft'))yaw+=dt*92;if(keys.has('arrowright'))yaw-=dt*92;if(keys.has('arrowup'))pitch=Math.min(73,pitch+dt*75);if(keys.has('arrowdown'))pitch=Math.max(-75,pitch-dt*75);const rad=yaw*Math.PI/180,F=(pickupAction||playerDown)?0:Number(keys.has('w'))-Number(keys.has('s'))+(mobileMode?joyF:0),R=(pickupAction||playerDown)?0:Number(keys.has('d'))-Number(keys.has('a'))+(mobileMode?joyR:0);const moving=Boolean(F||R),running=moving&&!low&&!isGuarding()&&(keys.has('shift')||mobileRun),pace=isGuarding()?1.15:low?1.19:running?(mobileMode?3.65:4.8):keys.has('alt')?.85:1.78,diag=1/Math.max(1,Math.hypot(F,R));
 if(pickupAction||playerDown)moveFilter.clear();
 const vx=(-Math.sin(rad)*F+Math.cos(rad)*R)*pace*diag,vz=(-Math.cos(rad)*F-Math.sin(rad)*R)*pace*diag;
 const move=mobileMode?moveFilter.update(vx,vz,dt):{x:vx*dt,z:vz*dt},dx=move.x,dz=move.z;
 if(inspectPerf){
  fpsBadge.hidden=false;const sample=actualFrames.add(frameSeconds);
  if(sample)fpsBadge.textContent='本機 '+sample.fps+' FPS｜慢幀 '+sample.slow+'%';
 }
 playerMotion=playerDown?'Crouch':foot>.06||vY>0?'Jump':isGuarding()?'Guard':melee?(melee.item?'Swing':melee.side===1?'PunchR':'PunchL'):low?(moving?'CrouchWalk':'Crouch'):running?'Run':moving?'Walk':'Idle';
 airLanding*=Math.exp(-dt*11);if(foot>0||vY>0){foot+=vY*dt;vY-=12.4*dt;if(foot<=0){airLanding=1;foot=0;vY=0;tone(74,.10,.035,'triangle',41);}}hEye+=((playerDown?.35:low?.96:1.48)-hEye)*Math.min(1,dt*(playerDown?8:11));
 npcSteer.beginFrame(level.y>.55?null:viewX,viewZ);const stepMove=walkLevel(dx,dz);viewX=stepMove.x;viewZ=stepMove.z;
 if(!playerDown&&!pickupAction&&foot<.025&&!isWatchPage){
  footstepsTravel+=Math.hypot(stepMove.dx,stepMove.dz);
  const interval=running?.92:low?.49:.66;
  if(footstepsTravel>=interval&&n-lastFootstepAt>155){
   footstepsTravel%=interval;lastFootstepAt=n;
   noise(.063,low?.031:running?.087:.059,590);tone(84,.054,low?.014:.026,'triangle',48);
  }
 }
 cam.setPosition(viewX,level.y+hEye+foot-.048*airLanding+(foot>0?0:Math.sin(n*(running?.023:.015))*Math.min(mobileMode?.007:running?.043:.026,Math.hypot(dx,dz)*.45)),viewZ);if(guardStep){const retreat=walkLevel(guardStep.x*dt,guardStep.z*dt);viewX=retreat.x;viewZ=retreat.z;guardStep.x*=Math.exp(-dt*10);guardStep.z*=Math.exp(-dt*10);if(n>=guardStep.until)guardStep=null;cam.setPosition(viewX,level.y+hEye+foot,viewZ);}
 if(matchRole)tickPeer(n,dt);
 const wobble=Math.max(0,(shakeAt-n)/125);
 const pickupAim=pickupAction?MallActionTiming.viewTo(pickupAction.from.x-viewX,pickupAction.from.y-level.y-hEye-foot,pickupAction.from.z-viewZ,yaw,pitch,MallActionTiming.pickup(n,pickupAction.at).look):{yaw,pitch};
 if(pickupAction&&mobileMode){
  const yawDelta=((pickupAim.yaw-yaw+540)%360+360)%360-180;
  pickupAim.yaw=yaw+Math.max(-23,Math.min(23,yawDelta))*.67;
  pickupAim.pitch=pitch+Math.max(-30,Math.min(21,pickupAim.pitch-pitch));
 }
 const boxingTurn=melee&&!melee.item?(liftPhases(melee,n).turn||0)*melee.side:0;
 const down=playerDown?downPose(n,playerDown.at):0;
 cam.setEulerAngles(pickupAim.pitch-5*down+Math.sin(n*.080)*wobble*(mobileMode?.25:.55)-.55*Math.abs(boxingTurn),pickupAim.yaw+(mobileMode?.35:.85)*boxingTurn,Math.sin(n*.068)*wobble*(mobileMode?.11:.70)-(mobileMode?.11:.62)*boxingTurn+(mobileMode?4:24)*down);
 for(const q of arena)if(!q.e.enabled&&!q.once&&n>q.until&&(!matchRole||q.y===0))q.e.enabled=true;
 const tune=npcSettings();
 for(const b of bot){if(matchRole)break;if(!b.sculpt)continue;if(b.push){npcSteer.displace(b,b.push.x*dt,b.push.z*dt);b.push.x*=Math.exp(-dt*8);b.push.z*=Math.exp(-dt*8);if(Math.hypot(b.push.x,b.push.z)<.07)b.push=null;}
 if(b.eliminated)continue;
 if(b.hp<=0&&!b.down)downBot(b,n);
 if(b.down){
  if(n>=b.down.until){
   if(b.down.fatal){b.eliminated=true;b.e.enabled=false;continue;}
   b.e.setLocalEulerAngles(0,b.down.yaw,0);b.down=null;b.cool=n+900;
  }else{
   const k=downPose(n,b.down.at),h=b.down.riseAt==null?1:1-smoothStep((n-b.down.riseAt)/660),v=k*h;
   setCastMotion(b.castMotion,'Crouch');
   b.e.setPosition(b.x,.23*v,b.z);b.e.setLocalEulerAngles(-72*v,b.down.yaw,13*v);
   continue;
  }
 }
 setBotDetail(b,Math.hypot(b.x-viewX,b.z-viewZ));
 if(training||n<(b.startAt||0)){setCastMotion(b.castMotion,'Idle');b.gazeTarget=false;continue;}
 if(n<b.reactUntil){
  npcCancelPickup(b);setCastMotion(b.castMotion,'Idle');
  const f=smoothStep((n-b.reactAt)/47)*(1-smoothStep((n-b.reactAt-47)/Math.max(1,b.reactUntil-b.reactAt-47)));
  b.e.setPosition(b.x,0,b.z);b.e.setLocalEulerAngles(-12*f,b.reactYaw,7*f);continue;
 }
 if(matchRole)continue;
 let tx,tz;const d=Math.hypot(b.x-viewX,b.z-viewZ);const sees=level.y<.55&&d<tune.sight&&clearSight(b.x,b.z,1.47,viewX,viewZ,(low?.89:1.48)+foot);b.gazeTarget=sees;if(sees){tx=viewX;tz=viewZ;b.lastSeen=[viewX,viewZ,n+950];}else if(b.lastSeen&&b.lastSeen[2]>n){tx=b.lastSeen[0];tz=b.lastSeen[1];}else if(b.carry>=4){tx=0;tz=0;}else{const goal=arena.filter(q=>q.y===0&&q.val&&q.e.enabled).sort((a,k)=>Math.hypot(a.x-b.x,a.z-b.z)-Math.hypot(k.x-b.x,k.z-b.z))[0];tx=goal?.x??b.homeX;tz=goal?.z??b.homeZ;}
 const ally=!b.swing&&(!sees||d>1.36)?bot.find(o=>o!==b&&floors.canAid(o,n)&&n-o.down.at>2900):null;
 if(ally){
  if(b.pickup)npcCancelPickup(b);
  tx=ally.x;tz=ally.z;
  if(Math.hypot(b.x-tx,b.z-tz)<.93&&clearContact(b,ally)){
   if(b.help?.target!==ally)b.help={target:ally,since:n};
   if(n-b.help.since>=1800){floors.revive(ally,n);b.help=null;}
  }else b.help=null;
 }else b.help=null;
 let p=ally||b.pickup?null:n>=(b.lootAfter||0)&&!b.swing&&(!sees||d>1.20)?npcPropGoal(b):null;
 if(p&&!b.pickup){
  tx=p.x;tz=p.z;
  if(Math.hypot(p.x-b.x,p.z-b.z)<.77&&clearContact(b,p)){
   p.reserved=true;b.pickup={q:p,at:n,committed:false};
  }
 }
 if(b.pickup){b.gazeTarget=false;npcAdvancePickup(b,n);}
 if(!ally&&!playerDown&&(isWatchPage||n>=npcGraceUntil)&&!bot.some(o=>o!==b&&o.swing&&n<o.swing.ends)&&!b.pickup&&!b.swing&&b.castMotion&&sees&&d<MallNpcProps.triggerRange(b.held?.n)&&n>b.cool&&Math.hypot(viewX,viewZ)>1.65&&b.navigation!=='sidestep'){
  b.swingSide=b.swingSide==='right'?'left':'right';b.swing=MallNpcProps.attack(n,b.swingSide,b.held?.n);
  b.swing.hitAt+=tune.windup;b.swing.ends+=tune.windup;
  b.cool=n+tune.rest;
 }
 const swing=MallActionTiming.frame(b.swing,n);
 const isArmedSwing=Boolean(b.swing?.prop);const hitLimit=MallNpcProps.contactRange(b.swing?.prop);
 if(b.swing&&!swing.playing)b.swing=null;
 const steering=npcSteer.moveBot(b,{x:tx,z:tz,now:n,dt,stop:ally?.77:p?.12:sees?.86:.34,speed:tune.pace,dodgeSpeed:npcPractice?.91:1.04,hold:Boolean(b.help||b.pickup||swing.playing||b.reviewFreeze),face:b.pickup?{x:b.pickup.q.x,z:b.pickup.q.z}:sees?{x:viewX,z:viewZ}:null});
 b.navigation=steering.mode;b.stride=steering.speed;
 if(steering.yaw!==null)b.e.setEulerAngles(0,steering.yaw,0);
 setCastMotion(b.castMotion,b.help?'Crouch':b.pickup?'NPCPickup':swing.playing?swing.clip:steering.walking?(steering.mode==='sidestep'?'CrouchWalk':'Walk'):'Idle');
 if(b.castMotion?.anim)b.castMotion.anim.speed=steering.walking&&!b.pickup&&!swing.playing?MallActorGaze.walkRate(steering.speed):1;
 if(swing.playing){
  const layer=b.castMotion?.anim.baseLayer;
  if(layer?.activeState===swing.clip){
   layer.activeStateCurrentTime=MallActionTiming.propClipTime(n,b.swing.started,b.swing.hitAt,b.swing.ends,isArmedSwing?.82:.72);
  }
 }
 b.e.setPosition(b.x,0,b.z);if(Math.hypot(b.x,b.z)<1.4&&b.carry){b.bank+=b.carry;b.carry=0;if(b.bank>=12){finish();return;}}else{const q=near(b.x,b.z);if(q?.val){b.carry+=q.val;q.e.enabled=false;q.until=n+22000;}}
 if(swing.due&&swing.playing&&basketball.isThrowProp(b.held?.n)){
  const heading=Math.atan2(b.x-viewX,b.z-viewZ)*180/Math.PI;
  if(sees){
   const pt=b.gripProp?.getPosition()||{x:b.x,y:1.15,z:b.z};
   launchBall(basketball.make(pt.x,Math.max(.9,Math.min(1.56,pt.y)),pt.z,heading,0,-6,0,b.held.n),'npc');
   npcReleaseProp(b,false);b.lootAfter=n+1600;
  }
 }else if(swing.due&&!playerDown&&sees&&d<=hitLimit&&foot<=.38){
 if(isArmedSwing&&b.held){b.held.remaining--;if(b.held.remaining<=0)npcReleaseProp(b,false);}
 const guarding=isGuarding(),f=cam.forward;
 if(guarding&&((b.x-viewX)*f.x+(b.z-viewZ)*f.z)>.26){
   hp=Math.max(.1,hp-(npcPractice?0:.25));guardFlashUntil=n;shakeAt=n+118;counters.blocks++;
   guardStep={x:(viewX-b.x)/(d||1)*2.45,z:(viewZ-b.z)/(d||1)*2.45,until:n+180};noise(.083,.15,1120);tone(253,.10,.069,'triangle',149);flashContact(viewX+f.x*.41,hEye-.17,viewZ+f.z*.41);
 }else{hp-=isArmedSwing?tune.held:tune.fist;playHitVoice(viewX,viewZ,outfit.selectedIndex,isArmedSwing);damageAt=n+210;noise(.12,.19,isArmedSwing?610:400);tone(119,.12,.09,'triangle',48);}
 downPlayer(n);
 }}

 updateBallFlights(n,dt);
 updatePlayerAid(n);
 updateSpatter(dt);red.style.opacity=n<damageAt?'.64':'0';music(dt);
 if(playerDown){hands.enabled=false;itemView.enabled=false;}else{
  if(!melee&&pickupQueuedUntil>n)use();
  else if(!melee&&attackBufferedUntil>n&&!isGuarding())shot();
  poseHands(n,moving,running,dt);animatePickup(n);resolveMelee(n);
 }
 const showRange=!playerDown&&!pickupAction&&!basketball.isThrowProp(weapon)&&!isRanged(weapon);
 if(showRange&&n>=closeHintAt){closeHintAt=n+90;closeHint=currentCombatHint(MELEE[weapon]?.tip);}
 if(!showRange){closeHintAt=0;closeHint='';}
 const isClose=showRange&&closeHint==='可以命中';
 const nextFeedback=n-guardFlashUntil<240?'block':n<impactAt?'hit':'';
 if(nextFeedback!==feedbackMode){
  feedbackMode=nextFeedback;center.textContent=feedbackMode==='hit'?'×':feedbackMode==='block'?'◇':'+';
  center.style.transform=feedbackMode?'translate(-50%,-50%) scale(1.3)':'translate(-50%,-50%)';
  center.style.textShadow=feedbackMode?'0 0 9px #151819, 0 0 2px #151819':'none';
 }
 center.style.color=feedbackMode==='hit'?'#ffce78':feedbackMode==='block'?'#a8e7ff':(touchAssist||isClose)?'#ffd585':'#fff6ce';
 for(let i=contactPips.length-1;i>=0;i--)if(n>contactPips[i].until){contactPips[i].q.destroy();contactPips.splice(i,1);}if(typeof dressed==='function')dressed(n);const q=pickupAction?null:pickupCandidate(),area=level.kind==='ground'?departmentAt(viewX,viewZ):{name:level.kind==='stair'?'東側樓梯':'2F 物資區'};
 const bankReady=level.kind==='ground'&&Math.hypot(viewX,viewZ)<1.65&&bag>0;
 const hint=playerDown?'':playerAid?'正在救援 '+Math.min(100,Math.round((n-playerAid.since)/17))+'%':aidCandidate(n)?(mobileMode?'點「救援」扶起角色':'E　救援倒地角色'):nextFeedback==='hit'?'命中':nextFeedback==='block'?'格擋成功':pickupAction?'正在拾取 '+pickupAction.q.n:n<pickupNoticeUntil?pickupNotice:n<attackFeedbackUntil?attackFeedback:basketball.isThrowProp(weapon)&&!pickupAction&&!melee?(mobileMode?(weapon==='籃球'?'點「投球」':'點「投擲」丟衣架'):(weapon==='籃球'?'F　投球':'F　投擲衣架')):bankReady?(mobileMode?'點「存放」交付物資':'E　存放物資'):q?(mobileMode?'點「拾取」拿起 '+q.n:'E　拾取 '+q.n):isClose&&!melee?'已進入攻擊範圍':'';
 if(actionHint.textContent!==hint)actionHint.textContent=hint;
 const hintDisplay=hint?'block':'none';if(actionHint.style.display!==hintDisplay)actionHint.style.display=hintDisplay;
 if(mobileMode){tickTutorial(dt);updateTouchHud(n,q);}const statusText=(input.value.trim()||'拾荒者')+(matchRole?' ｜連線 1v1':npcPractice?' ｜練習':' ｜標準')+(playerDown?' ｜倒地中':'')+' ｜生命 '+(Math.round(Math.max(0,hp)*10)/10)+' ｜背包 '+bag+' ｜撤離 '+score+'/12 ｜'+(weapon?'手持 1/1・'+weapon+(equipped?.remaining!=null?' '+equipped.remaining+' 次':''):'手持 0/1・空手')+(isGuarding()?(n-guardFlashUntil<370?' ｜擋下一擊':' ｜格擋中'):n<punchUntil?(weapon?' ｜揮動道具':' ｜出拳'):'')+(weapon==='槍'?'・'+ammo:weapon==='BB 彈槍'?'・'+bbAmmo:'')+' ｜'+Math.ceil(sec)+' 秒 ｜'+(foot>.06?'跳躍':low?'蹲下':running?'跑步':'步行')+(area?' ｜'+area.name:'')+(behindCover(viewX,viewZ)?' ｜遮蔽中':'')+(pickupAction?' ｜正在拾取：'+pickupAction.q.n:q?(mobileMode?' ｜可拾取：':' ｜E 拾取：')+q.n:'')+(n<impactAt?' ｜命中':'');
 if(header.textContent!==statusText)header.textContent=statusText;
};
};
AfterMall.prototype.update=function(dt){if(this.tickMall)this.tickMall(dt);};
