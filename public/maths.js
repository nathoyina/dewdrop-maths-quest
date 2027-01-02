"use strict";
// Question factories use only the round's random stream.
const Maths=(()=>{
let random;
const int=(a,b)=>a+Math.floor(random()*(b-a+1)), pick=a=>a[int(0,a.length-1)];
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=int(0,i);[a[i],a[j]]=[a[j],a[i]]}return a}
const gcd=(a,b)=>b?gcd(b,a%b):a;
function frac(n,d){let g=gcd(n,d);return n%d===0?String(n/d):`${n/g}/${d/g}`}
const raw=(a,b)=>`${a}/${b}`,mixed=(n,d)=>n<d?frac(n,d):n%d?`${Math.floor(n/d)} ${frac(n%d,d)}`:String(n/d);
const decimal=n=>String(Number(n.toFixed(4)));
const money=n=>'$'+(n/100).toFixed(2);
function num(prompt,a,hint,work,opts={}){
 const {fmt=String,step=1,cap=Infinity,art='',wrong=[]}=opts;
 // Keep the order of random draws stable for a given seed.
 const legacyCount=new Set([...wrong,...[1,-1,2,-2,3,-3,4,-4,5,-5,10,-10].map(n=>a+step*n)].filter(x=>x>=0&&x<=cap&&x!==a)).size;
 for(let i=0;i<legacyCount+2;i++)random();
 return {prompt,answer:fmt(a),hint,work,art}
}
function dots(n,m,minus=false){
 return '<div class="beads" aria-hidden="true">'+Array.from({length:n+m},(_,i)=>'<i class="'+(i<n?'':minus?'taken':'other')+'"></i>').join('')+'</div>'
}
function strip(n,d){return '<div class="strip" aria-hidden="true">'+Array.from({length:d},(_,i)=>'<i class="'+(i<n?'lit':'')+'"></i>').join('')+'</div>'}
function bars(a,b,sub){return '<div class="model"><div>'+ (sub?a:'?')+'</div><span><i style="flex:'+(sub?a-b:a)+'">'+(sub?'?':a)+'</i><i style="flex:'+b+'">'+b+'</i></span></div>'}
function arithmetic(limit,sub){
 return i=>{
  const total=int(Math.floor(limit*(i===0?.22:.52)),limit), b=int(1,total-1),a=sub?total:total-b,z=sub?a-b:total,sign=sub?'−':'+';
  const eq=`${a} ${sign} ${b}`,story=i===2||i===4;
  const prompt=!story?eq+' = ?':sub?`Ember has ${a} berries. She gives Pip ${b}. How many are left?`:`Pip finds ${a} shells. Dew finds ${b} shells. How many shells are there altogether?`;
  const split=String(b).split('').map((s,i,t)=>+s*10**(t.length-i-1)).filter(Boolean);
  let v=a;const steps=split.map(part=>{let old=v;v+=sub?-part:part;return `${old} ${sign} ${part} = ${v}`}).join('. ');
  const hint=limit===20?(sub?'Count the green beads that are left.':'Count both colours. A full row has 10 beads.'):(split.length>1?`Split ${b} into ${split.join(' + ')}. Start with ${a} ${sign} ${split[0]}, then ${sub?'take away':'add'} the rest.`:`Start at ${a}. Count ${sub?'back':'on'} in steps of ${10**(String(b).length-1)} until you have ${sub?'taken away':'added'} ${b}.`);
  let work=split.length>1?steps:sub?`${eq} = ${z}. Check by adding back. ${z} + ${b} = ${a}.`:`${eq} = ${z}. Check by taking away ${b}. ${z} − ${b} = ${a}.`;
  return num(prompt,z,hint,work,{cap:limit,step:limit>=100&&i%2?10:1,art:limit===20?dots(sub?z:a,b,sub):story?bars(a,b,sub):''})
 }
}
function tables(set,divide,small=false){
 return i=>{
  let a=pick(set),b=int(small?2:1,small?Math.min(8,Math.floor((divide?20:40)/a)):10),p=a*b;
  let s=divide?`${p} ÷ ${a}`:`${a} × ${b}`;
  let prompt=small||i===3?(divide?`Share ${p} berries equally among ${a} pets. How many does each get?`:`${a} baskets have ${b} apples each. How many apples in all?`):s+' = ?';
  return num(prompt,divide?b:p,divide?(small?`Draw ${a} circles. Share ${p} dots equally among them. Count the dots in one circle.`:`Try the missing multiplication fact. ${a} × ? = ${p}.`):`Count in steps of ${b}, ${a} times.`,divide?`${a} groups of ${b} make ${p}. Each group has ${b}.`:`${Array(a).fill(b).join(' + ')} = ${p}.`,{step:divide?1:b,cap:divide?10:small?40:100})
 }
}
function place(level){
 return ()=>{
 let n=int(10**level,10**(level+1)-1),j=int(0,level),v=Math.floor(n/10**j)%10,word=['ones','tens','hundreds','thousands','ten thousands'][j];
 return num(`Which digit is in the ${word} place in ${n}?`,v,'Start at the right with ones, then tens, then hundreds.',`Count ${j+1} places from the right. The digit is ${v} and its value is ${v*10**j}.`,{cap:9})
 }
}
function fractionArithmetic(level,sub){
 return ()=>{
 let d,e,a,b,D,A,B,z;
 do{
  d=int(level===2?4:2,12);e=level===2?d:level===3?pick([4,6,8,9,10,12]):int(2,12);
  if(level===3)d=pick([2,3,4,5,6].filter(k=>e>k&&e%k===0));
  if(level===4&&(d%e===0||e%d===0))continue;
  a=int(1,d-1);b=int(1,e-1);
  if(sub&&a*e<b*d){[a,b]=[b,a];[d,e]=[e,d]}
  D=d*e/gcd(d,e);A=a*D/d;B=b*D/e;z=A+(sub?-B:B);
  if(z>0&&(level===4||z<=D))break;
 }while(true);
 let op=sub?'−':'+',lhs=`${raw(a,d)} ${op} ${raw(b,e)}`;
 let work=(d===e?'Keep the same size pieces. ':`Use ${D} equal parts. `)+`${A}/${D} ${op} ${B}/${D} = ${z}/${D}`+(level>2&&gcd(z,D)>1?' = '+frac(z,D):'')+'.';
 return num(lhs+' = ?',z,d===e?`Both strips use ${D} parts. Keep ${D} on the bottom and work out ${a} ${op} ${b} on top.`:`Use ${D} as the common denominator. Multiply the top and bottom of ${d===D?raw(b,e):raw(a,d)} by ${D/(d===D?e:d)}. Then make both denominators match.`,work,{fmt:n=>level===2?raw(n,D):frac(n,D),cap:level<4?D:2*D,art:strip(a,d)+strip(b,e)})
 }
}
function product(digits,by,div){
 return ()=>{
 let b=int(by===1?2:11,by===1?9:99),n=int(10**(digits-1),10**digits-1),a=div?Math.floor(n/b):n;
 let p=a*b,u=a-a%10,v=a%10;
 return num(div?`${p} ÷ ${b} = ?`:`${a} × ${b} = ?`,div?a:p,div?`How many groups of ${b} fit into ${p}? Start by dividing the first digit, or the first two digits if one is too small.`:`Split ${a} into ${u} and ${v}.`,div?`${u*b} ÷ ${b} = ${u} and ${v*b} ÷ ${b} = ${v}. Add to get ${a}.`:`${u} × ${b} = ${u*b}. Add ${v} × ${b} = ${v*b} to get ${p}.`,{step:pick([1,10,100]),wrong:[(div?a:p)+b]})
 }
}
function mixedSum(sub){
 return ()=>{
 let d=pick([3,4,5,6]),e=2*d,a=int(3,5)*d+int(1,d-1),b=int(1,2)*e+int(1,e-1),op=sub?'−':'+',z=a*2+(sub?-b:b);
 return num(`${mixed(a,d)} ${op} ${mixed(b,e)} = ?`,z,'Change each mixed number to a fraction, then match the denominators.',`${2*a}/${e} ${op} ${b}/${e} = ${z}/${e} = ${mixed(z,e)}. Take out whole groups of ${e}.`,{fmt:n=>mixed(n,e),step:pick([1,e])})
 }
}
function decimals(sub){
 return ()=>{
 let a=int(110,950),b=int(11,a-1),z=a+(sub?-b:b),op=sub?'−':'+',f=n=>decimal(n/100);
 return num(`${f(a)} ${op} ${f(b)} = ?`,z,`Line up the decimal points. Write ${(a/100).toFixed(2)} ${op} ${(b/100).toFixed(2)} and start with the hundredths on the right.`,`${a} ${op} ${b} = ${z} hundredths. That is ${f(z)}.`,{fmt:f,step:pick([1,10])})
 }
}
const topics=[[],[],[],[],[],[]];
function add(level,label,generate){topics[level-1].push({label,generate})}
function pair(l,cap){for(let sub of [false,true])add(l,(sub?'Subtract':'Add')+' within '+cap.toLocaleString('en-US'),arithmetic(cap,sub))}
pair(1,20);pair(1,100);
add(1,'Equal groups ×',tables([2,3,4,5],false,true));
add(1,'Sharing equally',tables([2,3,4,5],true,true));
add(1,'Tens and ones',place(1));
add(1,'Number patterns',()=>{
 let a=int(1,35),b=pick([1,2,5,10]);
 return num(`${a}, ${a+b}, ${a+2*b}, ${a+3*b}, ?`,a+4*b,'Look at the jump between two neighbours.',`Add ${b} each time. ${a+3*b} + ${b} = ${a+4*b}.`,{cap:100})
});
add(1,'Counting coins',()=>{
 let x=int(1,4),y=int(1,8),n=x*10+y*5;
 return num(`Pip has ${x} ten-cent coin${x===1?'':'s'} and ${y} five-cent coin${y===1?'':'s'}. How many cents in all?`,n,'Count the tens first, then count on in fives.',`${x*10} cents + ${5*y} cents = ${n} cents.`,{step:5,cap:100})
});
pair(2,1000);
for(let l of [2,3]){
 const set=l===2?[2,3,4,5,10]:[6,7,8,9];
 for(let div of [false,true])add(l,(div?'Divide':'Multiply')+' · '+set.join(', '),tables(set,div))
}
for(let l of [2,3,4])for(let sub of [false,true])add(l,(sub?'Subtract ':'Add ')+['like fractions','related fractions','unlike fractions'][l-2],fractionArithmetic(l,sub));
add(2,'Hundreds, tens and ones',place(2));
add(2,'Dollars and cents',()=>{
 let v=int(102,995);
 return num(`How many cents is ${money(v)}?`,v,'One dollar is 100 cents.',`${Math.floor(v/100)} × 100 + ${v%100} = ${v} cents.`,{step:pick([1,10,100])})
});
add(2,'Hours and minutes',()=>{
 let h=int(1,6),m=int(1,59);
 return num(`${h} h ${m} min = ? min`,h*60+m,'One hour is 60 minutes.',`${h} × 60 + ${m} = ${60*h+m} minutes.`,{step:pick([5,10,30])})
});
add(2,'Picture graphs',()=>{
 let n=int(2,9),m=pick([2,3,4,5,10]);
 return num(`Each star stands for ${m} shells. How many shells does Dew have?`,n*m,'Count the stars. Each one shows a group of shells.',`${n} stars × ${m} shells = ${n*m} shells.`,{step:m,art:'<div class="stars">'+'★'.repeat(n)+'</div>'})
});
pair(3,10000);
add(3,'Equivalent fractions',()=>{
 let d=int(2,6),n=int(1,d-1),k=int(2,Math.floor(12/d));
 return num(`${n}/${d} = ?/${d*k}`,n*k,'Multiply the top and bottom by the same number.',`${d} × ${k} = ${d*k}, so multiply ${n} by ${k} too. That gives ${n*k}.`,{cap:d*k,art:strip(n,d)})
});
add(3,'Multiply · 3 digits by 1',product(3,1,false));
add(3,'Divide · 3 digits by 1',product(3,1,true));
add(3,'Division with remainders',()=>{
 let b=int(4,9),a=int(3,18),r=int(1,b-1);
 return num(`What is the remainder when ${a*b+r} is divided by ${b}?`,r,'Find the largest multiple that fits.',`${b} × ${a} = ${a*b}. The leftover part is ${a*b+r} − ${a*b} = ${r}.`,{cap:b-1})
});
add(3,'Shopping and change',()=>{
 let a=int(3,20)*100,b=int(110,a-10);
 return num(`A kite costs ${money(b)}. You pay ${money(a)}. How much change?`,a-b,'Subtract the cost from the amount paid.',`${a} − ${b} = ${a-b} cents, or ${money(a-b)}.`,{step:10,fmt:money})
});
add(3,'Area and perimeter',()=>{
 let a=int(4,12),b=int(2,9),area=pick([0,1]),z=area?a*b:2*(a+b);
 return num(`A garden is ${a} m by ${b} m. Find its ${area?'area in m²':'perimeter in m'}.`,z,area?'Count rows of square metres.':'Add all four sides.',area?`${a} × ${b} = ${z} m².`:`${a} + ${b} + ${a} + ${b} = ${z} m.`,{wrong:[area?2*(a+b):a*b]})
});

add(4,'Fraction of a set',()=>{
 let d=int(3,12),n=int(1,d-1),k=int(2,9);
 return num(`What is ${n}/${d} of ${d*k} seeds?`,n*k,'Divide by the denominator first. Then multiply by the numerator.',`${d*k} ÷ ${d} = ${k} per part. ${n} parts give ${k} × ${n} = ${n*k}.`,{step:k})
});
add(4,'Round whole numbers',()=>{
 let b=pick([10,100,1000]),a=int(1100,98999),z=Math.round(a/b)*b;
 return num(`Round ${a} to the nearest ${b}.`,z,'Look one place to the right. Round up for 5 or more.',`The last part is ${a%b}. It is ${a%b>=b/2?'at least':'less than'} halfway to the next multiple, so choose ${z}.`,{step:b})
});
add(4,'Common factors',()=>{
 let n=int(3,10),a=n*pick([2,3,4]),b=n*pick([5,7,9]),g=gcd(a,b);
 return num(`What is the largest common factor of ${a} and ${b}?`,g,'List the factors of the smaller number. Which ones divide the larger number too?',`The common factors are ${Array.from({length:g},(_,i)=>i+1).filter(i=>g%i===0).join(', ')}. The largest is ${g}.`)
});
add(4,'Multiply · 3 digits by 2',product(3,2,false));
add(4,'Divide · 4 digits by 1',product(4,1,true));
add(4,'Add decimals',decimals(false));add(4,'Subtract decimals',decimals(true));
add(4,'Mixed numbers',()=>{
 let d=int(3,9),a=int(2,7)*d+int(1,d-1);
 return num(`Write ${a}/${d} as a mixed number.`,a,'Divide the numerator by the denominator. Keep the remainder as a fraction.',`${a} ÷ ${d} gives ${Math.floor(a/d)} with ${a%d} left. That is ${mixed(a,d)}.`,{fmt:n=>mixed(n,d)})
});
add(4,'Missing side length',()=>{
 let a=int(3,15),b=int(3,12);
 return num(`A rectangle has area ${a*b} cm² and width ${b} cm. Find its length in cm.`,a,'Area is length times width.',`Length = area ÷ width = ${a*b} ÷ ${b} = ${a} cm.`)
});
add(5,'Add mixed numbers',mixedSum(false));add(5,'Subtract mixed numbers',mixedSum(true));
add(5,'Multiply fractions',()=>{
 let b=int(3,10),d=int(2,9),a=int(1,b-1),c=int(1,d+3);
 return num(`${a}/${b} × ${c}/${d} = ?`,a*c,'Multiply the top numbers and then the bottom numbers.',`(${a} × ${c}) / (${b} × ${d}) = ${a*c}/${b*d} = ${frac(a*c,b*d)}.`,{fmt:n=>frac(n,b*d)})
});
add(5,'Order of operations',()=>{
 let a=int(2,20),b=int(2,10),c=int(2,9),br=pick([true,false]);
 return num(br?`(${a} + ${b}) × ${c} = ?`:`${a} + ${b} × ${c} = ?`,br?(a+b)*c:a+b*c,br?'Work inside the brackets first.':'Do the multiplication before the addition.',br?`${a} + ${b} = ${a+b}. Now ${a+b} × ${c} = ${(a+b)*c}.`:`${b} × ${c} = ${b*c}. Now ${a} + ${b*c} = ${a+b*c}.`,{wrong:[br?a+b*c:(a+b)*c]})
});
add(5,'Percentages',()=>{
 let a=pick([5,10,15,20,25,30,40,50,60,75,80]),b=int(2,22)*20;
 return num(`${a}% of ${b} = ?`,a*b/100,'Percent means out of 100.',`${a}/100 × ${b} = ${a*b} ÷ 100 = ${a*b/100}.`,{step:pick([1,5])})
});
add(5,'Shop discounts',()=>{
 let a=pick([5,10,15,20,25,30,40,50]),b=int(2,14)*20;
 return num(`A tent costs $${b}. It is ${a}% off. What is the new price?`,b-a*b/100,'Find the discount first, then take it off the price.',`You save $${a*b/100}. Pay $${b} − $${a*b/100} = $${b-a*b/100}.`,{fmt:n=>'$'+n,wrong:[a*b/100],step:5})
});
add(5,'Rate per minute',()=>{
 let a=int(2,16),b=int(3,12);
 return num(`Dew fills a tank with ${a*b} litres in ${b} minutes at a steady rate. How many litres per minute?`,a,'Find the amount for just one minute.',`Divide the total by the time. ${a*b} ÷ ${b} = ${a} litres per minute.`)
});
add(5,'Metric conversions',()=>{
 let [s,l,b]=pick([['cm','m',100],['g','kg',1000],['ml','litres',1000],['m','km',1000]]),a=int(102,7904);
 return num(`${a} ${s} = ? ${l}`,a,`Divide by ${b} to get the larger unit.`,`${a} ÷ ${b} = ${decimal(a/b)} ${l}.`,{fmt:n=>decimal(n/b),step:pick([1,10,100])})
});
add(5,'Area of a triangle',()=>{
 let a=2*int(2,14),b=int(3,12);
 return num(`A triangle has base ${a} cm and perpendicular height ${b} cm. Find its area in cm².`,a*b/2,'Halve the area of the matching rectangle.',`${a} × ${b} ÷ 2 = ${a*b/2} cm².`,{wrong:[a*b]})
});
add(5,'Angles in triangles',()=>{
 let a=int(23,82),b=int(25,85);
 return num(`Two angles in a triangle are ${a}° and ${b}°. Find the third angle.`,180-a-b,'The three angles add up to 180°.',`180° − ${a}° − ${b}° = ${180-a-b}°.`,{fmt:n=>n+'°',step:5})
});
add(5,'Volume of cuboids',()=>{
 let a=int(2,12),b=int(2,10),c=int(2,9);
 return num(`A box is ${a} cm long, ${b} cm wide and ${c} cm high. What is its volume in cm³?`,a*b*c,'Multiply the base area by the height.',`Base = ${a} × ${b} = ${a*b} cm². Volume = ${a*b} × ${c} = ${a*b*c} cm³.`,{step:c})
});
add(6,'Divide fractions',()=>{
 let b=int(2,9),a=int(1,b-1),d=int(2,9),c=int(1,d-1);
 if(pick([true,false])){d=1;c=int(2,9)}
 return num(`${a}/${b} ÷ ${frac(c,d)} = ?`,a*d,'Turn the second number upside down, then multiply.',`${a}/${b} × ${d}/${c} = ${a*d}/${b*c} = ${frac(a*d,b*c)}.`,{fmt:n=>frac(n,b*c)})
});
add(6,'Equivalent ratios',()=>{
 let a=int(2,9),b=int(2,9),k=int(2,10);
 return num(`${a} : ${b} = ${a*k} : ?`,b*k,'Multiply both parts by the same number.',`${a*k} ÷ ${a} = ${k}. So ${b} × ${k} = ${b*k}.`,{step:k})
});
add(6,'Share in a ratio',()=>{
 let a=int(2,5),b=int(6,9),k=int(3,20),v=(a+b)*k;
 return num(`Pip and Dew share ${v} berries in the ratio ${a} : ${b}. How many does Pip get?`,a*k,'Add the ratio parts. Divide the total by this sum.',`${a+b} parts = ${v}. Each part is ${k}. Pip gets ${a} × ${k} = ${a*k}.`,{step:k,wrong:[k,b*k],art:'<div class="ratio">'+strip(a,a+b)+'</div>'})
});
add(6,'Percentage change',()=>{
 let a=int(2,19)*20,b=int(1,16)*5,up=pick([1,-1]),z=a+up*a*b/100;
 return num(`A flock of ${a} birds ${up===1?'grows':'shrinks'} to ${z}. What is the percentage ${up===1?'increase':'decrease'}?`,b,'Compare the change with the original number.',`The change is ${a*b/100}. Divide by ${a}, then multiply by 100 to get ${b}%.`,{step:5,fmt:n=>n+'%'})
});
add(6,'Find the whole',()=>{
 let a=int(2,19)*20,b=pick([5,10,20,25,30,40,50,60,75,80]);
 return num(`${b}% of the shells is ${a*b/100}. How many shells are there in total?`,a,'Find 1% first, then scale up to 100%.',`${a*b/100} ÷ ${b} × 100 = ${a} shells.`,{step:10})
});
function algebraTerm(coeff,letter){return coeff===1?letter:coeff+letter}
function algebraExpr(coeff,constant,letter){
 let s=algebraTerm(coeff,letter);
 if(constant>0)s+=' + '+constant;
 else if(constant<0)s+=' − '+(-constant);
 return s
}
add(6,'Algebra · simplify',()=>{
 const letter=pick(['a','n','p','k','y']),kind=int(0,4);
 let prompt,coeff,constant,hint,work;
 if(kind===0){
  const a=int(2,9),b=int(1,9),second=algebraTerm(b,letter);
  coeff=a+b;constant=0;
  prompt=`Simplify ${a}${letter} + ${second}`;
  hint=`${a}${letter} and ${second} are like terms. Add ${a} and ${b}.`;
  work=`${a} + ${b} = ${coeff}, so ${a}${letter} + ${second} = ${algebraTerm(coeff,letter)}.`
 }else if(kind===1){
  const b=int(1,8),a=int(b+1,9),second=algebraTerm(b,letter);
  coeff=a-b;constant=0;
  prompt=`Simplify ${a}${letter} − ${second}`;
  hint=`${a}${letter} and ${second} are like terms. Take ${b} away from ${a}.`;
  work=`${a} − ${b} = ${coeff}, so ${a}${letter} − ${second} = ${algebraTerm(coeff,letter)}.`
 }else if(kind===2){
  const a=int(2,8),b=int(1,8),c=int(1,12),second=algebraTerm(b,letter);
  coeff=a+b;constant=c;
  prompt=`Simplify ${a}${letter} + ${c} + ${second}`;
  hint=`Add the like terms first. The number with no letter stays as it is.`;
  work=`${a}${letter} + ${second} = ${algebraTerm(coeff,letter)}. The simplified expression is ${algebraExpr(coeff,constant,letter)}.`
 }else if(kind===3){
  const b=int(1,7),a=int(b+1,9),c=int(2,12),d=int(1,c),second=algebraTerm(b,letter);
  coeff=a-b;constant=c-d;
  prompt=`Simplify ${a}${letter} + ${c} − ${second} − ${d}`;
  hint=`Collect the like terms. Keep each minus sign with the term that follows it.`;
  work=`${a}${letter} − ${second} = ${algebraTerm(coeff,letter)} and ${c} − ${d} = ${constant<0?'−'+(-constant):constant}. The simplified expression is ${algebraExpr(coeff,constant,letter)}.`
 }else{
  const a=int(2,8),b=int(1,8),c=int(1,9),d=int(c+1,14),second=algebraTerm(b,letter);
  coeff=a+b;constant=c-d;
  prompt=`Simplify ${a}${letter} + ${c} + ${second} − ${d}`;
  hint=`Add the like terms, then work out the numbers with no letter.`;
  work=`${a}${letter} + ${second} = ${algebraTerm(coeff,letter)} and ${c} − ${d} = ${constant<0?'−'+(-constant):constant}. The simplified expression is ${algebraExpr(coeff,constant,letter)}.`
 }
 return {prompt,answer:algebraExpr(coeff,constant,letter),hint,work,art:'',letter}
});
add(6,'Average',()=>{
 let a=int(5,24),b=int(1,4),c=int(1,5);
 return num(`Find the average of ${a-b}, ${a+c}, ${a+b} and ${a-c}.`,a,'Share the total equally among the four values.',`The total is ${4*a}. Divide by 4 to get ${a}.`)
});
add(6,'Circles',()=>{
 let a=7*int(1,8),area=pick([true,false]),z=area?a*a*22/7:2*a*22/7;
 return num(`Radius = ${a} cm. Use π = 22/7. Find the ${area?'area in cm²':'circumference in cm'}.`,z,area?'Area = π × radius × radius.':'Circumference = 2 × π × radius.',`${area?'22/7 × '+a:'2 × 22/7'} × ${a} = ${z} ${area?'cm²':'cm'}.`,{step:area?77:22})
});
add(6,'Missing height',()=>{
 let a=int(5,19),b=int(6,16),c=int(3,12);
 return num(`A tank has volume ${a*b*c} cm³. Its base is ${a} cm by ${b} cm. Find its height in cm.`,c,'Divide the volume by the base area.',`Base area = ${a*b} cm². Height = ${a*b*c} ÷ ${a*b} = ${c} cm.`)
});
// Foundation courses share factories where MOE lists the same skill.
topics.push([],[]);
function include(l,from,labels){
 for(const label of labels){
  let t=topics[from-1].find(q=>q.label===label);
  if(!t)throw Error('Unknown topic '+label);
  topics[l-1].push(t)
 }
}
include(7,2,['Add within 1,000','Subtract within 1,000','Hours and minutes']);
add(7,'Multiply · 2 digits by 1',product(2,1,false));
add(7,'Divide · 2 digits by 1',product(2,1,true));
include(7,3,['Area and perimeter','Equivalent fractions']);
include(7,4,['Add unlike fractions','Subtract unlike fractions','Add decimals','Subtract decimals','Common factors']);
include(7,5,['Rate per minute','Order of operations']);
include(8,5,['Percentages','Shop discounts','Area of a triangle','Volume of cuboids','Angles in triangles']);
include(8,6,['Divide fractions','Average']);
add(8,'Fractions to decimals',()=>{
 let b=pick([4,5,8,10,20,25]),a=int(1,b-1);
 return num(`Write ${a}/${b} as a decimal.`,a,'Divide the numerator by the denominator.',`${a} ÷ ${b} = ${decimal(a/b)}.`,{fmt:n=>decimal(n/b),cap:b})
});
add(8,'Multiply decimals',()=>{
 let n=int(11,965),k=int(2,9);
 return num(`${decimal(n/100)} × ${k} = ?`,n*k,'Use hundredths. Put the decimal point back after multiplying.',`${n} × ${k} = ${n*k} hundredths, or ${decimal(n*k/100)}.`,{fmt:n=>decimal(n/100),step:pick([1,10])})
});
function roundOf(level,index,seed){
 let state=seed>>>0;random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
 let pool=topics[level-1],order=shuffle(pool.slice()),list=[];
 for(let i=0;i<5;i++){
  let source=index===-1?order[i]:pool[index],q;
  for(let n=0;n<150;n++){q=source.generate(i);if(!list.some(p=>p.prompt===q.prompt))break}
  q.label=source.label;list.push(q)
 }
 return list
}
return {topics,roundOf}
})();
