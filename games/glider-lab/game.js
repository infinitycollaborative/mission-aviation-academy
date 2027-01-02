/* A simple pretend flight model: lift, drag, weight, small time steps. Real paper gliders will differ. */
var WING=[['Small',.011,.045],['Medium',.017,.035],['Wide',.024,.04]],ANG=[-10,0,10,20,30];
function flight(w,nose,ang){var m=.005,g=9.81,rho=1.2,S=WING[w][1],cd0=WING[w][2],cl=[1.05,.8,.58,.38,.2][nose],cd=cd0+.13*cl*cl+(nose===0?.22:0);
  var a=ANG[ang]*Math.PI/180,vx=5.5*Math.cos(a),vy=5.5*Math.sin(a),x=0,y=1.4,dt=.01,p=[[0,1.4]];
  for(var i=0;i<1500&&y>0;i++){var v=Math.hypot(vx,vy),q=.5*rho*S*v,L=q*cl,D=q*cd;vx+=(-L*vy-D*vx)/m*dt;vy+=(L*vx-D*vy)/m*dt-g*dt;x+=vx*dt;y+=vy*dt;if(y>2.9){y=2.9;if(vy>0)vy=0}if(i%4===0)p.push([x,Math.max(0,y)])}
  p.push([x,0]);return{d:Math.round(Math.max(0,x)*10)/10,p:p}}
var MIS=[
{n:'Land close',t:4,q:'Land your glider on the orange mark at 4 meters.'},
{n:'Test the wings',f:'w',q:'Try all three wings. Keep the nose and the throw the same.'},
{n:'Go farther',t:8,q:'Land on the orange mark at 8 meters.'},
{n:'Test the nose',f:'n',q:'Try three nose settings. Keep the wing and the throw the same.'},
{n:'Your best design',t:11,q:'Land on the orange mark at 11 meters. Change one thing at a time.'}];
if(typeof module!=='undefined')module.exports={flight:flight,MIS:MIS};
else (function(){
var el=Kit.el,cur=0,st={w:1,n:4,a:4},log=[],busy=false,won=false,raf,lv=Kit.levels(el('levels'),5,'lab',start),NAME={w:'wing',n:'nose',a:'throw'};
Kit.controls(el('ctl'),function(){return el('q').textContent+' '+el('say').textContent});
function say(t){el('say').textContent=t}
function val(k,v){return k==='w'?WING[v][0]:k==='n'?v+(v===1?' fold':' folds'):(ANG[v]<0?'Down a bit':ANG[v]===0?'Level':'Up '+ANG[v]/10)}
[['w',3],['n',5],['a',5]].forEach(function(c){var box=el('o'+c[0]);for(let i=0;i<c[1];i++){var b=document.createElement('button');b.textContent=val(c[0],i);b.onclick=function(){if(busy)return;st[c[0]]=i;pick()};box.appendChild(b)}});
function pick(){['w','n','a'].forEach(function(k){Array.prototype.forEach.call(el('o'+k).children,function(b,i){b.setAttribute('aria-pressed',i===st[k])})});
  var l=log[log.length-1],d=l?['w','n','a'].filter(function(k){return l[k]!==st[k]}):[];el('fair').textContent=!l?'First try: pick any settings.':d.length===0?'Same as last time. A repeat shows if the result holds.':d.length===1?'Fair test: you changed only the '+NAME[d[0]]+'.':'You changed '+d.length+' things. Change just one, so you know what made the difference.';draw([[0,1.4]])}
var X=function(x){return 16+x*22},Y=function(y){return 150-y*44};
function draw(p){var s='<rect y="150" width="380" height="20" fill="#1d4a26" opacity=".85"/>';for(var i=0;i<=16;i+=2)s+='<path d="M'+X(i)+' 150v5" stroke="#fff"/><text x="'+X(i)+'" y="166" font-size="11" font-weight="bold" fill="#fff" text-anchor="middle" font-family="Arial">'+i+'</text>';
  var t=MIS[cur].t;if(t)s+='<rect x="'+X(t-.7)+'" y="146" width="'+1.4*22+'" height="8" fill="#F79317" stroke="#25221F"/>';
  log.forEach(function(l,i){s+='<circle cx="'+X(Math.min(l.d,16))+'" cy="142" r="7" fill="#fff" stroke="#3645A2" stroke-width="2"/><text x="'+X(Math.min(l.d,16))+'" y="146" font-size="10" text-anchor="middle" font-family="Arial">'+(i+1)+'</text>'});
  s+='<polyline fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="1 5" stroke-linecap="round" points="'+p.map(function(q){return X(q[0])+','+Y(q[1])}).join(' ')+'"/>';var e=p[p.length-1];var b=p[Math.max(0,p.length-4)],g=p.length>4?Math.atan2(Y(e[1])-Y(b[1]),X(e[0])-X(b[0]))*180/Math.PI:-8;s+='<image href="/games/glider-lab/lib/glider3d.webp" x="-29" y="-12.9" width="58" height="25.9" transform="translate('+X(Math.min(e[0],16))+' '+(Y(e[1])-8)+') rotate('+Math.max(-50,Math.min(50,g)).toFixed(1)+')"/>';el('sky').innerHTML=s}
function table(){el('rows').innerHTML=log.map(function(l,i){return'<tr><td>'+(i+1)+'</td><td>'+val('w',l.w)+'</td><td>'+val('n',l.n)+'</td><td>'+val('a',l.a)+'</td><td><b>'+l.d.toFixed(1)+'</b></td></tr>'}).join('')||'<tr><td colspan="5">No tries yet.</td></tr>'}
function start(i){cancelAnimationFrame(raf);busy=false;cur=i;log=[];won=false;st={w:1,n:4,a:4};el('win').hidden=true;lv.draw(i);el('name').textContent='Mission '+(i+1)+': '+MIS[i].n;el('q').textContent=MIS[i].q;table();pick();say('Pick your settings. What do you think will happen?')}
function check(){var m=MIS[cur],l=log[log.length-1],ok=false,msg='It flew '+l.d.toFixed(1)+' meters. ';
  if(m.t){ok=Math.abs(l.d-m.t)<=.7;msg+=ok?'Right on the mark!':l.d<m.t?'That is short of the mark. What one thing could you change?':'That is past the mark. What one thing could you change?'}
  else{var o=['w','n','a'].filter(function(k){return k!==m.f}),best=[];log.forEach(function(b){var set=log.filter(function(z){return o.every(function(k){return z[k]===b[k]})}),u={};set.forEach(function(z){u[z[m.f]]=z});if(Object.keys(u).length>best.length)best=Object.keys(u).map(function(k){return u[k]})});
    ok=best.length>=3;if(ok){best.sort(function(a,b){return b.d-a.d});msg='Great test! You changed only the '+NAME[m.f]+'. Going farthest: '+val(m.f,best[0][m.f])+', at '+best[0].d.toFixed(1)+' meters.'}else msg+='You have tested '+best.length+' of 3. Now change only the '+NAME[m.f]+'.'}
  if(ok&&!won){won=true;var all=lv.done(cur);lv.draw(cur);if(all)Kit.stamp('glider');if(Kit.get('stamps',{}).glider)el('stamp').hidden=false;Kit.sfx('win');el('wn').textContent=msg;el('next').hidden=cur===4;el('win').hidden=false;el('win').scrollIntoView({block:'nearest'})}else Kit.sfx('land');say(msg)}
el('go').onclick=function(){if(busy)return;busy=true;var f=flight(st.w,st.n,st.a),i=1;
  function end(){busy=false;log.push({w:st.w,n:st.n,a:st.a,d:f.d});if(log.length>8)log.shift();table();draw(f.p);check();var l=el('fair');l.textContent='Now change just one thing and try again.'}
  if(Kit.calm)return end();Kit.sfx('glide',f.p.length/120+.2);(function a(){i+=2;if(i>=f.p.length)return end();draw(f.p.slice(0,i));raf=requestAnimationFrame(a)})()};
el('next').onclick=function(){start(cur+1);window.scrollTo(0,0)};el('reset').onclick=function(){start(cur)};
if(Kit.get('stamps',{}).glider)el('stamp').hidden=false;start(0);
})();
