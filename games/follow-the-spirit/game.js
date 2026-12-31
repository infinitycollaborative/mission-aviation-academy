(function(){
var el=Kit.el,NS='http://www.w3.org/2000/svg';
var D=['N','NE','E','SE','S','SW','W','NW'],WORD={N:'north',NE:'northeast',E:'east',SE:'southeast',S:'south',SW:'southwest',W:'west',NW:'northwest'},ARROW={N:'↑',NE:'↗',E:'→',SE:'↘',S:'↓',SW:'↙',W:'←',NW:'↖'};
/* [place on the map, clue before the flight, true fact after it] */
var T=[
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
function plane(){return '<g id="pl" stroke="#25221F" stroke-width="2" stroke-linejoin="round"><path d="M-11 26Q0 21 11 26V31H-11Z" fill="#C9D1D8"/><path d="M-5 -17Q0 -23 5 -17L2.5 29H-2.5Z" fill="#DDE3E8"/><rect x="-41" y="-11" width="82" height="12" rx="5" fill="#fff"/><circle cy="-21" r="5.5" fill="#8E9AA5"/><path d="M-13 -28H13" stroke-width="3" stroke-linecap="round"/></g>'}
function put(){el('pl').setAttribute('transform','translate('+pos.x+' '+pos.y+') rotate('+pos.a+') scale(.8)')}
function draw(){var M=MAPS[trip().m],done='';for(var n=0;n<=i;n++)done+=(n?'L':'M')+P(n).join(' ');
 var dots='';for(n=0;n<i;n++)dots+='<circle class="dot" cx="'+P(n)[0]+'" cy="'+P(n)[1]+'" r="6"/>';
 var here=i?trip().legs[i-1][0]:trip().from,close=i<trip().legs.length&&Math.hypot(P(i)[0]-P(i+1)[0],P(i)[1]-P(i+1)[1])<175;
 el('map').innerHTML='<rect width="700" height="440" fill="#BFE0F2"/><path class="land" d="'+M.land+'"/><path class="bord" d="'+M.line+'"/><path class="trail" d="'+done+'"/>'+dots+(i<trip().legs.length?star(P(i+1))+label(P(i+1),trip().legs[i][0],'to')+(close?'':label(P(i),here,'')):'')+plane();
 pos={x:P(i)[0],y:P(i)[1],a:pos?pos.a:90};put()}
function fly(x,y,a,ms,then){pos.a=a;if(Kit.calm){pos.x=x;pos.y=y;put();return then()}
 var sx=pos.x,sy=pos.y,t0=null;requestAnimationFrame(function f(n){t0=t0||n;var u=Math.min(1,(n-t0)/ms),e=u*u*(3-2*u);pos.x=sx+(x-sx)*e;pos.y=sy+(y-sy)*e;put();u<1?requestAnimationFrame(f):then()})}
function angle(){return (Math.atan2(P(i+1)[0]-P(i)[0],P(i)[1]-P(i+1)[1])*180/Math.PI+360)%360}
function off(a,b){var d=Math.abs(a-b)%360;return d>180?360-d:d}
function go(d){if(busy)return;busy=true;var h=D.indexOf(d)*45,a=angle(),L=trip().legs[i];
 if(off(h,a)<=30){if(!missed)first++;var len=Math.hypot(P(i+1)[0]-P(i)[0],P(i+1)[1]-P(i)[1]);
  el('say').textContent='Flying '+WORD[d]+'…';
  fly(P(i+1)[0],P(i+1)[1],a,900+len*5,function(){i++;draw();Kit.tone([523,659,784]);el('q').textContent='You made it to '+(L[0]==='Middle of the ocean'?'the middle of the ocean':L[0])+'!';el('say').textContent=L[2];el('rose').className='off';el('next').hidden=false;el('next').textContent=i<trip().legs.length?'Fly on':'Finish the trip';el('next').focus({preventScroll:true});prog()})}
 else{missed=true;var r=h*Math.PI/180,sx=pos.x,sy=pos.y,nx=Math.max(25,Math.min(675,sx+60*Math.sin(r))),ny=Math.max(25,Math.min(415,sy-60*Math.cos(r)));
  var dx=P(i+1)[0]-P(i)[0],dy=P(i)[1]-P(i+1)[1],w=[];if(Math.abs(dy)>Math.abs(dx)*.35)w.push(dy>0?'up':'down');if(Math.abs(dx)>Math.abs(dy)*.35)w.push(dx>0?'to the right':'to the left');
  fly(nx,ny,h,600,function(){Kit.tone([330,294]);el('say').textContent='That way is '+WORD[d]+'. Try again! Look for the gold star. It is '+w.join(' and ')+'.';fly(sx,sy,(h+180)%360,500,function(){busy=false})})}}
function prog(){el('prog').firstChild.style.width=i/trip().legs.length*100+'%'}
function leg(focus){busy=false;missed=false;draw();var L=trip().legs[i],lost=trip().k==='latin'&&i===trip().legs.length-1;
 el('q').textContent=(i+1)+' of '+trip().legs.length+'. '+L[1];el('say').textContent=i||t?'Which way is the gold star?':'Look at the map. Which way is the gold star? Tap that way on the compass.';el('hub').textContent=lost?'?':'N is up';
 el('rose').className='';el('next').hidden=true;
 el('rose').querySelectorAll('button').forEach(function(b){var d=b.dataset.d;b.innerHTML='<span aria-hidden="true">'+ARROW[d]+'</span>'+(lost?'':'<b>'+d+'</b>');b.setAttribute('aria-label',lost?'The '+{N:'top',NE:'top right',E:'right',SE:'bottom right',S:'bottom',SW:'bottom left',W:'left',NW:'top left'}[d]+' of the map':'Fly '+WORD[d])});
 prog();if(focus)el('q').focus({preventScroll:true})}
function tabs(){var d=Kit.get('spirit',{}),b=el('trips');b.textContent='';T.forEach(function(x,n){var c=document.createElement('button');c.textContent=(n+1)+'. '+x.n+(d[x.k]?' ✓':'');c.setAttribute('aria-pressed',n===t);if(n===t)c.className='main';c.onclick=function(){start(n,true)};b.appendChild(c)})}
function start(n,focus){t=n;i=first=0;pos=null;tabs();el('win').hidden=true;el('play').hidden=false;el('when').textContent=trip().when;leg(focus)}
el('next').onclick=function(){if(i<trip().legs.length)return leg(true);
 var d=Kit.get('spirit',{});d[trip().k]=true;Kit.set('spirit',d);tabs();var left=T.filter(function(x){return !d[x.k]});
 el('play').hidden=true;el('win').hidden=false;el('wt').textContent=trip().n+': trip complete!';el('wn').textContent=trip().win;
 el('score').hidden=!first;el('score').textContent='You picked the right way on the first try '+first+' of '+trip().legs.length+' times.';
 el('stamp').hidden=!!left.length;el('more').hidden=!left.length;if(left.length){el('more').textContent='Next trip: '+left[0].n;el('more').onclick=function(){start(T.indexOf(left[0]),true)}}else Kit.stamp('spirit');
 el('wt').focus({preventScroll:true});el('win').scrollIntoView({block:'center'})};
el('again').onclick=function(){start(t,true)};
el('rose').querySelectorAll('button').forEach(function(b){b.onclick=function(){go(b.dataset.d)}});
Kit.controls(el('ctl'),function(){return el('win').hidden?el('q').textContent+' '+el('say').textContent:el('win').innerText});
var d0=Kit.get('spirit',{}),n0=T.findIndex(function(x){return !d0[x.k]});start(n0<0?0:n0);
})();
