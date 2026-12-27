// All coordinates are in native artwork pixels, relative to the foot of a prop.
(() => {
  window.scenery = function scenery(ctx, kind, x, y, seed = 0) {
    let state = ((seed + 23) * 73471) >>> 0;
    function rand(n) {
      state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
      return Math.floor(state * n / 4294967296);
    }
    let top = y - ({house: 76, tree: 55, apple: 55, pine: 58, sign: 19}[kind] || 0);
    function r(i, j, w, h, c) {
      ctx.fillStyle = '#' + c;
      ctx.fillRect(x + i, top + j, w, h);
    }
    const p = (i,j,c) => r(i,j,1,1,c);
    function shape(i,j,rows,c) {
      rows.forEach((v,k) => r(i-v,j+k,2*v+1,1,c));
    }
    function box(i,j,w,h,c) {
      r(i+1,j,w-2,h,c);
      r(i,j+1,w,h-2,c);
    }
    const wood = ['512f36','804333','ac5b35','d48143','eea950','ffd97b'];
    const [ink, umber, brown, cedar, oak, gold] = wood;
    const green = foliage[isle]||['194c41','226448','2d8750','4ba74c','7bca46','a5dc48','dcf069'];
    function bloom(i,j,light,mid,dark) {
      r(i-1,j,3,2,dark);
      r(i-1,j,3,1,mid); p(i,j-1,light); p(i,j,'ffe988');
    }
    function house() {
      const wall = 'ffdf98', lime = 'fff2bc', ochre = 'eaa665', shade = 'c77d50';
      const roof = ['582a39','8b3040','af393e','d54436','ec573a','fc7540','ffa455','ffce74'];
      // Warm plaster between the oak beams
      r(-33,39,67,34,ink);
      r(-32,40,65,32,umber);
      r(-30,43,61,24,wall);
      r(-29,49,57,15,lime);
      r(-29,51,57,1,wall);
      r(-30,43,61,6,shade);
      r(-30,49,61,1,ochre);
      r(-29,66,59,1,ochre);
      r(-32,68,65,1,cedar);
      r(-33,70,67,4,ink);
      for(let i = -32; i < 33; i+=6) {
        r(i,71,Math.min(5,33-i),2,'b46d52');
        r(i,71,Math.min(4,33-i),1,'e39969');
      }
      for (const i of [-32,-13,11,30]) {
        r(i,43,3,27,umber); r(i,50,2,18,brown); r(i,51,1,16,cedar);
      }
      // Glazed windows and painted shutters
      for(const i of [-21,21]) {
        for(const a of [i-8,i+5]) {
          r(a,53,4,11,'4a4140');r(a+1,54,2,9,'29746b');
          r(a+1,54,1,8,'5bb581');r(a+1,56,2,1,'275958');r(a+1,61,2,1,'275958');
        }
        box(i-6,51,13,14,ink);
        r(i-5,52,11,12,brown);
        r(i-4,53,9,10,'ff9948');
        r(i-4,54,9,8,'ffce50');
        r(i-4,55,9,6,'fff08c');
        r(i-3,55,1,5,'fffddb');
        r(i,53,1,10,umber);r(i-4,57,9,1,umber);
        r(i-6,51,13,1,umber);r(i-5,51,10,1,oak);
        r(i-7,63,15,2,ink);r(i-6,65,13,3,umber);
        r(i-5,65,11,2,cedar);r(i-5,65,11,1,oak);
        for(let k=-6;k<=6;k++) {
          const b=62+rand(2);r(i+k,b,1,65-b,'2d6944');p(i+k,b,'87be36');
        }
        for(let k=-5;k<=5;k+=5) bloom(i+k,62+rand(2),'fff5cf',k?'ff7260':'fffcf2','c6374e');
      }
      // Arched entry
      function arch(w,h,b,c) {
        for(let i = -w;i<=w;i++){
          const a=h+w-Math.round(Math.sqrt(w*w-i*i));
          r(i,a,1,b-a,c);
        }
      }
      arch(11,46,74,ink); arch(10,47,74,brown); arch(9,48,74,oak);
      arch(8,49,74,ink); arch(7,50,74,umber);
      for(let i=-6;i<=6;i++){
        const a=57-Math.round(Math.sqrt(42-i*i));
        r(i,a,1,72-a,[cedar,cedar,brown,umber][(i+8)%4]);
        p(i,a,oak);
      }
      r(-6,63,13,1,brown);r(-6,70,13,1,umber);
      shape(0,53,[1,2,3,3,3,2,1],ink);shape(0,54,[1,2,2,2,1],'ffce67');
      r(0,54,1,5,umber); r(-2,56,5,1,umber);
      for(const j of [62,68]) { r(-7,j,4,1,ink);p(-6,j,oak); }
      box(3,63,4,4,ink);r(4,64,2,2,'ffc345');p(4,64,'fffa9a');
      r(-10,72,21,3,ink);r(-9,72,19,2,oak);
      r(-12,74,25,3,ink);r(-11,74,23,2,'c77b53');r(-11,74,23,1,'ffcf86');
      // Brick chimney with ceramic cap
      r(14,4,12,20,ink);r(15,5,10,18,shade);r(21,5,4,18,brown);
      for(let j=6;j<22;j+=3) {
        r(15,j,6,2,ochre);r(21,j,4,2,cedar);r(16+j%2*3,j,1,2,shade);p(23-j%2,j,brown);
      }
      box(12,0,16,7,ink);r(13,1,14,4,brown);r(13,2,9,3,cedar);r(13,1,14,1,gold);
      r(15,2,10,1,umber);r(14,4,7,1,oak);
      // Curved terracotta roof, built in overlapping courses
      for(let j=12;j<47;j++){
        const w=31+Math.floor((j-12)/4);
        r(-w,j,w*2+1,1,ink);
      }
      r(-36,46,73,2,ink);r(-35,46,71,1,umber);
      for(let j=0;j<6;j++){
        const v=40-j*5,w=37-j;
        const d=rand(5);
        for(let i=-w;i<=w;i++){
          const t=(i+w+d)%7, z=(t===0?0:t<3||t===6?1:2);
          const a=i>20?1:0;
          r(i,v,1,4+z,roof[1]);r(i,v,1,3+z,roof[2-a]);
          r(i,v,1,2+z,roof[4-a+(t===0?-1:0)]);
          if(t>0 && t<5) p(i,v+1+z,roof[5-a]);
          if(t===2 || t===3) p(i,v+1,roof[6-a]);
          if(t===1) r(i,v,1,2,roof[5-a]);
        }
      }
      box(-33,10,67,7,ink);r(-32,11,65,5,roof[2]);r(-32,11,65,3,roof[5]);
      for(let i=-31;i<32;i+=8) {
        r(i,11,6,1,roof[7]);r(i+6,12,1,3,roof[3]);r(i,14,6,1,roof[4]);
      }
      // Projecting gable, mantled in red tiles
      for(let i=-21;i<=21;i++) {
        const k=Math.abs(i), a=19+Math.floor(k*1.08);
        r(i,a,1,47-a,ink);
        r(i,a+2,1,45-a,i<0?roof[4]:roof[2]);
        if(k<18) r(i,a+8,1,47-a-8,i<0?ochre:shade);
        if(k<15) r(i,a+11,1,47-a-11,wall);
        if(k<12) r(i,a+12,1,47-a-12,lime);
        r(i,a+3,1,5,ink);r(i,a+4,1,3,brown);r(i,a+4,1,2,i<0?gold:oak);
        p(i,a+1,i<0?roof[6]:roof[4]);
      }
      for(const i of [-20,17]) {
        r(i,45,4,4,ink);r(i+1,45,2,3,cedar);
      }
      r(0,28,1,17,brown);
      shape(0,32,[2,3,4,5,5,5,5,5,4,3,2],ink);
      shape(0,33,[2,3,4,4,4,4,4,3,2],cedar);
      shape(0,34,[1,2,3,3,3,2,1],umber);
      shape(0,35,[1,2,2,2,1],'ffe775');
      r(0,35,1,5,umber);r(-2,37,5,1,umber);
      r(-5,43,11,1,umber);r(-4,43,8,1,oak);
      // Climbing ivy and pots flanking the steps
      for(const side of [-1,1]){
        for(let k=0;k<(side===-1?16:8);k++) {
          const i=side*(34-rand(5)),j=43+k;
          box(i-2,j,5,4,green[1]);r(i-1,j,3,2,green[3]);p(i-1,j,green[5]);
        }
        const i=side*15;
        box(i-4,68,9,7,ink);r(i-3,69,7,5,roof[2]);r(i-3,69,5,4,roof[4]);r(i-4,69,9,1,roof[6]);
        for(let k=-4;k<=4;k++) {
          const a=64+rand(3);r(i+k,a,1,69-a,green[1]);r(i+k,a,1,2,green[4]);
        }
        bloom(i-2,65,'fff8cf','ff8c42','db4d39'); bloom(i+2,64,'fffdf8','ff7682','ad3745');
      }
    }
    function trunk() {
      const a = kind==='pine' ? 3 : 0;
      for (let j=35;j<=54;j++) {
        const w= j>50 ? 5+(j-50) : j<43 ? 6 : 5;
        const i=j>50?-1:0;
        r(i-w,j+a,w*2+1,1,ink);
        if(j<54) {
          r(i-w+1,j+a,w*2-1,1,umber);
          r(i-w+1,j+a,w,1,j>45?cedar:brown);
          r(i-w+2,j+a,1,1,j>46?oak:cedar);
          p(i+1,j+a,brown);
        }
      }
      r(-3,47+a,1,5,brown);r(-4,50+a,1,3,brown);
      r(3,46+a,1,6,ink);r(4,51+a,1,3,ink);r(-1,52+a,1,3,ink);
      r(-5,54+a,3,1,cedar);p(0,54+a,brown);
      for(let k=0;k<7;k++){
        r(-10+k,39+k+a,4,2,ink);r(-9+k,39+k+a,3,1,cedar);
        r(6-k,40+k+a,5,2,ink);r(6-k,40+k+a,4,1,brown);
      }
    }
    function cluster(i,j,t,w=9) {
      const h=w-2;
      function cloud(dx,dy,a,b,c) {
        for(let q=-b;q<=b;q++){
          const span=Math.max(1,Math.round(a*Math.sqrt(1-(q*q)/((b+.25)*(b+.25)))));
          const wobble=q%4===0?1:0;
          r(i+dx-span+wobble,j+dy+q,span*2+1-wobble,1,green[c]);
        }
      }
      for(let a=-1;a<=1;a+=2){
        const b=i+(w-1)*a,g=j+rand(6)-4;
        box(b-2,g,5,4,green[Math.max(0,t-3)]);
        r(b-1,g,3,2,green[t-2]);p(b-1,g,green[t-1]);
        p(b+2*a,g-2,green[t-2]);
      }
      cloud(0,0,w,h,Math.max(0,t-3));
      cloud(0,-1,w-1,h-1,t-2);
      cloud(-1,-2,w-2,h-2,t-1);
      cloud(-2,-3,w-4,h-3,t);
      for(let k=-w+3;k<w-1;k+=3) {
        const a=j+Math.round(h*Math.sqrt(1-k*k/(w*w)))-2-rand(3);
        const b=i+k;
        r(b-1,a,3,2,green[t-2]);p(b,a+2,green[t-2]);
        r(b-1,a,2,1,green[t-1]);p(b+1,a-1,green[t-1]);
        if(rand(3)>0) {
          const u=j-3+rand(3);
          r(b-2,u,2,1,green[t-1]);r(b-1,u+1,2,1,green[t-1]);
          p(b+1,u,green[t-1]);
        }
      }
      for(let k=0;k<3;k++){
        const b=i+rand(w+3)-Math.floor(w*.6),a=j+rand(6)-2;
        r(b-1,a+1,2,1,green[t-2]);r(b+1,a,2,1,green[t-2]);
        p(b,a,green[t]);p(b-1,a-1,green[t]);
      }
      for(let k=0;k<4;k++){
        const b=i+rand(w)-Math.floor(w*.8),a=j-h+2+rand(3);
        r(b,a,2,1,green[t+1]);p(b+2,a-1,green[t+1]);
      }
    }
    function tree() {
      trunk();
      for(const [i,j,t,w] of [
        [-5,36,2,9],[5,36,2,10],[13,32,2,9],[-14,31,3,9],
        [0,28,3,11],[15,24,3,8],[-15,24,4,8],[8,21,4,10],
        [-6,23,4,10],[0,31,3,8],[-11,15,4,9],[11,15,3,8],
        [2,16,4,9],[4,9,4,9],[-3,8,5,10]
      ]) cluster(i+rand(3)-1,j+(j===8?0:rand(3)-1),t,w);
      // Small sprays catching the light along the bottom of the canopy
      for(const [u,v] of [[-17,36],[-9,41],[-3,40],[5,42],[12,39],[17,36]]) {
        const i=u+rand(2),j=v+rand(3)-1;
        box(i-3,j-1,7,5,green[0]);box(i-3,j-2,6,4,green[1]);
        r(i-2,j-1,2,1,green[2]);r(i,j-2,2,1,green[2]);
        p(i-2,j-2,green[3]);p(i+2,j+1,green[1]);
      }
      if(kind==='apple') {
        for(const [u,v] of [[-8,13],[8,17],[-16,26],[0,30],[15,31]]){
          const i=u+rand(3)-1,j=v+rand(3)-1;
          r(i,j-4,1,3,ink);r(i+1,j-4,2,1,'c6e64d');
          shape(i,j-2,[2,3,3,3,2,1],'6a2835');
          shape(i,j-2,[1,2,2,2,1],'c9373e');
          box(i-2,j-2,4,4,'ff5e3c');p(i-1,j-1,'fff1ac');
        }
      }
    }
    function pine() {
      trunk();
      const fir=firs[isle]||['194843','206153','238360','40a861','6ec951','b3e859'];
      for(let q=0;q<4;q++) {
        const a=24-8*q,w=20-q*3;
        for(let i=-w;i<=w;i++) {
          const k=Math.abs(i);
          const b=a+Math.round(Math.pow(k/w,.74)*(w-1));
          const c=Math.max(b+2,a+w+5-Math.floor(k*.22)-Math.abs((k+2)%6-3));
          const d=i<0 ? 1:0;
          r(i,b,1,c-b+1,fir[0]);
          r(i,b+1,1,Math.max(0,c-b-2),fir[1]);
          r(i,b+1,1,Math.max(0,c-b-4),fir[2+d]);
          const e=Math.min(c-b-3,Math.floor((w-k)*.62)+rand(3));
          if(e>0) r(i,b+1,1,e,fir[3+d]);
          if(i<0 && rand(3) && c>b+4) p(i,b+2,fir[5]);
          if(e>4 && i%3===0) r(i,b+e,1,2,fir[3+d]);
          if(e>5 && (i%4===0||i%4===1)) r(i,b+e-3,1,2,fir[4+d]);
        }
      }
    }
    function sign(){
      r(-2,3,5,16,ink);r(-1,5,3,13,brown);r(-1,10,1,8,oak);
      box(-10,0,18,11,ink);box(-9,1,17,9,cedar);
      for(let k=0;k<5;k++){
        r(7+k,1+k,1,9-2*k,ink);
        if(k<4) r(7+k,2+k,1,7-2*k,oak);
      }
      r(-9,2,16,6,oak);r(-8,1,15,1,gold);r(-9,8,15,1,brown);
      r(-4,4,9,2,umber);r(2,3,2,4,umber);r(1,2,1,6,umber);
      p(-7,4,ink);p(-7,5,gold);r(-7,7,3,1,cedar);
    }
    if(kind==='house') house();
    else if(kind==='sign') sign();
    else if(kind==='pine') pine();
    else tree();
  };
})();
