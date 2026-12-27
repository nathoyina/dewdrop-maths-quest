"use strict";
// Lifetime maths points fund coins independently of XP and class scores.
const boutique=[
 {title:'Berry bow',price:3},
 {title:'Wave cap',price:5},
 {title:'Sunflower',price:4},
 {title:'Star hat',price:8},
 {title:'Heart crown',price:0},
 {title:'Apple',price:1,hearts:1},
 {title:'Rice ball',price:2,hearts:2},
 {title:'Cupcake',price:3,hearts:3}
];
const wardrobe=4;
function initWallet(){
 if(S.wallet)return;
 // Previous versions gave ten XP for each finished garden job.
 let jobs=0;
 for(let i=0;i<islands.length;i++){
  const progress=i===isle?S.progress:S.maps[i]?.progress;
  if(progress)jobs+=progress.filter((v,j)=>v>=friends[j][3]).length
 }
 S.wallet={points:max(0,S.math.xp-jobs*10),spent:0,closets:{}}
}
initWallet();
const balance=()=>floor(S.wallet.points/10)-S.wallet.spent;
const petKey=(i,j)=>i*6+j;
const equipped=(i,j)=>S.wallet.closets[petKey(i,j)]?.worn??-1;
const closet=k=>S.wallet.closets[k]??={hearts:0,worn:-1,owned:[]};
const coinIcon='<canvas data-treat="8" aria-hidden="true"></canvas>';
const priceTag=n=>'<span class="gold">'+coinIcon+n+' coin'+(n===1?'':'s')+'</span>';
const gardenPet=k=>flagsFor(floor(k/6))[k%6]===true;
let shopPet=-1,shopTab='style';
const styleY=[15,16,15,14,21,15,20,16,18,18,18,13,16,17,16,18,18,17,17,15,14,19,18,14,14,17,13,10,16,15];
function drawWear(g,k,n){
 if(n==null||n<0)return;
 g.save();g.translate(k===13?-2:k===9?-2:0,-styleY[k]);
 if(n===0||n===2)g.translate(4,1);
 drawGood(g,n);g.restore()
}
function drawGood(g,n){
 const ink='#532d46',red='#ef4469',pink='#ff99a5',lemon='#ffdd47',light='#fffcdf';
 const b=(x,y,w,h,col)=>box(g,x,y,w,h,col),o=(x,y,w,h,col)=>oval(g,x,y,w,h,col);
 if(n===0){
  for(let x of [-5,1]){
   b(x,-5,5,6,ink);b(x+1,-4,3,4,red);
   b(x+1,-4,2,1,pink);b(x+1,-1,3,1,'#c22166')
  }
  b(-2,-4,5,4,ink);b(-1,-3,3,2,lemon);b(-1,-3,1,1,light)
 }else if(n===1){
  o(0,-2,7,5,'#182f5c');o(0,-2,6,4,'#2d9de9');
  b(-6,-2,13,5,'#182f5c');b(-7,-1,13,2,'#1175ae');b(-9,0,10,3,'#182f5c');b(-8,1,8,1,'#4de9e8');
  b(-4,-5,4,2,'#81edff');b(1,-8,3,2,'#182f5c');
  b(1,-5,2,4,lemon);b(0,-4,4,2,lemon);b(1,-4,1,1,light)
 }else if(n===2){
  o(0,-3,5,2,ink);o(0,-3,2,5,ink);
  o(0,-3,4,2,lemon);o(0,-3,2,4,lemon);o(0,-3,2,2,'#ae511b');o(0,-3,1,1,'#ff9d29');b(-1,-4,1,1,light)
 }else if(n===3){
  for(let i=0;i<9;i++){
   let w=1+floor(i*.53),x=floor((9-i)*.45);
   b(x-w,i-9,w*2+1,1,'#342353');b(x-w+1,i-9,w*2-1,1,'#795be7')
  }
  b(-5,-3,11,3,'#342353');b(-4,-2,9,2,'#e64d91');o(0,0,8,2,'#342353');o(0,0,7,1,'#af95ff');
  b(3,-11,1,5,lemon);b(1,-9,5,1,lemon);b(3,-9,1,1,light);b(1,-5,1,2,light)
 }else if(n===4){
  b(-6,-5,13,6,ink);b(-5,-4,11,4,lemon);
  for(let j of [-5,0,5]){b(j-1,-7,3,3,ink);b(j,-6,1,4,lemon)}
  b(-3,-6,3,3,ink);b(1,-6,3,3,ink);b(-2,-4,5,2,red);b(-2,-5,2,1,pink);b(1,-5,2,1,red);b(-1,-2,3,1,red);b(0,-1,1,1,red)
 }else if(n===5){
  for(let x of [-2,2]){
   o(x,-4,5,6,ink);o(x,-4,4,5,'#c42d47');o(x,-5,4,4,red)
  }
  b(-2,-7,4,7,red);b(-4,-7,2,3,light);b(-1,-12,2,5,ink);o(3,-11,3,2,'#1b593f');b(2,-12,3,2,'#96df4a')
 }else if(n===6){
  for(let y=0;y<13;y++){
   let w=min(8,2+floor(y*.75),18-y);
   b(-w,y-11,2*w+1,1,'#343552');
   if(y&&y<12)b(1-w,y-11,2*w-1,1,y>=10?'#cdcce7':light)
  }
  b(-3,-4,7,6,'#203b51');b(-2,-3,3,4,'#357574');b(-1,-8,2,1,'#e3cfbb');b(2,-6,1,1,'#e3cfbb')
 }else if(n===7){
  b(-6,-5,13,7,ink);b(-5,-4,11,5,'#4ccabe');
  for(let i=-4;i<5;i+=3)b(i,-4,1,4,'#aefad8');
  o(0,-6,7,3,ink);o(0,-6,6,2,pink);o(0,-9,4,2,ink);o(0,-8,4,2,'#ffdfdd');
  o(1,-12,2,2,ink);o(1,-12,1,1,red);b(-4,-6,2,1,light);b(2,-7,1,1,red)
 }else if(n===8){
  o(0,-5,8,8,'#79382a');o(0,-5,7,7,'#ed9116');o(0,-6,6,6,lemon);o(0,-5,5,5,'#da721e');o(0,-5,4,4,'#ffb524');
  b(-1,-9,2,8,'#b4591c');b(-2,-9,2,7,light);b(-3,-8,1,2,light);b(-3,-3,5,1,light);b(-4,-11,3,1,light)
 }
}
function petImage(k,tryOn){
 return '<canvas class="portrait" data-pet="'+k+'" '+(tryOn==null?'':'data-wear="'+tryOn+'"')+'></canvas>'
}
function shopArt(root){
 root.querySelectorAll('[data-treat],[data-pet]').forEach(el=>{
  const k=el.dataset.pet;
  if(k!=null){el.width=el.height=40;portraitAt(floor(+k/6),el.getContext('2d'),+k%6,20,36,false,false,1.45,el.dataset.wear==null?undefined:+el.dataset.wear)}
  else{
   const n=+el.dataset.treat;
   el.width=el.height=20;
   const g=el.getContext('2d');g.translate(10,n===7?16:n===8?15:n===0?12:14);drawGood(g,n)
  }
 })
}
function shopHUD(){
 $('#shop').innerHTML='Pet shop '+priceTag(balance());paint($('#shop'))
}
function petShop(){
 shopPet=-1;
 let cards='';
 for(let i=0;i<5;i++){
  if(!ownedAt(i))continue;
  cards+='<h2>'+islands[i].title+'</h2><div class="pets">'+islands[i].names.map((name,j)=>{
   let k=petKey(i,j);
   return !gardenPet(k)?'':control(petImage(k)+name+'<small>♥ '+(S.wallet.closets[k]?.hearts||0)+'</small>','care'+k,'pet got')
  }).join('')+'</div>'
 }
 page('Pet shop',`<div class="subhead">${priceTag(balance())}${badge(allCount()+' pets','mint')}</div>
 <p>Every 10 maths points earn 1 coin. Your XP stays yours.</p>
 ${cards?'<p>Choose a pet to dress up or feed.</p>'+cards:'<div class="mission">'+face(0)+'<h2>Collect your first pet!</h2><p>Win a maths battle to unlock outfits and treats for your pet.</p></div>'+btn('Choose a pet to battle','journal')}
 ${control('Choose level and topic','study','secondary wide')}`)
}
function carePage(k,tab='style',note=''){
 if(!gardenPet(k))return petShop();
 shopPet=k;shopTab=tab;
 let i=floor(k/6),j=k%6,d=closet(k),n=islands[i].names[j];
 const style=tab==='style';
 let items=boutique.map((item,a)=>{
  if(style===!!item.hearts)return '';
  const has=d.owned.includes(a),on=d.worn===a,locked=a===wardrobe&&!has;
  let msg=locked?'5 hearts':on?'Take off':has?'Wear':priceTag(item.price);
  const art=style?petImage(k,a):'<canvas data-treat="'+a+'"></canvas>';
  return `<button class="good ${on?'wearing':''}" data-a="good${a}" ${locked?'disabled':''}>${art}<span>${item.title}</span>${style?'':'<small>+'+item.hearts+' ♥</small>'}<b>${msg}</b></button>`
 }).join('');
 page('Pet shop',`<div class="subhead">${control('‹ All pets','shop','soft')}${priceTag(balance())}</div>
 <div class="fitting ${note?'cheer':''}">${petImage(k)}<div><h2>${n} <span>♥ ${d.hearts}</span></h2><p>${d.hearts>=5?'Heart crown unlocked!':'Feed treats to reach 5 hearts and unlock a free heart crown.'}</p></div></div>
 ${note?'<p role="status" class="reward">'+note+'</p>':''}
 <div class="split shopTabs">${control('Outfits','style',style?'secondary':'soft')+control('Food','food',style?'soft':'secondary')}</div>
 <p class="note">${style?'Choose an outfit to preview it. Outfits belong to this pet.':'Choose a treat to feed '+n+'. Each treat is used once.'}</p>
 <div class="goods">${items}</div>
 ${isle===i&&near(j)?'<div class="split">'+control(S.follow===j?'Go home':'Walk with me','walk'+j)+control('Set home here','home'+j)+'</div>':''}
 ${control('Earn coins in a battle','journal','link wide')}`)
}
function previewGood(a){
 const k=shopPet,item=boutique[a];if(!gardenPet(k)||!item)return petShop();
 const d=closet(k),n=islands[floor(k/6)].names[k%6];
 if(d.owned.includes(a)){
  d.worn=d.worn===a?-1:a;save();updateHUD();carePage(k,'style');return
 }
 if(a===wardrobe)return;
 const need=item.price-balance();
 page(item.title,`<div class="center">
 <div class="fitting preview">${petImage(k,item.hearts?undefined:a)}${item.hearts?'<canvas data-treat="'+a+'"></canvas>':''}</div>
 <h2>${item.hearts?'Feed '+n+' for +'+item.hearts+' ♥':'An outfit for '+n}</h2>
 <p>Cost · ${item.price} ${item.price===1?"coin":"coins"} &nbsp; Balance · ${balance()} ${balance()===1?"coin":"coins"}</p>
 ${need>0?'<p>Earn '+need+' more coin'+(need===1?'':'s')+' in maths battles.</p>'+btn('Find a battle','journal'):btn((item.hearts?'Buy and feed':'Buy and wear')+' · '+item.price+' coin'+(item.price===1?'':'s'),'buy'+a)}
 ${control('Back to shop','backShelf','secondary wide')}</div>`)
}
function buyGood(a){
 const k=shopPet,item=boutique[a];
 if(!gardenPet(k)||!item||a===wardrobe||balance()<item.price)return;
 let d=closet(k);if(d.owned.includes(a))return;
 S.wallet.spent+=item.price;
 let note='';
 if(item.hearts){
  d.hearts+=item.hearts;note='Yum! +'+item.hearts+' ♥';
  if(d.hearts>=5&&!d.owned.includes(wardrobe)){d.owned.push(wardrobe);note+=' Heart crown unlocked!'}
 }else{d.owned.push(a);d.worn=a;note=item.title+' equipped!'}
 save();updateHUD();render();sound([523,659,784,1047]);
 carePage(k,item.hearts?'food':'style',note)
}
function shopAction(a){
 if(a==='shop'){petShop();return true}
 if(a==='study'){chooseLevel(-1);return true}
 if(a==='style'||a==='food'||a==='backShelf'){carePage(shopPet,a==='backShelf'?shopTab:a);return true}
 const m=/^(care|good|buy)(\d+)$/.exec(a);
 if(!m)return false;
 const j=+m[2];
 if(m[1]==='care')carePage(j);
 else if(m[1]==='good')previewGood(j);
 else buyGood(j);
 return true
}
$('#shop').onclick=petShop;
