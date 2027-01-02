{
const $=i=>document.getElementById(i),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const G={
 body:{name:'What to build',o:{airplane:[1.2,/\b(air)?planes?\b|\baircraft\b|\bjet\b/],shark:[1.05,/\bshark\b/],banana:[1,/\bbanana\b/],taco:[.9,/\btaco\b/],shoe:[.85,/\b(shoe|sneaker|boot)\b/],bathtub:[.75,/\b(bath ?)?tub\b/],sofa:[.7,/\b(sofa|couch)\b/],'school bus':[.6,/\bbus\b/]}},
 wings:{name:'Wings',o:{'big wings':[1.35,/\b(big|huge|giant|long|wide|large)\b[\w ,]{0,12}\bwings?\b/],'feather wings':[.85,/\bfeather(y|ed|s)?\b/],'tiny wings':[.55,/\b(tiny|small|little|short)\b[\w ,]{0,12}\bwings?\b/],'no wings':[.3,/\b(no|zero|without) wings?\b/]}},
 power:{name:'Power',o:{'a rocket':[700,/\brockets?\b/],'a propeller':[430,/\bprop(eller)?s?\b|\bengine\b/],balloons:[300,/\bballoons?\b/],'a hamster wheel':[170,/\bhamsters?\b/]}},
 stuff:{name:'Made of',o:{paper:[1.25,/\bpaper\b|\blight(weight)?\b/],wood:[1,/\bwood(en)?\b/],'solid gold':[.5,/\bgold(en)?\b|\bheavy\b/]}},
 pilot:{name:'Pilot',o:{cat:[1,/\b(cat|kitten)\b/],duck:[1,/\bduck\b/],dog:[1,/\b(dog|puppy)\b/],robot:[1,/\brobot\b/]}}};
const K=Object.keys(G),COL={red:'#d8453a',orange:'#ee8a33',yellow:'#f2c83b',green:'#4da668',blue:'#3f86d6',purple:'#8a63c9',pink:'#ef86ab',black:'#3a4450',white:'#f5f5f0'};
const M=[['Deliver a pizza to Pirate Island',640,'pizza',['sofa','tiny wings','a hamster wheel','solid gold','duck']],['Take a birthday cake to Seal Rock',410,'cake',['school bus','no wings','balloons','solid gold','cat']],['Bring mail to the lighthouse',880,'mail',['bathtub','feather wings','a hamster wheel','wood','dog']],['Fly a teddy bear to Camp Coconut',250,'bear',['shoe','no wings','a propeller','solid gold','duck']],['Drop off pizza at Volcano Beach',1080,'pizza',['taco','tiny wings','balloons','solid gold','cat']],['Rush a cake to Turtle Cove',520,'cake',['banana','no wings','a hamster wheel','wood','robot']],['Carry the mail to Far Island',760,'mail',['sofa','feather wings','balloons','solid gold','dog']]];
const ZONE=50,t0=new Date(2027,0,2),n0=new Date(),today=Math.max(0,Math.round((new Date(n0.getFullYear(),n0.getMonth(),n0.getDate())-t0)/864e5));
const parse=t=>{t=t.toLowerCase();const r={};for(const k of K){let s=t;if(k=='pilot')s=s.replace(/school bus/g,'');const h=Object.entries(G[k].o).find(([,v])=>v[1].test(s));if(h)r[k]=h[0]}for(const c in COL)if(new RegExp('\\b'+c+'\\b').test(t))r.col=c;return r};
const dist=b=>Math.round(G.power.o[b.power][0]*G.wings.o[b.wings][0]*G.stuff.o[b.stuff][0]*G.body.o[b.body][0]/10)*10;
const fill=(r,m)=>{const b={...r};K.forEach((k,i)=>b[k]=b[k]||M[m%7][3][i]);return b};
const write=r=>{let s='Build '+(r.body?(/^[aeiou]/.test(r.col||r.body)?'an ':'a ')+(r.col?r.col+' ':'')+r.body:'something that flies');const w=[r.wings,r.power].filter(Boolean);if(w.length)s+=' with '+w.join(' and ');s+='.';if(r.stuff)s+=' Make it out of '+r.stuff+'.';if(r.pilot)s+=' The pilot is a '+r.pilot+'.';return s};
let S={m:today,text:'Build something that flies.',log:[],won:false,last:null,mute:false};
const cv=$('sky'),x=cv.getContext('2d');let W=1000,H=430,z=1,fly=null,raf=0,bits=[],cur=null;
const PX=1.5,OX=150,SEA=350;
let ac;const tone=l=>{if(S.mute)return;try{ac=ac||new AudioContext();l.forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.11;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.22)})}catch(e){}};
const P=(d,f,s=1)=>{const p=new Path2D(d);if(f){x.fillStyle=f;x.fill(p)}if(s){x.strokeStyle='#12213a';x.lineWidth=3;x.lineJoin=x.lineCap='round';x.stroke(p)}};
const C=(a,b,r,f,s=1)=>{x.beginPath();x.arc(a,b,r,0,7);if(f){x.fillStyle=f;x.fill()}if(s){x.strokeStyle='#12213a';x.lineWidth=3;x.stroke()}};
const eyes=(a,b,g=7)=>{C(a,b,2.6,'#12213a',0);C(a+g,b,2.6,'#12213a',0)};
function pilot(p,t){x.save();x.translate(4,-28+Math.sin(t*9));
 if(p=='cat'){P('M-13-10L-12-26L-3-18H5L14-26L15-10C15 2-13 2-13-10Z','#f0a04b');eyes(-2,-9);P('M-10-4H-20M12-4H22')}
 if(p=='duck'){C(0,-10,13,'#f6d34a');P('M10-11L26-8L10-3Z','#ee8a33');eyes(1,-13,6)}
 if(p=='dog'){C(1,-10,13,'#c99565');P('M-10-18C-22-18-20 0-14 0C-9 0-8-12-10-18Z','#7c5334');C(12,-7,4,'#12213a',0);eyes(0,-13)}
 if(p=='robot'){P('M-12-22H14V0H-12Z','#c3d1da');P('M1-22V-31');C(1,-33,3,'#d8453a');eyes(-3,-12,9);P('M-5-5H8')}
 P('M-14-17H16','',1);x.restore()}
function craft(b,t,go){const st=b.stuff,base=b.col?COL[b.col]:st=='solid gold'?'#f0c33c':st=='paper'?'#fbfaf3':{airplane:'#3f86d6',shark:'#7f9db3',banana:'#f4d243',taco:'#efb956',shoe:'#d8453a',bathtub:'#f5f5f0',sofa:'#8a63c9','school bus':'#f2b632'}[b.body];
 const w=b.wings;
 if(b.power=='balloons'){[[-34,-122,'#d8453a'],[6,-140,'#3f86d6'],[44,-118,'#f2c83b'],[-8,-104,'#4da668']].forEach(([a,c,f],i)=>{const q=Math.sin(t*2+i)*4;P(`M${a+q} ${c+20}L4-14`);x.save();x.translate(a+q,c);x.scale(1,1.2);C(0,0,19,f);x.restore();C(a+q-6,c-7,4,'#ffffff99',0)})}
 if(w=='big wings')P('M-26-4L-58-50H-34L26-4Z','#dfe8ee');
 if(b.power=='a rocket'){P('M-58 0H-104L-112 9L-104 18H-58Z','#d6dee4');if(go)P(`M-112 2L${-150-Math.random()*26} 9L-112 17Z`,'#ee8a33',0),P(`M-112 5L${-132-Math.random()*14} 9L-112 13Z`,'#f8e06a',0)}
 pilot(b.pilot,t);
 const B={airplane:'M-68-18C-20-30 40-28 66-6C72 4 60 20 20 24C-20 26-56 14-68-18Z',shark:'M-72-24L-50-4C-10-32 50-28 74 2C50 22-10 30-50 8L-72 26Z',banana:'M-70-34C-52 6 20 20 62-26L72-22C66 34-44 52-80-26Z',taco:'M-66 22C-66-46 66-46 66 22Z',shoe:'M-62-30H-18C-8-12 30-10 58 0C72 6 70 24 58 24H-62Z',bathtub:'M-72-18H72L62 14C58 24 50 26 40 26H-40C-50 26-58 24-62 14Z',sofa:'M-72-8C-72-20-52-20-52-8V-34H52V-8C52-20 72-20 72-8V24H-72Z','school bus':'M-76-34H44L50-12H76V24H-76Z'};
 P(B[b.body],base);
 x.save();x.clip(new Path2D(B[b.body]));x.fillStyle='#12213a22';x.fillRect(-120,10,240,40);if(st=='wood'){x.strokeStyle='#7c533488';x.lineWidth=2;for(let i=-3;i<4;i++){x.beginPath();x.moveTo(-90,i*11);x.quadraticCurveTo(0,i*11+7,90,i*11);x.stroke()}}if(st=='solid gold'){x.fillStyle='#fff8';x.fillRect(-30+((t*60)%130)-40,-60,13,120)}if(st=='paper'){x.strokeStyle='#9db4c0';x.lineWidth=2;x.beginPath();x.moveTo(-90,-30);x.lineTo(90,24);x.moveTo(-60,30);x.lineTo(40,-36);x.stroke()}x.restore();
 if(b.body=='airplane')P('M-66-16L-84-48H-66L-46-20Z','#f0c33c'),eyes(44,-4,9);
 if(b.body=='shark')P('M-10-24L-22-52L18-25Z',base),eyes(44,-6,10),P('M40 10L46 4L52 10L58 4L63 8','#fff');
 if(b.body=='taco')P('M-58-12C-48-34-36-20-26-36C-14-26-4-44 6-32C18-44 24-26 36-32C44-16 54-26 59-10','',1),P('M-50-20L-38-24M-10-34L2-32M30-28L42-22','#4da668'),eyes(24,0,12);
 if(b.body=='banana')eyes(28,10,10);
 if(b.body=='shoe')P('M-62 14H66','#fff'),P('M-14-10L2-16M-4-4L12-10M8 0L24-6');
 if(b.body=='bathtub')P('M-80-20H80','#fff'),[-50,-28,34,54].forEach((a,i)=>C(a,-26-i%2*6,8,'#ffffffdd')),P('M-48 26L-54 36M48 26L54 36');
 if(b.body=='sofa')P('M-52-8H52V8H-52ZM0-8V8',null),P('M-60 24V33M60 24V33');
 if(b.body=='school bus')[-64,-40,22].forEach(a=>P(`M${a}-26H${a+16}V-10H${a}Z`,'#cdeaf2')),C(-44,25,11,'#3a4450'),C(44,25,11,'#3a4450');
 const fl=Math.sin(t*(w=='feather wings'?16:3))*(w=='no wings'?0:w=='feather wings'?.5:.05);
 x.save();x.translate(-4,4);x.rotate(fl);if(w=='big wings')P('M-26-2H32L2 54H-34Z','#eef4f7');if(w=='tiny wings')P('M-8-2H12L4 15H-10Z','#eef4f7');if(w=='feather wings')P('M-28-2H24C20 12 14 14 12 26C4 20 2 22-2 34C-8 24-12 24-18 32C-20 18-28 14-28-2Z','#fff');x.restore();
 if(b.power=='a propeller'){C(78,0,6,'#f0c33c');const r=go?Math.abs(Math.sin(t*40))*34+3:34;P(`M80 ${-r}C87 ${-r/2} 87 ${r/2} 80 ${r}C74 ${r/2} 74 ${-r/2} 80 ${-r}Z`,go?'#3a445088':'#7c5334')}
 if(b.power=='a hamster wheel'){C(-88,-2,24,'#ffffff88');for(let i=0;i<6;i++){const a=i*1.05+(go?t*12:0);P(`M-88-2L${-88+24*Math.cos(a)} ${-2+24*Math.sin(a)}`)}x.save();x.translate(-88,8);P('M-12 0C-12-16 12-16 13-1C13 8-12 8-12 0Z','#d39a62');C(8,-5,2,'#12213a',0);x.restore()}}
function cargo(k){if(k=='pizza')P('M-18-5H18V5H-18Z','#e9d2a6'),C(0,0,3,'#d8453a',0);if(k=='cake')P('M-14-6H14V9H-14Z','#ef86ab'),P('M0-6V-15');if(k=='mail')P('M-15-9H15V9H-15ZM-15-9L0 3L15-9','#fff');if(k=='bear')C(-7,-9,5,'#b27a4b'),C(7,-9,5,'#b27a4b'),C(0,0,11,'#b27a4b'),eyes(-4,-2,8)}
function cloud(a,b,s){x.fillStyle='#ffffffd0';x.beginPath();x.ellipse(a,b,46*s,15*s,0,0,7);x.ellipse(a-16*s,b-12*s,20*s,18*s,0,0,7);x.ellipse(a+14*s,b-15*s,24*s,22*s,0,0,7);x.fill()}
function scene(px,py,rot,b,t,go,alpha){const m=M[S.m%7],cam=Math.max(0,px-W*.36),g=x.createLinearGradient(0,0,0,SEA);g.addColorStop(0,'#48aecb');g.addColorStop(1,'#d8f3ee');x.setTransform(z,0,0,z,0,0);x.fillStyle=g;x.fillRect(0,0,W,H);C(W-90,70,34,'#f8e08a',0);
 for(let i=0;i<9;i++)cloud(((i*263-cam*.3)%1500+1500)%1500-120,60+(i*67)%130,.6+(i%3)*.25);
 x.fillStyle='#8fcbd0';for(let i=0;i<8;i++){const a=i*330-cam*.45%330-200;x.beginPath();x.ellipse(a,SEA+14,210,56+(i*37)%34,0,0,7);x.fill()}
 x.save();x.translate(-cam,0);
 const sea=()=>{for(let r=0;r<3;r++){x.fillStyle=['#1f8ba0','#1A7A8A','#115f70'][r];x.beginPath();x.moveTo(cam-20,H);for(let a=cam-20;a<=cam+W+30;a+=10)x.lineTo(a,SEA+r*24+Math.sin(a/34+t*(1.6-r*.3)+r*2)*5);x.lineTo(cam+W+30,H);x.fill()}};
 const ix=OX+m[1]*PX;x.fillStyle='#e9cf94';x.beginPath();x.ellipse(ix,SEA+22,ZONE*PX+34,34,0,0,7);x.fill();P(`M${ix-ZONE*PX} ${SEA-6}V${SEA-52}L${ix-ZONE*PX+24} ${SEA-43}L${ix-ZONE*PX} ${SEA-34}`,'#f0c33c');P(`M${ix+ZONE*PX} ${SEA-6}V${SEA-52}L${ix+ZONE*PX-24} ${SEA-43}L${ix+ZONE*PX} ${SEA-34}`,'#f0c33c');
 x.save();x.translate(ix+34,SEA-8);P('M-5 0C-2-30-4-50 6-74L14-72C6-46 8-24 7 0Z','#a9774a');[-2.6,-1.9,-1.1,-.3].forEach(a=>{x.save();x.translate(10,-74);x.rotate(a);P('M0 0C14-14 34-10 46 6C28 2 14 6 0 0Z','#4da668');x.restore()});x.restore();
 sea();
 P(`M${-400} ${H+20}V236H${OX-20}L${OX-4} 262L${OX-26} 300L${OX-2} ${H+20}Z`,'#b98d5f');P(`M-400 236H${OX-20}L${OX-12} 252H-400Z`,'#4da668');
 for(let a=200;a<1500;a+=200){const q=OX+a*PX;P(`M${q} ${SEA+34}V${SEA+14}`,'');x.fillStyle='#fff';x.font='700 17px Archivo,Arial';x.textAlign='center';x.fillText(a+' ft',q,SEA+58)}
 if(b){x.save();x.translate(px,py);x.rotate(rot);x.globalAlpha=alpha??1;craft(b,t,go);x.save();x.translate(-34,-34);cargo(m[2]);x.restore();x.restore()}
 bits.forEach(q=>{x.fillStyle=q.c;x.globalAlpha=Math.max(0,Math.min(1,q.l));if(q.r)x.fillRect(q.x,q.y,8,8);else{x.beginPath();x.arc(q.x,q.y,q.s,0,7);x.fill()}x.globalAlpha=1});x.restore();
 const off=ix-cam;if(off>W-30){x.fillStyle='#0D2240';x.beginPath();x.roundRect(W-208,H-58,194,40,20);x.fill();x.fillStyle='#fff';x.font='700 18px Archivo,Arial';x.textAlign='center';x.fillText('Target '+m[1]+' ft  →',W-111,H-32)}
 if(go){x.fillStyle='#0D2240';x.beginPath();x.roundRect(14,14,130,44,22);x.fill();x.fillStyle='#fff';x.font='800 22px Archivo,Arial';x.textAlign='center';x.fillText(Math.max(0,Math.round((px-OX)/PX))+' ft',79,43)}}
const size=()=>{const c=cv.clientWidth||900,d=Math.min(2,devicePixelRatio||1);W=c<560?520:1000;cv.width=c*d;cv.height=Math.round(c*H/W*d);cv.style.aspectRatio=W+'/'+H;z=cv.width/W;if(!fly)still()};
function still(){const r=S.last;if(r){const s=r.ok?SEA-36:SEA+12;scene(OX+r.d*PX,s,r.ok?0:.5,r.b,1,false)}else scene(70,198,0,fill(parse(S.text),S.m),0,false)}
function burst(px,ok){for(let i=0;i<46;i++){const a=-Math.PI*Math.random(),v=3+Math.random()*7;bits.push({x:px,y:SEA-4,vx:Math.cos(a)*v*(ok?1:.6),vy:Math.sin(a)*v*1.3,l:1.5,s:3+Math.random()*6,r:ok,c:ok?Object.values(COL)[i%7]:['#fff','#bfe9ef','#6cc3d1'][i%3]})}}
function launch(b,d,ok,done){if(calm||document.hidden)return done();cancelAnimationFrame(raf);const D=1300+Math.min(d,1400)*2.3,T=performance.now(),peak=Math.min(150,40+d*.16),bad=b.wings=='no wings'||b.wings=='tiny wings';let hit=0;bits=[];fly=1;tone([260,330,440,587]);
 (function f(now){const e=now-T,t=e/1000;let u=Math.max(0,Math.min(1,(e-500)/D)),px=e<500?70+(OX-70)*(e/500)**2:OX+d*PX*u,end=ok?SEA-36:SEA+4,y=198+(end-198)*u**2.2-peak*4*u*(1-u)*(.8+.2*Math.sin(t*5)),rot=e<500?0:(-.25+u*.6)*(ok?.8:1);if(bad&&u>0)rot+=b.wings=='no wings'?u*d/60:Math.sin(t*9)*.25;if(u==1){rot=ok?0:.5;if(!hit){hit=e;burst(px,ok);tone(ok?[523,659,784,1047]:[220,165,110])}y+=ok?0:Math.min(60,(e-hit)*.05)}
  if(b.power=='a rocket'&&u>0&&u<1)bits.push({x:px-120,y:y+8,vx:-1,vy:.2,l:.8,s:7+Math.random()*6,c:'#ffffff'});
  bits.forEach(q=>{q.x+=q.vx;q.y+=q.vy;if(q.l>.9||hit)q.vy+=.28;q.l-=.02});bits=bits.filter(q=>q.l>0);
  scene(px,y,rot,b,t,!hit,hit&&!ok?Math.max(.25,1-(e-hit)/1600):1);if(hit&&e-hit>1500){fly=null;bits=[];done();still();return}raf=requestAnimationFrame(f)})(T)}
const names=b=>`${b.col?b.col+' ':''}${b.body}`;
const brag=()=>{const m=M[S.m%7];return `Prompt Pilot #${S.m+1}: ${m[0]}\n${S.log.map(l=>l.ok?'🟩':Math.abs(l.d-m[1])<=150?'🟨':'🟥').join('')}${S.won?' Delivered!':''}\n${S.last?`My ${names(S.last.b)} made of ${S.last.b.stuff}, flown by a ${S.last.b.pilot}, went ${S.last.d} ft.\n`:''}What would you fly? missionaviationacademy.org/games/prompt-pilot`};
function ui(){const m=M[S.m%7],r=parse(S.text);$('mis').textContent=m[0];$('tar').textContent=`Land ${m[1]-ZONE} to ${m[1]+ZONE} feet away.`;$('day').textContent=S.m==today?'Today’s mission':'Bonus mission';
 if($('say0').value!==S.text)$('say0').value=S.text;
 $('chips').innerHTML=K.map(k=>`<div class="row"><b>${G[k].name}</b><div>${Object.keys(G[k].o).map(o=>`<button data-g="${k}" data-o="${o}" aria-pressed="${r[k]==o}">${o.replace(/^a /,'')}</button>`).join('')}</div></div>`).join('');
 $('snd').textContent='Sound: '+(S.mute?'off':'on');$('log').innerHTML=S.log.slice(-6).map((l,i)=>`<li class="${l.ok?'ok':''}"><b>${l.d} ft</b> ${names(l.b)}${l.g?`, ${l.g} guess${l.g>1?'es':''}`:', no guesses'}</li>`).join('');$('tries').hidden=!S.log.length;$('brag').hidden=$('more').hidden=!S.log.length;$('more').textContent=S.won?'Next mission':'Skip to another mission';
 $('out').hidden=!S.last;if(S.last){const l=S.last,e=l.d-m[1];$('res').textContent=l.ok?`Delivered! ${l.d} feet in ${S.log.length} ${S.log.length>1?'tries':'try'}.`:e<0?`Splash! ${l.d} feet. That’s ${-e} short.`:`Splash! ${l.d} feet. That’s ${e} too far.`;
 $('why').textContent=l.miss.length?`You didn’t say ${l.miss.map(k=>({body:'what to build',wings:'what size wings',power:'what powers it',stuff:'what it’s made of',pilot:'who flies it'})[k]).join(', ')}. So the robot guessed: ${l.miss.map(k=>l.b[k]).join(', ')}.`:l.ok?'You told the robot everything, and it built just what you said.':e<0?'You said everything, so now change one thing. Try something lighter or stronger.':'You said everything, so now change one thing. Try something heavier or slower.'}}
$('say0').oninput=e=>{S.text=e.target.value.slice(0,240);S.last=null;ui();if(!fly)still()};
$('chips').onclick=e=>{const b=e.target.closest('[data-g]');if(!b||fly)return;const r=parse(S.text),k=b.dataset.g;if(r[k]==b.dataset.o)delete r[k];else r[k]=b.dataset.o;S.text=write(r);S.last=null;ui();still();$('chips').querySelector(`[data-o="${b.dataset.o}"]`).focus({preventScroll:true})};
function go(){if(fly)return;const r=parse(S.text),b=fill(r,S.m),d=dist(b),ok=Math.abs(d-M[S.m%7][1])<=ZONE;if(S.won){S.log=[];S.won=false}S.last=null;ui();$('go').disabled=true;cv.scrollIntoView({block:'nearest',behavior:calm?'auto':'smooth'});
 launch(b,d,ok,()=>{$('go').disabled=false;S.last={b,d,ok,miss:K.filter(k=>!r[k])};S.log.push({d,ok,b,g:S.last.miss.length});S.won=ok;ui();still()})}
$('go').onclick=go;$('mad').onclick=()=>{if(fly)return;const r={};K.forEach(k=>{const o=Object.keys(G[k].o);r[k]=o[Math.random()*o.length|0]});r.col=Object.keys(COL)[Math.random()*9|0];S.text=write(r);S.last=null;ui();still()};
$('snd').onclick=()=>{S.mute=!S.mute;ui()};$('more').onclick=()=>{if(fly)return;S={...S,m:S.m+1,text:'Build something that flies.',log:[],won:false,last:null};ui();still()};
const copy=(b,t)=>navigator.clipboard.writeText(t).then(()=>{const o=b.textContent;b.textContent='Copied';setTimeout(()=>b.textContent=o,1600)}).catch(()=>{$('txt').hidden=false;$('txt').textContent=t});
$('brag').onclick=e=>copy(e.target,brag());
const start=d=>{if(d&&Array.isArray(d.log)&&d.text!=null)S=d;ui();const ro=new ResizeObserver(size);ro.observe(cv);size()};
start();
}
