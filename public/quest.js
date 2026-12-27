"use strict";
const M=S.math, levels=Maths.topics, profiles=['Sun','Moon','Coral','Leaf','Sky','Peach','Mint','Berry'];
M.medals??={};
M.crowns??=Array(6).fill(false);
const grade=n=>n===7?'5F':n===8?'6F':String(n);
const aims=[3,3,4,4,4,5];
let directBattle=false,hosting=false,activePet=0,chooseFor=0,draft=1,match=null,leaving=false,classTicket='';
const nameOf=id=>islands[isle].names[id],topicName=(l=M.level,i=M.topic)=>i===null?'Choose maths':i===-1?'Mixed practice':levels[l-1][i].label;
const badge=(txt,kind='')=>`<span class="badge ${kind}">${txt}</span>`;
const control=(text,action,style='soft')=>`<button class="${style}" data-a="${action}">${text}</button>`;
function page(title,body,mode='quest'){
 dialog(title,body);$('#panel').className='frame '+mode;
}
function subjectCard(){
 const text=M.topic===null?'Solo play':'P'+grade(M.level)+' · '+topicName();
 return ico('book')+'<span>Choose level and topic<small>'+text+'</small></span><span aria-hidden="true">›</span>'
}
function studyButton(action='levels'){
 return control(subjectCard(),action,'studyButton')
}
function updateHUD(){
 $('#islandName').textContent=islands[isle].title;
 $('#goal').innerHTML=subjectCard();shopHUD();
 $('#score').innerHTML=ico('heart')+count()+'/6 <span>★</span> '+M.xp+' XP';
 updatePrompt(true);
 ['#score','#goal'].forEach(s=>paint($(s)))
}
$('#goal').onclick=()=>chooseLevel(-1);
$('#score').onclick=journal;

function chooseLevel(id,host=false,launch=false){
 directBattle=launch;
 hosting=host;chooseFor=id;
 const descriptions=['Sums to 20 and 100','Sums to 1,000 and fractions','Times tables and area','Decimals and factors','Percentages and rate','Ratio and algebra','Number skills and rate','Fractions and decimals'];
 const last=M.solo;
 page(host?'Class match':'Choose your level',`<p class="center">${host?'Choose a level for the class.':id<0?'Choose a level and topic, then pick any pet.':'Choose your maths battle with '+nameOf(id)+'.'}</p>
 ${!host&&last?control('<span>Continue solo<small>P'+grade(last.level)+' · '+topicName(last.level,last.topic)+'</small></span>','continueSolo','secondary wide'):''}
 <div class="levels">${descriptions.map((d,i)=>control(`<b>P${grade(i+1)}</b><span>${i<6?'Primary '+(i+1):'Foundation'}<small>${d}</small></span>`,'level'+(i+1),'level l'+i)).join('')}</div>
 <p class="note">Singapore Primary Mathematics 2021 · Selected topics</p>`)
}
function chooseTopic(level){
 draft=level;
 let list=[-1,...levels[level-1].map((_,i)=>i)];
 page((hosting?'Class':'Solo')+' · P'+grade(level),`<div class="subhead"><span>Pick your topic</span>${control('Change level','relevel')}</div>
 <div class="topics">${list.map(i=>{
  let stat=M.stats[level+'-'+i],line=stat?(stat.top===5?'★ Perfect':'Best '+stat.top+'/5'):(i<0?'5 topics':'');
  return control(`<span>${topicName(level,i)}</span><small>${line}</small>`,'topic'+i,'topic '+(i<0?'mix ':'')+(level===M.level&&M.topic===i?'current':''))
 }).join('')}</div>`)
}
function journal(){
 page('Pet journal',`<div class="subhead">${badge(islands[isle].title,'mint')}${badge(count()+' / 6 pets')}</div>
 ${studyButton('study')}
 <p class="center">Choose a pet and walk close to battle!</p>
 <div class="pets">${pals.map(m=>petTile(m.id)).join('')}</div>
 ${allCount()===30?medalSummary():''}
 ${control((allCount()<30&&count()===6&&isle<4?'Next island · '+islands[isle+1].title:'Island map · '+allCount()+' / 30 pets'),'map','secondary wide')}
 <div class="split">${control('My scores','stats')+control('Class match','join')}</div>
 ${control('Pet shop · '+balance()+' coins','shop','secondary wide')}
 ${control('Switch player · '+profiles[slot],'profiles','link wide')}`)
}
function palDialog(id){
 if(!pals[id])return journal();
 if(!near(id))return findPet(id);
 activePet=chooseFor=id;
 const n=nameOf(id),owned=done(id);
 page(n+' · '+(owned?'My pet':'Wild friend'),`<div class="center">${face(id)}
 <h2>${islands[isle].species[id]}</h2>
 <div class="tags">${badge('5 questions')+badge('Goal '+aims[id]+'/5','mint')}</div>
 </div>
 ${studyButton()}
 ${btn('Battle','challenge'+id)}
 <div class="battleLinks">${control('Choose another pet','journal','link')+control('Class match','join','link')}</div>`)
}
function profilePage(){
 page('Choose a player',`<p>Each player has a separate set of islands and pet collection in this browser. Choose the same symbol next time.</p><div class="topics">${profiles.map((s,i)=>{
   let x;try{x=JSON.parse(localStorage.getItem('dew.maths.v1.'+i))?.math}catch{}
   return control(s+'<small>'+(i===slot?'Playing now':x?x.xp+' XP':'New island')+'</small>','switch'+i,'topic '+(slot===i?'current':''))
 }).join('')}</div>`+(!saveOK?'<p>Saving is off. Switching is unavailable.</p>':''))
}
function scores(){
 const records=Object.entries(M.stats);
 page('My scores',`<div class="subhead">${badge(profiles[slot]+' · '+M.xp+' XP')+badge('Best streak '+M.best,'mint')}</div>
 <p>${M.rounds} rounds played · ${records.filter(([_,s])=>s.top===5).length} perfect topics</p>
 ${records.length?records.map(([key,r])=>`<div class="scoreline"><span>P${grade(r.level)} · ${topicName(r.level,r.topic)}<small>${r.hits} correct in ${r.tries} questions${r.soloRounds?' · Solo best '+r.soloBest+' pts':''}</small></span><b>${r.top===5?'★ ':''}${r.top}/5</b></div>`).join(''):'<p>Win your first stars in a maths battle.</p>'}
 ${btn('Pet journal','journal')}`)
}
const codeFor=()=>String(M.level)+String(M.topic+1).padStart(2,'0')+String(activePet+1)+String(100+floor(Math.random()*900));
function classPage(code=''){
 if(!pals[activePet])activePet=residents()[0]?.id??0;
 chooseFor=activePet;
 const has=M.topic!==null;
 page('Class match',`<p>Use one code on every device for the same five questions. Start together and compare points when you finish.</p>
 ${has?`<div class="mission"><p>P${grade(M.level)} · ${topicName()} · ${nameOf(activePet)}</p>${control('Create a code','create','cta')+control('Change topic','host','link wide')}</div>`:control('Pick a topic to host','host','secondary wide')}
 ${control('Change pet · '+nameOf(activePet),'chooseHost','link wide')}
 <label for="code">Enter a 7-digit code</label>
 <input id="code" inputmode="numeric" autocomplete="off" maxlength="7" value="${code}" placeholder="1234567">
 <p id="warn" role="alert"></p>${btn('Join match','enter')}
 <p class="note">No sign-in or live connection needed. The scoreboard only shows players on this device.</p>`)
}
function parseCode(code){
 if(!/^[1-8][0-9]{2}[1-6][0-9]{3}$/.test(code))return null;
 const l=+code[0],i=+code.slice(1,3)-1;
 return i<levels[l-1].length?{level:l,topic:i,id:+code[3]-1}:null
}
function lobby(code,id){
 const meta=parseCode(code);
 if(!meta){$('#warn').textContent='Check the 7 digits and try again.';return}
 classTicket=code;activePet=chooseFor=id??meta.id;
 const local=near(activePet),n=nameOf(activePet);
 page('Ready to play?',`<div class="center">${face(activePet)}<p>Class code</p><div class="code">${code}</div><h2>P${grade(meta.level)} · ${topicName(meta.level,meta.topic)}</h2>
 <p>${n} · Goal ${aims[activePet]}/5 · ${local?'Nearby':'Walk closer to begin'}</p></div>
 ${local?btn('Start match','start'+code):btn('Walk to '+n,'classWalk')}
 <div class="split">${control('Change pet','classPets')+control('Different code','join')}</div>`)
}
function playing(){return match&&!match.finished}
function beginRound(code=''){
 if(!pals[activePet])return journal();
 if(!near(activePet))return code?lobby(code,activePet):findPet(activePet);
 if(code){
  let x=parseCode(code);if(!x)return;M.level=x.level;M.topic=x.topic
 }
 if(M.topic===null)return chooseLevel(activePet);
 if(!code)M.solo={level:M.level,topic:M.topic};
 chooseFor=activePet;
 let seed=code?Number(code)*31271:Math.floor(Math.random()*4294967296);
 match={id:activePet,code,qs:Maths.roundOf(M.level,M.topic,seed),at:0,answers:[],streak:0,high:0,points:0,correct:0,hint:false,finished:false};
 leaving=false;save();updateHUD();sound([392,523,659]);question()
}
const formatMath=s=>String(s).replace(/(\d+|\?)\/(\d+)/g,'<span class="fraction"><span>$1</span><span>$2</span></span>');
// Compare exact rational values, including decimals, without rounding student input.
function readNumber(value){
 let str=value.trim().replace(/[⁄∕]/g,'/').replace(/\s*\/\s*/g,'/').replace(/\s+/g,' ');
 if(!str||str.length>32)return null;
 if(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(str))str=str.replaceAll(',','');
 const f=str.match(/^(?:(\d+) )?(\d+)\/(\d+)$/);
 if(f){
   const whole=BigInt(f[1]||0),n=BigInt(f[2]),d=BigInt(f[3]);
   if(!d||f[1]!==undefined&&n>=d)return null;
   return {n:whole*d+n,d,mixed:f[1]!==undefined,fraction:true}
 }
 if(!/^(?:\d+(?:\.\d+)?|\.\d+)$/.test(str))return null;
 const [whole,part='']=str.split('.');
 return {n:BigInt(whole+part),d:10n**BigInt(part.length),mixed:false,fraction:false}
}
function checkResponse(q,entry){
 const expected=q.answer;
 let pick=entry.trim();
 if(!pick)return {error:'Type your answer first.'};
 if(expected.startsWith('$'))pick=pick.replace(/^\$\s*/,'');
 if(expected.endsWith('%'))pick=pick.replace(/\s*%$/,'');
 if(expected.endsWith('°'))pick=pick.replace(/\s*°$/,'');
 if(q.label==='Algebra · solve for x')pick=pick.replace(/^x\s*=\s*/i,'');
 const typed=readNumber(pick),right=readNumber(expected.replace(/^\$|[%°]$/g,''));
 if(!typed)return {error:/\/\s*0+$/.test(pick)?'The bottom number cannot be zero.':'Type a number, a decimal or a fraction. Leave out words and units.'};
 if(q.label==='Mixed numbers'&&!typed.mixed)return {error:'Write a mixed number with a space between the whole number and the fraction.'};
 if(q.label==='Fractions to decimals'&&typed.fraction)return {error:'Write your answer as a decimal.'};
 return {ok:typed.n*right.d===right.n*typed.d,pick:pick.replace(/\s+/g,' ')}
}
function responseField(q){
 const parts=/fractions|mixed numbers/i.test(q.label)&&!['Equivalent fractions','Fractions to decimals'].includes(q.label);
 const unit=q.answer.startsWith('$')?'$':q.answer.endsWith('%')?'%':q.answer.endsWith('°')?'°':'';
 return `<form id="response" autocomplete="off">
 <label for="entry">Your answer${unit?' ('+unit+')':''}</label>
 <div class="entryline"><input id="entry" name="response" type="text" maxlength="32" inputmode="decimal" enterkeyhint="done" spellcheck="false" autocapitalize="off" placeholder="Type here" aria-describedby="entryHelp entryError">
 <button class="cta" type="submit">Check</button></div>
 <div id="entryHelp">${parts?`<div class="fraction-tools"><button type="button" class="soft" data-a="slash" aria-label="Insert fraction slash">/</button><button type="button" class="soft" data-a="space">Space</button><small>Use 1/2 or 1 1/2</small></div>`:''}</div>
 <p id="entryError" role="alert"></p></form>`
}
function addSymbol(symbol){
 const input=$('#entry');
 if(!input||input.value.length>=32)return;
 const i=input.selectionStart??input.value.length,j=input.selectionEnd??i;
 input.setRangeText(symbol,i,j,'end');input.focus();match.draft=input.value;
}
function keepDraft(){
 const field=$('#entry');
 if(playing()&&!leaving&&field&&!match.answers[match.at])match.draft=field.value
}
function toggleHint(){
 if(!playing()||leaving||match.answers[match.at])return;
 const box=$('#petHint'),button=$('#hintToggle');
 match.hint=!match.hint;
 box.hidden=!match.hint;
 button.setAttribute('aria-expanded',String(match.hint));
 $('#hintLabel').textContent=match.hint?'Hide hint':'Hint';
 if(match.hint)box.scrollIntoView({block:'nearest'});
}
function question(){
 const r=match,q=r.qs[r.at],a=r.answers[r.at],has=!!a,aim=aims[r.id];
 let dots=Array.from({length:5},(_,i)=>`<i class="${i===r.at&&!has?'now':r.answers[i]?.ok?'yes':r.answers[i]?'no':''}">${r.answers[i]?.ok?'★':r.answers[i]?'×':i+1}</i>`).join('');
 page(nameOf(r.id)+'’s challenge',`<div class="roundhead">${face(r.id)}<div><div class="dots">${dots}</div><small>${r.correct} right · need ${aim} · ${r.streak} in a row</small></div><div class="pts">${r.points}<small>points</small></div></div>
 <div class="quizcard">
 <div class="question-top"><small>${r.code?'Class match':'Solo play'} · P${grade(M.level)} · ${q.label}</small>
 ${has?'':`<button type="button" id="hintToggle" data-a="hint" aria-controls="petHint" aria-expanded="${r.hint}" aria-keyshortcuts="H">${ico('sun')}<span id="hintLabel">${r.hint?'Hide hint':'Hint'}</span></button>`}</div>
 <div class="question ${q.prompt.length>28?'story':''}">${formatMath(q.prompt)}</div>${q.art}
 ${has?'':`<div id="petHint" role="status" ${r.hint?'':'hidden'}><strong>${nameOf(r.id)}’s hint</strong><p>${q.hint}</p></div>`}
 </div>
 ${has?`<div class="submitted">Your answer <strong>${formatMath(a.pick)}</strong></div>`:responseField(q)}
 ${has?`<div class="feedback ${a.ok?'good':'oops'}" role="status"><strong>${a.ok?['Nice one!','Great thinking!','You did it!','Brilliant!','Super work!'][r.at]+' +'+a.earned:'Let’s try it together. Answer '+q.answer}</strong><p>${q.work}</p></div>${btn(r.at===4?'See results':'Next question','next')}`:''}`,'quest playing');
 if(has){
  $('#content').scrollTop=$('#content').scrollHeight;$('#panel .cta')?.focus({preventScroll:true})
 }else{
  const field=$('#entry');field.value=r.draft||'';
  field.oninput=()=>{r.draft=field.value;$('#entryError').textContent=''};
  $('#response').onsubmit=e=>{e.preventDefault();answer()};
  field.focus({preventScroll:true});
  if(r.hint)$('#petHint').scrollIntoView({block:'nearest'})
 }
}
function answer(){
 let r=match;if(!playing()||leaving||r.answers.length>r.at)return;
 const field=$('#entry'),q=r.qs[r.at],{ok,pick,error}=checkResponse(q,field.value);
 if(error){$('#entryError').textContent=error;field.focus();return}
 const earned=ok?10+2*r.streak:0;
 r.points+=earned;r.streak=ok?r.streak+1:0;r.high=max(r.high,r.streak);
 if(ok)r.correct++;
 r.answers.push({ok,pick,earned});
 sound(ok?[523,659,784+40*r.streak]:[349,294]);
 question()
}
function nextQuestion(){
 if(!playing()||leaving||match.answers.length<=match.at)return;
 if(match.at===4){finish();return}
 match.at++;match.draft='';match.hint=false;question()
}
function scoreTable(r){
 let data={};try{data=JSON.parse(localStorage.getItem('dew.codes.v1'))||{}}catch{}
 let board=data[r.code]||{};board[slot]=max(board[slot]||0,r.points);
 data[r.code]=board;
 try{localStorage.setItem('dew.codes.v1',JSON.stringify(data))}catch{}
 return '<details open><summary>On this device · '+r.code+'</summary>'+Object.entries(board).sort((a,b)=>b[1]-a[1]).map(([i,v])=>'<div class="scoreline">'+profiles[i]+'<b>'+v+' pts</b></div>').join('')+'</details>'
}
function finish(){
 const r=match;
 if(r.finished||r.answers.length!==5)return;
 r.finished=true;
 let win=r.correct>=aims[r.id],caught=win&&!done(r.id);
 if(win&&allCount()===30)recordStamp(r);
 if(r.correct===5)M.crowns[r.id]=true;
 if(caught){
   M.pets[r.id]=true;S.follow=r.id;
   let p=nearbyHome();if(!p||dist(p,hero)>meetRange)p={x:pals[r.id].x,y:pals[r.id].y};
   let pet=pals[r.id];pet.x=p.x;pet.y=p.y;pet.goal=null;
   burst(p,'#ff92ab');S.tracked=-1;
 }
 let key=M.level+'-'+M.topic;
 let s=M.stats[key]??={level:M.level,topic:M.topic,top:0,hits:0,tries:0};
 const before=balance();S.wallet.points+=r.points;r.coins=balance()-before;
 M.xp+=r.points;M.rounds++;M.best=max(M.best,r.high);s.hits+=r.correct;s.tries+=5;s.top=max(s.top,r.correct);
 if(r.code)r.table=scoreTable(r);
 else{
   const improved=s.soloBest!=null&&r.points>s.soloBest;
   s.soloBest=max(s.soloBest||0,r.points);
   s.soloRounds=(s.soloRounds||0)+1;
   r.table='<div class="solo-best">'+badge((improved?'New solo best! ':'Solo best · ')+s.soloBest+' / 70 pts','mint')+'</div>'
 }
 r.caught=caught;r.win=win;
 save();updateHUD();sound(win?[392,523,659,784,1047]:[392,494,523],.12);results()
}
function results(){
 let r=match,n=nameOf(r.id),perfect=r.correct===5;
 const opened=r.caught&&count()===6&&isle<4;
 let msg=r.caught&&allCount()===30?'All 30 pets collected!':r.caught?(count()===6?'All six pets collected!':n+' joined you!'):r.win?'You won!':'Keep going!';
 page(msg,`<div class="center result ${r.win?'won':''}">${perfect?'<div class="prize">♛</div>':''}${face(r.id)}<div class="stars">${'★'.repeat(r.correct)+'☆'.repeat(5-r.correct)}</div>
 <h2>${r.correct}/5 · ${r.points} points</h2><p>${perfect?'Perfect round! You earned a crown.':r.win?'Trail complete!':'Get '+aims[r.id]+' right to win. You can try again.'} +${r.points} XP</p>
 ${r.caught?'<p>'+n+' will follow you around the island.</p>':''}</div>
 ${opened?'<div class="mission center"><h2>'+islands[isle+1].title+' unlocked!</h2><p>Six new friends are waiting. Come back here any time via the island map.</p>'+btn('Sail to '+islands[isle+1].title,'sail'+(isle+1))+'</div>':''}
 ${allCount()===30?'<div class="mission"><h2>'+(r.caught?'Medal challenges unlocked!':r.medal?'★ '+islands[isle].title+' medal earned!':r.stamp?'Stamp from '+n+'!':'Medal challenge')+'</h2><p>'+(r.medal?'You have '+medalCard().won+' here. Start a new set whenever you like.':medalCard().stamps.length+'/6 stamps · Win a rematch with each pet here to earn a medal.')+'</p></div>':''}
 ${allCount()===30?control(crownCount()===30?'★ All 30 crowns earned!':'Hunt for crowns · '+crownCount()+'/30','map','secondary wide'):''}
 <div class="payout"><span>+${r.coins} ${r.coins===1?'coin':'coins'} · ${balance()} saved</span>${done(r.id)?control('Pet shop','care'+petKey(isle,r.id),'soft'):''}</div>
 ${r.table}
 ${r.correct<5?control('Review missed questions','review','secondary wide'):''}
 ${r.win?control('Choose next pet','journal',opened?'secondary wide':'cta'):btn(r.code?'Try a solo round':'Try a fresh round','battle')}
 <div class="split">${control('Change topic','levels')+control('Back to island','close')}</div>
 ${r.win?control(r.code?'Play solo':'Play another round','battle','link wide'):''}`)
}
function review(){
 let r=match;
 page('Try these again',r.qs.map((q,i)=>r.answers[i].ok?'':`<div class="review"><b>${formatMath(q.prompt)}</b><p>You typed ${r.answers[i].pick}. The answer is ${q.answer}.</p><p>${q.work}</p></div>`).join('')+btn('Back to results','results'))
}
function confirmLeave(){
 keepDraft();
 if(leaving){leaving=false;question();return}
 leaving=true;
 page('Leave the trail?',`<p>This round is unfinished. Leave now and its points won’t count.</p>${btn('Keep playing','resume')+control('Leave round','exit','link wide')}`)
}
function questKey(e,k){
 if(e.target?.id==='code'&&k==='enter'){e.preventDefault();lobby(e.target.value.trim());return true}
 if(!playing()||leaving)return false;
 if(k==='escape'||k==='tab')return false;
 if(k==='h'&&!e.isComposing){e.preventDefault();if(!e.repeat)toggleHint();return true}
 if(e.target?.id==='entry'){
  if(k==='enter'&&!e.isComposing){e.preventDefault();if(!e.repeat)answer()}
  return true
 }
 if((k==='enter'||k===' ')&&match.answers.length>match.at){e.preventDefault();if(!e.repeat)nextQuestion();return true}
 return false
}
function afterSoloChoice(){
 if(directBattle&&pals[chooseFor]){
  directBattle=false;activePet=chooseFor;beginRound()
 }else palDialog(chooseFor)
}
function questAction(a){
 if(shopAction(a))return true;
 if(encounterAction(a))return true;
 if(a==='classWalk'){walkTo(activePet,classTicket);return true}
 if(a==='chooseHost'||a==='classPets'){
  page('Choose a pet','<p>Pick a partner for your class match.</p><div class="pets">'+pals.map(m=>petTile(m.id,a==='chooseHost'?'hostpet':'opponent')).join('')+'</div>');
  return true
 }
 if(a==='continueSolo'&&M.solo){
   M.level=M.solo.level;M.topic=M.solo.topic;save();updateHUD();afterSoloChoice();return true
 }
 if(a==='host'){chooseLevel(chooseFor,true);return true}
 if(a==='levels'){chooseLevel(chooseFor,false);return true}
 if(a==='relevel'){chooseLevel(chooseFor,hosting,directBattle);return true}
 if(a.startsWith('level')){chooseTopic(+a.slice(5));return true}
 if(a.startsWith('topic')){M.topic=+a.slice(5);M.level=draft;save();updateHUD();
   if(hosting){hosting=false;activePet=chooseFor;lobby(codeFor())}
   else afterSoloChoice();
   return true}
 if(a==='stats'){scores();return true}
 if(a==='profiles'){profilePage();return true}
 if(a.startsWith('switch')){
   save();if(!saveOK)return true;
   try{localStorage.setItem('dew.math.slot',a.slice(6));location.reload()}catch{saveOK=false;profilePage()}
   return true
 }
 if(a==='battle'){beginRound();return true}
 if(a==='join'){chooseFor=activePet;classPage();return true}
 if(a==='create'){lobby(codeFor());return true}
 if(a==='enter'){lobby($('#code').value.trim());return true}
 if(a.startsWith('start')){beginRound(a.slice(5));return true}
 if(a==='hint'){toggleHint();return true}
 if(a==='slash'||a==='space'){addSymbol(a==='slash'?'/':' ');return true}
 if(a==='next'){nextQuestion();return true}
 if(a==='review'){review();return true}
 if(a==='results'){results();return true}
 if(a==='exit'){match=null;leaving=false;closePanel();return true}
 if(a==='resume'){leaving=false;question();return true}
 return false
}
$('#match').onclick=()=>{activePet=residents()[0]?.id??(S.tracked>=0?S.tracked:0);chooseFor=activePet;classPage()};
size();mark();goal();paint();requestAnimationFrame(frame);
