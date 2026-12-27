// Dewdrop Island • pixel puppets. Each row is a strip of one-pixel-high paint.
(() => {
  const ink = {
    k:'#38283b', w:'#fffdf4', c:'#fff2bf', p:'#f7887a', r:'#dc4847',
    R:'#9f3e48', H:'#ffb55c', f:'#ffd099', h:'#e88a61', a:'#ab5250',
    y:'#ffda61', Y:'#ed9b32', b:'#aa572c', B:'#753a33', j:'#502f37',
    q:'#8d4943', u:'#2a6064', v:'#318c8c', t:'#4ec6ae', T:'#9be9bd',
    g:'#397253', G:'#71bd48', l:'#c9ef66'
  };
  function stamp(x,y,map,palette=ink){
    const runs=[];
    map.forEach((line,row)=>{
      for(let i=0,end;i<line.length;i=end){
        const ch=line[i];
        end=i+1;
        while(line[end]===ch) end++;
        if(ch!=='.') runs.push([palette[ch],x+i,y+row,end-i]);
      }
    });
    return (ctx,dx=0,dy=0)=>{
      for(const [color,i,j,n] of runs){
        ctx.fillStyle=color;
        ctx.fillRect(i+dx,j+dy,n,1);
      }
    };
  }
  function at(ctx,x,y,flip){
    ctx.save();
    ctx.translate(Math.round(x),Math.round(y));
    if(flip)ctx.scale(-1,1);
  }
  function rect(ctx,x,y,w,h,color){
    ctx.fillStyle=color;
    ctx.fillRect(x,y,w,h);
  }
  function eyes(ctx,x,y,dist,blink,high=3){
    for(const i of [x,x+dist]){
      if(blink) rect(ctx,i-1,y+1,3,1,ink.k);
      else {
        rect(ctx,i,y,2,high,ink.k);
        rect(ctx,i,y,1,1,ink.w);
      }
    }
  }
  const hat=stamp(-12,-30,[
    '.........BBBBBB',
    '.......BByyyyyyBB',
    '......ByycccyyyyyB',
    '.....ByycyyyyyyYyYB',
    '.....ByyyyyYyyyyYYB',
    '....BByYyyyyYyyYYyBB',
    '...ByBRRRrrrrrrRRRByB',
    '..ByyBrrppprrrrrRRByYB',
    '.BycyyBBRRRRRRRRBByyyYB',
    'ByccyyyyBBBBBBBByyyYyyYB',
    'ByyYyyyyyyyyyyyyyyYyyYYB',
    '.BBYYyyyYyyyyyyYyyyYYBB',
    '...BBBBYYYYYYYYYYBBBB',
    '.......BBBBBBBBBB'
  ]);
  const sprig=stamp(3,-29,[
    '.....gggg',
    '....gllGg',
    'gg.gllGGg',
    'glgglGGg',
    'gGlgGGg',
    '.ggggg',
    '..g'
  ]);
  const face=stamp(-9,-20,[
    '..kkkkkkkkkkkkkk',
    '.kjjjjjjjjjjjjjjk',
    '.kjjjjjjjjjjjjjjk',
    'kjjqqjjjjjjjjjqjjk',
    'kjjjjjjhhjjhhhjjjk',
    'kjjjjhhffhffffhjjk',
    'kjjjfffffffffffjjk',
    'khjjfffffffffffjhk',
    'kfhfppffffffppfhfk',
    '.kjhffffaaffffhjk',
    '..kjhhffffffhhjk',
    '...kkkhhhhhhkkk'
  ]);
  const profile=stamp(-9,-20,[
    '..kkkkkkkkkkkkk',
    '.kjjjjjjjjjjjjjk',
    'kjjjjjjjjjjjjjjjk',
    'kjjqjjjjjjjjjqqjk',
    'kjjjjqqjjjjjjhjjk',
    'kjjjjjjjjjjjhhfhk',
    'kjjjjjjjhhjfffffk',
    'kjjjjjjkhfffffffhk',
    '.kjjjjjkffhfppffhk',
    '.kjjjjjjhhffffahk',
    '..kkjjjjjhhffffk',
    '....kkkkkhhhhhk'
  ]);
  const back=stamp(-9,-19,[
    '..kkkkkkkkkkkkkk',
    '.kjjjjjjjjjjjjjjk',
    'kjjjjjjjjjjjjjjjjk',
    'kjjjjjjjjjjjjjjjjk',
    'kjjqqjjqqjjjqqjjjk',
    'kjjjjjjjjjjjjjjjjk',
    'khjjjjjjjjjjjjjjhk',
    'kfhjjjjjjjjjjjjhfk',
    '.kjjjkjjjjjjkjjjk',
    '..kkkjjjkkjjjkkk',
    '.....kkk..kkk'
  ]);
  const shirt=stamp(-7,-10,[
    '...kkkkkkkk',
    '..kcbrRrrbck',
    '.kwybrrrrbywk',
    '.kcctrrRRtcck',
    '.kyutYrrYtuyk',
    '..kuvttttvuk',
    '..kuvttttvuk',
    '..kuvvvvvvuk',
    '...kkkkkkkk'
  ]);
  const sideShirt=stamp(-5,-10,[
    '.kkkkkkkk',
    'kcccccbbcrk',
    'kcccccbbrRrk',
    'kvcbccbbcck',
    'kuvbvvbbtvk',
    'kuvtttYYvvk',
    'kuvvttttvuk',
    '.kuvvvvvuk',
    '..kkkkkkk'
  ]);
  const sack=stamp(-6,-10,[
    '..kkkkkkkk',
    '.kbYYYYYYbk',
    'kbYHHHHHHYbk',
    'kbYYYYYYYYbk',
    'kbbbbccbbbbk',
    'kBYbbYYbbYBk',
    'kBYbbbbbbYBk',
    '.kBbbbbbbBk',
    '..kkkkkkkk'
  ]);
  const bagSide=stamp(-8,-10,[
    '.kkkk',
    'kbYHYk',
    'kbYYbk',
    'kbbYYk',
    'kBYbbk',
    'kBYbbk',
    'kBbbbk',
    '.kBBk',
    '..kk'
  ]);
  const arm=stamp(-8,-7,['.kkk','kwcck','kcyyk','khfhk','.khk','..k']);
  const boot=stamp(-5,-4,['kuuvk','kYbbk','kYbbk','kkkkk']);
  window.drawHero=(ctx,x,y,dir,walk,t)=>{
    const side=dir==='left'||dir==='right', up=dir==='up';
    const stride=walk?Math.sin(t*14):0, bob=walk?-Math.round(Math.abs(stride)*1.5):0;
    const blink=(t+1)%4.1<.115;
    at(ctx,x,y,dir==='left');
    const a=Math.round(stride*(side?3:1));
    boot(ctx,side?2+a:0,stride>.35?-2:0);
    boot(ctx,side?4-a:5,stride<-.35?-2:0);
    ctx.translate(0,bob-2);
    if(side){
      sideShirt(ctx);
      bagSide(ctx);
      arm(ctx,6+a);
    }else{
      shirt(ctx);
      arm(ctx,0,-a);
      arm(ctx,11,a);
      if(up)sack(ctx);
    }
    ctx.translate(0,!walk&&Math.sin(t*2.8)>.65?2:1);
    if(up)back(ctx);
    else if(side){
      profile(ctx);
      if(!blink){
        rect(ctx,5,-14,2,3,ink.k);
        rect(ctx,5,-14,1,1,ink.w);
      }else rect(ctx,4,-13,3,1,ink.k);
    }else{
      face(ctx);
      eyes(ctx,-5,-14,8,blink);
    }
    hat(ctx,side?1:0,up?2:0);
    sprig(ctx,side?-11:up?-14:0,up?2:0);
    ctx.restore();
  };

  // Reuse hue roles across the six families. Each gets its own local outline.
  const palettes=[
    ['255855','358e70','59ca8e','88e7a6','c5f7b0','fffae0','76c33d','cdef63'],
    ['364b81','4174b1','5ab4e2','84d9f9','c1f3ff','f1ffff','e86998','ffb8ce'],
    ['813d35','c35c28','f09428','ffbf42','ffe473','fff4cd','a84537','ff9959'],
    ['503465','845199','aa7fd0','d5a0ed','f3c4ff','fff2e5','5b5cbe','98cbff'],
    ['653235','a94b39','df7954','ffa961','ffd991','fff4cd','c2333e','ff5b45'],
    ['214865','2c7180','30a698','53dac2','98f2d5','fff3c3','ec8a35','ffd54a']
  ].map(colors=>Object.assign({},ink,Object.fromEntries(
    [...'osdmefan'].map((ch,i)=>[ch,'#'+colors[i]]))));
  const piece=(id,x,y,map)=>stamp(x,y,map,palettes[id]);
  const sprout=piece(0,-9,-23,[
    '.ooo..........ooo',
    'ogllo........ogGlo',
    'oglGGo......ogGlGo',
    'ogGlGGo....ogGlGGo',
    '.ogGlGo....oGlGgo',
    '.ogGlGGo..ogGlGgo',
    '..oggGgo..ogGGgo',
    '...ogggo..ogggo',
    '....ooo....ooo'
  ]);
  const bun=piece(0,-8,-17,[
    '.....oooooo',
    '...ooeeeeeeoo',
    '..oeeeemmemmmo',
    '.oeeemmmmmmmmdo',
    '.oemmmmeemmmmdo',
    'oemmmmeffemmmmdo',
    'ommmmeffffemmmdo',
    'ommmffffffffmmdo',
    'odppffffffffppdo',
    'odmffffkkffffmdo',
    '.odmeffffffemdo',
    '..osdmmeemmdso',
    '..omdooaaoodmo',
    '..osommaammoso',
    '...osdffffdso',
    '....oooooooo'
  ]);
  const tailBun=piece(0,-10,-8,['.ooo','oefeo','oemmo','omddo','.ooo']);
  const frills=piece(1,-12,-17,[
    '..oo................oo',
    '.oanoo............oonao',
    '..oannoo........oonnao',
    '...oaanno......onnaao',
    '.ooooaaaao....oaaaaoooo',
    'oannnnaao......oaannnnno',
    'oaaaanano......onanaaaao',
    '.oooaaano......onaaoooo',
    '..oannao........oannao',
    '.oannao..........oannao',
    '.oaaao............oaaao',
    '..ooo..............ooo'
  ]);
  const axolotl=piece(1,-9,-17,[
    '.......oooo',
    '.....ooeeemooo',
    '...ooeeemmmmddo',
    '..oeewemmmmmmmdo',
    '.oeemmmmmeemmmddo',
    '.ommmmmmmmmmmmmdo',
    'ommmeemmmmmmeemmdo',
    'ommmmmmmmmmmmmmmdo',
    'odmppmeeffeemppmdo',
    'odmmeffkffkffemmdo',
    '.odmefffkkfffemdo',
    '..osdeeffffeedso',
    '...omdmmmmmmdmo',
    '...osomffffmoso',
    '....osdeffedso',
    '.....oooooooo'
  ]);
  const fin=piece(1,-12,-9,['.oo','oeno','omneo','omdaoo','oddmddo','.oosso','...oo']);
  const foxTail=piece(2,-14,-14,[
    '...oo',
    '..ofo',
    '.offfo',
    'offfffo',
    'offfefo',
    'ofefeeo',
    'oeeeemo',
    'omemmmo',
    'ommmmdo',
    '.ommdsso',
    '.odddssoo',
    '..osssddso',
    '...oooooo'
  ]);
  const ears=piece(2,-8,-21,[
    '..o..........o',
    '.omo........omo',
    '.oemo......omeo',
    'oemamo....omameo',
    'oemnao....oanmeo',
    'oemnaao..oaanmeo',
    'odmaaaoddoaaamdo',
    'osdddmddddmdddso'
  ]);
  const fox=piece(2,-10,-17,[
    '........oo',
    '......ooeeoo',
    '.....oeeeemeo',
    '....oeeemmmmmo',
    '...oeemmmmmmmmmoo',
    '..oemmmmemmemmmddo',
    '..ommmmefmmfemmddo',
    'o.ommmmmmffmmmmmdo.o',
    'ofdmppmmffffmmppdffo',
    '.offfeffekkeffefffo',
    '..offffffffffffffo',
    '.oeeffffffffffffeeo',
    '..oodeeeffffeeedoo',
    '....odmfeffefmdo',
    '....odddfeefdddo',
    '.....oooooooooo'
  ]);
  const wingRows=[
    '.oooo..............oooo',
    'oannnoo..........oonnnao',
    'onwwnmmo........ommnwwno',
    'onwmmmdso......osdmmmwno',
    'oanmmfedso....osdefmmnao',
    '.oadddddao....oadddddao',
    '..osaaaaao....oaaaaaso',
    '...oannnno....onnnnao',
    '..oammmmso....osmmmmao',
    '..onmffmdo....odmffmno',
    '..onmfmdso....osdmfmno',
    '...oamdao......oadmao',
    '....oooo........oooo'
  ];
  const wings=[0,1,2].map(i=>piece(3,-12+i,-16,wingRows.map(row=>row.slice(0,12-i)+row.slice(12+i))));
  const feelers=piece(3,-7,-22,[
    '.oo........oo',
    'oyyo......oyyo',
    '.ooo......ooo',
    '...o......o',
    '....o....o',
    '....o....o'
  ]);
  const moth=piece(3,-7,-17,[
    '.....oooo',
    '...ooeeeeoo',
    '..oeewemmemo',
    '.oeeemmmmmddo',
    '.oemmmmmmmmdo',
    'ommmeffffemmdo',
    'ommeffffffemdo',
    'omeffffffffedo',
    'odppffffffppdo',
    '.odfffkkfffdo',
    '..ofeffffefo',
    '.oeeffeefeeeo',
    '..oodeffedoo',
    '....oammo',
    '....onndo',
    '.....ooo'
  ]);
  const cap=piece(4,-11,-22,[
    '........oooooo',
    '.....ooonnwnnnooo',
    '....onfffnnnnnaaano',
    '...onffffnnnnaaffao',
    '..onnffnnnnnnaaaffao',
    '.onnnnnnnnnnnaaaaaaao',
    '.ofnnnnffffnaaaafffao',
    'offnnnaffffaaaaaffffao',
    'oaaaaaaaffaaaaaaaaaaao',
    '.ooooaaaaaaaaaaaaoooo',
    '.....oooooooooooo'
  ]);
  const bear=piece(4,-9,-16,[
    '.oooo........oooo',
    'oeeemoooooooomeeeo',
    'omammmeeeemmmmmamo',
    'odamemmmmmmmmmmado',
    '.osmemmmmmmmmmdso',
    '.ommmmmmmmmmmmmdo',
    '.ommmmmmeemmmmmdo',
    '.odppmeffffemppdo',
    '.odmmeffkkffemmdo',
    '..odmeffffffemdo',
    '...odmeeffeemdo',
    '...omddemmeddmo',
    '...osooffffooso',
    '....osdeffedso',
    '.....oooooooo'
  ]);
  const horns=piece(5,-9,-22,[
    '....o........o',
    '...ono..oo..ono',
    '...ono.ono..ono',
    '...oanoono.oano',
    'o..oannoononnao..o',
    'ooodaanmmaannadooo',
    'oemmdddddddddddmmo',
    '.ommsdddddddddsmo',
    '..ooo........ooo'
  ]);
  const dragonTail=piece(5,-13,-11,[
    '.oo',
    'onno',
    'onao',
    '.oo..o',
    '.odoono',
    '.omdoano',
    '.ommddo',
    '..ommdso',
    '...oddsso',
    '....ooooo'
  ]);
  const dragon=piece(5,-8,-17,[
    '......oooo',
    '....ooeeemoo',
    '..ooeeeemmmdoo',
    '.oemwemmmmmmddo',
    '.ommmeeemmeemdo',
    'ommmmmmmmmmmmmdo',
    'ommmmmmmmmmmmmdo',
    'ommmeeffffeemmdo',
    'odppeffffffeppdo',
    '.odfffsffsfffdo',
    '..oeeffkkffeeo',
    '..odmmeeefmmdo',
    '..omddffffddmo',
    '..osoefeeefoso',
    '...osdefffdso',
    '....oooooooo'
  ]);
  const bodies=[bun,axolotl,fox,moth,bear,dragon];
  const feet=palettes.map(p=>stamp(-6,-5,['.oo','oooo','omdo','oedo','oooo'],p));
  window.drawPal=(ctx,id,x,y,flip,walk,t,wear)=>{
    const phase=t*3+id;
    const step=walk?Math.sin(t*13+id):0, a=Math.round(step);
    const twitch=Math.round(Math.sin(phase*1.5));
    const blink=(t+id*1.43)%3.65<.1;
    const hover=id===3;
    at(ctx,x,y,flip);
    if(!hover){
      feet[id](ctx,0,Math.min(0,a*2));
      feet[id](ctx,8,Math.min(0,-a*2));
    }
    ctx.translate(0,hover?-2+Math.round(Math.sin(phase)*1.4):
      walk?-1-Math.round(Math.abs(step)):(Math.sin(phase)>.64?-2:-1));
    switch(id){
      case 0: tailBun(ctx,0,twitch);sprout(ctx,0,Math.max(0,twitch));break;
      case 1: fin(ctx,0,twitch);frills(ctx,0,twitch);break;
      case 2: foxTail(ctx,0,twitch);ears(ctx,0,Math.max(twitch,0));break;
      case 3: {
        const flutter=Math.sin(t*12);
        const lift=Math.round(flutter);
        wings[1-lift](ctx,0,-lift);
        feelers(ctx);
        break;
      }
      case 4: cap(ctx);break;
      case 5: dragonTail(ctx,0,twitch);horns(ctx);break;
    }
    bodies[id](ctx);
    eyes(ctx,-5,id===4?-10:-11,8,blink);
    if(wear>=0)drawWear(ctx,id+0,wear);
    ctx.restore();
  };
})();
