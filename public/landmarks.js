// Native pixel artwork. The last row of the doorstep sits at the map anchor.
(() => {
  window.drawLandmark = function(ctx, island, x, y) {
    const ink='482940', bark='783940', russet='ae5240', honey='ee9344', gold='ffcf65',
      lemon='fff597', cream='fff4c4', white='fffdf1', ice='caf1ff', blue='88bade',
      navy='273354', teal='247383', mint='54cdbe', red='df3c37', coral='ff7950';
    function r(a,b,w,h,c) {
      ctx.fillStyle='#'+c;
      ctx.fillRect(x+a,y-76+b,w,h);
    }
    const p=(a,b,c)=>r(a,b,1,1,c);
    function box(a,b,w,h,c){
      r(a+1,b,w-2,h,c); r(a,b+1,w,h-2,c);
    }
    function disc(a,b,n,c){
      for(let j=-n;j<=n;j++){
        const t=Math.floor(Math.sqrt((n+.3)**2-j*j));
        r(a-t,b+j,t*2+1,1,c);
      }
    }
    function trim(w,b,c,d){
      box(-w,b,w*2+1,5,ink); r(1-w,b+1,2*w-1,3,d);
      r(1-w,b+1,2*w-1,1,c); r(2-w,b+2,w,1,c);
    }
    function panes(a,b,w,h){
      r(a,b,w,h,'ff9839');r(a,b+2,w,h-3,'ffda51');
      r(a+1,b+2,w-3,h-4,lemon);r(a+1,b+2,1,h-5,white);
      r(a+Math.floor(w/2),b,1,h,bark);r(a,b+Math.floor(h/2),w,1,bark);
    }
    function windowAt(a,b,snow=false){
      box(a-7,b,15,15,ink);r(a-6,b+1,13,13,russet);
      r(a-5,b+2,11,11,ink);panes(a-4,b+3,9,9);
      box(a-9,b+13,19,4,ink); r(a-8,b+14,17,2,snow?blue:russet);
      r(a-8,b+14,16,1,snow?white:gold);
      if(snow) box(a-7,b+12,11,3,white);
    }
    function roundWindow(a,b,n=5){
      disc(a,b,n+2,ink);disc(a,b,n+1,honey);disc(a,b,n,bark);
      disc(a,b,n-1,'ffbb33');disc(a-1,b-1,n-3,lemon);
      r(a-n,b,2*n+1,1,bark);r(a,b-n,1,2*n+1,bark);p(a-2,b-2,white);
    }
    function door(colors){
      for(let i=-10;i<=10;i++){
        const t=60-Math.round(Math.sqrt(100-i*i));
        r(i,t,1,74-t,ink);
        if(Math.abs(i)<10)r(i,t+2,1,72-t,i<3?honey:russet);
        if(Math.abs(i)<8){
          const j=60-Math.round(Math.sqrt(49-i*i));
          r(i,j,1,74-j,ink);
          if(Math.abs(i)<7)r(i,j+2,1,72-j,colors[(i+6)%4]);
        }
      }
      roundWindow(0,59,4);
      for(const b of [65,70]){r(-7,b,5,1,ink);p(-5,b,gold);}
      box(2,65,4,4,ink);r(3,66,2,2,gold);p(3,66,white);
      box(-12,72,25,4,ink);r(-11,73,23,2,russet);r(-11,73,23,1,cream);
    }
    function base(w){
      r(-w,68,w*2+1,6,ink);
      for(let a=1-w;a<w;a+=6){
        const n=Math.min(w-a,5);
        r(a,69,n,4,'875867');r(a,69,n,2,'cc927c');r(a,69,n,1,'fbd497');
      }
    }
    function cove(){
      // The lightkeeper's cottage and a curved, striped masonry tower
      r(-33,46,67,25,navy);r(-31,48,63,21,'ffe3a2');
      for(let j=50;j<69;j+=4)r(-31,j,63,1,'e79f6c');
      for(let j=0;j<16;j++){
        const w=30+(j>>1);
        r(-w,35+j,w*2+1,1,navy);
        for(let i=1-w;i<w;i++){
          const t=(i+40+(j>>2)*3)%6;
          p(i,35+j,[navy,teal,t<3?mint:'3096a1',t===0?teal:'47adac'][j%4]);
        }
      }
      trim(38,48,mint,teal);base(34);
      for(const a of [-24,24])windowAt(a,53);
      for(let j=25;j<=71;j++){
        const w=10+Math.floor((j-25)/8);
        const cols=(j<31||j>=40&&j<50||j>=61)?
          [coral,red,'b5243c','82243c']:[white,cream,ice,blue];
        r(-w,j,w*2+1,1,navy);
        r(1-w,j,2*w-1,1,cols[3]);r(2-w,j,2*w-6,1,cols[2]);
        r(3-w,j,w+1,1,cols[1]);r(4-w,j,4,1,cols[0]);
      }
      roundWindow(0,38,5);
      r(-10,11,21,13,navy);r(-8,13,17,10,'ffa634');
      r(-7,15,14,7,lemon);r(-5,16,8,4,white);
      for(const i of [-5,4])r(i,13,1,10,bark);
      r(-1,0,3,7,navy);box(-2,0,5,4,ink);r(-1,1,3,2,gold);
      for(let j=0;j<8;j++){
        const w=2+Math.floor(j*1.5);
        r(-w,4+j,w*2+1,1,navy);r(2-w,4+j,w*2-3,1,'ae2940');
        r(2-w,4+j,w,1,red);r(2-w,4+j,2,1,coral);
      }
      trim(13,10,coral,'a02337');
      for(let a=-15;a<=15;a+=5)r(a,20,1,6,navy);
      r(-15,20,31,1,navy);trim(16,25,mint,teal);
      door([mint,teal,teal,navy]);
    }
    function mill(){
      for(let j=30;j<70;j++){
        const w=18+Math.floor((j-30)/4);
        r(-w,j,2*w+1,1,ink);r(1-w,j,2*w-1,1,russet);
        r(3-w,j,2*w-7,1,'edab5c');r(4-w,j,2*w-13,1,'ffe29a');
        r(5-w,j,w,1,cream);
      }
      base(28);trim(25,44,honey,bark);
      for(const a of [-17,17])windowAt(a,52);
      // Bundled straw
      for(let i=-31;i<=31;i++){
        const k=Math.abs(i), t=5+Math.floor(k*k/36), n=(i*43+1400)%7;
        const end=43-Math.floor(k*k/155)+n%3;
        r(i,t,1,end-t,ink);
        for(let j=t+2;j<end-2;j++){
          const band=(end-j)%9;
          p(i,j,['983e29','ba5926','ea8223','ffac27','ffcf39','ffe665','fff897'][
            Math.min(6,Math.max(0,Math.min(4,band)+(n%3)- (i>9?2:0)))]);
        }
      }
      // A quarter turn for each lattice sail
      for(let d=0;d<4;d++){
        function dot(i,j,c){
          for(let n=0;n<d;n++) [i,j]=[-j,i];
          p(i,31+j,c);
        }
        for(let i=0;i<=30;i++)for(let j=-30;j<=5;j++){
          const u=i-j,v=i+j;
          if(u<0||u>48)continue;
          if(v>=-2&&v<=2)dot(i,j,[ink,gold,honey,bark,ink][v+2]);
          if(u>=15&&v>=1&&v<=12){
            dot(i,j,u<=16||u>=47||v<=2||v>=11?ink:
              (u-17)%8<2?russet:v===3||v===10?honey:v===4?gold:white);
          }
        }
      }
      disc(0,31,7,ink);disc(0,31,6,russet);disc(-1,30,5,honey);
      disc(0,31,3,bark);disc(0,31,2,gold);p(-1,30,white);
      door([honey,russet,russet,bark]);
    }
    function chalet(){
      r(15,6,12,29,ink);r(16,8,10,26,russet);
      for(let j=9;j<31;j+=4){
        r(16,j,6,3,'d57a51');r(18+j%3,j,1,3,russet);
      }
      box(13,4,16,7,navy);box(14,5,14,5,blue);box(14,5,13,3,white);
      r(-33,36,67,37,ink);base(34);
      for(let j=39;j<70;j+=5){
        r(-33,j,67,4,bark);r(-31,j,61,3,russet);r(-30,j,59,1,honey);
        for(const a of [-32,32]){
          disc(a,j+1,3,ink);disc(a,j+1,2,russet);p(a-1,j,honey);
        }
      }
      for(let i=-39;i<=39;i++){
        const k=Math.abs(i), t=2+Math.floor(k*.89), d=(k*7+3)%11;
        if(k<=31){
          r(i,t+8,1,42-t,ink);
          for(let b=t+13;b<49;b++)p(i,b,[bark,'c57345','a84e33','a84e33',russet][b%5]);
        }
        r(i,t,1,16,navy);r(i,t+1,1,13,bark);r(i,t+1,1,11,i<0?honey:russet);
        r(i,t+1,1,9,ink);r(i,t+1,1,7,blue);r(i,t+1,1,5,ice);
        r(i,t+1,1,d<4?3:4,white);
        if(d===2||d===5)r(i,t+7,1,d,ice);
      }
      trim(28,44,honey,bark);
      for(const a of [-20,20]){
        windowAt(a,51,true);
        for(const i of [a-9,a+7])r(i,53,3,10,teal);
      }
      roundWindow(0,32,8);
      for(let a=-26;a<27;a+=5){
        const b=46-Math.abs(Math.floor(a/10));
        r(a,b,2,3,navy);box(a-1,b+2,4,4,ink);
        r(a,b+3,2,2,[mint,coral,gold][Math.abs(a)%3]);p(a,b+3,white);
      }
      door(['62bbb1',teal,teal,navy]);
      for(const a of [-35,14]){
        box(a,70,22,5,blue);box(a+1,69,19,5,ice);box(a+4,68,12,4,white);
      }
    }
    function star(a,b,n){
      r(a-n,b,2*n+1,1,gold);r(a,b-n-1,1,2*n+3,gold);
      if(n>=3)box(a-2,b-2,5,5,gold);
      r(a-1,b,3,1,white);r(a,b-1,1,3,white);
    }
    function observatory(){
      const purple='633598', violet='9452ce', lilac='c584fa', deep='43276d';
      r(-31,40,63,31,navy);r(-30,42,61,28,deep);r(-28,45,53,24,purple);
      r(-23,47,40,21,violet);base(32);
      for(const a of [-29,-12,12,29]){
        r(a-2,45,5,25,navy);r(a-1,46,3,23,deep);r(a-1,47,1,21,lilac);
        for(const b of [47,66])r(a-2,b,5,2,gold);
      }
      for(const a of [-20,20]){roundWindow(a,58,6);star(a,58,3);}
      for(let j=0;j<=32;j++){
        const w=Math.round(Math.sqrt(32*32-(32-j)**2));
        r(-w,9+j,2*w+1,1,navy);
        if(w<2)continue;
        r(1-w,9+j,2*w-1,1,deep);r(1-w,9+j,Math.round(w*1.67),1,purple);
        r(2-w,9+j,w,1,violet);r(2-w,9+j,Math.round(w*.32),1,lilac);
        for(const f of [-.65,.12,.7]){
          const a=Math.round(w*f);
          r(a-1,9+j,3,1,deep);r(a-1,9+j,1,1,f<0?gold:honey);
        }
      }
      trim(36,39,gold,russet);trim(34,43,lilac,deep);
      star(-11,25,4);star(-26,33,2);star(-5,35,2);star(26,34,2);
      star(0,6,5);
      // Brass telescope rising from a rotating collar
      disc(12,26,10,navy);disc(12,26,9,honey);disc(12,26,7,deep);
      for(let i=4;i<42;i++)for(let j=0;j<35;j++){
        const u=i-11+26-j,v=i-11+j-26;
        const w=u<14?6:u<31?9:12;
        if(u<0||u>39||Math.abs(v)>w)continue;
        const band=u<4||u>30||Math.abs(u-15)<3;
        p(i,j,Math.abs(v)>=w-1||u===39||u===0?navy:
          band?v<-4?lemon:v<1?gold:v<6?honey:russet:
          v<-3?mint:v<1?teal:navy);
      }
      door([lilac,violet,purple,deep]);star(0,59,3);
    }
    [null,cove,mill,chalet,observatory][island]?.();
  };
})();
