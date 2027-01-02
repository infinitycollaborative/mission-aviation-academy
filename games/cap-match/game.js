
(function(){
var el=Kit.el,A=[['cap','William’s cap'],['ricky','Ricky'],['mustang','Mustang'],['biplane','Biplane'],['drone','Drone'],['glider','Paper glider'],['wings','Pilot wings'],['book','Book title'],['magic','Magic Happened.']];
var sizes=[6,9,12],cur=0,open=[],left,busy=false,lv=Kit.levels(el('levels'),3,'cap',start);
Kit.controls(el('ctl'),function(){return el('how').textContent+' '+el('say').textContent});
function say(t){el('say').textContent=t}
function start(i){cur=i;open=[];busy=false;el('win').hidden=true;lv.draw(i);
  document.querySelectorAll('#levels button').forEach(function(b,k){b.textContent=sizes[k]+' pairs';b.setAttribute('aria-label',sizes[k]+' pairs')});
  var set=A.slice(0,Math.min(9,sizes[i])).map(function(a){return{p:a[0],n:a[1],r:0}});
  if(sizes[i]>9)A.slice(3,6).forEach(function(a){set.push({p:a[0],n:a[1].replace('Paper glider','Glider')+' with ring',r:1})});
  left=set.length;var d=set.concat(set);for(var k=d.length-1;k>0;k--){var j=Math.floor(Math.random()*(k+1)),t=d[k];d[k]=d[j];d[j]=t}
  var g=el('grid');g.textContent='';g.className=i===0?'six':'';
  d.forEach(function(c,k){var b=document.createElement('button');b.className='c'+(c.r?' ringed':'');b._c=c;b._k=k;down(b);b.onclick=function(){flip(b)};g.appendChild(b)});
  say(i===2?'Look closely. Some cards have a ring around them.':'Pick a card.')}
function down(b){b.classList.remove('up');b.textContent='?';b.setAttribute('aria-label','Card '+(b._k+1)+', face down')}
function flip(b){if(busy||b.classList.contains('up'))return;b.classList.add('up');b.textContent='';var i=document.createElement('img');i.src='/games/cap-match/lib/'+b._c.p+'.png';i.alt='';var s=document.createElement('span');s.textContent=b._c.n;b.append(i,s);b.setAttribute('aria-label',b._c.n);
  open.push(b);Kit.sfx('flip');say(b._c.n);
  if(open.length<2)return;var a=open[0],z=open[1];open=[];
  if(a._c===z._c){a.classList.add('got');z.classList.add('got');[a,z].forEach(function(q){q.setAttribute('aria-label',q._c.n+', matched')});left--;Kit.sfx(left?'match':'win');say('A match! '+a._c.n+'.');
    if(!left){Kit.stamp('cap');lv.done(cur);el('stamp').hidden=false;el('next').hidden=cur===2;el('win').hidden=false;say('You found every pair!');(cur===2?el('stamp'):el('next')).focus()}}
  else{busy=true;say(a._c.n+' and '+z._c.n+'. They turn back over. Try again.');setTimeout(function(){down(a);down(z);busy=false},1300)}}
el('next').onclick=function(){start(cur+1);window.scrollTo(0,0)};el('again').onclick=function(){start(cur);window.scrollTo(0,0)};
start(0);
})();