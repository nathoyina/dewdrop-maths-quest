"use strict";
let isle=0;
const islands=[
 {title:'Dewdrop Island',landmark:'Island cottage',colour:'#bced92',pond:[-163,108,55],
  names:['Pip','Dew','Ember','Lumi','Button','Kite'],
  species:['Leaf bunny','Axolotl','Sun fox','Moon moth','Mushroom bear','Sky dragon'],
  homes:[[32,18],[125,64],[-83,17],[-222,-73],[-219,83],[26,170]]},
 {title:'Coral Cove',landmark:'Seashell lighthouse',colour:'#8be9ea',pond:[-285,-68,72],
  names:['Shelly','Pebble','Sunny','Ripple','Inky','Glide'],
  species:['Hermit crab','Sea turtle','Duckling','Seahorse','Octopus','Manta ray'],
  homes:[[29,-3],[-224,51],[-57,86],[124,55],[-141,-148],[-20,-183]]},
 {title:'Honeywood',landmark:'Honeywood mill',colour:'#ffce76',pond:[-289,114,58],
  names:['Bumble','Acorn','Clover','Marmalade','Prism','Berry'],
  species:['Honeybee','Red squirrel','Daisy frog','Ginger kitten','Peacock','Strawberry cow'],
  homes:[[-24,14],[109,-19],[-193,108],[41,-150],[-260,-30],[-34,167]]},
 {title:'Frostpeak',landmark:'Snowdrop chalet',colour:'#c5e5ff',pond:[-258,-135,50],
  names:['Waddle','Floe','Maple','Flurry','Polar','Tusk'],
  species:['Penguin','Seal pup','Reindeer','Snowy owl','Polar bear','Narwhal'],
  homes:[[23,26],[105,65],[-148,-65],[-81,118],[-295,33],[22,-156]]},
 {title:'Starfall',landmark:'Starfall observatory',colour:'#e5c8ff',pond:[-216,116,70],
  names:['Echo','Bamboo','Glimmer','Spiral','Cosmo','Nova'],
  species:['Little bat','Panda cub','Firefly','Moon snail','Blue wolf','Winged unicorn'],
  homes:[[-28,-4],[-104,42],[106,-54],[-297,44],[-189,-120],[23,178]]}
];
const meetRange=38;
const near=id=>Number.isInteger(id)&&!!pals[id]&&dist(hero,pals[id])<=meetRange;
const residents=()=>pals.filter(p=>near(p.id));
const flagsFor=i=>i===isle?S.math.pets:S.maps[i]?.pets||[];
const ownedAt=i=>flagsFor(i).filter(Boolean).length;
const allCount=()=>islands.reduce((n,_,i)=>n+ownedAt(i),0);
const crownCount=()=>islands.reduce((n,_,i)=>n+(i===isle?S.math.crowns:S.maps[i]?.crowns||[]).filter(Boolean).length,0);
function unlocked(i){
 if(!Number.isInteger(i)||i<0||i>=islands.length)return false;
 for(let j=0;j<i;j++)if(ownedAt(j)!==6)return false;
 return true
}
function placeResidents(){
 return islands[isle].homes.map(([x,y],id)=>{
  const home=S.homes[id]||{x,y};
  const point=S.follow===id?{x:hero.x+17,y:hero.y+4}:home;
  return {x:point.x,y:point.y,id,home,flip:false,walk:false,wait:4+id,goal:null}
 })
}
function portraitAt(i,g,id,x,y,flip,walk,time,wear=equipped(i,id)){
 if(!i)drawPal(g,id,x,y,flip,walk,time,wear);
 else if(i<=2)drawSunPet(g,id+(i-1)*6,x,y,flip,walk,time,wear);
 else drawMoonPet(g,id+(i-3)*6,x,y,flip,walk,time,wear)
}
function travel(i){
 if(playing()||!unlocked(i))return;
 if(i===isle){closePanel();return}
 S.maps[isle]={hero,objects,progress:S.progress,homes:S.homes,follow:S.follow,pets:M.pets,crowns:M.crowns};
 isle=i;S.island=i;
 const local=S.maps[i]||fresh();
 S.maps[i]=null;
 hero=S.hero=local.hero;objects=S.objects=local.objects;
 S.homes=local.homes||{};S.progress=local.progress;S.follow=local.follow;
 M.pets=local.pets||Array(6).fill(false);M.crowns=local.crowns||Array(6).fill(false);
 pals=placeResidents();S.tracked=-1;activePet=-1;chooseFor=-1;classTicket='';match=null;leaving=false;
 stop();resetPad();fx=[];mouse=null;selected=0;build=null;mark();
 landscape();updateHUD();closePanel();render();sound([392,523,659,784],.11);
 say('Welcome to '+islands[i].title+'!',2300)
}
const foliage=[
 null,
 ['125760','10685f','16896f','26ad74','5ad574','9bea63','e8f78c'],
 ['6b3734','9c482a','c76126','e98225','ffa929','ffda52','fff09a'],
 ['234564','316384','508db5','79bdde','abe4f9','e9faff','ffffff'],
 ['372657','52347d','7748a8','a65bca','cd78e3','f1a5eb','ffd5f1']
];
const firs=[null,['135050','106b5e','208b68','34b873','77d961','b2f983'],['634436','925233','bc7132','df9229','f7be39','ffe275'],['274b61','2a6b84','398fad','80c6dd','c0f1fa','ffffff'],['203459','31467c','4a60a7','708ae2','94b1ee','c6f4ff']];
const terrain=[
 '2d9fd6 30b5de 39c7df 4ed9de 74e3dc a7efe0 f6fff0 f5df9d f4cf88 ffdf9b ffe6a7 fbd88c f2bd76 facd83 c9ad5c bbd95a 81cd60 91d65c 9bdb62 a4e165 afe565 75c553 bce85a 8acf55 b7e963 d2ef73 75b749 dafa78 eab470 ffecae d99959 ffe1a1',
 '247cc7 1999d0 21b8ce 3ad2d1 57ebdb 91f3da f6fff0 fcd397 f9bd82 ffda91 ffebad ffe89f f7bc7a ffd38c bdab58 94d77a 51be81 64ce8c 73d895 86e196 92e89b 46ba7e 9ee978 5ccb83 8ee483 bcffac 50b087 bdffaa e6ae6a fff1bc db9761 ffe8aa',
 '4484b3 439ebb 49b6b8 6dcebd 98ddc3 cbeeca fdf9d9 f0c978 e5a65f f5cb7f ffdd92 ffde96 ebaa62 f8c879 c88c4e d7bb58 c3b441 cdbe4b d8c854 e2d45b f2df6b b5973f f4eb70 c9af40 e6da60 fff490 ad8531 fff098 d4934a ffe09b c2813d ffe7ad',
 '3575b1 418dc1 5faad6 87c4e0 acdfed cff6ff ffffff e9f5ff bbd8ec c7e3f8 e3f4ff c3dded 94bed5 abcfe1 80b1cf a6cde4 c3e1f5 cfeafb dbf3ff e3f7ff f1fcff 9fcfe2 ffffff c4e3f7 f2ffff ffffff 8ec3d9 ffffff 8bbbd8 e4f8ff 80adcb d8eefa',
 '293868 384884 4260a0 486fbe 72acd9 89cce9 d0ffff ce99c4 be82b0 d9add7 f7c2ea e0afd1 bd89ba d29ac6 8e659d 7762a5 594c98 61559e 6b5fab 756bb2 8177c2 534892 9983ce 66539d 9184c7 d4c6ff 453784 d0ecff b578ae f3c0df 975686 f8c8e6'
].map(s=>s.split(' '));
function tintTerrain(g){
 if(!isle)return;
 const pack=h=>{let n=parseInt(h,16);return (0xff000000 | ((n&255)<<16) | (n&65280) | (n>>16))>>>0};
 const colors=new Map(terrain[0].map((old,i)=>[pack(old),pack(terrain[isle][i])]));
 const image=g.getImageData(0,0,W,H),buf=new Uint32Array(image.data.buffer);
 for(let j=0;j<buf.length;j++)buf[j]=colors.get(buf[j])??buf[j];
 g.putImageData(image,0,0)
}
function weather(){
 if(!isle)return;
 const total=[0,16,27,75,58][isle];
 for(let j=0;j<total;j++){
  let speed=isle===3?14:isle===4?-4:6;
  let x=round(((j*173+8*sin(t+j)+w*10-ox+t*3)%w+w)%w);
  let y=round(((j*89+t*speed-oy+5*cos(j+t*.6))%h+h)%h);
  let f=sin(j*3+t*2);
  if(isle===4){
   if(f>.08){oval(c,x,y,2,2,'#ffe76b33');box(c,x,y,1,1,'#fff7a9')}
   if(f>.94){box(c,x-1,y,3,1,'#fffab9');box(c,x,y-2,1,5,'#fffacb')}
  }else if(isle===3)box(c,x,y,1+j%2,1+j%2,'#ffffffd9');
  else if(f>-.4){box(c,x,y,2,1,isle===1?'#fff5d8':'#fc7746');box(c,x+1,y-1,2,1,isle===1?'#ffb2b1':'#fde367')}
 }
}

// Routes use short steps. A cost-to-go estimate keeps distant walks responsive.
function petPath(pet){
 const start={x:round(hero.x),y:round(hero.y),cost:0},queue=[start],best=new Map(),seen=new Set();
 const treesHere=objects.filter(o=>tall(o.k));
 const free=(x,y)=>land(x,y)&&!(abs(x+96)<34&&y< -43&&y> -89)&&!treesHere.some(o=>abs(o.x-x)<7&&abs(o.y-y)<5);
 while(queue.length&&seen.size<26000){
  let index=0;
  for(let j=1;j<queue.length;j++)if(queue[j].priority<queue[index].priority)index=j;
  let node=queue[index];queue[index]=queue[queue.length-1];queue.pop();
  const key=node.x*2048+node.y;
  if(seen.has(key))continue;
  seen.add(key);
  if(dist(node,pet)<=26){
   let path=[];for(let n=node;n.prev;n=n.prev)path.push(n);
   return path.reverse()
  }
  for(let [a,b] of [[0,5],[5,0],[0,-5],[-5,0],[5,5],[-5,5],[5,-5],[-5,-5]]){
   let x=node.x+a,y=node.y+b,k=x*2048+y,cost=node.cost+hypot(a,b);
   if(seen.has(k)||best.get(k)<=cost||!free(x,y)||!free(node.x+a/2,node.y+b/2))continue;
   best.set(k,cost);queue.push({x,y,prev:node,cost,priority:cost+hypot(pet.x-x,pet.y-y)*1.2})
  }
 }
 return []
}
function walkTo(id,code=''){
 if(!pals[id]||playing())return;
 if(near(id))return code?lobby(code,id):palDialog(id);
 closePanel();stop();S.tracked=id;selected=0;build=null;mark();
 let m=pals[id];m.goal=null;m.wait=2;
 route=petPath(m);
 if(route.length)pending={pet:id,code};
 else say('The path is blocked. Try walking closer.');
 updatePrompt(true)
}
function bearing(m){
 const dx=m.x-hero.x,dy=m.y-hero.y;
 return ['East','South-east','South','South-west','West','North-west','North','North-east'][(round(Math.atan2(dy,dx)*4/Math.PI)+8)%8]
}
let promptKey='';
function updatePrompt(force=false){
 let id=S.tracked,heading=pending?.pet!=null;
 const around=residents();
 const key=[isle,id,heading,around.map(m=>m.id).join(''),id>-1?bearing(pals[id]):'',count()].join('|');
 if(!force&&key===promptKey)return;
 promptKey=key;
 let str,action,who;
 if(heading){who=pending.pet;str='Stop walk';action='cancel'}
 else if(id>=0&&!near(id)&&!around.length){who=id;str=nameOf(id)+' · '+bearing(pals[id]);action='guide'}
 else if(around.length>1){str='Nearby pets';action='near'}
 else if(around.length){
   who=around[0].id;str='Meet '+nameOf(who);action='meet'
 }else{str='Find a pet';action='pets'}
 const el=$('#talk');
 el.innerHTML=(who==null?ico('book'):face(who))+str;paint(el);
 el.onclick=()=>{
  if(action==='cancel'){stop();S.tracked=-1;updatePrompt(true)}
  else if(action==='near')nearbyMenu();
  else if(action==='meet'||action==='guide')palDialog(who);
  else journal()
 }
}
function nearbyMenu(){
 const list=residents();
 if(list.length<2)return list.length?palDialog(list[0].id):journal();
 page('Nearby pets','<p>Who would you like to meet?</p>'+list.map(m=>row(face(m.id),nameOf(m.id),islands[isle].species[m.id],done(m.id)?'Collected':'Wild','pal'+m.id)).join('')+control('All pets','journal','link wide'))
}
function drawBeacon(){
 const m=pals[S.tracked];if(!m||near(m.id))return;
 let x=m.x-ox,y=m.y-oy-33;
 if(x>=12&&x<=w-12&&y>=15&&y<=h-15)return;
 let angle=Math.atan2(m.y-hero.y,m.x-hero.x);
 let cx=round(w/2+cos(angle)*min(57,w*.29)),cy=round(h/2+sin(angle)*min(48,h*.22));
 c.save();c.translate(cx,cy);c.rotate(angle);
 for(let i=0;i<2;i++)for(let j=0;j<7-i;j++)box(c,j-3, -6+j+i,1,13-2*j-2*i,i?'#ffe266':'#5b332c');
 c.restore()
}
function medalCard(i=isle){
 return M.medals[i]??={won:0,stamps:[]}
}
function recordStamp(r){
 const card=medalCard();
 if(card.stamps.includes(r.id))return;
 card.stamps.push(r.id);r.stamp=true;
 if(card.stamps.length===6){card.won++;card.stamps=[];r.medal=true}
}
function medalSummary(){
 let card=medalCard();
 return `<div class="mission"><h2>★ ${islands[isle].title} · Medal ${card.won+1}</h2>
 <p>Win once against each pet here, in any order. Each win against a different pet earns a stamp.</p>
 <div class="stampRow" aria-label="${card.stamps.length} of 6 stamps">${pals.map(m=>'<span class="'+(card.stamps.includes(m.id)?'stamped':'')+'">'+face(m.id)+'</span>').join('')}</div>
 ${badge(card.stamps.length+' / 6 stamps')+badge(card.won+' medals','mint')}</div>`
}
function petTile(id,mode='pal'){
 let m=pals[id],text=near(id)?'Nearby':bearing(m);
 const medal=M.crowns[id]?'<span class="crown" aria-label="Perfect round">♛</span>':'';
 return control(medal+face(id)+nameOf(id)+'<small>'+text+'</small><small>'+(allCount()===30?(medalCard().stamps.includes(id)?'★ Stamped':'Win a stamp'):done(id)?(S.follow===id?'Following':'Collected'):'Goal '+aims[id]+'/5')+'</small>',mode+id,'pet '+(done(id)?'got':''))
}
function atlas(){
 page('Island map',`<div class="subhead">${badge(allCount()+' / 30 pets','mint')}${badge(crownCount()+' / 30 crowns')}</div>
 <p>${allCount()===30?'Win a rematch with each pet on an island to earn a medal. Play again for more medals. A perfect score earns a crown.':'Collect all six pets on an island to open the next one. You can return to any island you have unlocked.'}</p>
 <div class="mapList">${islands.map((info,i)=>{
  const open=unlocked(i),here=i===isle;
  const status=here?'Here':open?'Sail':'Locked';
  const line=open?ownedAt(i)+'/6 pets · '+(i===isle?M.crowns:S.maps[i]?.crowns||[]).filter(Boolean).length+' crowns':'Collect all 6 on '+islands[i-1].title;
  return `<button class="port ${here?'current':''}" style="--sea:${info.colour}" data-a="sail${i}" ${open?'':'disabled'}><canvas data-land="${i}"></canvas><span>${info.title}<small>${line}${allCount()===30?'<br>★ '+medalCard(i).won+' medals · '+medalCard(i).stamps.length+'/6 stamps':''}</small></span><b>${status}</b></button>`
 }).join('')}</div>
 <div class="split">${control('Pet journal','journal')+control('How to play','help')}</div>`);
 $('#content').querySelectorAll('[data-land]').forEach(el=>{
  let i=+el.dataset.land;el.width=96;el.height=84;let g=el.getContext('2d');
  oval(g,48,75,46,8,'#e1a764');oval(g,48,73,44,7,islands[i].colour);
  if(i)drawLandmark(g,i,48,75);else scenery(g,'house',48,76,10)
 })
}
function findPet(id){
 const m=pals[id],info=islands[isle];
 if(!m)return journal();
 if(near(id))return palDialog(id);
 page('Find '+nameOf(id),`<div class="center">${face(id)}
 <h2>${nameOf(id)} · ${info.species[id]}</h2>
 <p>${bearing(m)} of you on ${info.title}. Walk closer to start a maths battle.</p>
 <div class="tags">${badge(done(id)?'Collected':'Goal '+aims[id]+'/5','mint')}${badge('5 questions')}</div></div>
 ${btn('Walk to '+nameOf(id),'seek'+id)}
 ${control(S.tracked===id?'Stop tracking':'Show direction','pin'+id,'secondary wide')}
 ${control('Choose another pet','journal','link wide')}`)
}
function encounterAction(a){
 if(a==='map'){atlas();return true}
 if(a==='nearby'){nearbyMenu();return true}
 const command=/^(sail|seek|pin|challenge|hostpet|opponent)([0-5])$/.exec(a);
 if(!command)return false;
 const id=+command[2];
 switch(command[1]){
  case 'sail':travel(id);break;
  case 'seek':walkTo(id);break;
  case 'pin':S.tracked=S.tracked===id?-1:id;closePanel();updatePrompt(true);break;
  case 'challenge':
   if(!near(id)){findPet(id);break}
   activePet=chooseFor=id;
   if(M.topic===null)chooseLevel(id,false,true);else beginRound();
   break;
  case 'hostpet':activePet=chooseFor=id;classPage();break;
  case 'opponent':lobby(classTicket,id);break
 }
 return true
}
