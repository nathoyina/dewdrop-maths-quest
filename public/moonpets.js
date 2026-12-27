// Dewdrop Island • winter and moonlight companions
(() => {
  const ink = {
    k:'#2c2139', w:'#fffef5', f:'#eff8ff', i:'#c4dfef', s:'#86afcf',
    p:'#ff92a0', r:'#ec4558', R:'#a42e50', c:'#fff2ae', y:'#ffcd47',
    a:'#e68b2a', b:'#925030', n:'#38415e', e:'#626b90', d:'#252944',
    l:'#fab7f4', v:'#b27de5', V:'#7452aa', t:'#47e8ee', u:'#1395bc', h:'#bafffa'
  };
  // Rows in mirrored pieces run from the left edge to the centre seam.
  function paint(palette) {
    const colors={...ink,...palette};
    return (x,y,rows,mirror=false)=>{
      const strips=[];
      rows.forEach((row,j)=>{
        if(mirror) row=row+[...row].reverse().join('');
        for(let i=0,z;i<row.length;i=z){
          z=i+1;
          while(row[z]===row[i]) z++;
          if(row[i]!=='.') strips.push([colors[row[i]],x+i,y+j,z-i]);
        }
      });
      return (ctx,dx=0,dy=0)=>{
        for(const [color,i,j,len] of strips){
          ctx.fillStyle=color;
          ctx.fillRect(i+dx,j+dy,len,1);
        }
      };
    };
  }
  const pets=[];
  function pet(palette,rows,eyeRow,foot,spacing=5){
    const piece=paint(palette);
    const body=piece(-rows[0].length,-rows.length,rows,true);
    const paw=foot && piece(-6,-foot.length,foot);
    const design={body,paw,eyes:eyeRow-rows.length,spacing};
    pets.push(design);
    return piece;
  }
  const penguin=pet({o:'#24233f'},[
    '.....ooo',
    '...ooeee',
    '..oewenn',
    '.oennnnn',
    '.onnnenn',
    'onffffff',
    'onwwwwww',
    'onwwwwww',
    'onwwwwww',
    'onwwwwwa',
    'onppwway',
    '.oiffwwa',
    '.oRRrrrr',
    '.orppppr',
    'onnRRRRR',
    'onnowwww',
    'odnowwww',
    '.ooiffff',
    '..oooooo'
  ],7,['.oo..','oyyyo','oaaao','ooooo']);
  const scarf=penguin(2,-8,['.RRR','RrprR','.RrrR','.RrrR','.RyyR','.RrrR','..R.R']);
  const seal=pet({o:'#394666',m:'#dae8f4'},[
    '.....ooo',
    '...oowww',
    '..owwwff',
    '.owwffmm',
    '.owffmmm',
    'offmmmmm',
    'ofmmmmmm',
    'ommmmfww',
    'omppfwwk',
    'oimmfwww',
    '.oimfwww',
    '.osimfff',
    '..oifwww',
    '..omfwww',
    '..oiffff',
    '..osiiii',
    '...ooooo'
  ],5,['..oo.','.ommo','ofmio','oooo.']);
  const fluke=seal(4,-12,[
    '......oo','..oo.owo','..owoofi','..oimimo','...osio','...oimo','..ofmmo','.oimiso','oissso','ooooo'
  ]);
  const whiskers=seal(-10,-9,['kkk..k','...kk.','.kk..k']);
  const deer=pet({o:'#4e2938',m:'#c06136',g:'#ed934f',q:'#ffdb9b'},[
    '.....ooo',
    '...ooggg',
    '..ogggqq',
    '.oggqggg',
    '.omgggmg',
    'ommmmmmm',
    'ommmmmmm',
    'ommmmqqq',
    'obppqqRr',
    '.obmqwRr',
    '..obqwwR',
    '...obqqq',
    '...ogmcw',
    '...obmcq',
    '...obbbq',
    '....oooo'
  ],5,['oooo','ogbo','onno','oddo','oooo']);
  const antlers=deer(-11,-23,[
    '.....o.....',
    '..o.oyo....',
    '.oyooyo....',
    '.oaayyo....',
    '..ooayo....',
    '....oayo...',
    'oooo.obo...',
    'oggggooo...',
    '.oppbmo....',
    '..obbo.....',
    '...oo......'
  ],true);
  const nose=deer(-2,-8,['RprR','RrrR','.RR.']);
  const owl=pet({o:'#36314e',g:'#ffb83a'},[
    '.oo....oo',
    '.owooooww',
    '.owwwwwiw',
    '..owiiwww',
    '.owwwwwiw',
    '.owggggww',
    'owggccggw',
    'owgcccccw',
    'ofgcccccw',
    'ofigcccga',
    'oifpgggwy',
    '.oiifwwwa',
    '..osiffww',
    '..oiwwwww',
    '..ofwswws',
    '..oiwwsww',
    '...oiwwwi',
    '....oiiii',
    '.....oooo'
  ],6,['.oo.','oyyo','oyyo','oooo']);
  const feathers=owl(-10,-8,['..oo','.owio','owwio','owiso','oifso','oiso','.oo']);
  const bear=pet({o:'#343157',m:'#517cda',g:'#294c9b'},[
    '.....oooo',
    '..ooommmm',
    '.owwogggo',
    '.owowwwww',
    '.oowwwwww',
    '.omwwwwww',
    '.ogwwwwww',
    'omgwwwwww',
    'omgwwwwff',
    'oggwppwfi',
    '.ogwwfikn',
    '..oiffifi',
    '...oiffff',
    '...osiiii',
    '...owwfff',
    '...oiowww',
    '...oioiff',
    '....osiii',
    '.....oooo'
  ],7,['.oo.','owwo','ofio','oiio','oooo']);
  const muffs=bear(-11,-14,['.ooo','ommmg','ohtmg','ottmg','ouumg','.ggg']);
  const whale=pet({o:'#243455',m:'#24cacc',g:'#178ca5'},[
    '.....ooo',
    '...oohtt',
    '..ohhttm',
    '.ohtmtmm',
    '.otmhhmm',
    'otmmmmmm',
    'ommmmmmm',
    'ommmmmmm',
    'omppmmhh',
    'ogmmhhwk',
    '.oghwwww',
    '.ogfffff',
    '..ogiiii',
    '...ooooo'
  ],5,null);
  const horn=whale(-2,-21,['..b.','.byb','.bcb','.bab','bcyb','byab','bacb','byyb']);
  const tail=whale(4,-13,['......oo','..oo.oto','..otohto','..ogmmo','...ogo','...omo','..otmo','.otmgo','ommgo','oggo','ooo']);
  const fins=whale(-10,-6,['..oo','.otmo','otmmo','omgo','ogo','oo']);
  const bat=pet({o:'#302045',m:'#8a54c7',g:'#583887'},[
    '.oo.....',
    '.ovo....',
    '.olvo...',
    '.olpvooo',
    '.olpvmvv',
    '.ovmvvlv',
    '.ommmvmm',
    'ovmmmmmm',
    'ommmmmmm',
    'ommmmmvv',
    'ogppmvlo',
    '.ogmvwll',
    '..oggvll',
    '...ogmmv',
    '....oggl',
    '....oggv',
    '....oooo'
  ],7,null);
  const membrane=bat(-13,-14,['...oo','..ovvo','.ovlVm','.ovVVggo','ovVVgVggo','oVVgVVVgo','oVggVVVgo','ogoogVggo','oo..ogo.o','.....o']);
  const panda=pet({o:'#25233e',G:'#92d840',g:'#448d41',T:'#d9ff75'},[
    '..ooo....',
    '.oeenoooo',
    'oennnwwww',
    'onnnwwwww',
    'odowwwwww',
    '.owwnnwww',
    '.ownnnnww',
    '.ownnnnww',
    '.ofnnnnww',
    '.ofpnnwwk',
    '.oippwwww',
    '..oiffffn',
    '...oiifff',
    '...onnnnn',
    '..oennnnd',
    '..onndwww',
    '...odnfff',
    '....odiii',
    '.....oooo'
  ],6,['.oo.','oeno','onno','oddo','oooo']);
  const bamboo=panda(-11,-10,['.kk...','kTTk..','kkggk.','..kGk.','..kGkk','..kgtk','..kGk.','..kgk.','..kk..']);
  const fairy=pet({o:'#183653',m:'#116487'},[
    '....ooo',
    '..oohtt',
    '.ohhttt',
    '.ottuuu',
    'otuuumm',
    'ouummmm',
    'oummmmm',
    'ommttmm',
    '.ommmmt',
    '..oommm',
    '..ouutt',
    '..othww',
    '..ohwww',
    '..othhh',
    '...outt',
    '....ooo'
  ],4,null,4);
  const feelers=fairy(-6,-20,['.oo...','ohto..','.ooo..','...oo.','....oo'],true);
  const glow=fairy(-3,-4,['.hwwwh','hwwwww','.hwwh']);
  const glass=fairy(-13,-14,['.ooo','ohhho','owhhho','ohhttho','.otttto','..ouuto','.ohhhto','ohhtto','ottuo','.ooo']);
  const snail=pet({o:'#48285f',m:'#d493ea'},[
    '....ooo',
    '..oolll',
    '.olwlll',
    'olllmmm',
    'olmmmmm',
    'ommmmmm',
    'ommmmmm',
    'omppmlk',
    '.ovmlll',
    '..ovmmm',
    '...oooo'
  ],4,null,4);
  const stalk=snail(-6,-16,['.oo','olo','ovo','.oo','..o','..o','..o','..o']);
  const shell=snail(-2,-17,[
    '....bbbbb','..bbycccybb','.byccyyyyyyb','bycyyaaaayyyb','bcyyabbbbayyb','bcyabyccybyaab',
    'byyabybbcbyaab','byyabyybcbyaab','bayyabbbybyaab','bayyyyyyabyaab','.baaaaaabbyaab',
    '..bbbbbbbyyab','..byyyyyyaab','...baaaaaab','....bbbbbb'
  ]);
  const trail=snail(-9,-6,['...ooooooooooooo','..olllllllllllmmoo','.olmmmmmmmmmmmmmmmoo','olmmmmmmmmmmmmmmvvvvo','ovvvvvvvvvvvvvvvvvvo','.oooooooooooooooooo']);
  const wolf=pet({o:'#292948',m:'#638ce2',g:'#3a5096'},[
    '..oo.....',
    '..omo....',
    '..olmo...',
    '..olpmo.o',
    '..olpmoom',
    '..ommmssi',
    '.osmmmsmm',
    '.ommiimmm',
    '.ommmmmmm',
    'ommmmmmmm',
    '.ommmmfmm',
    'owppmfwwk',
    '.ofwwwwwf',
    '..oiffffn',
    '...ogifff',
    '..owwwifi',
    '...oiwwww',
    '...ogoiww',
    '....ogoii',
    '.....oooo'
  ],8,['.oo.','ommo','ofio','oiio','oooo']);
  const plume=wolf(4,-13,['......oo','.....owo','....owwo','...owwio','...oiimo','..osmmmo','..ommmgo','.ommmmgo','ommmmgo','ogggoo','ooo']);
  const pony=pet({o:'#572752',m:'#ffabe0',g:'#db6dad'},[
    '.oo.....',
    '.olo....',
    '.ofloooo',
    '.olpvthh',
    '.omvthtv',
    '.ovthvvl',
    'ovtvvlmm',
    'ovvlmmmm',
    'olmmmmmm',
    'ommmmmmm',
    'ogppmlff',
    '.ogmffgf',
    '..ogmfff',
    '...ogmmm',
    '...ommyc',
    '...ogmlm',
    '...ogggm',
    '....oooo'
  ],7,['.oo.','olmo','omgo','oyao','oooo']);
  const feather=pony(-13,-13,['oo','owo','owfoo','offwwo','.oifffo','owwwfio','.offfio','..oiio','...oo']);
  const mane=pony(4,-10,['.ooo','ovtto','ovhtto','ovlvtto','ovllvto.o','ovlllvvvo','.ovllllo','..ooooo']);

  function pair(ctx,draw,lift=0){
    draw(ctx,0,lift);
    ctx.save();
    ctx.scale(-1,1);
    draw(ctx,0,lift);
    ctx.restore();
  }
  window.drawMoonPet=(ctx,id,x,y,flip,walk,t,wear)=>{
    const pet=pets[id];
    if(!pet)return;
    const phase=t*3+id, step=walk?Math.sin(t*13+id):0;
    const sway=Math.round(Math.sin(phase*1.6));
    const flap=Math.round(Math.sin(t*(walk?17:11)));
    const blink=(t+id*1.43)%3.65<.11;
    ctx.save();
    ctx.translate(Math.round(x),Math.round(y));
    if(flip)ctx.scale(-1,1);
    if(pet.paw){
      pet.paw(ctx,0,step<-.35?-2:0);
      pet.paw(ctx,id===0||id===1?7:8,step>.35?-2:0);
      ctx.translate(0,-1-(walk?Math.round(Math.abs(step)):Number(Math.sin(phase)>.64)));
    } else if(id===9){
      trail(ctx,Math.round(step),0);
      shell(ctx,0,Math.min(sway,0));
      ctx.translate(-5,-1+Math.min(sway,0));
    } else ctx.translate(0,-3+sway);
    switch(id){
      case 1: fluke(ctx,0,sway);break;
      case 2: antlers(ctx);break;
      case 3: pair(ctx,feathers,walk?flap:sway);break;
      case 5: tail(ctx,0,flap);horn(ctx);fins(ctx,0,sway);break;
      case 6: pair(ctx,membrane,flap*2);break;
      case 8: pair(ctx,glass,flap*2);feelers(ctx);break;
      case 9: pair(ctx,stalk,sway);break;
      case 10: plume(ctx,0,sway);break;
      case 11: mane(ctx,0,sway);pair(ctx,feather,flap);horn(ctx,0,-2);break;
    }
    pet.body(ctx);
    if(id===0)scarf(ctx,0,sway);
    if(id===1)pair(ctx,whiskers);
    if(id===2)nose(ctx);
    if(id===4)pair(ctx,muffs);
    if(id===8 && sway>0)glow(ctx);
    if(id===7)bamboo(ctx,0,sway);
    for(const i of [-pet.spacing,pet.spacing-2]){
      ctx.fillStyle=ink.k;
      if(blink)ctx.fillRect(i-1,pet.eyes+1,3,1);
      else{
        ctx.fillRect(i,pet.eyes,2,3);
        ctx.fillStyle=ink.w;
        ctx.fillRect(i,pet.eyes,1,1);
      }
    }
    if(wear>=0)drawWear(ctx,id+18,wear);
    ctx.restore();
  };
})();
