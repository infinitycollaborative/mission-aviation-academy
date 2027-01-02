
(function(){
var el=Kit.el,A=['Brave','Bright','Swift','Kind','Clever','Sunny','Steady','Lucky','Bold','Happy'],B=['Falcon','Comet','Otter','Rocket','Eagle','Cloud','Panda','Star','Tiger','Glider'];
var G=[['periscope','biplane','Periscope Pilot','/games/periscope-pilot'],['cap','cap','William’s Cap Match','/games/cap-match'],['drone','drone','Drone Scout','/games/drone-scout'],['glider','glider','Glider Lab','/games/glider-lab'],['spirit','spirit','Follow the Spirit','/games/follow-the-spirit']];
Kit.controls(el('ctl'),function(){return el('how').textContent+' '+el('say').textContent});
/* A finished game may pass its stamp in the link, for browsers that keep each file's storage apart. */
var m=/[?&]stamp=(\w+)/.exec(location.search),fresh=null;
if(m&&G.some(function(g){return g[0]===m[1]})){fresh=m[1];Kit.stamp(fresh);try{history.replaceState(null,'',location.pathname)}catch(e){}}
function fill(s,w,k){w.forEach(function(x){var o=document.createElement('option');o.textContent=x;s.appendChild(o)});s.value=Kit.get(k,w[0]);s.onchange=function(){Kit.set(k,s.value);name()}}
fill(el('w1'),A,'c1');fill(el('w2'),B,'c2');
function name(){var n=el('w1').value+' '+el('w2').value;el('cs').textContent=n;el('cn').textContent=n}
el('mix').onclick=function(){[['w1',A,'c1'],['w2',B,'c2']].forEach(function(q){el(q[0]).value=q[1][Math.floor(Math.random()*10)];Kit.set(q[2],el(q[0]).value)});name()};
function draw(){var s=Kit.get('stamps',{}),box=el('stamps'),n=0;box.textContent='';
  G.forEach(function(g){var on=!!s[g[0]];n+=on;var a=document.createElement('a');a.className='st'+(on?' on':'')+(fresh===g[0]?' pop':'');a.href=g[3];
    a.innerHTML='<img src="/games/flight-passport/lib/'+g[1]+(g[1]==='spirit'?'.svg':'.png')+'" alt=""><b>'+g[2]+'</b><small>'+(on?'Stamped ✓':'Play to earn it')+'</small>';box.appendChild(a)});
  ['Book 2: The Tuskegee Airmen','Book 3: Bessie Coleman'].forEach(function(t){var d=document.createElement('div');d.className='st later';d.innerHTML='<b>'+t+'</b><small>Coming soon</small>';box.appendChild(d)});
  el('print').disabled=n<4;el('say').textContent=(fresh?'New stamp! ':'')+(n>4?'You have all 5 stamps! Print your Junior Explorer certificate.':n===4?'You have 4 stamps! You can print your Junior Explorer certificate now.':'You have '+n+(n===1?' stamp':' stamps')+'. Earn 4 to print your certificate.')}
el('print').onclick=function(){window.print()};
var sure=false;el('fresh').onclick=function(){if(!sure){sure=true;el('fresh').textContent='Tap again to erase my stamps';setTimeout(function(){sure=false;el('fresh').textContent='Start a new passport'},4000);return}
  ['stamps','peri','cap','scout','lab','spirit','cards'].forEach(function(k){Kit.set(k,{})});sure=false;fresh=null;el('fresh').textContent='Start a new passport';draw()};
name();draw();if(fresh)Kit.sfx('stamp');
})();