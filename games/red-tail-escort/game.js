/* q, right answer, two wrong answers, hint, fact */
var CH=['Tuskegee, Alabama, 1941','Ramitelli, Italy, 1944','Home, and what came next'];
var Q=[
[0,'In 1941, where did the first Black pilots in the U.S. military start training?','Tuskegee, Alabama','San Diego, California','Paris, France','Look at the pilots’ name: the Tuskegee Airmen.','The first class began in 1941. Those pilots earned their wings in 1942.'],
[0,'Chief Alfred Anderson taught flying at Tuskegee. Which First Lady flew with him in 1941?','Eleanor Roosevelt','Martha Washington','Abigail Adams','The other two lived long before airplanes.','Her flight helped show the country that Black pilots could fly.'],
[0,'Who were the Tuskegee Airmen?','Pilots, mechanics, navigators and many more','Only pilots','Only people who built airplanes','It takes a big team to get one airplane into the sky.','There were almost 1,000 pilots, and about 13,600 other people who served with them.'],
[0,'You are ready to take off. What do you do with the stick to lift the nose?','Pull it back gently','Push it forward','Let go of it','Pushing forward points the nose down.','Pull back and the nose comes up. Pilots do it gently, so the airplane keeps its speed.'],
[1,'In 1944 the Airmen flew from an airfield called Ramitelli. What country is it in?','Italy','Canada','Japan','This country is shaped like a boot.','Ramitelli is near the Adriatic Sea. The 332nd Fighter Group flew from there until the war in Europe ended.'],
[1,'Why did the 332nd paint their airplanes’ tails red?','So other crews could tell who they were','To make them faster','To hide in the clouds','Think of the shirts that a sports team wears.','Hundreds of airplanes flew together. Red tails were easy to spot, and people called them the Red Tails.'],
[1,'Big, slow bombers needed help on long trips. What did an escort pilot do?','Stayed close and protected them','Raced ahead alone','Carried their bags','To escort someone means to go along with them.','The Red Tails flew 179 missions escorting bombers from Italy.'],
[1,'You climb to 26,000 feet, almost five miles up. The air is thin. What do you need?','An oxygen mask','A fishing net','An open window','You need something that helps you breathe.','High up, there is not enough oxygen to think clearly. Pilots wore masks.'],
[1,'Your trip goes from southern Italy to Germany. Which way do you fly?','North','South','Straight down','On most maps, this way is up.','You would fly north, up the Adriatic Sea and over the Alps, using a compass and a map.'],
[2,'In December 1944, snow kept white bomber crews from getting home. They landed at Ramitelli. What did the Airmen do?','Shared their quarters and packages from home','Told them to leave','Hid from them','It was the holidays, and guests had come.','They lived side by side for five days. The military was segregated then, so this was rare.'],
[2,'In 1948, President Truman gave an order that changed the military. What did it do?','Said people of all races must serve together','Ended all flying','Painted every airplane red','The Airmen had shown that keeping people apart was wrong.','The order ended the rule that kept Black and white service members apart. It took a few years to finish.'],
[2,'In 1949, the Air Force held a contest for its best fighter teams. Who won first place in propeller airplanes?','A team of Tuskegee Airmen','A team from the Navy','Nobody. It rained all week','Think of the pilots in this story.','They flew the P-47 Thunderbolt. Many people call that contest the first “Top Gun.” The pilots gave their ground crews credit, too.'],
[2,'In 2007, what did the Tuskegee Airmen receive as a group?','The Congressional Gold Medal','A new airplane','A trip to the moon','It is a very high honor, and it shines.','It is one of the highest honors our country gives. Their story still helps people fly.']];
var el=Kit.el,i=0,first=0,missed=false,busy=false,order=[],Y=[40,105,170],pos={x:46,y:105},NS='http://www.w3.org/2000/svg';
var bg=[['#BFE0F5','#8DB868','#6E9A4E'],['#A9D3F0','#3E7FA8','#B79F6B'],['#F6D9A8','#8DB868','#5F8A4A']];
function plane(){return '<g id="pl"><path d="M-30 -2 Q-32 -8 -26 -7 L18 -8 Q30 -5 34 0 Q28 7 10 8 L-24 4Z" fill="#D5DCE2" stroke="#25221F" stroke-width="1.6"/><path d="M-31 1 L-36 -17 L-26 -17 L-15 -6 L-17 5Z" fill="#C8202B" stroke="#25221F" stroke-width="1.6"/><path d="M27 -5 Q35 -2 35 0 Q33 5 26 6Z" fill="#C8202B"/><path d="M-4 -8 Q4 -17 14 -8Z" fill="#9FD0EA" stroke="#25221F" stroke-width="1.4"/><path d="M-6 2 L14 2 L2 13 L-8 13Z" fill="#AEB8C1" stroke="#25221F" stroke-width="1.4"/><ellipse cx="36" cy="0" rx="1.8" ry="14" fill="#25221F" opacity=".45"/></g>'}
function put(){el('pl').setAttribute('transform','translate('+pos.x+' '+pos.y+')')}
function draw(){var c=Q[i][0],b=bg[c],s='<rect width="380" height="210" fill="'+b[0]+'"/>';
 s+=c===1?'<rect y="186" width="380" height="24" fill="'+b[1]+'"/><path d="M0 210V194Q60 184 120 196T250 210Z" fill="'+b[2]+'"/>':'<path d="M0 190Q90 174 190 188T380 182V210H0Z" fill="'+b[1]+'"/><path d="M0 202Q120 190 380 200V210H0Z" fill="'+b[2]+'"/>';
 s+='<g fill="#fff" opacity=".8"><ellipse cx="120" cy="34" rx="26" ry="8"/><ellipse cx="200" cy="72" rx="20" ry="6"/><ellipse cx="150" cy="150" rx="24" ry="7"/></g>';
 for(var k=0;k<3;k++)s+='<g class="ring" data-k="'+k+'"><rect x="270" y="'+(Y[k]-32)+'" width="110" height="64" fill="transparent"/><ellipse cx="318" cy="'+Y[k]+'" rx="17" ry="28" fill="none" stroke="#3645A2" stroke-width="6"/><circle cx="352" cy="'+Y[k]+'" r="14" fill="#fff" stroke="#3645A2" stroke-width="2"/><text x="352" y="'+(Y[k]+6)+'" text-anchor="middle" font-family="Arial" font-weight="bold" font-size="17" fill="#25221F">'+'ABC'[k]+'</text></g>';
 el('sky').innerHTML=s+plane();pos={x:46,y:105};put();
 el('sky').querySelectorAll('.ring').forEach(function(r){r.onclick=function(){pick(+r.dataset.k)}})}
function fly(x,y,ms,then){if(Kit.calm){pos={x:x,y:y};put();return then()}var a=pos.x,b=pos.y,t0=null;
 requestAnimationFrame(function f(t){t0=t0||t;var u=Math.min(1,(t-t0)/ms),e=u*u*(3-2*u);pos={x:a+(x-a)*u,y:b+(y-b)*Math.min(1,e*1.25)};put();u<1?requestAnimationFrame(f):then()})}
function shuffle(a){for(var n=a.length;n>1;){var r=Math.floor(Math.random()*n--),t=a[n];a[n]=a[r];a[r]=t}return a}
function show(focus){missed=false;busy=false;order=shuffle([0,1,2]);var c=Q[i];
 el('chap').textContent=CH[c[0]];el('q').textContent=(i+1)+' of '+Q.length+'. '+c[1];el('prog').firstChild.style.width=i/Q.length*100+'%';
 el('say').textContent='';el('next').hidden=true;el('ans').textContent='';
 order.forEach(function(o,k){var b=document.createElement('button'),l=document.createElement('b');l.textContent='ABC'[k];b.appendChild(l);b.appendChild(document.createTextNode(c[2+o]));b.onclick=function(){pick(k)};el('ans').appendChild(b)});
 draw();if(focus)el('q').focus()}
function pick(k){var b=el('ans').children[k],r=el('sky').querySelectorAll('.ring')[k];if(busy||b.disabled)return;busy=true;var ok=order[k]===0,c=Q[i];
 fly(ok?318:262,Y[k],850,function(){
  if(ok){if(!missed)first++;b.className='yes';r.children[1].setAttribute('stroke','#F79317');Array.from(el('ans').children).forEach(function(x){x.disabled=x!==b});
   el('say').textContent='Yes! '+c[6];Kit.tone([523,659,784]);el('prog').firstChild.style.width=(i+1)/Q.length*100+'%';el('next').textContent=i<Q.length-1?'Fly on':'Land';el('next').hidden=false;el('next').focus({preventScroll:true});fly(350,Y[k],250,function(){})}
  else{missed=true;b.className='no';b.disabled=true;r.style.opacity=.25;el('say').textContent='Try again. '+c[5];Kit.tone([330,294]);fly(46,105,600,function(){busy=false})}})}
el('next').onclick=function(){if(++i<Q.length)return show(true);el('play').hidden=true;el('next').hidden=true;el('say').hidden=true;el('win').hidden=false;el('chap').textContent='Home';el('score').textContent='You got '+first+' of '+Q.length+' on the first try.';el('wh').focus()};
el('again').onclick=function(){i=first=0;el('play').hidden=false;el('say').hidden=false;el('win').hidden=true;show(true)};
Kit.controls(el('ctl'),function(){return el('win').hidden?el('q').textContent+' '+Array.from(el('ans').children).map(function(b){return b.firstChild.textContent+'. '+b.lastChild.textContent}).join('. ')+' '+el('say').textContent:el('win').innerText});
show();
