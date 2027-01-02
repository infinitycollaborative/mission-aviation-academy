(function(){
var el=Kit.el,NS='http://www.w3.org/2000/svg';
var D=['N','NE','E','SE','S','SW','W','NW'],WORD={N:'north',NE:'northeast',E:'east',SE:'southeast',S:'south',SW:'southwest',W:'west',NW:'northwest'},ARROW={N:'↑',NE:'↗',E:'→',SE:'↘',S:'↓',SW:'↙',W:'←',NW:'↖'};
/* [place on the map, clue before the flight, true fact after it] */
MAPS.coast={land:MAPS.us.land,line:MAPS.us.line,pts:[MAPS.us.pts[8],MAPS.us.pts[3],MAPS.us.pts[0]]};
var T=[
{k:'coast',m:'coast',n:'Coast to coast',when:'May 10 to 12, 1927',from:'San Diego',win:'You crossed the whole country! No one had ever done it in less flying time. Now the airplane was ready for the ocean.',legs:[
 ['St. Louis','Your brand-new airplane is ready! Take off and fly across the country to St. Louis.','He flew all night over mountains and deserts. It took 14 hours and 25 minutes.'],
 ['New York','Fly on to New York, the starting line for the big trip.','He flew from coast to coast in less than 22 hours of flying. That was a record!']]},
{k:'paris',m:'paris',n:'New York to Paris',when:'May 20 and 21, 1927',from:'New York',win:'You crossed the ocean! Charles Lindbergh was the first person to fly it nonstop and alone. It took about 33 and a half hours.',legs:[
 ['Newfoundland','Leave New York and fly to Newfoundland, the last land before the ocean.','From here on, there was only water until Ireland.'],
 ['Middle of the ocean','Now cross the big, dark ocean. There is no radio to help you.','He flew through fog and ice, and he hadn’t slept. Sometimes he flew low, just above the waves.'],
 ['Ireland','Keep going. Look for land!','First he saw fishing boats. Then he saw green hills. He was almost exactly where he had planned to be.'],
 ['Paris','One more stretch. Find the lights of Paris.','He landed at night. More than 100,000 people were waiting to cheer for him.']]},
{k:'us',m:'us',n:'All 48 states',when:'July 20 to October 23, 1927',from:'New York',win:'You flew around the whole country! The real tour made 82 stops and reached all 48 states of that time. It was about 22,000 miles.',legs:[
 ['Boston','The tour begins. Fly up the coast to Boston.','Everywhere he went, people came out to see the little silver airplane.'],
 ['Detroit','Fly to Detroit, by the Great Lakes.','Here he gave the car maker Henry Ford his first ride in an airplane.'],
 ['St. Louis','Fly to the city that gave the airplane its name.','People in St. Louis helped pay for the airplane. That is why it was called the Spirit of St. Louis.'],
 ['Little Falls','Fly to a small town in Minnesota.','This is where he grew up. He was home!'],
 ['Denver','Fly to Denver, next to the Rocky Mountains.','Denver is about one mile above the sea.'],
 ['Seattle','Cross the mountains to Seattle.','You have reached the northwest corner of the map.'],
 ['San Francisco','Follow the Pacific coast to San Francisco.','The Golden Gate Bridge wasn’t there yet. It opened ten years later.'],
 ['San Diego','Fly to the city where the airplane was built.','Engineer Donald Hall and a small team built it here in just 60 days.'],
 ['Dallas','Turn toward Texas.','He didn’t land in every town. Over some of them, he dropped a message from the sky.'],
 ['New Orleans','Fly to New Orleans, near the end of the Mississippi River.','You are halfway along the Gulf of Mexico. Tampa Bay is across the water!'],
 ['Jacksonville','Fly to Florida!','Jacksonville was his only stop in Florida. He landed on October 10.'],
 ['New York','Time to go home.','He was late only once on the whole tour. Fog hid the field in Portland, Maine.']]},
{k:'latin',m:'latin',n:'Mexico to Cuba',when:'December 13, 1927 to February 13, 1928',from:'Washington',win:'You made it home, even without a compass! The real trip made 17 stops in Mexico, Central America, South America and the Caribbean.',legs:[
 ['Mexico City','Leave Washington and fly all the way to Mexico City without stopping.','It took a little over 27 hours. He even got lost on the way.'],
 ['Guatemala City','Fly to Guatemala, a land of tall volcanoes.','The flag of each country he visited was painted on the airplane’s nose.'],
 ['Managua','Fly to Managua, a city beside a lake.','Managua is the capital of Nicaragua.'],
 ['Panama City','Fly to Panama, where a canal joins two oceans.','Ships use the Panama Canal to go from one ocean to the other.'],
 ['Bogotá','Fly to Bogotá, high in the Andes Mountains.','This city in Colombia is about a mile and a half above the sea.'],
 ['Maracay','Fly to Venezuela, near the Caribbean Sea.','This was his last stop in South America.'],
 ['San Juan','Cross the sea to Puerto Rico.','San Juan has a huge stone fort that is hundreds of years old.'],
 ['Santo Domingo','Fly to the island next door.','Santo Domingo is the capital of the Dominican Republic.'],
 ['Havana','Fly to Havana, Cuba.','This was the last stop before home. Florida is just across the water.'],
 ['St. Louis','It’s dark, and both compasses have stopped working! The letters are gone. Use the map to find your way home.','This really happened. When the sun came up, he was over the Bahamas, far off his path. He fixed it and got home safely.']]}];
var t=0,i=0,pos,busy=false,missed,first=0;
function trip(){return T[t]}
function P(n){return MAPS[trip().m].pts[n]}
function label(p,s,c){var right=p[0]>500,left=p[0]<140,up=p[1]>60;return '<text class="lab '+c+'" x="'+(p[0]+(right?14:left?-14:0))+'" y="'+(p[1]+(up?-26:48))+'" text-anchor="'+(right?'end':left?'start':'middle')+'">'+s+'</text>'}
function star(p){var s='';for(var n=0;n<10;n++){var a=n*Math.PI/5-Math.PI/2,r=n%2?8:19;s+=(n?'L':'M')+(p[0]+r*Math.cos(a)).toFixed(1)+' '+(p[1]+r*Math.sin(a)).toFixed(1)}return '<path class="star" d="'+s+'Z"/>'}
/* Little things that move on each map: [what, x, y] */
var LIFE={paris:[['whale',300,330],['ship',420,300],['ship',250,395],['whale',470,90],['ice',300,95]],us:[['whale',16,150],['ship',330,385],['ship',640,300],['whale',560,395]],latin:[['whale',150,370],['ship',290,175],['ship',430,305],['whale',560,160],['ship',330,410]]};LIFE.coast=LIFE.us;
var ART={whale:'<path d="M-15 0q2 -11 13 -11t15 10q4 0 5 -6q5 6 -2 10q-4 4 -14 4t-17 -7z" fill="#35649c"/><circle cx="-8" cy="-3" r="1.400" fill="#fff"/><path class="spout" d="M-3 -13q-1 -7 -6 -8M-3 -13q1 -7 6 -8" fill="none" stroke="#e9f8ff" stroke-width="2.400" stroke-linecap="round"/>',ship:'<path d="M-13 0h26l-5 8h-17z" fill="#7c2a22"/><path d="M0 -2v-18l12 16z" fill="#fff"/><path d="M-2 -2v-14l-9 13z" fill="#ffe9a8"/>',ice:'<path d="M-16 4l7 -15 8 7 6 -10 11 18z" fill="#f2fbff" stroke="#a9d9ee" stroke-width="1.500"/>'};
var BAG='<path d="M-9 8q-4 -10 5 -15h8q9 5 5 15z" fill="#c98f4a" stroke="#5b3a22" stroke-width="1.800"/><path d="M-5 -7l2 -4h6l2 4z" fill="#b3261e" stroke="#5b3a22" stroke-width="1.200"/><path d="M-5 -1h10v6h-10zM-5 -1l5 4 5 -4" fill="#fff" stroke="#5b3a22" stroke-width="1"/>';
function puff(x,y,s,c,o){return '<g class="'+c+'" transform="translate('+x+' '+y+') scale('+s+')" opacity="'+o+'"><path d="M-30 9a11 11 0 0 1 4 -21a16 16 0 0 1 30 -4a13 13 0 0 1 22 9a9 9 0 0 1 2 16z" fill="#fff"/></g>'}
var bags=[],got=0,all=0,trail='',side=0,want=0,hold=0,vb=[0,0,700,440],flying=false;
function plane(){return '<g id="pl"><ellipse id="shade" cx="8" cy="16" rx="44" ry="9" fill="#0b1a38" opacity=".22"/><g id="bank"><image href="/games/follow-the-spirit/lib/spirit3d.webp" x="-56" y="-24.7" width="112" height="68.6"/><ellipse id="blur" cx="0" cy="-24" rx="17" ry="2.600" fill="#fff" opacity="0"/></g></g>'}
var size=.8,run=0;
function put(){el('pl').setAttribute('transform','translate('+pos.x.toFixed(1)+' '+pos.y.toFixed(1)+') rotate('+pos.a.toFixed(1)+') scale('+size.toFixed(2)+')')}
function view(x,y,w){var h=w*440/700;vb=[Math.max(0,Math.min(700-w,x-w/2)),Math.max(0,Math.min(440-h,y-h/2)),w,h];el('map').setAttribute('viewBox',vb.map(function(v){return v.toFixed(1)}).join(' '))}
/* How dark it is at the start and end of a flight. */
function dark(){var k=trip().k;return k==='coast'&&i===0?[0,.62,0]:k==='paris'?[[0,0,.25],[.25,.68,.68],[.68,.3,0],[0,.2,.66]][i]:k==='latin'&&i===trip().legs.length-1?[.66,.66,.12]:[0,0,0]}
function night(u){var d=dark(),v=u<.5?d[0]+(d[1]-d[0])*u*2:d[1]+(d[2]-d[1])*(u*2-1);el('dusk').setAttribute('opacity',v.toFixed(2));el('glow').setAttribute('cx',pos.x);el('glow').setAttribute('cy',pos.y)}
function draw(){var M=MAPS[trip().m],done='';for(var n=0;n<=i;n++)done+=(n?'L':'M')+P(n).join(' ');trail=done;
 var dots='',life='';for(n=0;n<i;n++)dots+='<circle class="dot" cx="'+P(n)[0]+'" cy="'+P(n)[1]+'" r="6"/>';
 LIFE[trip().k].forEach(function(l,k){life+='<g transform="translate('+l[1]+' '+l[2]+')"><g class="bob" style="animation-delay:-'+k*1.3+'s">'+ART[l[0]]+'</g></g>'});
 var waves='';for(n=0;n<26;n++)waves+='<path d="M'+(n*137%690)+' '+(n*89%430+5)+'q5 -5 10 0t10 0"/>';
 var here=i?trip().legs[i-1][0]:trip().from,close=i<trip().legs.length&&Math.hypot(P(i)[0]-P(i+1)[0],P(i)[1]-P(i+1)[1])<175;
 el('map').innerHTML='<defs><radialGradient id="glow" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="210"><stop stop-color="#0a1440" stop-opacity="0"/><stop offset=".3" stop-color="#0a1440" stop-opacity=".35"/><stop offset="1" stop-color="#0a1440"/></radialGradient></defs><g class="waves">'+waves+'</g>'+life+'<path class="shore" d="'+M.land+'"/><path class="land" d="'+M.land+'"/><path class="bord" d="'+M.line+'"/><path class="trail" id="trail" d="'+done+'"/>'+dots+(i<trip().legs.length?star(P(i+1)):'')+'<rect id="dusk" x="-300" y="-300" width="1300" height="1040" fill="url(#glow)" opacity="0"/><g id="bags"></g><g id="labs">'+(i<trip().legs.length?label(P(i+1),trip().legs[i][0],'to')+(close?'':label(P(i),here,'')):'')+'</g>'+plane()+'<g id="air">'+puff(120,70,1.1,'drift',.5)+puff(430,40,.8,'drift slow',.45)+puff(300,400,.9,'drift slow',.4)+'</g><g id="fx"></g>';
 pos={x:P(i)[0],y:P(i)[1],a:pos?pos.a:90};size=.8;view(350,220,700);put();if(i<trip().legs.length)night(0)}
function fly(x,y,a,ms,then){pos.a=a;if(Kit.calm){pos.x=x;pos.y=y;put();return then()}
 var sx=pos.x,sy=pos.y,t0=null,me=run;requestAnimationFrame(function f(n){if(me!==run)return;t0=t0||n;var u=Math.min(1,(n-t0)/ms),e=u*u*(3-2*u);pos.x=sx+(x-sx)*e;pos.y=sy+(y-sy)*e;put();u<1?requestAnimationFrame(f):then()})}
function pop(x,y,c,n){var s='';for(var k=0;k<n;k++){var q=k/n*6.283;s+='<circle class="bit" r="3.200" fill="'+c[k%c.length]+'" style="--x:'+(26*Math.cos(q)).toFixed(0)+'px;--y:'+(26*Math.sin(q)).toFixed(0)+'px"/>'}
 var g=document.createElementNS(NS,'g');g.setAttribute('transform','translate('+x+' '+y+')');g.innerHTML=s;el('fx').appendChild(g);setTimeout(function(){g.remove()},900)}
/* The flight: the map zooms in, you steer side to side, and mail bags float near the route. */
function cruise(then){var A=P(i),B=P(i+1),dx=B[0]-A[0],dy=B[1]-A[1],len=Math.hypot(dx,dy),a=angle(),flat=Math.abs(dx)>=Math.abs(dy);
 if(Kit.calm){pos={x:B[0],y:B[1],a:a};put();return then()}
 var nx=-dy/len,ny=dx/len;if(flat?ny<0:nx<0){nx=-nx;ny=-ny}
 var W=Math.max(230,Math.min(360,len*1.5)),reach=Math.min(30,W*.1),ms=4200+len*25,n=Math.max(3,Math.min(8,Math.round(len/38))),k;
 bags=[];for(k=0;k<n;k++){var u0=(k+1)/(n+1),o=[1,-1,-.5,1,-1,.6][(k+i*2)%6]*reach;bags.push({u:u0,o:o,x:A[0]+dx*u0+nx*o,y:A[1]+dy*u0+ny*o})}all+=n;
 el('bags').innerHTML=bags.map(function(b){return '<g transform="translate('+b.x.toFixed(1)+' '+b.y.toFixed(1)+')"><g class="bob">'+BAG+'</g></g>'}).join('');
 el('less').innerHTML=flat?'<span aria-hidden="true">▲</span> Up':'<span aria-hidden="true">◀</span> Left';el('mre').innerHTML=flat?'<span aria-hidden="true">▼</span> Down':'<span aria-hidden="true">▶</span> Right';
 el('steer').hidden=false;el('steer').dataset.flat=flat?1:'';side=want=hold=0;flying=true;el('blur').setAttribute('opacity','.55');
 var fog=trip().k==='paris'&&i===1;if(fog)for(k=0;k<7;k++)el('air').innerHTML+=puff(A[0]+dx*k/6,A[1]+dy*k/6+(k%2?-34:30),1.5,'drift',.5);
 var lean=nx*Math.cos(a*Math.PI/180)+ny*Math.sin(a*Math.PI/180)<0?-1:1,t0=null,old=null,prev=0,me=i,mt=t;requestAnimationFrame(function f(now){if(me!==i||mt!==t||!flying)return;t0=t0||now;var dt=Math.min(50,now-(old||now));old=now;
  if(now-t0>0&&dt===50)t0+=Math.max(0,now-prev-50);prev=now;var u=Math.min(1,(now-t0)/ms),e=u<.12?u*u/.12*.5:u>.9?1-(1-u)*(1-u)/.1*.5*1.136:null;if(e===null)e=.06+(u-.12)*(.94318-.06)/.78;
  if(hold)want=Math.max(-reach,Math.min(reach,want+hold*dt*reach/260));var s0=side,lim=reach*Math.min(1,u*9,(1-u)*9);side+=(Math.max(-lim,Math.min(lim,want))-side)*Math.min(1,dt/130);
  pos.x=A[0]+dx*e+nx*side;pos.y=A[1]+dy*e+ny*side;var v=(side-s0)/(dt||1)*18;pos.a=a+lean*Math.max(-1,Math.min(1,v/reach*3))*22;
  var z=Math.min(1,u*6,(1-u)*6);z=z*z*(3-2*z);size=.8-.28*z;el('labs').setAttribute('opacity',Math.max(0,1-z*1.6).toFixed(2));view(350+(pos.x-350)*z,220+(pos.y-220)*z,700+(W-700)*z);put();trail+='L'+pos.x.toFixed(1)+' '+pos.y.toFixed(1);el('trail').setAttribute('d',trail);night(u);
  bags.forEach(function(b,q){if(!b.got&&Math.hypot(b.x-pos.x,b.y-pos.y)<19){b.got=1;got++;el('bags').children[q].style.display='none';pop(b.x,b.y,['#F8C22B','#fff','#F79317'],9);Kit.sfx('pick');el('say').textContent='You caught a mail bag! That’s '+got+'.'}});
  if(u<1)return requestAnimationFrame(f);flying=false;el('steer').hidden=true;pop(B[0],B[1],['#b3261e','#F8C22B','#3645A2','#fff'],16);then()})}
function angle(){return (Math.atan2(P(i+1)[0]-P(i)[0],P(i)[1]-P(i+1)[1])*180/Math.PI+360)%360}
function off(a,b){var d=Math.abs(a-b)%360;return d>180?360-d:d}
function go(d){if(busy)return;busy=true;var h=D.indexOf(d)*45,a=angle(),L=trip().legs[i];
 if(off(h,a)<=30){if(!missed)first++;var len=Math.hypot(P(i+1)[0]-P(i)[0],P(i+1)[1]-P(i)[1]);
  el('say').textContent='Flying '+WORD[d]+'! '+(Kit.calm?'':'Steer to catch the mail bags.');el('rose').className='off';
  if(innerWidth>=860){var r=el('q').getBoundingClientRect(),s=el('stage').getBoundingClientRect();if(r.top<0||s.bottom>innerHeight)el('q').scrollIntoView({block:'start',behavior:Kit.calm?'auto':'smooth'})}
  if(!Kit.calm)Kit.sfx('prop',Math.min(9,(4200+len*25)/1000));cruise(function(){var end=dark()[2];i++;var old=trail;draw();if(!Kit.calm)el('trail').setAttribute('d',old);el('dusk').setAttribute('opacity',end*.75);el('glow').setAttribute('cx',pos.x);el('glow').setAttribute('cy',pos.y);card(L[0]);Kit.sfx(i<trip().legs.length?'yes':'win');el('q').textContent='You made it to '+(L[0]==='Middle of the ocean'?'the middle of the ocean':L[0])+'!';el('say').textContent=L[2];el('rose').className='off';el('next').hidden=false;el('next').textContent=i<trip().legs.length?'Fly on':'Finish the trip';el('next').focus({preventScroll:true});prog()})}
 else{missed=true;var r=h*Math.PI/180,sx=pos.x,sy=pos.y,nx=Math.max(25,Math.min(675,sx+60*Math.sin(r))),ny=Math.max(25,Math.min(415,sy-60*Math.cos(r)));
  var dx=P(i+1)[0]-P(i)[0],dy=P(i)[1]-P(i+1)[1],w=[];if(Math.abs(dy)>Math.abs(dx)*.35)w.push(dy>0?'up':'down');if(Math.abs(dx)>Math.abs(dy)*.35)w.push(dx>0?'to the right':'to the left');
  if(!Kit.calm)Kit.sfx('prop',.8);fly(nx,ny,h,600,function(){Kit.sfx('no');el('say').textContent='That way is '+WORD[d]+'. Try again! Look for the gold star. It is '+w.join(' and ')+'.';fly(sx,sy,(h+180)%360,500,function(){busy=false})})}}
/* Postcards, kept on this device only. */
var ALL=[];T.forEach(function(x){x.legs.forEach(function(l){if(ALL.indexOf(l[0])<0)ALL.push(l[0])})});
function pic(n){return '<svg viewBox="0 0 120 80" aria-hidden="true">'+CARD(n)+'</svg>'}
function card(n){var c=Kit.get('cards',{}),isNew=!c[n];c[n]=1;Kit.set('cards',c);el('card').innerHTML=pic(n)+'<b>'+n+'</b>'+(isNew?'<i>New postcard!</i>':'');el('card').style.cssText=pos.x>350?'left:12px;right:auto':'';el('card').hidden=false;album()}
function album(){var c=Kit.get('cards',{}),h=ALL.filter(function(n){return c[n]}).length;el('count').textContent=h+' of '+ALL.length;
 el('album').innerHTML=ALL.map(function(n){return c[n]?'<li>'+pic(n)+'<b>'+n+'</b></li>':'<li class="no"><span aria-hidden="true">?</span><b>Not yet</b></li>'}).join('')}
function prog(){el('prog').firstChild.style.width=i/trip().legs.length*100+'%'}
function leg(focus){run++;flying=false;el('steer').hidden=true;el('card').hidden=true;busy=false;missed=false;draw();var L=trip().legs[i],lost=trip().k==='latin'&&i===trip().legs.length-1;
 el('q').textContent=(i+1)+' of '+trip().legs.length+'. '+L[1];el('say').textContent=i||t>1?'Which way is the gold star?':'Look at the map. Which way is the gold star? Tap that way on the compass.';el('hub').textContent=lost?'?':'N is up';
 el('rose').className='';el('next').hidden=true;
 el('rose').querySelectorAll('button').forEach(function(b){var d=b.dataset.d;b.innerHTML='<span aria-hidden="true">'+ARROW[d]+'</span>'+(lost?'':'<b>'+d+'</b>');b.setAttribute('aria-label',lost?'The '+{N:'top',NE:'top right',E:'right',SE:'bottom right',S:'bottom',SW:'bottom left',W:'left',NW:'top left'}[d]+' of the map':'Fly '+WORD[d])});
 prog();if(focus)el('q').focus({preventScroll:true})}
function tabs(){var d=Kit.get('spirit',{}),b=el('trips');b.textContent='';T.forEach(function(x,n){var c=document.createElement('button');c.textContent=(n+1)+'. '+x.n+(d[x.k]?' ✓':'');c.setAttribute('aria-pressed',n===t);if(n===t)c.className='main';c.onclick=function(){start(n,true)};b.appendChild(c)})}
function start(n,focus){Kit.quiet();t=n;i=first=got=all=0;pos=null;tabs();el('win').hidden=true;el('play').hidden=false;el('when').textContent=trip().when;leg(focus)}
el('next').onclick=function(){if(i<trip().legs.length)return leg(true);
 var d=Kit.get('spirit',{});d[trip().k]=true;Kit.set('spirit',d);tabs();var left=T.filter(function(x){return !d[x.k]});
 el('play').hidden=true;el('win').hidden=false;el('wt').textContent=trip().n+': trip complete!';el('wn').textContent=trip().win;
 el('score').hidden=!first&&!all;el('score').textContent='You picked the right way on the first try '+first+' of '+trip().legs.length+' times.'+(all?' You caught '+got+' of '+all+' mail bags.':'');
 el('stamp').hidden=!!left.length;el('more').hidden=!left.length;if(left.length){el('more').textContent='Next trip: '+left[0].n;el('more').onclick=function(){start(T.indexOf(left[0]),true)}}else Kit.stamp('spirit');
 el('wt').focus({preventScroll:true});el('win').scrollIntoView({block:'center'})};
el('again').onclick=function(){start(t,true)};
el('rose').querySelectorAll('button').forEach(function(b){b.onclick=function(){go(b.dataset.d)}});
function press(b,v){b.onpointerdown=function(e){hold=v;try{b.setPointerCapture(e.pointerId)}catch(x){}};b.onpointerup=b.onpointercancel=b.onlostpointercapture=function(){hold=0};b.oncontextmenu=function(e){e.preventDefault()};b.onclick=function(e){if(!e.detail)want+=v*14}}
press(el('less'),-1);press(el('mre'),1);
addEventListener('keydown',function(e){if(!flying)return;var v={ArrowUp:-1,ArrowLeft:-1,ArrowDown:1,ArrowRight:1}[e.key];if(v){hold=v;e.preventDefault()}});
addEventListener('keyup',function(e){if(/^Arrow/.test(e.key))hold=0});addEventListener('blur',function(){hold=0});
el('map').onpointermove=el('map').onpointerdown=function(e){if(!flying||(e.type==='pointermove'&&e.pointerType==='touch'&&!e.buttons))return;var r=el('map').getBoundingClientRect(),f=el('steer').dataset.flat,p=f?vb[1]+(e.clientY-r.top)/r.height*vb[3]:vb[0]+(e.clientX-r.left)/r.width*vb[2],A=P(i),B=P(i+1),q=f?A[1]+(B[1]-A[1])*(pos.x-A[0])/(B[0]-A[0]):A[0]+(B[0]-A[0])*(pos.y-A[1])/(B[1]-A[1]);want=Math.max(-36,Math.min(36,p-q))};
album();
Kit.controls(el('ctl'),function(){return el('win').hidden?el('q').textContent+' '+el('say').textContent:el('win').innerText});
var d0=Kit.get('spirit',{}),n0=T.findIndex(function(x){return !d0[x.k]});start(n0<0?0:n0);
})();
