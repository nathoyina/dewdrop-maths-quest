// Sunlit companions. Each pattern starts at its upper left pixel.
// Symmetric patterns describe the left half, ending at the centre line.
(() => {
  const common = {
    k:'#352437',w:'#fffef5',c:'#fff1c4',p:'#ff8d96',r:'#e94257',
    b:'#8b4837',y:'#ffda4d',h:'#ff9835',g:'#33855b',l:'#9fe957',
    t:'#39cbb2',u:'#156b86',a:'#91f2f7',v:'#8561b8',f:'#ffcf95'
  };
  const colors = [
    '702f40 cc3848 ff6252 ffad74', // crab
    '215264 25a595 5fe3b3 beffd2', // turtle
    '783d30 f1a521 ffda28 fff599', // duck
    '742e64 da4c8b ff84ac ffbadc', // seahorse
    '4b3377 9466d4 c49afa eed1ff', // octopus
    '223775 3572c9 54aafa 9deaff', // ray
    '472639 ce771e ffc32b fff28d', // bee
    '592a30 a04426 d47438 f6a55d', // squirrel
    '245346 62ab3d 9de250 e1ff8c', // frog
    '662d35 d35b24 ff973a ffd182', // kitten
    '242960 3443b4 387df5 68dfff', // peacock
    '743451 df4879 ff88aa ffcad7'  // cow
  ].map(row=>{
    const [o,d,m,e]=row.split(' ').map(s=>'#'+s);
    return {...common,o,d,m,e};
  });
  function pattern(x,y,rows,pair=false){
    const runs=[];
    rows.split(' ').forEach((s,i)=>{
      if(pair) s+=s.split('').reverse().join('');
      for(let j=0,end;j<s.length;j=end){
        end=j+1;
        while(s[end]===s[j]) end++;
        if(s[j]!=='.') runs.push([s[j],x+j,y+i,end-j]);
      }
    });
    return (ctx,p,dx=0,dy=0)=>{
      for(const [ch,x,y,n] of runs){
        ctx.fillStyle=p[ch];
        ctx.fillRect(x+dx,y+dy,n,1);
      }
    };
  }
  const half=(y,rows)=>pattern(-rows.indexOf(' '),y,rows,true);
  const shell=pattern(-6,-22,
    '.....oooooo ...oocccccfoo ..occwwfffhhho .ocwffbbbbbfhho .ocffbfffffbhho ocffbfhhbbfhbho ocfhbfhbfhbfhbo offhbfhbffbfhbo ohffhbfbbbfhhbo .ohhhbffffhhbo .obhhhbbbbhbbo ..oobbbbbboo');
  const claw=pattern(-13,-12,'..oo .oeo.o ommoomo ommmemo odmmmdo .odmdo ..odo ..oddoo ...oooo');
  const crab=half(-13,
    '...ooo.. ..oeeeo. .oemmmmo .ommmmmm ommmmmmm omppmomm odmmmeeo .odmcccc ..oddeee ...ooooo');
  const carapace=half(-18,
    '......oooo ....oolllg ...olggggl ..oglggllg .ogggggggg .oglgggggg ogglgggggl oggggggggg ogllggllll occccccccc .obbbbbbbb ..oooooooo');
  const paddle=pattern(-12,-8,'...ooo ..ommd .oemmd oemmd oemdo omdo ooo');
  const turtle=half(-14,
    '...ooooo ..oeeeem .oewmmmm oemmmmmm ommmmmmm ommmmmmm omppmkmm .odmeekk ..oddddd ..omoccc .oemofcc .oddobff ..oooooo');
  const duck=half(-21,
    '......oo .....oem ...ooomm ..oeeeem .oewmmmm .oemmmmm ommmmmmm ommmmmmm ommmmmmm ommmmbbb omppbhhh .ommbbbb ..ommbhh ...odmbb ..omowww ..odowcc ...odccc ....oooo');
  const duckWing=pattern(-10,-9,'..oooo .oememo oememmo ommmmd ooddo ..oo');
  const crest=pattern(-3,-22,'..oo.o .oyoyoo .ohyyho oyyyyho .ohhho ..ooo');
  const horseFin=pattern(2,-12,'....ooo ..ooyyo .oyyyho .ohhho .oyyyo .ohhho ..ooo');

  const curl=pattern(-5,-10,
    '..ooooooo. .omcccmdo. .omfffmdo. .omcccmdho. ..omffmdoo.ooo ..odmmdo..oemo ...odmdo.oomdo ....ommo.oodmo ....odmmo.omdo .....odmmmmdo ......oooooo');
  const horse=pattern(-9,-19,
    '.....oooooo ...ooeeeeemoo ..oewemmmmmmdo .oemmmmmmmmmdho .ommmmmmmmmmdo oommmmmmmmmmdho oeeeemmmmppmdo ommmemmmmmmmdo oodddeeeemddo ..ooooodddoo');
  const octo=half(-19,
    '....ooooo ...oeeeem ..oewemmm .oewmmmmm .oemmmeem oemmmmemm ommmmmmmm ommmmmmmm ommmmmmmm odppmmmmm .odmmmkmm ..odmmmkk ...odddmm ...ommmmd ...omemmd ....odddo .....ooo.');
  const tentacle=pattern(-13,-10,
    '......oo .oo..omo oeeoommo omeemmdo .odmmdoo ..oooomo ....omo ....omo .....o');
  const rayTail=pattern(0,-18,'.......oo ......oeo ......omo ......odo .....omo ....omdo ...omdo .oomdo ommdo oooo');
  const wing=pattern(-13,-14,
    'o........ oeoo..... ommeoooo. ommemmmmo .ommmeemm .odmmemmm ..odmmmmm ...oddmmm .....oddd ......ooo');
  const ray=half(-14,
    '.....ooo ...ooeee ..oemmmm .oemmeem .ommmmmm ommmmmmm ommeeeew .owppwkw .oewwwkk ..oeeeew ..oeoooo ..oo....');
  const feelers=half(-22,
    '..oo... .oyyo.. .oddo.. ..oook. .....ko');
  const wings=pattern(-12,-17,
    '..ooo .owwwo owaawwo oawawao .oawwao ..oaaao .owwwao .oaawao ..oaao ...oo');
  const bee=half(-18,
    '....oooo ..ooeeee .oewmmmm .oemmmmm ommmmmmm ommmmmmm ommmmmmm ommmmemm odppmkmm .odmmmkk ..oooooo ..ommmmm ..odmmmm ...okkkk ...okkkk ....odmm .....ooo .......k');
  const tail=pattern(1,-21,
    '....ooooo ..ooeeeeeo .oewccccceo .oecfffeeeo oecfeemmmmeo oeffemmmmdmo ofeemdooodmo oeemdommodmo oemmdooodmmo .ommddddmmo .odmmmmmemo ..odddmmemo ...ooommemo ...oommmdmo ..ommmmdmo .ommmdddo .odddooo ..ooo');
  const squirrel=half(-20,
    '..ooo... .oemeo.. .opmmooo .opmmeee .oemmmmm .ommmmmm ommmmmmm ommmmmmm ofmmmffc ocppfcck occccccb .ofccccc ..oodddd ..ommocc ..oddobb ...odmmb ....oooo');
  const acorn=pattern(-3,-7,'...o. .ooooo obbbbbo ooobooo .ohffo .obho ..oo');
  const daisy=pattern(0,-22,
    '..ggg ..gwg.g gggwgglg gwwyywg .gwywwg ..gwgg .glgg ..gg');
  const frog=half(-17,
    '..oooo... .oeeemo.. oewmmmeoo oemmmmmmm ommmmmmmm ommmmmmmm ommmmmmmm omppmmmmm .ommeekee ..odccckk ..omowccc ..omoewcc .oedoofcc .oddooooo ..oo.....');
  const frogLeg=pattern(-11,-8,'..ooo .oemo oemmo ommdo omdo .odooo oeemmmo ooooooo');
  const catTail=pattern(5,-14,
    '....oo ...occo ...occo ...oddo ...ommo ...ommo ...oddo ..ommo ..omdo .oddo ommo odo oo');
  const kitten=half(-21,
    '.oo..... .oemo... .oemmooo .oepmmdm .opmmmdm ommmmdmd oddmmmmd ommmmmmm ommmmmcc odmmmccc omppcccb .ofcckcc ..odcckk ...ooooo ..omoccw ..odofcc ...odofc ....oooo');
  const feather=pattern(-3,-22,
    '..gggg .gllltg gltuuutg gtummmut gtumemut .gtuuutg ..gtttg ...ggg ....g');
  const fan=half(-19,
    '...gggg...... ..gllltg..... .gltuutg..... .gtummutg.... .gtumuutg.... ..gttttgg.... ...ggggtg.... .gggggtttg... gllltggttg... gltuuutgtg... gtummmutgg... gtumemutg.... .gtuuutg..... ..ggggg......');
  const crown=half(-23,'..oo.. .oeeo. .ommok ..ookk ....kk');
  const peacock=half(-17,
    '...oooo ..oeemm .oemmmm oewwmmm owwwmmm owwwmmm oewwmbb .ommbyy ..odmbh ..odmmm .ouoemm .otoemm .ouommm ..ooddd ....ooo');
  const horns=half(-21,
    '....oo...... ...oco...... ...ofo...... ...offoooooo .ooooommmmmm ommeommmmmmm .opppommmmmm ..oddodddddd ...oooooo...');
  const cow=pattern(-8,-18,
    '.....oooooo ...oowwwwwmoo ..owwwwwwmmmmo .owwwwwwmmmmmo .owmmmwwwmmmmmo owwmmmwwwwmmmmoo owmmmmwwwwwmmmwo owmmmmwwwwwwwwwo owwmmwwwwwwwwwwo oewppeerreeppweo .oeemmmmmmmmeeo ..oodddmmdddoo ...owwwwwmmmo ..owmwwwmmmmwo ..oemwwwmmmeeo ...oeeeeeeeeo ....oooooooo');
  const muzzle=pattern(-5,-10,'.oooooooo oeppppppeo omdommodmo ommmmmmmmo .oddddddo ..oooooo');
  const paw=pattern(-6,-6,'oooo oooo ommo oemo oddo oooo');
  const foot=pattern(-6,-5,'..ooo ..ooo .ohhho ohhhho ooooo');
  const hoof=pattern(-6,-5,'oooo oeeo owwo okko oooo');
  function eyes(ctx,y,blink,x=-5,dist=8){
    for(const i of [x,x+dist]){
      ctx.fillStyle=common.k;
      if(blink)ctx.fillRect(i-1,y+1,3,1);
      else{
        ctx.fillRect(i,y,2,3);
        ctx.fillStyle=common.w;
        ctx.fillRect(i,y,1,1);
      }
    }
  }
  window.drawSunPet=(ctx,id,x,y,flip,walk,t,wear)=>{
    const p=colors[id];
    if(!p)return;
    const phase=t*3+id, step=walk?Math.round(Math.sin(13*t+id)):0;
    const twitch=Math.round(Math.sin(phase*1.5)), flutter=Math.round(Math.sin(14*t));
    const blink=(t+id*1.43)%3.65<.11;
    const draw=(piece,dx=0,dy=0)=>piece(ctx,p,dx,dy);
    function pair(piece,lift=0,stride=0){
      draw(piece,0,lift+Math.min(0,stride));
      ctx.save();
      ctx.scale(-1,1);
      draw(piece,0,lift+Math.min(0,-stride));
      ctx.restore();
    }
    ctx.save();
    ctx.translate(Math.round(x),Math.round(y));
    if(flip)ctx.scale(-1,1);
    const hover=id===3||id===5||id===6;
    if(!hover&&id!==8)pair(id===2||id===10?foot:id===11?hoof:paw,0,step*2);
    const lift=walk?Math.abs(step):+(Math.sin(phase)>.65);
    if(id===8)pair(frogLeg,0,step*2);
    ctx.translate(0,hover?-2+Math.round(Math.sin(phase)):-lift);
    const face=(...args)=>eyes(ctx,args[0],blink,...args.slice(1));
    switch(id){
      case 0: draw(shell);pair(claw,twitch,step);draw(crab);face(-11);break;
      case 1: draw(carapace);pair(paddle,twitch,step);draw(turtle);face(-11);break;
      case 2: pair(duckWing,twitch,step);draw(duck);face(-15);break;
      case 3: draw(curl,twitch,-1);draw(horseFin,-1,twitch);draw(crest,-1);draw(horse);face(-15,-6,7);break;
      case 4: pair(tentacle,twitch,step);draw(octo);face(-13);break;
      case 5: draw(rayTail,twitch);pair(wing,twitch);draw(ray);face(-10);break;
      case 6: pair(wings,flutter*2);draw(feelers);draw(bee);face(-13);break;
      case 7: draw(tail,0,twitch);draw(squirrel);face(-14);draw(acorn,0,-lift);break;
      case 8: draw(frog);face(-15,-6,10);draw(daisy,0,twitch);break;
      case 9: draw(catTail,Math.min(0,twitch));draw(kitten);face(-14);break;
      case 10: draw(fan,0,twitch);draw(feather);draw(crown);draw(peacock);face(-14);break;
      case 11: draw(horns,0,twitch);draw(cow);face(-12);draw(muzzle,0,1);break;
    }
    if(wear>=0)drawWear(ctx,id+6,wear);
    ctx.restore();
  };
})();
