"use strict";
const $=s=>document.querySelector(s),dist=(a,b)=>hypot(a.x-b.x,a.y-b.y);
let slot=0;
try{slot=Number(localStorage.getItem('dew.math.slot'))||0}catch{}
const storageKey='dew.maths.v1.'+slot,tools=['hand','seeds','water','axe','pick','spade','hammer'],
labels=['Hand','Flower seeds','Watering can','Axe','Pickaxe','Shovel','Build'],
hints=['Tap the ground to walk or pick a pet to battle','Tap open ground to plant','Tap sprouts to grow flowers','Tap a tree for wood','Tap a boulder for stone','Dig soil or pick up a decoration','Choose something to build'];
const recipes=[
 ['bench','Garden bench',4,1,'A sunny place to rest.'],
 ['fence','Oak fence',2,0,'Frame a little garden.'],
 ['lamp','Firefly lamp',2,3,'Glows softly after sunset.'],
 ['nest','Sky nest',5,4,'A warm home for tiny eggs.']
];
const friends=[
 ['Pip','Grow flowers','flower',3],
 ['Dew','Place a bench','bench',1],
 ['Ember','Pick berries','berry',3],
 ['Lumi','Light a lamp','lamp',1],
 ['Button','Build fences','fence',3],
 ['Kite','Build a nest','nest',1]
];
const trees=['tree','apple','pine'],tall=k=>trees.includes(k);
function fresh(){
 const objects=[],r=rng(817+isle*387);
 function put(k,x,y,i=floor(r()*600)){objects.push({k,x,y,i})}
 put('house',-96,-46);put('sign',69,-6);
 for(let [k,coords] of Object.entries({
 tree:[[-174,-52],[-147,-14],[-52,-70],[20,-86],[103,-70],[126,-46],[-205,33],[-83,102],[-49,126],[90,114],[119,146]],
 apple:[[-138,55],[72,-57],[55,85],[-221,-13],[-16,-125],[-77,155]],
 pine:[[-204,-39],[-193,-70],[-128,-93],[-2,-106],[52,-103],[138,-74],[-119,94],[-19,132],[117,123]],
 berry:[[-42,-32],[104,0],[-71,57],[-183,0],[3,77],[124,-34],[-115,-109]],
 bush:[[-129,-30],[-188,-15],[42,-76],[88,-47],[75,91],[-63,91],[140,107],[-32,105],[-208,51]],
 rock:[[45,-30],[119,9],[-102,51],[-114,62],[-172,-8],[-15,80],[108,85],[116,92],[-50,-94]],
 wild:[[-44,23],[-55,34],[-68,-27],[-139,-20],[20,-51],[86,-26],[115,-11],[-103,74],[-58,83],[73,68],[88,72],[9,100],[-9,-79],[-14,57],[140,-49],[36,-79],[-157,33],[-153,67],[5,-52]]
 }))coords.forEach(([x,y],n)=>put(k,x,y,k==='wild'?[0,1,2,0,0,1,2,3,0,2,0,1,4,0,1,2,0,3,2][n]:floor(r()*400)));
 for(let x of [-165,-145,-68,-48])put('fence',x,-22);
 for(let x of [12,32,52])put('fence',x,-62);
 for(let x of [-114,-94,-74])put('fence',x,38);
 for(let n=0;n<1200;n++){
   let x=floor(r()*576)-425,y=floor(r()*470)-238;
   if(x> -227&&y> -122&&y<128||shore(x,y)<28||pathDist(x,y)<6)continue;
   let k=['tree','pine','apple','rock','berry','wild','bush','wild'][floor(r()*8)];
   if(objects.some(o=>hypot(o.x-x,(o.y-y)*1.18)<(tall(k)?30:15)))continue;
   put(k,x,y,k==='wild'?floor(r()*5):floor(r()*400))
 }
 if(isle){
  for(let j=objects.length-1;j>1;j--){
   const o=objects[j];
   if(tall(o.k))o.k=trees[(trees.indexOf(o.k)+isle+floor(r()*3))%3];
   if(shore(o.x,o.y)<11||islands[isle].homes.some(([x,y])=>abs(o.x-x)<(tall(o.k)?24:15)&&o.y>y-12&&o.y<y+(tall(o.k)?50:16)))objects.splice(j,1)
  }
 }
 return {math:{level:1,topic:null,pets:[false,false,false,false,false,false],xp:0,stats:{},best:0,rounds:0},objects,hero:{x:0,y:8,dir:'down'},inv:{wood:0,rock:0,berry:0},progress:[0,0,0,0,0,0],tracked:-1,time:0,sound:true,zoom:1,follow:-1,started:false}
}
let S;try{S=JSON.parse(localStorage.getItem(storageKey))}catch{}
if(!S||!S.objects)S=fresh();
let saveOK=true;
function save(){try{localStorage.setItem(storageKey,JSON.stringify(S))}catch{saveOK=false}}
S.maps??={};S.homes??={};
isle=S.island??0;if(S.island==null)S.tracked=-1;S.island=isle;
let hero=S.hero,objects=S.objects,pals=placeResidents();
landscape();
let selected=0,build=null,fx=[],paused=false,keys={},route=[],pending=null,mouse=null,t=0,walking=false,actTime=-10,auto,ox=0,oy=0,w,h,notice,device,actionPoint;
const sprites=new WeakMap(),done=id=>S.math.pets[id],count=()=>friends.filter((_,id)=>done(id)).length;
const ico=name=>'<canvas data-icon="'+name+'"></canvas>', face=id=>'<canvas class="portrait" data-id="'+id+'"></canvas>';
function paint(root=document){
 root.querySelectorAll('[data-icon],[data-id],[data-prop]').forEach(el=>{
 el.width=el.height=el.hasAttribute('data-id')?40:el.hasAttribute('data-prop')?32:24;
 let g=el.getContext('2d');
 if(el.dataset.id)portraitAt(isle,g,+el.dataset.id,20,36,false,false,1.45);
 else if(el.dataset.prop)item(g,{k:el.dataset.prop,i:0},16,30);
 else icon(g,el.dataset.icon)
 });shopArt(root)
}
function say(msg,ms=2900){
 clearTimeout(notice);$('#message').textContent=msg;
 notice=setTimeout(()=>$('#message').textContent='',ms)
}
function sound(notes=[620],d=.07){
 if(!S.sound)return;
 try{
 device??=new AudioContext();if(device.state==='suspended')device.resume();
 notes.forEach((f,j)=>{
  let a=device.createOscillator(),b=device.createGain(),s=device.currentTime+j*d;
  a.type='sine';a.frequency.value=f;b.gain.setValueAtTime(.0001,s);b.gain.exponentialRampToValueAtTime(.085,s+.01);b.gain.exponentialRampToValueAtTime(.0001,s+.26);
  a.connect(b);b.connect(device.destination);a.start(s);a.stop(s+.27)
 })
 }catch{}
}
function mark(){
 const b=$('#putAway');
 b.hidden=selected===0;
 if(selected){b.innerHTML=ico(tools[selected])+'Put away '+labels[selected].toLowerCase()+' ×';paint(b)}
}
$('#putAway').onclick=()=>{select(0,false);say('')};
function stop(){route=[];pending=null;walking=false}
function select(j,loud=true){
 stop();sound([410+j*29]);selected=j;build=null;mark();
 if(j===6){craft();return}
 if(loud)say(labels[j]+' · '+hints[j])
}
function goal(){updateHUD()}
function progress(k){
 const n=friends.findIndex(a=>a[2]===k);
 if(n<0||S.progress[n]>=friends[n][3])return;
 S.progress[n]++;
 if(S.progress[n]===friends[n][3]){
   S.math.xp+=10; sound([523,659,784,988]);
   say(nameOf(n)+' loves it! +10 XP');goal()
 }
}
const day=()=>floor(S.time/600)+1;
function clock(){
 let m=(480+floor(S.time*2.4))%1440,h=floor(m/60),v='Day '+day()+' · '+(h%12||12)+':'+String(m%60).padStart(2,'0')+' '+(h<12?'AM':'PM');
 if($('#clock').textContent!==v)$('#clock').textContent=v;
 return m
}
function size(){
 let sx=innerWidth,sy=innerHeight;
 let z=clamp(max(sx/464,sy/334),1.6,6)*S.zoom;
 if(sx<650)z=clamp(sx/201,1.55,2.5)*S.zoom;
 w=canvas.width=round(sx/z);h=canvas.height=round(sy/z);c.imageSmoothingEnabled=false
}
function clearAt(x,y){
 if(!land(x,y))return false;
 if(abs(x+96)<34&&y< -43&&y> -89)return false;
 return !objects.some(o=>abs(o.x-x)<7&&abs(o.y-y)<5&&tall(o.k))
}
function occupied(p,other=null){return objects.some(o=>o!==other&&(o.k==='house'?abs(p.x-o.x)<39&&p.y<o.y+5&&p.y>o.y-48:abs(p.x-o.x)<16&&abs(p.y-o.y)<13))}
function spot(p){return {x:round(p.x/20)*20,y:round(p.y/16)*16}}
function canPlace(p){return shore(p.x,p.y)>13&&!pier(p.x,p.y)&&!occupied(p)}
const heights={tree:52,apple:52,pine:56,house:74,sign:19,rock:11,berry:15,bush:15,fence:14,bench:14,lamp:30,nest:13,flower:11,wild:11,seed:9,soil:4,stump:9};
function hit(p){
 {
 let friend=pals.find(a=>abs(p.x-a.x)<14&&p.y>a.y-26&&p.y<a.y+5);if(friend)return friend
 }
 let list=objects.filter(o=>{
  let d=p.y-o.y;
  return d> -heights[o.k]-2&&d<=6&&abs(p.x-o.x)<(tall(o.k)?20:o.k==='house'?37:12)
 }).sort((a,b)=>b.y-a.y);
 return list.find(o=>usable(o.k))||list[0]
}
function usable(k){return [
 ['berry','apple','sign','house','flower','wild','bench','lamp','nest','tree','rock','pine'],
 ['soil'],['seed'],trees,['rock'],['stump','soil','seed','flower','wild','bench','fence','lamp','nest','bush'],[]
 ][selected].includes(k)}
function turn(dx,dy){if(dx||dy)hero.dir=abs(dx)>abs(dy)?(dx>0?'right':'left'):(dy>0?'down':'up')}
function ahead(){
 let [a,b]={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]}[hero.dir];
 return spot({x:hero.x+a*20,y:hero.y+b*18})
}
function useKey(){
 stop();let pt=ahead();
 let pool=objects.filter(o=>usable(o.k)&&(selected!==0||!['tree','pine','rock'].includes(o.k)));
 if(selected===0)pool.push(...pals);
 let obj=pool.filter(o=>dist(o,hero)<36&&dist(o,pt)<(selected===1?12:35)).sort((a,b)=>dist(a,pt)-dist(b,pt))[0];
 if(selected===0&&!obj&&dist(hero,{x:-96,y:-46})<44)obj=objects[0];
 act(obj||pt,obj)
}
function burst(p,col){
 for(let j=0;j<12;j++)fx.push({x:p.x,y:p.y-5,vx:Math.random()*46-23,vy:-14-Math.random()*31,start:t,col:j%3?col:'#fffabe'})
}
function remove(obj){objects.splice(objects.indexOf(obj),1)}
function change(o,k){o.k=k;sprites.delete(o)}
function afford(r){return S.inv.wood>=r[2]&&S.inv.rock>=r[3]}
function act(p,o){
 if(paused)return;turn(p.x-hero.x,p.y-hero.y);actTime=t;actionPoint=p;
 let k=o?.k,key=tools[selected],success=true;
 let refuse=msg=>{success=false;say(msg);sound([172])};
 if(key==='hand'){
  if(o?.id!=null){palDialog(o.id);return}
  if(k==='house'){home();return}
  if(k==='sign'){help();return}
  if(k==='apple'||k==='berry'){
    o.regrow=S.time+55;o.was=k;change(o,k==='apple'?'tree':'bush');S.inv.berry++;say('+1 berry');progress('berry');
  }else if(tall(k))return say('Use the axe to gather wood')
  else if(k==='rock')return say('Use the pickaxe to gather stone')
  else if(k==='seed')return say('Use the watering can on this sprout')
  else if(k==='bench')return home()
  else if(k==='lamp'){o.off=!o.off;say(o.off?'Lamp off':'Lamp on')}
  else if(k==='nest')say('The eggs are warm and snug.')
  else if(k==='flower'||k==='wild')say('A little patch of '+['snow','coral','sun','rose','violet'][o.i%5]+' daisies')
  else return say('Tap a pet, berry bush or building')
 }else if(key==='water'){
  if(k==='seed'){change(o,'flower');say('Flowers in bloom!');progress('flower')}
  else return refuse('Plant seeds first, then water the sprouts')
 }else if(key==='axe'&&tall(k)){
  o.was=o.was||k;change(o,'stump');o.regrow=S.time+80;S.inv.wood+=3;say('+3 wood');sound([182,127])
 }else if(key==='pick'&&k==='rock'){
  remove(o);S.inv.rock+=3;say('+3 stone');sound([301,472])
 }else if(key==='spade'&&o&&usable(k)){
  if(o.made){if(k==='fence'&&S.progress[4]<3){S.progress[4]=max(0,S.progress[4]-1);goal()}
  let r=recipes.find(q=>q[0]===k);S.inv.wood+=r[2];S.inv.rock+=r[3];say('Materials returned to backpack')}
  else say('Ground cleared');
  remove(o)
 }else if(key==='spade'||key==='seeds'||key==='hammer'){
  if(key==='hammer'&&!build){craft();return}
  if(k==='soil'&&key==='seeds'){change(o,'seed')}
  else{
   p=spot(p);
   if(!canPlace(p))return refuse('Choose an open patch of ground')
   if(key==='hammer'&&!afford(build)){craft();return}
   objects.push({x:p.x,y:p.y,k:key==='seeds'?'seed':key==='spade'?'soil':build[0],made:key==='hammer',i:floor(Math.random()*5)})
  }
  if(key==='hammer'){
   let r=build;S.inv.wood-=r[2];S.inv.rock-=r[3];say(r[1]+' placed!');progress(r[0]);
   if(!afford(r)||paused){selected=0;mark();build=null}
  }else if(key==='seeds'){
   const n=objects.filter(a=>a.k==='seed').length;
   if(S.progress[0]<3&&n+S.progress[0]>=3){selected=2;mark();say('Water each sprout to grow flowers',3200)}
   else say('Sprout planted · Water it to bloom',1800)
  }
  else say('Soil ready for seeds')
 }else return refuse(hints[selected]);
 if(success){burst(p,key==='water'?'#5af3ff':key==='axe'?'#fba043':'#ffdf64');sound(key==='water'?[670,880,1024]:[555,733]);save()}
}
function btn(label,a,red=false){return '<button class="cta '+(red?'red':'')+'" data-a="'+a+'">'+label+'</button>'}
function row(image,label,detail,end='',a='',on=false){
 let tag=a?'button':'div';return '<'+tag+' class="'+(a?'choice':'row')+(on?' active':'')+'" data-a="'+a+'">'+image+'<span>'+label+'<small>'+detail+'</small></span><strong>'+end+'</strong></'+tag+'>'
}
function dialog(title,html){
 resetPad();$('#panel').className='frame';keys={};stop();paused=true;mouse=null;say('');$('#heading').textContent=title;$('#content').innerHTML=html;paint($('#content'));$('#shade').hidden=false;$('#content').scrollTop=0;$('.close').focus()
}
function closePanel(){
 if(playing()){confirmLeave();return}
 paused=false;$('#shade').hidden=true;canvas.focus({preventScroll:true});save()}

function nearbyHome(){
 let pts=[];
 for(let r of [24,36,48])for(let a=0;a<8;a++){
  let pos={x:round(hero.x+r*cos(a*Math.PI/4)),y:round(hero.y+r*sin(a*Math.PI/4))};
  if(clearAt(pos.x,pos.y)&&!occupied(pos)&&!pals.some(o=>dist(o,pos)<18)&&shore(pos.x,pos.y)>7)pts.push(pos)
 }
 return pts[0]
}
function setHome(id,p){
 const m=pals[id];
 S.homes[id]=p;m.home=p;m.x=p.x;m.y=p.y;m.goal=null;m.wait=3;
 if(S.follow===id)S.follow=-1;
 burst(p,'#ff8eb3')
}

function inventory(){
 page('Backpack',`<p>Optional island tools</p>
 <div class="toolGrid">${tools.map((k,j)=>control(ico(k)+labels[j],'tool'+j,'soft '+(selected===j?'chosen':''))).join('')}</div>
 <details><summary>Materials & garden jobs</summary>
 ${row(ico('wood'),'Wood','Use the axe on trees.',S.inv.wood)+row(ico('rock'),'Stone','Use the pickaxe on rocks.',S.inv.rock)+row(ico('berry'),'Berries','Pick from bushes or fruit trees.',S.inv.berry)}
 ${friends.map((f,j)=>row(face(j),f[1],nameOf(j)+' · 10 XP',S.progress[j]+'/'+f[3])).join('')}</details>
 ${control('Back to island','close','secondary wide')}`)
}
function craft(){
 dialog('Build','<p>You have '+S.inv.wood+' wood and '+S.inv.rock+' stone. Choose an item, then tap open ground to place it.</p>'+recipes.map((r,i)=>row('<canvas data-prop="'+r[0]+'"></canvas>',r[1],r[2]+' wood'+(r[3]?' + '+r[3]+' stone':''),afford(r)?'Build':'Gather','build'+i,afford(r))).join('')+'<p style="margin-top:14px">Use the shovel to move a build and recover its materials.</p>')
}
function help(){
 page('How to play',`<p><b>Solo maths</b> · Tap Choose level and topic. Choose a pet in the journal and walk close to it. Tap Battle to play five questions. Reach the target score to collect your pet.</p>
 <p><b>Answers</b> · Type your answer and press Enter or Check. Use / for fractions and a space for a mixed number. Hint gives you a clue at no cost.</p>
 <p><b>Rewards</b> · Each correct answer earns 10 points plus 2 for each previous answer in a streak. A perfect round earns a crown. Every 10 maths points give you 1 coin when you finish a round. Extra points carry over. Spend coins in the pet shop without losing XP.</p>
 <p><b>Pet shop</b> · Choose a collected pet. Preview outfits before buying, or buy food to feed it. At 5 hearts your pet gets a free heart crown. To move a pet’s home or take it for a walk, open its shop page while you’re nearby.</p>
 <p><b>Travel</b> · Find all six pets on each island to open the next one. Tap Map to sail. After collecting all 30, win against each pet on an island again for a medal.</p>
 <p><b>Class match</b> · Use the same code on all devices. Compare points after the round. The scoreboard shows this device only.</p>
 <p><b>Move</b> · Use the direction pad, tap the ground, or use WASD or the arrow keys. E shows nearby pets, I opens the map, M opens solo play and J opens the journal.</p>
 <details><summary>Optional activities</summary><p>Open the backpack or press B for tools. Plant seeds on open ground and water the sprouts. Gather wood and stone to build decorations. Tap Put away to finish. Keyboard players can select tools with 1–7 and use Space.</p></details>
 ${btn('Back to island','close')}`)
}
function settings(){save();dialog('Settings',row(ico('sun'),'How to play','Controls and island tips','','help')+row(ico('book'),'Switch player','Separate saves on this device','','profiles')+row(ico('gear'),'Sound effects','',''+(S.sound?'On':'Off'),'sound')+row(ico('island'),'View size','',S.zoom===1?'Normal':S.zoom>1?'Closer':'Wide','zoom')+'<p style="margin-top:14px">'+(saveOK?'Saved automatically in this browser.':'Storage blocked. This session will not be saved.')+'</p>'+btn('Start over','reset',true))}
function home(){dialog(islands[isle].landmark,'<p>Rest until tomorrow morning. Trees and rocks return to empty spots, and berry bushes fill up again.</p>'+btn('Sleep until morning','rest')+btn('Keep exploring','close'))}
$('#content').onclick=e=>{
 const a=e.target.closest('button')?.dataset.a;if(!a)return;
 if(questAction(a))return;
 sound();let j=Number(a.slice(-1));
 if(/^tool[0-6]$/.test(a)){closePanel();select(j);return}
 if(a==='close')closePanel();
 if(a==='journal')journal();

 if(a.startsWith('pal'))palDialog(j);

 if(a.startsWith('home')&&done(j)&&near(j)){
   const p=nearbyHome();closePanel();
   if(p){setHome(j,p);save();sound([523,659,784]);say(nameOf(j)+' lives here now!')}
   else say('Find a more open spot for a new home')
 }
 if(a.startsWith('walk')&&done(j)&&near(j)){S.follow=S.follow===j?-1:j;let z=pals[j];if(S.follow===j){z.x=hero.x+14;z.y=hero.y+5;z.goal=null}else{z.x=z.home.x;z.y=z.home.y;z.goal=null}closePanel()}
 if(a==='sound'){S.sound=!S.sound;sound();settings()}
 if(a==='help')help();
 if(a==='zoom'){S.zoom=S.zoom===1?1.25:S.zoom>1?.8:1;size();settings()}
 if(a==='rest'){S.time=day()*600;for(let o of objects)if(o.regrow)o.regrow=S.time;
 for(const seed of fresh().objects){
  if((seed.k==='rock'||tall(seed.k))&&!occupied(seed)&&dist(seed,hero)>20)objects.push(seed)
 }
 closePanel();say('Good morning!');sound([392,523,659,784])}
 if(a==='craft')craft();
 if(a.startsWith('build')){
  let r=recipes[j];closePanel();
  if(!afford(r)){let wood=S.inv.wood<r[2];select(wood?3:4,false);say(wood?'Chop a tree to gather wood':'Mine a rock to gather stone');return}
  selected=6;build=r;mark();say(r[1]+' · Tap open ground')
 }
 if(a==='reset')dialog('Start over?','<p>This clears all five of the current player’s islands, maths scores and pets in this browser.</p>'+btn('Keep my island','close')+btn('Erase and restart','erase',true));
 if(a==='erase'){
  try{let data=JSON.parse(localStorage.getItem('dew.codes.v1'))||{};for(let key in data)delete data[key][slot];localStorage.setItem('dew.codes.v1',JSON.stringify(data))}catch{}
  isle=0;S=fresh();save();location.reload()
 }
};
$('.close').onclick=closePanel;$('#shade').onclick=e=>{if(e.target===$('#shade'))closePanel()};
$('#journal').onclick=()=>journal();$('#region').onclick=atlas;$('#pack').onclick=inventory;$('#settings').onclick=settings;
function mapPoint(e){return {x:round(ox+e.clientX*w/innerWidth),y:round(oy+e.clientY*h/innerHeight)}}
function routeTo(p,reach){
 const x0=round(hero.x),y0=round(hero.y),queue=[{x:x0,y:y0}],seen=new Set();
 let best=queue[0],d=dist(best,p);
 for(let n=0;n<queue.length&&n<4600;n++){
  let o=queue[n],dd=dist(o,p);if(dd<d){best=o;d=dd}if(d<=reach)break;
  for(let [a,b] of [[0,1],[0,-1],[1,0],[-1,0],[-1,1],[-1,-1],[1,1],[1,-1]]){
   let x=o.x+5*a,y=o.y+5*b,v=(x+600)*1000+y;
   if(seen.has(v))continue;seen.add(v);
   if(clearAt(x,y))queue.push({x,y,prev:o})
  }
 }
 let out=[];for(let a=best;a.prev;a=a.prev)out.push(a);
 route=out.reverse();return d
}
canvas.onpointermove=e=>{if(e.pointerType==='mouse')mouse={clientX:e.clientX,clientY:e.clientY}};
canvas.onpointerleave=()=>mouse=null;
canvas.onpointerdown=e=>{
 if(paused)return;resetPad();stop();S.started=true;
 if(e.button===2){select(0);return}
 let p=mapPoint(e),o=hit(p);
 if(selected===0&&o&&['fence','wild','flower','stump','soil','bush','pine','tree','rock'].includes(o.k))o=null;
 if(o?.id!=null){selected=0;mark();build=null;palDialog(o.id);return}
 if(selected===1&&o?.k!=='soil'||selected===6)o=null;
 let walk=selected===0&&!o;
 if(walk&&!land(p.x,p.y)){say('Stay on the island or the wooden pier');return}
 if(!walk&&!o&&[2,3,4].includes(selected)){say(hints[selected]);return}
 let target=o||(walk?p:spot(p));
 if(!walk&&dist(target,hero)<39){act(target,o);return}
 let d=routeTo(target,walk?3:27);
 if(!walk&&d>38){stop();say('Move closer to reach that spot');return}
 if(!walk)pending={target,o};
};
canvas.oncontextmenu=e=>e.preventDefault();
window.onkeydown=e=>{
 const k=e.key.toLowerCase();if(e.ctrlKey||e.altKey||e.metaKey)return;
 if(paused&&questKey(e,k))return;
 if(k==='escape'){if(paused)closePanel();else settings();return}
 if(paused){if(['j','b','h'].includes(k)&&!playing())closePanel();
 if(k==='tab'){
  let nodes=[...document.querySelectorAll('#panel input,#panel button:not(:disabled)')],i=nodes.indexOf(document.activeElement);
  e.preventDefault();nodes[(i+(e.shiftKey?-1:1)+nodes.length)%nodes.length].focus()
 }
 return}
 if(k===' '&&document.activeElement?.tagName==='BUTTON'&&document.activeElement.matches(':focus-visible'))return;
 if(k===' '||k.startsWith('arrow'))e.preventDefault();
 if(e.repeat)return;
 S.started=true;
 if('1234567'.includes(k)&&k.length===1)select(Number(k)-1);
 if(k==='i')atlas();if(k==='m')chooseLevel(-1);if(k==='j')journal();if(k==='b')inventory();if(k==='h')help();
 if(k==='e'&&residents().length)nearbyMenu();else if(k===' '||k==='e')useKey();
 if(['w','a','s','d','arrowleft','arrowup','arrowdown','arrowright'].includes(k)){keys[k]=true;stop();mouse=null}
};
window.onkeyup=e=>delete keys[e.key.toLowerCase()];
window.onblur=()=>{resetPad();keys={};save()};window.onpagehide=save;window.onresize=()=>{resetPad();size()};
const pad=$('#pad');
let padPress=null;
function resetPad(){
 if(padPress)padPress.button.classList.toggle('pressed',false);
 padPress=null
}
function padStart(button,id){
 if(paused)return;
 resetPad();stop();mouse=null;S.started=true;
 const dir=button.dataset.move;
 padPress={button,id,dir,remaining:.09,held:true};
 button.classList.toggle('pressed',true);hero.dir=dir
}
pad.onpointerdown=e=>{
 const b=e.target.closest('[data-move]');
 if(!b||paused||e.button!==0)return;
 e.preventDefault();padStart(b,e.pointerId);b.setPointerCapture(e.pointerId)
};
pad.onpointerup=e=>{
 if(padPress?.id===e.pointerId){
  padPress.held=false;
  if(padPress.remaining<=0)resetPad()
 }
};
pad.onpointercancel=e=>{if(padPress?.id===e.pointerId)resetPad()};
pad.onlostpointercapture=e=>{if(padPress?.held&&padPress.id===e.pointerId)resetPad()};
pad.oncontextmenu=e=>e.preventDefault();
pad.onclick=e=>{
 const b=e.target.closest('[data-move]');
 if(!paused&&b&&e.detail===0){padStart(b,-1);padPress.held=false}
};
document.onvisibilitychange=()=>{if(document.hidden){keys={};resetPad()}};
function fitKeyboard(){
 const vv=window.visualViewport;
 if(!vv)return;
 $('#shade').style.setProperty('--screen-height',vv.height+'px');
 $('#shade').style.setProperty('--screen-top',vv.offsetTop+'px');
 const input=document.activeElement;
 if(input?.id==='entry'||input?.id==='code')input.scrollIntoView({block:'nearest'})
}
window.visualViewport?.addEventListener('resize',fitKeyboard);
window.visualViewport?.addEventListener('scroll',fitKeyboard);fitKeyboard();
function update(dt){
 t+=dt;S.time+=dt;
 const held=padPress?.dir;
 const dx=+(keys.d||keys.arrowright||held==='right')-(keys.a||keys.arrowleft||held==='left'),dy=+(keys.s||keys.arrowdown||held==='down')-(keys.w||keys.arrowup||held==='up');
 if(padPress){padPress.remaining-=dt;if(!padPress.held&&padPress.remaining<=0)resetPad()}
 let speed=69*dt;walking=false;
 if(dx||dy){
  let f=speed/hypot(dx,dy);turn(dx,dy);
  if(clearAt(hero.x+dx*f,hero.y))hero.x+=dx*f;
  if(clearAt(hero.x,hero.y+dy*f))hero.y+=dy*f;
  walking=true
 }else if(route.length){
  let p=route[0],a=p.x-hero.x,b=p.y-hero.y,d=hypot(a,b);turn(a,b);walking=true;
  if(d<=speed){hero.x=p.x;hero.y=p.y;route.shift()}else{hero.x+=speed*a/d;hero.y+=speed*b/d}
 }else if(pending?.pet!=null){
  const {pet,code}=pending;pending=null;turn(pals[pet].x-hero.x,pals[pet].y-hero.y);
  if(code)lobby(code,pet);else palDialog(pet);
  return
 }else if(pending){let {target,o}=pending;pending=null;act(target,o)}
 for(let o of objects)if(o.regrow&&o.regrow<=S.time&&dist(hero,o)>10){change(o,o.was);delete o.regrow;delete o.was}
 for(let m of pals){
  if(pending?.pet===m.id){m.goal=null;m.walk=false;continue}
  let same=S.follow===m.id;
  if(same)m.goal=dist(m,hero)>23?{x:hero.x,y:hero.y}:null;
  else if((m.wait-=dt)<0){
   let x=m.home.x+Math.random()*30-15,y=m.home.y+Math.random()*18-9;
   m.wait=3+Math.random()*5;
   if(clearAt(x,y)&&dist(hero,m)>28)m.goal={x,y}
  }
  m.walk=!!m.goal;
  if(m.goal){
    let a=m.goal.x-m.x,b=m.goal.y-m.y,d=hypot(a,b),s=(same?72:10)*dt;
    if(d<s||(!same&&dist(hero,m)<24)){m.goal=null;continue}
    m.flip=a<0;m.x+=s*a/d;m.y+=s*b/d
  }
 }
 updatePrompt()
}
function drawObj(o,x,y){
 if(!sprites.has(o)){
  let tile=document.createElement('canvas');tile.width=96;tile.height=88;item(tile.getContext('2d'),o,48,80);sprites.set(o,tile)
 }
 c.drawImage(sprites.get(o),x-48,y-80)
}
function bubble(x,y,heart=true){
 y+=round(sin(t*3)*1.4);
 for(let j=0;j<2;j++){
  let col=j?'#fffbe1':'#593039';
  box(c,x-8+j,y-8+j,17-2*j,15-2*j,col);box(c,x-10+j,y-6+j,21-2*j,11-2*j,col);
  box(c,x-2+j,y+6,5-2*j,3-j,col);box(c,x-1+j,y+8-j,3-2*j,2,col)
 }
 if(heart){
  for(let [i,row] of ['01100110','11111111','11111111','11111111','01111110','00111100','00011000'].entries())for(let j=0;j<8;j++)if(row[j]==='1')box(c,x+j-4,y+i-4,1,1,i>4?'#d83855':'#ff5267');
  box(c,x-3,y-3,2,1,'#ffb2b2')
 }else {box(c,x-1,y-5,3,6,'#487a9e');box(c,x-1,y+2,3,2,'#487a9e')}
}
function render(){
 ox=round(hero.x-w/2);oy=round(hero.y-h/2-9);
 backdrop(c,ox,oy,w,h,t);
 let list=[...objects,...pals,hero].filter(a=>a.x>ox-55&&a.x<ox+w+55&&a.y>oy-10&&a.y<oy+h+85).sort((a,b)=>a.y-b.y);
 for(let o of list){
  let rad=tall(o.k)?20:o.k==='house'?40:o===hero?10:o.k==='bush'||o.k==='berry'?12:9;
  if(!['soil','seed','fence'].includes(o.k))oval(c,round(o.x)-ox+2,round(o.y)-oy,rad,ceil(rad*.31),'#1e55383b')
 }
 let target=route.at(-1)||(!paused&&mouse&&selected!==0&&mapPoint(mouse));
 if(target){
  let o=hit(target),p=route.length?target:o&&usable(o.k)?o:spot(target);
  let x=p.x-ox,y=p.y-oy;
  for(let a of [-1,1])for(let b of [-1,1]){
   box(c,x+a*10-(a>0?5:0),y+b*7,6,2,'#fffcda');box(c,x+a*10,y+b*7-(b>0?3:0),2,5,'#fffcda')
  }
 }
 for(let o of list){
  let x=round(o.x)-ox,y=round(o.y)-oy;
  if(o===hero){
   drawHero(c,x,y-(t-actTime<.16?2:0),o.dir,walking,t);
   if(t-actTime<.25&&selected!==0){
    c.save();c.translate(x+(hero.dir==='left'?-20:9),y-16);c.scale(.65,.65);icon(c,tools[selected]);c.restore()
   }
  }else if(o.id!=null){
    portraitAt(isle,c,o.id,x,y,o.flip,o.walk,t);
    if(M.crowns[o.id]){
      let v=y-(equipped(isle,o.id)>=0?39:31)+round(sin(t*3));
      box(c,x-5,v+3,11,5,'#81422b');box(c,x-4,v+3,9,4,'#ffdb38');
      for(let j of [-5,0,5]){box(c,x+j-1,v,3,4,'#95532a');box(c,x+j,v+1,1,4,'#fff57a')}
      box(c,x-1,v+4,3,2,'#ff6b4f')
    }
   }
  else{
   if((tall(o.k)||o.k==='house')&&[hero,...pals].some(p=>o.y>p.y&&o.y-p.y<heights[o.k]+8&&abs(p.x-o.x)<(o.k==='house'?43:23)))c.globalAlpha=.48;
   drawObj(o,x,y);c.globalAlpha=1
  }
 }
 for(const o of list)if(o.k==='seed'){
  let x=o.x-ox,y=o.y-oy-14+round(sin(t*3));
  oval(c,x,y,2,2,'#28728e');box(c,x-1,y-2,3,4,'#4ae1ff');box(c,x,y-4,1,5,'#38cbf5');box(c,x-1,y,1,1,'#fff')
 }
 for(let a of pals)if(a.id===S.tracked||near(a.id)&&a.id!==S.follow)bubble(round(a.x)-ox,round(a.y)-oy-((M.crowns[a.id]?46:38)+(equipped(isle,a.id)>=0?8:0)),done(a.id));
 for(let f of fx){
  let b=t-f.start;box(c,f.x-ox+f.vx*b,f.y-oy+f.vy*b+44*b*b,2,2,f.col)
 }
 fx=fx.filter(f=>t-f.start<.69);
 for(let i=0;i<11;i++){
  let x=round(-168+(i*91)%312+sin(t*.55+i*2)*15)-ox,y=round(-131+(i*49)%245+cos(t*.9+i)*11+sin(t*2.6)*2)-oy;
  let b=sin(t*12+i)>0?3:1;
  box(c,x-b,y,b,2,i%2?'#fffdee':'#ffaf48');box(c,x+1,y,2,2,'#fffed7');box(c,x,y+1,1,2,'#835338')
 }
 let m=clock(),dark=clamp(max((m-1030)/170,(395-m)/110),0,1)*.43;
 if(dark){
  box(c,0,0,w,h,'rgba(39,28,99,'+dark+')');
  for(let o of list)if(o.k==='lamp'&&!o.off||o.k==='house'){
   let x=o.x-ox,y=o.y-oy-18,g=c.createRadialGradient(x,y,2,x,y,42);g.addColorStop(0,'rgba(255,234,132,.69)');g.addColorStop(1,'rgba(255,209,71,0)');box(c,x-42,y-42,84,84,g)
  }
 }
 weather();drawBeacon()
}
let prev=0,lastSave=0;
function frame(now){
 let dt=min(.05,(now-prev)/1000);prev=now;
 if(!paused){update(dt);render();if(t-lastSave>6){save();lastSave=t}}
 requestAnimationFrame(frame)
}
