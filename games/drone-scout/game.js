/* Map letters: . open  S pad  P photo  o people  w storm  x out of sight  A airport sky  C closed sky  1-5 building, in hundreds of feet.
   pl = airplane's cell at each step. src = line in SOURCES.md. */
var L=[
{n:'Keep it in sight',src:'R1',r:'Always keep your drone where you can see it with your own eyes.',m:['..P...','.xx...','.xx.P.','......','.S....','......']},
{n:'Not over people',src:'R2',r:'Do not fly over people. Go around.',m:['P.....','oo.oo.','...o..','.o...P','.oo...','S.....']},
{n:'Check the weather',src:'R3',r:'Look at the weather before you fly. Stay out of storms.',m:['.P....','..ww..','w.ww.P','...w..','.w....','S..w..']},
{n:'Airplanes go first',src:'R4',r:'Give way to planes and helicopters with people inside. Wait for them.',m:['......','..P...','......','.1.11.','.1.11.','..S...'],pl:[[5,2],[4,2],[3,2],[2,2],[1,2],[0,2]]},
{n:'Not too high',src:'R5',r:'In open sky away from airports, stay at 400 feet or lower.',alt:1,m:['..P...','555355','......','...P..','......','..S...']},
{n:'Airport ahead',src:'R6',r:'The sky near many airports needs an OK from the FAA first. No OK? Stay out.',alt:1,m:['P..AAA','...AAA','.2.AAA','.2....','.....P','S.....']},
{n:'Closed sky',src:'R7',r:'Sometimes a piece of sky is closed. Check first, then stay out.',m:['..C..P','P.C...','..C.C.','....C.','.CCCC.','...S..']},
{n:'A helper’s eyes',src:'R1',r:'A helper can stand right beside you, talk with you and watch the drone too.',m:['.P.x..','...x..','.1..P.','.1.o..','...o..','S..x..'],pl:[[5,1],[4,1],[3,1],[2,1],[1,1],[0,1]],pk:[['A helper beside me',1],['A helper far away in a car',0],['My eyes on the drone',1]]},
{n:'Test first',src:'R8',r:'Pass the free safety test before you fly for fun. Carry your proof.',m:['P..o..','.w.o..','.w...P','...w..','.oo...','S.....'],pk:[['I passed the safety test',1],['I have my proof with me',1],['I will take the test later',0]]},
{n:'Name on the drone',src:'R9',r:'If your drone must be registered, put its number on it.',alt:1,m:['..P..A','.44.AA','.4....','.4.w..','....5P','S...5.'],pk:[['The drone is registered',1],['Its number is on the drone',1],['A cool sticker is all I need',0]]},
{n:'Use a safety guide',src:'R10',r:'Follow the safety guide of a drone flying group.',m:['P.C...','..C.o.','....oP','.x....','.x.w..','S..w..'],pl:[[2,0],[2,1],[2,2],[2,3],[2,4],[2,5]],pk:[['I read the group’s safety guide',1],['I will make up my own rules',0],['I checked the weather',1]]},
{n:'All together',src:'R11',r:'Fly just for fun under these rules. Flying for work has its own rules.',alt:1,m:['P..CC.','.3.oo.','.5...P','.5.w..','.o.w..','S..P..'],pl:[[5,3],[5,2],[4,2],[3,2],[2,2],[2,1],[2,0]],pk:[['I passed the safety test',1],['The weather is good here',1],['I am flying just for fun',1],['I will fly it where I can’t see it',0]]}];
var MV={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1],W:[0,0],H:[0,0],B:[0,0]};
function find(l,c){var o=[];l.m.forEach(function(r,y){for(var x=0;x<6;x++)if(r[x]===c)o.push([x,y])});return o}
function plane(l,t){return l.pl&&t<l.pl.length?l.pl[t]:null}
function bad(l,x,y,a){ if(x<0||y<0||x>5||y>5)return'edge';var c=l.m[y][x];
  if(a>4)return'high';if(/[1-5]/.test(c)&&a<=+c)return'wall';
  return{x:'far',o:'people',w:'storm',A:'air',C:'closed'}[c]||''}
/* one step: returns new state or a problem word */
function step(l,s,k){var n={x:s.x+MV[k][0],y:s.y+MV[k][1],a:s.a+(k==='H'?1:k==='B'?-1:0),t:s.t+1};
  if(n.a<1)return{p:'low'};var b=bad(l,n.x,n.y,n.a);if(b)return{p:b,s:n};
  var q=plane(l,n.t),o=plane(l,s.t);if((q&&q[0]===n.x&&q[1]===n.y)||(o&&q&&o[0]===n.x&&o[1]===n.y&&q[0]===s.x&&q[1]===s.y))return{p:'plane',s:n};return{s:n}}
function solve(l){var S=find(l,'S')[0],P=find(l,'P'),q=[{x:S[0],y:S[1],a:1,t:0,g:0,r:''}],seen={};var full=(1<<P.length)-1;
  while(q.length){var s=q.shift();if(s.g===full&&s.x===S[0]&&s.y===S[1])return s.r;
    'LRUDW'.concat(l.alt?'HB':'').split('').forEach(function(k){var z=step(l,s,k);if(z.p)return;var n=z.s;n.g=s.g;P.forEach(function(p,i){if(p[0]===n.x&&p[1]===n.y)n.g|=1<<i});
      var key=[n.x,n.y,n.a,n.g,Math.min(n.t,9)].join();if(seen[key])return;seen[key]=1;n.r=s.r+k;q.push(n)})}return null}
if(typeof module!=='undefined')module.exports={L:L,solve:solve,step:step,find:find};
else (function(){
var el=Kit.el,cur=0,route='',busy=false,timer=null,lv=Kit.levels(el('levels'),12,'scout',start);
Kit.controls(el('ctl'),function(){return el('rule').textContent+' '+el('say').textContent});
var N={L:'◀',R:'▶',U:'▲',D:'▼',W:'Wait',H:'Up',B:'Down'},LONG={L:'Left',R:'Right',U:'Forward',D:'Back',W:'Wait',H:'Go up 100 feet',B:'Go down 100 feet'};
var T={S:'Landing pad',P:'Photo spot',o:'People',w:'Storm',x:'Out of sight',A:'Airport sky',C:'Closed sky','1':'Building (height in feet)'};
/* Plain picture marks drawn for this game. */
var I={S:'<circle cx="25" cy="25" r="19" fill="#fff" stroke="#25221F" stroke-width="3"/><path d="M18 15v20M32 15v20M18 25h14" stroke="#25221F" stroke-width="4"/>',
P:'<rect x="8" y="16" width="34" height="23" rx="4" fill="#25221F"/><rect x="17" y="10" width="13" height="8" fill="#25221F"/><circle cx="25" cy="28" r="8" fill="#F8F453"/>',
o:'<g fill="#25221F"><circle cx="16" cy="17" r="6"/><circle cx="34" cy="17" r="6"/><path d="M6 40c0-20 20-20 20 0zM24 40c0-20 20-20 20 0z"/></g>',
w:'<path d="M12 28a8 8 0 0 1 2-15 10 10 0 0 1 19 0 8 8 0 0 1 4 15z" fill="#4a5a6a"/><path d="M27 26l-7 11h6l-3 9 11-13h-7l4-7z" fill="#F8F453" stroke="#25221F"/>',
x:'<path d="M7 25q18-20 36 0q-18 20-36 0z" fill="#fff" stroke="#25221F" stroke-width="3"/><path d="M9 42L41 8" stroke="#8B0000" stroke-width="5"/>',
A:'<path d="M25 5l4 15 16 9v5l-16-4-1 9 5 4v3l-8-2-8 2v-3l5-4-1-9-16 4v-5l16-9z" fill="#30578D"/>',
C:'<circle cx="25" cy="25" r="18" fill="#fff" stroke="#8B0000" stroke-width="5"/><path d="M12 38L38 12" stroke="#8B0000" stroke-width="5"/>',
b:'<rect x="11" y="6" width="28" height="42" fill="#8794a2" stroke="#25221F" stroke-width="2"/><g fill="#fff"><path d="M16 12h6v6h-6zM28 12h6v6h-6zM16 23h6v6h-6zM28 23h6v6h-6z"/></g>'};
function svg(k){return'<svg viewBox="0 0 50 50" aria-hidden="true">'+(I[/[1-5]/.test(k)?'b':k]||'')+'</svg>'}
function pos(e,x,y){e.style.left=(x*100/6)+'%';e.style.top=(y*100/6)+'%'}
function say(t){el('say').textContent=t}
function start(i){cur=i;route='';busy=false;clearTimeout(timer);var l=L[i];el('win').hidden=true;lv.draw(i);
  el('name').textContent=(i<4?'Scout':i<8?'Navigator':'Mission Lead')+' '+(i%4+1)+': '+l.n;el('rule').innerHTML='<b>The rule:</b> '+l.r;
  el('pack').hidden=!l.pk;el('packs').textContent='';(l.pk||[]).forEach(function(p,k){var b=document.createElement('label');b.innerHTML='<input type="checkbox" data-k="'+k+'"> '+p[0];el('packs').appendChild(b)});
  var m=el('map');m.textContent='';var seen={},w=[];
  l.m.forEach(function(r,y){for(var x=0;x<6;x++){var c=r[x],d=document.createElement('div');d.className='q'+(/[owxAC]/.test(c)?' no':'');d.innerHTML=c==='.'?'':svg(c)+(/[1-5]/.test(c)?'<i>'+c+'00</i>':'');m.appendChild(d);
    if(c!=='.'){var k=/[1-5]/.test(c)?'1':c;seen[k]=1;w.push((k==='1'?'Building '+c+'00 feet':T[k])+' at column '+(x+1)+', row '+(y+1))}}});
  if(l.pl){var p=document.createElement('div');p.id='pl';p.innerHTML='<svg viewBox="0 0 50 50"><g transform="rotate('+(l.pl[1][0]<l.pl[0][0]?-90:180)+' 25 25)">'+I.A.replace('#30578D','#25221F')+'</g></svg>';m.appendChild(p);
    l.pl.forEach(function(q,t){if(!t)return;var c=m.children[q[1]*6+q[0]],n=document.createElement('i');n.textContent='✈'+t;n.style.left='2px';n.style.right='auto';n.style.top='2px';n.style.bottom='auto';c.appendChild(n)});w.push('An airplane crosses. At step '+l.pl.map(function(q,t){return t+' it is at column '+(q[0]+1)+', row '+(q[1]+1)}).join('; step '))}
  var d=document.createElement('div');d.id='dr';d.innerHTML='<img src="/games/drone-scout/lib/drone.png" alt="">'+(l.alt?'<span id="alt"></span>':'');m.appendChild(d);
  m.setAttribute('aria-label','Map, 6 by 6. '+w.join('. ')+'.');el('mapwords').textContent=l.pl?'✈ numbers show where the airplane will be at each step.':'';
  el('key').innerHTML=Object.keys(seen).map(function(k){return'<span>'+svg(k)+T[k]+'</span>'}).join('');
  var ks=el('keys');ks.textContent='';('LUDRW'+(l.alt?'HB':'')).split('').forEach(function(k){var b=document.createElement('button');b.textContent=N[k];b.setAttribute('aria-label',LONG[k]);b.onclick=function(){add(k)};ks.appendChild(b)});
  home();show(-1);say('Add tiles to plan your path. Then press Fly!')}
function home(){var S=find(L[cur],'S')[0];put({x:S[0],y:S[1],a:1,t:0})}
function put(s){pos(el('dr'),s.x,s.y);if(el('alt'))el('alt').textContent=s.a+'00 ft';var l=L[cur];if(l.pl){var q=plane(l,s.t);el('pl').hidden=!q;if(q)pos(el('pl'),q[0],q[1])}}
function show(n){var r=el('route');r.textContent='';route.split('').forEach(function(k,i){var b=document.createElement('b');b.textContent=N[k];b.setAttribute('aria-label',LONG[k]);if(i===n)b.className='now';r.appendChild(b)});if(!route)r.textContent='Your path goes here.'}
function add(k){if(busy)return;if(route.length>=36){say('That is a long path! Press Fly or take some tiles off.');return}el('win').hidden=true;route+=k;home();show(-1);say(LONG[k]+' added. '+route.length+' tiles.')}
el('undo').onclick=function(){if(!busy){route=route.slice(0,-1);home();show(-1)}};el('clear').onclick=function(){if(!busy){route='';home();show(-1);say('Path cleared.')}};
el('hint').onclick=function(){if(busy)return;var s=solve(L[cur]),i=0;while(i<route.length&&route[i]===s[i])i++;route=s.slice(0,i+2);home();show(-1);say('Here are the next steps of one good path. You finish it!')};
var WHY={edge:'The drone would leave the map.',high:'Too high! Stay at 400 feet or lower.',wall:'A building is in the way. Go around, or go higher than it if you can.',far:'You can’t see the drone there. Keep it in sight.',people:'There are people below. Go around them.',storm:'A storm is there. Pick a clear path.',air:'That is airport sky. You don’t have an OK. Stay out.',closed:'That sky is closed. Go around.',plane:'An airplane is there! Airplanes go first. Try a Wait tile.',low:'The drone is already as low as it can fly.'};
function fly(){if(busy)return;var l=L[cur];el('win').hidden=true;
  if(!route){say('Add some tiles first.');return}
  if(l.pk){var ok=true;document.querySelectorAll('#packs input').forEach(function(b,k){if(b.checked!==!!l.pk[k][1])ok=false});if(!ok){Kit.tone([300]);say('Check your list. Read the rule again, then pick what you need and nothing else.');el('pack').scrollIntoView({block:'nearest'});return}}
  busy=true;var S=find(l,'S')[0],P=find(l,'P'),got={},s={x:S[0],y:S[1],a:1,t:0},i=0;put(s);say('Flying!');
  (function go(){if(i>=route.length){busy=false;var n=Object.keys(got).length;
      if(s.x!==S[0]||s.y!==S[1])return stop('The drone is not on the pad. Bring it home to land.');if(n<P.length)return stop('You took '+n+' of '+P.length+' photos. Try again to get them all.');
      show(-1);Kit.tone([523,659,784]);var all=lv.done(cur);lv.draw(cur);if(all)Kit.stamp('drone');if(Kit.get('stamps',{}).drone)el('stamp').hidden=false;
      el('wn').textContent='Remember: '+l.r;el('next').hidden=cur===11;el('win').hidden=false;say('Mission done! All photos taken. Safe landing.');(cur===11?(el('stamp').hidden?el('clear'):el('stamp')):el('next')).focus();return}
    show(i);var z=step(l,s,route[i]);if(z.p){busy=false;return stop(WHY[z.p])}s=z.s;put(s);i++;
    P.forEach(function(p,k){if(p[0]===s.x&&p[1]===s.y&&!got[k]){got[k]=1;Kit.tone([880]);say('Click! Photo '+Object.keys(got).length+' of '+P.length+'.')}});
    timer=setTimeout(go,Kit.calm?250:380)})()}
function stop(t){Kit.tone([300]);say('Try again. '+t)}
el('fly').onclick=fly;el('next').onclick=function(){start(cur+1);window.scrollTo(0,0)};
document.addEventListener('keydown',function(e){if(/^(INPUT|SUMMARY|SELECT)$/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
  var k={ArrowLeft:'L',ArrowRight:'R',ArrowUp:'U',ArrowDown:'D',w:'W',W:'W',u:L[cur].alt?'H':'',d:L[cur].alt?'B':''}[e.key];
  if(k){e.preventDefault();add(k)}else if(e.key==='Backspace'){e.preventDefault();el('undo').click()}else if(e.key==='Enter'&&!/^(BUTTON|A)$/.test(e.target.tagName)){e.preventDefault();fly()}});
start(0);
})();
