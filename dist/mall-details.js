/* Standalone, cosmetic-only grocery dressing. Call after buildDepartmentCover().
   It never creates/changes gameplay colliders, positions or resources. */
(function(g){
'use strict';
g.decorateAbandonedGrocery=function(api){
const {pc,app,root,mat,box,shape}=api;
if(root.findByName('青禾超市｜陳列細節'))return;
const store=new pc.Entity('青禾超市｜陳列細節'); root.addChild(store);
const blue=mat(0x566665), rail=mat(0x75796e), pale=mat(0x999685), seal=mat(0x313c38), inner=mat(0x48524e), rust=mat(0x645247), green=mat(0x596554), soot=mat(0x333b36);
const b=(n,x,y,z,w,h,d,m,parent=store)=>box(n,x,y,z,w,h,d,m,parent);
function ink(name,w,h,render){
 const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
 const t=canvas.getContext('2d');render(t,w,h);
 const tex=new pc.Texture(app.graphicsDevice,{width:w,height:h,mipmaps:true});tex.setSource(canvas);
 const m=new pc.StandardMaterial();m.diffuseMap=tex;m.gloss=.22;m.update();return m;
}
function sheet(n,m,x,y,z,w,h,ry=0,rx=90,parent=store){
 const e=shape('plane',n,[x,y,z],[w,1,h],m,parent);e.setLocalEulerAngles(rx,ry,0);return e;
}
function speck(ctx,w,h,n=140){
 let s=42234;const r=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
 for(let i=0;i<n;i++){ctx.fillStyle=r()<.5?'rgba(43,35,27,.21)':'rgba(223,212,170,.12)';ctx.fillRect(r()*w,r()*h,r()*8+1,r()*3+1);}
}
const sign=ink('貨架價牌條',512,64,(t,w,h)=>{
 t.fillStyle='#3f4840';t.fillRect(0,0,w,h);
 for(let j=0;j<12;j++){if([2,7,11].includes(j))continue;const x=5+j*42;
  t.fillStyle=j%5===0?'#a78d5e':'#c5bf9e';t.fillRect(x,13,34,43);
  t.fillStyle='#272e26';t.font='bold 12px sans-serif';t.fillText([32,45,69,59,24][j%5],x+5,35);
  for(let k=0;k<10;k++)if((j*k+k)%4!==1)t.fillRect(x+3+k*2,42,1+(k%3===0),7);
 }
 speck(t,w,h,160);
});
for(const [x,z,l] of [[-7.85,-5.2,2.8],[-6.8,-6.22,2.35],[-7.8,-7.44,2.65]]){
 for(let j=0;j<3;j++)sheet('掉色貨架價牌',sign,x,.199+j*.44,z+.321,l-.08,.038);
 for(const s of [-1,1])for(let j=0;j<3;j++)b('磨損的貨架包角',x+s*(l/2-.043),.195+j*.44,z+.317,.078,.05,.024,j%2?rail:rust);
}
const labels=[
 ['常溫食品','即食罐頭','#686e55'],
 ['飲品','冷藏已停用','#62685a'],
 ['收銀區','暫停服務','#77705b'],
];
for(let j=0;j<3;j++){
 const board=ink('舊超市牆面告示',512,128,(t,w,h)=>{
  t.fillStyle=labels[j][2];t.fillRect(0,0,w,h);t.strokeStyle='#ada485';t.lineWidth=4;t.strokeRect(6,5,w-12,h-10);
  t.fillStyle='#ded3ac';t.textAlign='center';t.font='bold 41px sans-serif';t.fillText(labels[j][0],256,56);
  t.fillStyle='#b7ac8b';t.font='22px sans-serif';t.fillText(labels[j][1],256,95);speck(t,w,h);
 });
 sheet('固定牆面部門標牌',board,-8.05+j*1.24,2.08,-7.544,1.09,.272);
}
const unitCase=new pc.Entity('停電冷藏櫃｜靠外牆');store.addChild(unitCase);unitCase.setLocalPosition(-10.79,0,-6.54);
b('停用冷藏櫃外箱',-.072,.95,0,.19,1.89,2.22,blue,unitCase);
for(const x of [-1,1]){
 const z=x*.55;
 b('冷藏櫃後壁',-.02,1.015,z,.028,1.42,1.02,inner,unitCase);
 b('冷藏櫃直框',.08,.95,z-.52,.05,1.84,.060,rail,unitCase);
 for(let j=0;j<4;j++){
  b('積灰冷櫃層板',.046,.42+j*.32,z,.106,.032,.98,rail,unitCase);
  b('冷櫃層板前緣',.097,.426+j*.32,z,.014,.041,.98,seal,unitCase);
 }
 for(let j=0;j<3;j++)b('褪色飲料紙盒',.063,.53,z-.31+j*.15,.070,.186,.112,[green,pale,rust][j],unitCase);
}
b('冷藏櫃另一邊門框',.082,.95,1.067,.047,1.84,.060,rail,unitCase);
b('冷藏櫃散熱格柵基座',.084,.15,0,.04,.19,2.11,seal,unitCase);
for(let i=0;i<12;i++)b('散熱口橫格',.109,.15,-.97+i*.176,.009,.047,.11,soot,unitCase);
b('冷櫃積灰燈罩',.08,1.78,0,.066,.135,2.14,pale,unitCase);
const decal=ink('舊超市地板指引',256,128,(t,w,h)=>{
 t.fillStyle='#747168';t.fillRect(0,0,w,h);
 t.fillStyle='#ad9a70';t.beginPath();t.moveTo(22,63);t.lineTo(98,22);t.lineTo(98,46);t.lineTo(234,46);t.lineTo(234,81);t.lineTo(98,81);t.lineTo(98,106);t.closePath();t.fill();
 speck(t,w,h,490);
});
sheet('褪色方向箭頭',decal,-5.45,.014,-3.38,.72,.36,0,0);
store.tags?.add('visual-only');app.graphicsDevice.canvas.dataset.groceryDressing='shelf-prices,wall-markers,cooler,aisle-arrow';
};
})(globalThis);
globalThis.MallSceneDetails=function(api){
 globalThis.decorateAbandonedGrocery(api);
 const {pc,app,root,box,shape,mat,solid,orb,blocked}=api;
 const g=new pc.Entity('商場導視與小型細節');root.addChild(g);
 const metal=mat(0x4b534f), dark=mat(0x303a38), trim=mat(0x827c6c), cool=mat(0x99c6c9,.7), sick=mat(0x9cba8e,.6);
 function print(name,line1,line2,h){
  const a=document.createElement('canvas');a.width=256;a.height=96;const x=a.getContext('2d');x.fillStyle=h;x.fillRect(0,0,256,96);x.strokeStyle='#baac8e';x.lineWidth=2;x.strokeRect(4,4,248,88);x.textAlign='center';x.fillStyle='#eee4c8';x.font='bold 28px sans-serif';x.fillText(line1,128,41,226);x.fillStyle='#d2b58c';x.font='15px sans-serif';x.fillText(line2,128,68,224);
  for(let i=0;i<165;i++){x.fillStyle=i%2?'#d7c9a229':'#1c291f45';x.fillRect(i*193%256,i*53%96,2+i%8,1+i%3);}
  const t=new pc.Texture(app.graphicsDevice,{width:256,height:96,mipmaps:true});t.setSource(a);const m=new pc.StandardMaterial();m.diffuseMap=t;m.gloss=.17;m.update();return m;
 }
 const exit=print('exit','出口  EXIT  →','緊急疏散指示','#304d36'),sale=print('sale','本週特價','泡麵・零食・罐頭','#783b29'),drink=print('drinks','冷藏飲料','COLD DRINKS  /  02','#3e565d'),cash=print('cash','收銀台 01','CHECKOUT  01','#544537');
 function poster(n,m,x,y,z,w,h,yaw=0){const e=shape('plane',n,[x,y,z],[w,1,h],m,g);e.setLocalEulerAngles(90,yaw,0);return e;}
 poster('入口出口指示',exit,.35,2.87,8.74,1.38,.35,180);poster('飲料櫃標示',drink,-8.71,2.55,-7.46,1.22,.45);poster('磨損紙海報',sale,-5.35,2.12,-7.45,.95,.63);
 const kx=-8.04,kz=-4.29;
 solid('收銀台側櫃',kx,.48,kz,1.02,.96,.43,dark);box('刮痕輸送帶',kx,.985,kz,1.045,.050,.448,metal,g);box('收銀機',kx-.34,1.055,kz-.13,.227,.12,.17,trim,g);poster('收銀台號碼',cash,kx,.72,kz+.224,.72,.21);
 box('冷藏櫃餘光',-10.635,1.78,-6.54,.010,.05,2.10,cool,g);
 const gl=new pc.StandardMaterial();gl.diffuse.set(.60,.80,.87);gl.opacity=.13;gl.gloss=.88;gl.blendType=pc.BLEND_NORMAL;gl.depthWrite=false;gl.update();
 box('帶冷光的冰箱玻璃',-10.626,1.074,-6.53,.009,1.30,2.12,gl,g);
 const tube=box('會閃的故障燈管',-4.55,2.72,-4.84,.94,.037,.042,sick,g);box('故障燈底座',-4.55,2.77,-4.84,1.04,.043,.15,metal,g);
 box('通風口底板',-5.78,2.71,-5.66,.54,.032,.55,dark,g);for(let i=0;i<7;i++)box('通風斜葉',-6.01+i*.076,2.695,-5.66,.016,.027,.49,trim,g);
 const scuffs=print('wear','','','#696860');const grime=shape('plane','通道磨損與污漬',[-4.30,.012,-3.41],[1.28,1,.58],scuffs,g);grime.setEulerAngles(0,-21,0);
 // Decorative abandoned cartons stay outside active walk routes.
 const bad=box('塌落的空貨盤',-9.53,.22,-7.56,.82,.055,.44,metal,g);bad.setLocalEulerAngles(0,12,14);
 for(let i=0;i<5;i++)box('空商品包裝',-9.74+i*.14,.05,-7.23+(i%2)*.16,.096,.067,.135,i%2?trim:dark,g).setLocalEulerAngles(0,i*37,0);
 app.graphicsDevice.canvas.dataset.groceryDressing+=';checkout,exit,glass,ceiling,wear';
 let old=true;return n=>{const next=n%8230>82&&(n%8230>170||n%92>24);if(old!==next){tube.enabled=next;old=next;}};
};

// Reused Meshy-derived backpack canvas. See the adjacent provenance JSON for attribution.
// The original character, gameplay, and backpack geometry are not changed.
(function(orig){
 globalThis.MallSceneDetails=function(api){
  const tick=orig(api),{app,pc,root}=api;
  const map=new pc.Asset('Meshy reuse · backpack canvas','texture',{url:'T_Mall_BackpackCanvas_MeshyReuse.png'});app.assets.add(map);
  map.once('load',()=>{
   if(!root.parent)return;
   const tex=map.resource;tex.addressU=tex.addressV=pc.ADDRESS_REPEAT;
   const mats=new Map();let count=0;
   const picks=[];const visit=e=>{if(e.name.startsWith('登山包')&&e.render)picks.push(e);for(const ch of e.children)visit(ch);};visit(root);
   for(const e of picks){
    const old=e.render.material;let m=mats.get(old);
    if(!m){m=old.clone();m.name=old.name+' · Meshy canvas';m.diffuseMap=tex;m.diffuseMapTiling=new pc.Vec2(3,3);m.gloss=.17;m.update();mats.set(old,m);}
    e.render.material=m;count++;
   }
   app.graphicsDevice.canvas.dataset.meshyCanvasDetail=String(count);
  });
  app.assets.load(map);return tick;
 };
})(globalThis.MallSceneDetails);
