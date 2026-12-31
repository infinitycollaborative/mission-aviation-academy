(function(){
var el=Kit.el,i=0,ans=[];
function show(f){var q=QS[i];el('qt').textContent=(i+1)+'. '+q[0];el('bar').value=i;el('back').disabled=i===0;var o=el('opts');o.textContent='';
  q.slice(1).forEach(function(a,k){var b=document.createElement('button');b.textContent=a[0];b.setAttribute('aria-pressed',ans[i]===k);b.onclick=function(){ans[i]=k;if(i<9){i++;show(true)}else done()};o.appendChild(b)});if(f)el('qt').focus()}
el('back').onclick=function(){if(i){i--;show(true)}};
function done(){var z=score(ans),a=LANES[z.r[0]],b=LANES[z.r[1]],n=z.r[0]+1;el('quiz').hidden=true;el('intro').hidden=true;var r=el('res');r.hidden=false;
  r.innerHTML='<div class="win" style="text-align:left"><h2 id="rt" tabindex="-1" style="margin-top:0">Your best fit: '+a.n+'</h2><p>'+a.like+'</p></div>'+
  '<div class="card"><dl style="margin:0"><dt>First credential</dt><dd>'+a.c+'</dd><dt>Time to qualify</dt><dd>'+a.t+'</dd><dt>Pay</dt><dd>'+a.p+'. Pay varies by employer, location and experience.</dd><dt>Read this chapter first</dt><dd><i>Your Aviation Blueprint</i>, Chapter A, “Aviation Is Bigger Than the Cockpit.” Start at '+a.ch+'. Page numbers are from the paperback.</dd></dl></div>'+
  '<p><b>Also a good match:</b> '+b.n+'. '+b.like+'</p><h2>What to do next</h2><ol class="steps"><li><a href="/guide/your-first-60-days#lane-'+n+'">Your First 60 Days checklist for this lane</a>. Free.</li><li><a rel="noopener" href="https://www.missionaviationacademy.org/yab">Read the free 12-page guide sample</a></li><li>The book, <i>Your Aviation Blueprint</i>: <a href="/store">see it in our store</a></li></ol>'+
  '<h2>Share card</h2><p>It shows only the lane and the book title. Nothing about you.</p><canvas id="cv" width="1080" height="1080" role="img" aria-label="Share card: '+a.n+'"></canvas><div class="row"><a id="dl" class="btn main" download="career-compass.png">Save the picture</a><button id="again">Start over</button></div><details class="card"><summary style="min-height:44px;font-weight:bold;cursor:pointer">How the score works</summary><p>Each answer gives 2 points to one lane and 1 point to another. Your points:</p><ul>'+z.r.map(function(k){return'<li>'+LANES[k].n+': '+z.s[k]+'</li>'}).join('')+'</ul><p>If two lanes tie, the one listed first in the book’s eight lanes is shown.</p></details>';
  card(a.n);el('again').onclick=function(){ans=[];i=0;r.hidden=true;el('quiz').hidden=false;el('intro').hidden=false;show(true)};window.scrollTo(0,0);el('rt').focus()}
function card(name){var c=el('cv'),x=c.getContext('2d');x.fillStyle='#3645A2';x.fillRect(0,0,1080,1080);x.fillStyle='#F8F453';x.fillRect(0,0,1080,28);x.fillRect(0,1052,1080,28);
  x.strokeStyle='#F8F453';x.lineWidth=14;x.beginPath();x.arc(540,270,130,0,7);x.stroke();x.fillStyle='#F79317';x.beginPath();x.moveTo(540,165);x.lineTo(580,270);x.lineTo(500,270);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(540,375);x.lineTo(580,270);x.lineTo(500,270);x.fill();
  x.textAlign='center';x.fillStyle='#fff';x.font='44px Arial,sans-serif';x.fillText('My Career Compass points to',540,500);x.fillStyle='#F8F453';x.font='bold 84px Arial,sans-serif';
  var L=[''];name.split(' ').forEach(function(w){var t=(L[L.length-1]+' '+w).trim();if(x.measureText(t).width>940)L.push(w);else L[L.length-1]=t});L.forEach(function(l,k){x.fillText(l,540,630+k*96)});
  x.fillStyle='#fff';x.font='bold 46px Arial,sans-serif';x.fillText('Your Aviation Blueprint',540,960);x.font='32px Arial,sans-serif';x.fillText('missionaviationacademy.org',540,1010);el('dl').href=c.toDataURL('image/png')}
show();
})();
