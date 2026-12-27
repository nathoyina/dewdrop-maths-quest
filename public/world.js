"use strict";
const canvas=document.querySelector('#world'), c=canvas.getContext('2d',{alpha:false});
const {floor,ceil,abs,sin,cos,round,min,max,hypot,sqrt,pow}=Math;
const clamp=(v,a,b)=>max(a,min(b,v));
function rng(s){return ()=>((s=Math.imul(1664525,s)+1013904223>>>0)/4294967296)}
function box(g,x,y,w,h,col){g.fillStyle=col;g.fillRect(round(x),round(y),w,h)}
function oval(g,x,y,a,b,col){
 for(let i=-b;i<=b;i++){let r=round(a*sqrt(1-(i/(b+.28))**2));box(g,x-r,y+i,r*2+1,1,col)}
}
const colors=['#fffce3','#ff9990','#ffe341','#ffb3d7','#bcb2ff'];
function bloom(g,x,y,i,big=0){
 let r=big?2:1, h=big?7:4;
 box(g,x,y-h,1,h,'#48894a');box(g,x-2,y-2,2,1,'#59a23f');box(g,x+1,y-3,2,1,'#38884a');
 y-=h;let col=colors[i%5];
 if(big){
   oval(g,x,y+1,3,2,['#c9b787','#cc5652','#e08739','#d96988','#915eab'][i%5]);
   for(let [a,b] of [[0,-2],[-2,0],[2,0],[-1,2],[1,2]]) oval(g,x+a,y+b,1,1,col);
   box(g,x-1,y-1,3,3,'#ee8b36');box(g,x-1,y-1,2,2,'#ffea53');
 }else{
   box(g,x-1,y,3,3,'#729344');box(g,x-2,y-1,5,2,col);box(g,x-1,y-2,3,4,col);box(g,x,y,1,1,i===2?'#ec8039':'#ffb02e');
 }
}
const X=580,Y=410,W=X*2,H=Y*2;
let ground=document.createElement('canvas');ground.width=W;ground.height=H;
function shore(x,y){
 let a=abs((x+126)/305),b=abs((y+5)/252);
 let d=(1-pow(a**3+b**3,1/3))*265 +sin(y*.035+x*.011)*11+cos(x*.032-y*.018)*6+sin(y*.068+x*.05)*3;
 let [px,py,rad]=islands[isle].pond;let pond=hypot(x-px,(y-py)*1.38)-rad +sin(y*.09+x*.02)*5+cos(x*.084)*3;
 return min(d,pond)
}
function pier(x,y){return x>=140&&x<231&&y>=24&&y<=53}
function land(x,y){return shore(x,y)>3||pier(x,y)}
function pathDist(x,y){
 const d1=hypot(x-clamp(x,-96,157),y-(x<0?-7+5*cos(x*.046):min(40,-2+.30*x+3*sin(x*.055))));
 const d2=hypot(x+96+5*sin((y+38)*.088),y-clamp(y,-49,8));
 const d3=hypot(x+26+(14+isle*5)*sin(y*.038+isle),y-clamp(y,-208,0));
 const d4=hypot(x-41+(19+isle*4)*cos(y*.035-isle),y-clamp(y,6,193));
 const d5=hypot(x-clamp(x,-350,-90),y+15-(12+isle*6)*cos(x*.041-isle));
 return min(d1-12,d2-11,d3-9,d4-10,d5-9)+1.6*sin(x*.36+y*.12)+1.4*cos(y*.37-x*.19)
}
let ripples=[],foam=[];
function landscape(){
 const g=ground.getContext('2d'),r=rng(4353+isle*611);g.setTransform(1,0,0,1,0,0);ripples=[];foam=[];
 const im=g.createImageData(W,H),data=new Uint32Array(im.data.buffer);
 let pal={};function color(s){if(pal[s])return pal[s];let n=parseInt(s,16);return pal[s]=(0xff000000 | ((n&255)<<16) | (n&65280) | (n>>16))>>>0}
 for(let j=-Y;j<Y;j++){
 for(let i=-X;i<X;i++){
  let x=floor(i/2)*2,y=floor(j/2)*2, d=shore(x,y), q=r(), k;
  const wave=sin(y*.3+x*.05)+sin(x*.13+y*.21)+sin(y*.62-x*.05);
  const edge=d+wave*.88;
  if(edge<0){
   const dep=d+wave*2;
   k=dep< -70?'2d9fd6':dep< -36?'30b5de':dep< -19?'39c7df':dep< -9?'4ed9de':dep< -4?'74e3dc':'a7efe0';
   if(edge>-2.2)k='f6fff0';
   if(q<.003)ripples.push([i,j,r()*7,2+floor(r()*8)]);
   if(edge>-6&&q<.043)foam.push([i,j,r()*7]);
  }else if(edge<5)k=edge<2?'f5df9d':'f4cf88';
  else{
   let p=pathDist(x,y), a=edge-23+sin(x*.13)*3+sin(y*.04)*4;
   if(y>55&&y<158&&x< -75&&x> -235)a+=15;
   const l=sin(x*.065+y*.034)+cos(y*.103-x*.01)+sin(x*.12-y*.12)*.62+sin(x*.035-y*.02)+wave*.22;
   let u=min(a,p);
   k=u<0?(a<p?(l< -1?'ffdf9b':'ffe6a7'):(l>1.7?'fbd88c':l< -1.8?'f2bd76':'facd83')):u<1.6?'c9ad5c':u<3.1?'bbd95a':l<-2?'81cd60':l<-.65?'91d65c':l<1.35?'9bdb62':l<2.4?'a4e165':'afe565';
  }
  data[(j+Y)*W+i+X]=color(k)
 }}
 g.putImageData(im,0,0);g.translate(X,Y);
 for(let n=0;n<11600;n++){
   const x=floor(r()*640)-446,y=floor(r()*530)-265,d=shore(x,y),p=pathDist(x,y),q=r();
   if(d<6)continue;
   if(p<0||d<23){
    box(g,x,y,1+floor(r()*3),1,q<.45?'#eab470':'#ffecae');
    if(q<.052){oval(g,x,y,3,1,'#d99959');oval(g,x,y-1,3,1,'#ffe1a1')}
   }else if(q<.24){
    let col=q<.11?'#75c553':'#bce85a';
    box(g,x,y,2,2,col);box(g,x-1,y-1,1,2,col);box(g,x+3,y-1,1,2,col);box(g,x+4,y-2,1,1,col)
   }else{
    box(g,x,y,1+floor(r()*3),1,q<.6?'#8acf55':'#b7e963');
    if(q>.91)box(g,x+3,y-2,2,1,'#d2ef73')
   }
 }
 for(let n=0;n<360;n++){
  const x=floor(r()*640)-446,y=floor(r()*530)-265;
  if(shore(x,y)<33||pathDist(x,y)<9)continue;
  for(let j=0;j<5;j++){
   let i=x+floor(r()*16),k=y+floor(r()*10);box(g,i,k,2,1,'#75b749');box(g,i,k-1,2,1,r()<.5?'#fff5b1':'#dafa78')
  }
 }
 for(let n=0;n<40;n++){
  let x=floor(r()*640)-446,y=floor(r()*530)-265;
  if(shore(x,y)<8||shore(x,y)>20)continue;
  oval(g,x,y,3,1,'#edb575');oval(g,x,y-1,2,1,'#fff9dc');box(g,x,y-2,1,2,'#ffbc99')
 }
 // Wooden landing
 box(g,143,28,90,31,'#227e9255');
 for(let x=142;x<230;x+=8){
  let y=24+floor(r()*2);
  box(g,x,y,9,31,'#733f32');box(g,x+1,y+1,7,28,'#ae6042');box(g,x+1,y+1,6,26,'#df9258');box(g,x+1,y+1,1,26,'#ffc779');
  box(g,x+4,y+5,1,9,'#c07741');box(g,x+3,y+2,1,1,'#754332');box(g,x+3,y+23,1,1,'#754332')
 }
 for(let x of [151,184,221])for(let y of [24,53]){
  box(g,x-3,y-8,7,12,'#613937');box(g,x-2,y-7,5,10,'#ab6338');oval(g,x,y-8,3,2,'#74382d');oval(g,x,y-8,2,1,'#ffd082');box(g,x,y-8,1,1,'#c48046')
 }
 g.setTransform(1,0,0,1,0,0);tintTerrain(g)
}
function backdrop(g,ox,oy,w,h,t){
 g.fillStyle='#'+terrain[isle][0];g.fillRect(0,0,w,h);g.drawImage(ground,-ox-X,-oy-Y);
 for(let [x,y,s,k] of ripples){
  if(x<ox-15||x>ox+w+12||y<oy||y>oy+h)continue;
  const a=sin(t*1.65+s*7),u=x-ox+round(sin(t+s)*3),v=y-oy;
  if(a>-.2){box(g,u,v,round(k*(a+.4)),1,a>.76?'#c0fff1':'#85eae9');box(g,u-2,v+1,3,1,'#73dcdf')}
  if(a>.977&&s<1.5){box(g,u,v-2,1,5,'#fff');box(g,u-2,v,5,1,'#fff')}
 }
 for(let [x,y,s] of foam)if(!pier(x,y)&&sin(t*2+s)>.1)box(g,x-ox-1,y-oy,3,1,'#fffceb')
}
function stone(g,x,y,i){
 const r=i%2?6:8;
 oval(g,x,y-4,r,5,'#545168');oval(g,x,y-5,r-1,5,'#686e81');oval(g,x-1,y-6,r-2,4,'#9699aa');
 oval(g,x-2,y-8,r-3,2,'#c7c7c7');box(g,x-r+2,y-6,2,2,'#b0b4be');box(g,x+1,y-9,2,1,'#efe8d5');
 box(g,x+2,y-4,3,1,'#797c8c');box(g,x+4,y-6,1,1,'#676676');
 oval(g,x+r-1,y-1,3,2,'#5d5c71');oval(g,x+r-2,y-2,2,1,'#b2b1b6')
}
function bush(g,x,y,i,fruit){
 let r=rng(i+31);
 for(let q of [0,1,2]){
  for(let [a,b,z] of [[-6,4,5],[1,6,8],[7,4,5]]){
   oval(g,x+a,y-b-q,z-q,z-1-q,['#266556','#36854a','#61ad3d'][q])
  }
 }
 for(let j=0;j<50;j++){
  let u=floor(r()*20)-10,v=floor(r()*max(4,11-abs(u)*.63));
  let col=v>6?'#a6dc41':v>3?'#7ec637':'#459b40';
  box(g,x+u,y-2-v,2,2,col);box(g,x+u+2,y-3-v,1,1,col)
 }
 if(fruit)for(let [a,b] of [[-7,-7],[1,-11],[6,-5],[-1,-5]]){
  oval(g,x+a,y+b,2,2,'#923c39');oval(g,x+a,y+b-1,1,1,'#ff5346');box(g,x+a-1,y+b-2,1,1,'#fff282')
 }
}
function fence(g,x,y){
 for(let b of [4,10]){
  box(g,x-11,y-b,23,5,'#82432e');box(g,x-11,y-b,23,3,'#d88846');box(g,x-11,y-b,23,1,'#ffce71')
 }
 for(let a of [-10,10]){
  box(g,x+a-2,y-13,6,15,'#713f2d');box(g,x+a-1,y-14,4,15,'#c87a41');box(g,x+a-1,y-12,2,12,'#eda45c');box(g,x+a-2,y-13,6,2,'#ffcf7e');box(g,x+a,y-8,1,1,'#723a34')
 }
}
function item(g,o,x,y){
 let {k,i}=o;
 switch(k){
 case 'house':if(isle)drawLandmark(g,isle,x,y);else scenery(g,k,x,y,i);break;
 case 'bush':case 'berry':bush(g,x,y,i,k==='berry');break;
 case 'rock':stone(g,x,y,i);break;
 case 'fence':fence(g,x,y);break;
 case 'wild':case 'flower':
  for(let [a,b,z] of [[-5,-1,1],[4,0,1],[0,2,1]]){
   oval(g,x+a,y+b-1,3,2,'#66a73a');box(g,x+a-2,y+b-3,2,2,'#98d731');bloom(g,x+a,y+b-(a===0?1:0),i,z)
  }break;
 case 'seed':case 'soil':
  oval(g,x,y,10,6,'#95513a');oval(g,x,y-1,10,5,'#c47b43');
  for(let a=-6;a<=6;a+=4){box(g,x+a,y-3,2,6,'#ae6038');box(g,x+a+2,y-4,1,5,'#da914c')}
  if(k==='seed'){box(g,x,y-6,1,7,'#335433');oval(g,x-2,y-6,2,1,'#478632');oval(g,x+2,y-7,2,1,'#4b9b3c');box(g,x+1,y-8,3,1,'#c2f147');box(g,x-3,y-7,2,1,'#a7ec4f')}break;
 case 'stump':
  oval(g,x,y-2,8,3,'#6f4134');box(g,x-6,y-7,13,6,'#95552f');box(g,x-4,y-6,2,5,'#c77c44');
  oval(g,x,y-7,7,3,'#703a29');oval(g,x,y-7,6,2,'#f7bc6d');oval(g,x,y-7,3,1,'#bf7045');box(g,x-1,y-7,3,1,'#ffca70');break;
 case 'bench':
  for(let a of [-9,8])box(g,x+a,y-14,3,15,'#6c402c');
  for(let a of [-14,-10,-6,-4]){box(g,x-12,y+a,25,4,'#7b4130');box(g,x-11,y+a,23,2,'#ec9d57');box(g,x-11,y+a,23,1,'#ffd985')}break;
 case 'lamp':
  box(g,x-3,y-3,7,4,'#705244');box(g,x-1,y-21,3,21,'#553c34');box(g,x-1,y-17,1,15,'#c38047');
  box(g,x-5,y-25,11,12,'#66382f');box(g,x-4,y-23,9,8,'#ffbf44');box(g,x-3,y-22,7,6,'#fff6a8');
  box(g,x-6,y-25,13,2,'#613044');box(g,x-4,y-27,9,2,'#aa4042');box(g,x-2,y-29,5,2,'#e46939');
  box(g,x,y-30,1,7,'#513947');box(g,x-2,y-20,2,3,'#fff');break;
 case 'nest':
  oval(g,x,y-3,11,5,'#934932');oval(g,x,y-4,10,4,'#f9af47');oval(g,x,y-5,8,3,'#aa5434');
  for(let a of [-4,1,5]){oval(g,x+a,y-8+(a===1?2:0),3,4,'#58868f');oval(g,x+a,y-9+(a===1?2:0),2,3,'#a2ffff');box(g,x+a-1,y-10,1,1,'#fff')}
  box(g,x-7,y-3,14,2,'#ffe37e');break;
 default:scenery(g,k,x,y,i);
 }
}
