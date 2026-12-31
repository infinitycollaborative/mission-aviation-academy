/* Board: 8 columns by 6 rows. t = target cell, d = way its light starts out,
   e = pilot's eye cell, a = way light must be going to enter the eye.
   m = mirrors [col,row,shape,locked]. b = blocks. */
var L=[
{n:'One turn',t:[7,1],d:'L',e:[0,4],a:'L',m:[[1,1,'/',1],[1,4,'\\',0]],b:[[3,3],[3,4],[4,3],[4,4]],p:'biplane',w:'a biplane'},
{n:'Two turns',t:[7,0],d:'L',e:[0,4],a:'L',m:[[2,0,'\\',0],[2,4,'\\',0]],b:[[4,3],[4,4],[5,3],[5,4]],p:'cap',w:'William’s cap'},
{n:'Move one',t:[7,1],d:'L',e:[0,5],a:'L',m:[[5,3,'/',0],[2,5,'/',1]],b:[[4,4],[4,5],[5,4],[5,5]],p:'glider',w:'a paper glider'},
{n:'Move both',t:[7,0],d:'L',e:[0,5],a:'L',m:[[3,2,'/',0],[6,4,'\\',0]],b:[[4,4],[4,5],[5,5]],p:'mustang',w:'a Mustang'},
{n:'Tall tank',t:[7,0],d:'L',e:[0,5],a:'L',m:[[5,2,'\\',0],[6,3,'/',0]],b:[[1,2],[2,3],[4,3],[4,4],[4,5]],p:'wings',w:'pilot wings'},
{n:'Look behind',t:[0,0],d:'R',e:[7,5],a:'R',m:[[2,2,'/',0],[4,3,'/',0]],b:[[2,4],[2,5],[3,4],[3,5]],p:'cap',w:'William’s cap'},
{n:'Look down low',t:[7,5],d:'L',e:[0,1],a:'L',m:[[3,3,'/',0],[5,3,'/',0]],b:[[2,1],[4,1],[4,2],[2,4]],p:'glider',w:'a paper glider'},
{n:'Zig and zag',t:[7,1],d:'L',e:[0,4],a:'L',m:[[1,2,'\\',0],[6,5,'\\',0]],b:[[1,1],[2,3],[4,2],[4,4],[5,3]],p:'biplane',w:'a biplane'},
{n:'Turn around',t:[7,0],d:'L',e:[7,5],a:'R',m:[[1,3,'\\',0],[5,2,'/',0]],b:[[6,2],[6,3],[4,3],[2,2],[3,5]],p:'wings',w:'pilot wings'},
{n:'On the move',t:[7,0],mv:[0,1,2],d:'L',e:[0,5],a:'L',m:[[4,1,'\\',0],[5,5,'\\',0]],b:[[1,3],[2,2],[4,3],[4,4],[5,3]],p:'mustang',w:'a Mustang'}];
var D={L:[-1,0],R:[1,0],U:[0,-1],D:[0,1]},W={L:'left',R:'right',U:'up',D:'down'};
/* A mirror at 45 degrees: angle in equals angle out. */
function bounce(dir,s){var v=D[dir],o=s==='/'?[-v[1],-v[0]]:[v[1],v[0]];for(var k in D)if(D[k][0]===o[0]&&D[k][1]===o[1])return k}
function trace(l,ms,row){
  var x=l.t[0],y=row==null?l.t[1]:row,dir=l.d,pts=[[x,y]],hit=[],end='edge';
  for(var i=0;i<80;i++){x+=D[dir][0];y+=D[dir][1];
    if(x<0||x>7||y<0||y>5){pts.push([x-D[dir][0]*.5,y-D[dir][1]*.5]);break}
    if(l.b.some(function(b){return b[0]===x&&b[1]===y})){pts.push([x-D[dir][0]*.45,y-D[dir][1]*.45]);end='block';break}
    if(x===l.e[0]&&y===l.e[1]){pts.push([x,y]);end=dir===l.a?'eye':'back';break}
    var j=ms.findIndex(function(m){return m[0]===x&&m[1]===y});
    if(j>-1){pts.push([x,y]);hit.push([j,dir]);dir=bounce(dir,ms[j][2])}
  }
  return {pts:pts,hit:hit,end:end,dir:dir,ok:end==='eye'&&hit.length>=2};
}
function free(l,ms,j,x,y){return x>=0&&x<8&&y>=0&&y<6&&!(x===l.e[0]&&y===l.e[1])&&!(x===l.t[0]&&(l.mv||[l.t[1]]).indexOf(y)>-1)&&!l.b.some(function(b){return b[0]===x&&b[1]===y})&&!ms.some(function(m,k){return k!==j&&m[0]===x&&m[1]===y})}
function solve(l,row){var out=[],opt=l.m.map(function(m,j){if(m[3])return[m];var o=[];for(var x=0;x<8;x++)for(var y=0;y<6;y++)if(free(l,[],j,x,y))o.push([x,y,'/',0],[x,y,'\\',0]);return o});
  opt[0].forEach(function(a){opt[1].forEach(function(b){if(a[0]===b[0]&&a[1]===b[1])return;if(trace(l,[a,b],row).ok)out.push([a,b])})});return out}
if(typeof module!=='undefined')module.exports={L:L,trace:trace,solve:solve};
else (function(){
var el=Kit.el,svg=el('board'),cur=0,ms,miss,row,won,timer,hint=null,lv=Kit.levels(el('levels'),10,'peri',start);
var S=60,c=function(v){return v*S+30};
Kit.controls(el('ctl'),function(){return el('how').textContent+' '+el('say').textContent});
function n(tag,at,par){var e=document.createElementNS('http://www.w3.org/2000/svg',tag);for(var k in at)e.setAttribute(k,at[k]);(par||svg).appendChild(e);return e}
function start(i){cur=i;var l=L[i];ms=l.m.map(function(m){return m.slice()});miss=0;won=false;hint=null;row=l.t[1];clearInterval(timer);
  el('win').hidden=true;el('name').textContent='Level '+(i+1)+': '+l.n;lv.draw(i);
  ['A','B'].forEach(function(k,j){el('turn'+k).disabled=!!ms[j][3]});
  if(l.mv){var q=0;timer=setInterval(function(){if(won||document.hidden)return;q=(q+1)%4;row=l.mv[[0,1,2,1][q]];draw();if(trace(l,ms,row).ok)tell(true)},2500)}
  draw();say(l.mv?'The hidden thing moves up and down. Put a mirror where its light will pass.':'Where should the light go? Turn a mirror and watch the red line.')}
function say(t){el('say').textContent=t}
function words(r){var s='Light goes '+W[L[cur].d];r.hit.forEach(function(h){s+=', hits mirror '+(h[0]+1)+', goes '+W[bounce(h[1],ms[h[0]][2])]});
  return s+(r.end==='block'?', and is blocked.':r.end==='edge'?', and flies away.':r.end==='back'?', but comes from the wrong side.':', and reaches the eye!')}
function tell(quiet){var r=trace(L[cur],ms,row);el('look').classList.toggle('glow',r.ok);if(!quiet||r.ok)say(words(r)+(r.ok?' Press Look!':''))}
function draw(){
  var l=L[cur],fi=document.activeElement&&document.activeElement.getAttribute&&document.activeElement.getAttribute('data-j');svg.textContent='';
  for(var i=1;i<8;i++)n('line',{x1:i*S,y1:0,x2:i*S,y2:360,stroke:'#dbe6f0'});for(i=1;i<6;i++)n('line',{x1:0,y1:i*S,x2:480,y2:i*S,stroke:'#dbe6f0'});
  l.b.forEach(function(b){var g=n('g',{});n('rect',{x:b[0]*S+3,y:b[1]*S+3,width:54,height:54,rx:8,fill:'#30578D'},g);n('path',{d:'M'+(b[0]*S+12)+' '+(b[1]*S+48)+'L'+(b[0]*S+48)+' '+(b[1]*S+12),stroke:'#fff','stroke-width':4},g);n('title',{},g).textContent='Block'});
  var r=trace(l,ms,row),p=r.pts.map(function(q){return c(q[0])+','+c(q[1])}).join(' ');
  n('polyline',{points:p,class:'beamglow'});n('polyline',{points:p,class:'beam'});
  /* target */
  var tx=l.t[0]*S,ty=row*S;n('rect',{x:tx+4,y:ty+4,width:52,height:52,rx:10,fill:'#F79317',stroke:'#25221F','stroke-width':2});
  if(won)n('image',{href:'/games/periscope-pilot/lib/'+l.p+'.png',x:tx+5,y:ty+5,width:50,height:50});else{var q=n('text',{x:tx+30,y:ty+43,'text-anchor':'middle','font-size':36,'font-weight':'bold','font-family':'Arial',fill:'#25221F'});q.textContent='?'}
  /* eye, looking the way the light comes from */
  var ex=c(l.e[0]),ey=c(l.e[1]),f=l.a==='L'?1:-1,g=n('g',{});n('circle',{cx:ex,cy:ey,r:26,fill:'#E3EEF6',stroke:'#25221F','stroke-width':3},g);
  n('path',{d:'M'+(ex-18)+' '+ey+'Q'+ex+' '+(ey-18)+' '+(ex+18)+' '+ey+'Q'+ex+' '+(ey+18)+' '+(ex-18)+' '+ey,fill:'#fff',stroke:'#25221F','stroke-width':2},g);n('circle',{cx:ex+f*8,cy:ey,r:6,fill:'#25221F'},g);n('title',{},g).textContent='Pilot’s eye';
  if(hint)hint.forEach(function(h){n('circle',{cx:c(h[0]),cy:c(h[1]),r:28,class:'hint'})});
  ms.forEach(function(m,j){var g=n('g',{class:'mir'+(m[3]?' lock':''),'data-j':j,transform:'translate('+c(m[0])+' '+c(m[1])+')'});
    n('circle',{r:23,class:'ring'},g);var s=m[2]==='/'?-1:1;n('line',{x1:-19,y1:-19*s,x2:19,y2:19*s,stroke:'#25221F','stroke-width':10,'stroke-linecap':'round'},g);n('line',{x1:-18,y1:-18*s,x2:18,y2:18*s,stroke:'#cfe8ff','stroke-width':5,'stroke-linecap':'round'},g);
    var b=n('text',{x:m[2]==='/'?-11:11,y:-7,'text-anchor':'middle','font-size':15,'font-weight':'bold','font-family':'Arial',fill:'#25221F'},g);b.textContent=j+1;
    g.setAttribute('aria-label','Mirror '+(j+1)+(m[3]?', stays put':'')+', column '+(m[0]+1)+', row '+(m[1]+1)+', leaning '+(m[2]==='/'?'right':'left'));
    if(!m[3]){g.setAttribute('tabindex',0);g.setAttribute('role','button');if(fi===''+j)g.focus()}else g.setAttribute('role','img')});
  svg.setAttribute('aria-label','Game board. '+words(r));
}
function turn(j){if(won||ms[j][3])return;ms[j][2]=ms[j][2]==='/'?'\\':'/';Kit.tone([500]);draw();tell()}
function move(j,x,y){if(won||!free(L[cur],ms,j,x,y))return false;ms[j][0]=x;ms[j][1]=y;draw();tell();return true}
el('turnA').onclick=function(){turn(0)};el('turnB').onclick=function(){turn(1)};el('reset').onclick=function(){start(cur)};
el('look').onclick=function(){if(won)return;var l=L[cur],r=trace(l,ms,row);
  if(r.ok){won=true;clearInterval(timer);hint=null;draw();el('look').classList.remove('glow');Kit.tone([523,659,784]);var all=lv.done(cur);lv.draw(cur);
    el('wi').src='/games/periscope-pilot/lib/'+l.p+'.png';el('wi').alt=l.w;el('wn').textContent='The pilot sees '+l.w+'!';el('next').hidden=cur===9;
    if(all){Kit.stamp('periscope');el('stamp').hidden=false}
    el('win').hidden=false;say('You found the way to see. The pilot sees '+l.w+'!');(el('next').hidden?el('stamp'):el('next')).focus();el('win').scrollIntoView({block:'nearest'})}
  else{miss++;var h='';if(miss>=2){var s=solve(l,l.mv?l.mv[1]:null);
      s.sort(function(a,b){function k(z){return z.reduce(function(t,m,j){return t+(m[0]!==ms[j][0]||m[1]!==ms[j][1]?2:0)+(m[2]!==ms[j][2]?1:0)},0)}return k(a)-k(b)});hint=s[0];
      h=' Hint: put the mirrors in the orange rings. Lean mirror 1 to the '+(hint[0][2]==='/'?'right':'left')+' and mirror 2 to the '+(hint[1][2]==='/'?'right':'left')+'.'}
    Kit.tone([300]);draw();say('Try again. '+words(r)+h)}};
el('next').onclick=function(){start(cur+1);window.scrollTo(0,0)};
/* drag to move, tap to turn */
var dg=null;
function at(e){var b=svg.getBoundingClientRect();return[Math.floor((e.clientX-b.left)/b.width*8),Math.floor((e.clientY-b.top)/b.height*6)]}
svg.addEventListener('pointerdown',function(e){var g=e.target.closest('.mir');if(!g||g.classList.contains('lock'))return;dg={j:+g.getAttribute('data-j'),moved:false};try{svg.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
svg.addEventListener('pointermove',function(e){if(!dg)return;var p=at(e),m=ms[dg.j];if(p[0]!==m[0]||p[1]!==m[1]){dg.moved=true;move(dg.j,p[0],p[1])}});
svg.addEventListener('pointerup',function(){if(dg&&!dg.moved)turn(dg.j);dg=null});svg.addEventListener('pointercancel',function(){dg=null});
svg.addEventListener('keydown',function(e){var g=e.target.closest('.mir');if(!g)return;var j=+g.getAttribute('data-j'),k={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(k){e.preventDefault();var x=ms[j][0]+k[0],y=ms[j][1]+k[1];while(x>=0&&x<8&&y>=0&&y<6){if(move(j,x,y))break;x+=k[0];y+=k[1]}}
  else if(e.key===' '||e.key==='Enter'){e.preventDefault();turn(j)}});
if(Kit.get('stamps',{}).periscope)el('stamp').hidden=false;
start(0);
})();
