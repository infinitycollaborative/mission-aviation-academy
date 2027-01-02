/* Sounds for the free games. Everything is made here in the browser: no files, no downloads, nothing sent.
   Snd.play('win')  Snd.play('prop',1.2)  Snd.hush() fades whatever is playing.
   Each game checks its own Sound button before it calls play. */
var Snd=(function(){
  var C=null,out=null,live=[];
  function build(c,dst,t,name,d){
    var nb=c.createBuffer(1,c.sampleRate*2,c.sampleRate),nd=nb.getChannelData(0),end=t;for(var i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
    function gain(v,to){var g=c.createGain();g.gain.value=v;g.connect(to||dst);return g}
    function env(a,peak,hold,rel,at,to){var g=gain(0,to);g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(peak,at+a);g.gain.setValueAtTime(peak,at+a+hold);g.gain.exponentialRampToValueAtTime(.0001,at+a+hold+rel);end=Math.max(end,at+a+hold+rel);return g}
    function osc(type,f,to,at,len,f2){var o=c.createOscillator();o.type=type;o.frequency.setValueAtTime(f,at);if(f2)o.frequency.exponentialRampToValueAtTime(f2,at+len);o.connect(to);o.start(at);o.stop(at+len+.02);return o}
    function filt(type,f,q,to){var b=c.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;b.connect(to);return b}
    function noise(to,at,len){var s=c.createBufferSource();s.buffer=nb;s.loop=true;s.connect(to);s.start(at,Math.random());s.stop(at+len+.02)}
    function bell(f,at,v,len){osc('sine',f,env(.005,v,0,len,at),at,len+.02);osc('sine',f*2.01,env(.003,v*.35,0,len*.5,at),at,len*.5+.02);osc('triangle',f*.5,env(.005,v*.25,0,len*.6,at),at,len*.6+.02)}
    function puff(type,f1,f2,q,v,a,len,at){var g=env(a,v,0,len-a,at),b=filt(type,f1,q,g);b.frequency.setValueAtTime(f1,at);b.frequency.exponentialRampToValueAtTime(f2,at+len);noise(b,at,len)}
    function steady(v,a,r){return env(a,v,Math.max(.02,d-a-r),r,t)}
    d=Math.max(.35,Math.min(d||1,9));
    ({
    win:function(){[523,659,784,1047].forEach(function(f,i){bell(f,t+i*.1,.2,.7)});[1319,1568,2093].forEach(function(f,i){bell(f,t+.45+i*.06,.07,.9)})},
    yes:function(){bell(659,t,.2,.4);bell(988,t+.1,.2,.6)},
    match:function(){bell(784,t,.18,.35);bell(1175,t+.09,.18,.6)},
    no:function(){bell(262,t,.2,.28);bell(208,t+.14,.2,.4)},
    pick:function(){bell(660,t,.14,.18)},
    flip:function(){puff('bandpass',1500,4200,.8,.5,.02,.12,t);osc('sine',420,env(.004,.1,0,.07,t+.08),t+.08,.09,260)},
    turn:function(){puff('highpass',3000,5000,.5,.16,.003,.05,t);osc('sine',1480,env(.003,.11,0,.14,t),t,.15);osc('sine',2210,env(.003,.06,0,.2,t+.03),t+.03,.22)},
    camera:function(){puff('bandpass',3200,2400,1,.7,.002,.045,t);puff('bandpass',1900,1400,1,.6,.002,.06,t+.085);bell(1568,t+.16,.08,.3)},
    punch:function(){for(var i=0;i<9;i++){puff('bandpass',2100,900,1.2,.6,.002,.05,t+i*.13);osc('square',95,env(.002,.06,0,.05,t+i*.13),t+i*.13,.06)}},
    stamp:function(){puff('lowpass',900,140,.7,1,.004,.2,t);osc('sine',130,env(.004,.5,0,.18,t),t,.2,55);[784,1047,1319].forEach(function(f,i){bell(f,t+.28+i*.09,.15,.6)})},
    land:function(){puff('lowpass',700,160,.6,.45,.01,.25,t);osc('sine',120,env(.005,.22,0,.16,t),t,.18,60)},
    splash:function(){puff('lowpass',3200,300,.5,.75,.02,.9,t);puff('highpass',2500,5200,.5,.2,.1,.7,t+.06)},
    whoosh:function(){var l=d;puff('bandpass',300,1700,.8,.9,l*.45,l,t)},
    glide:function(){var g=steady(.5,.2,.35),b=filt('bandpass',480,.9,g),l=c.createOscillator(),lg=c.createGain();l.frequency.value=.9;lg.gain.value=170;l.connect(lg);lg.connect(b.frequency);l.start(t);l.stop(t+d+.05);b.frequency.setValueAtTime(420,t);b.frequency.linearRampToValueAtTime(900,t+d*.7);b.frequency.linearRampToValueAtTime(380,t+d);noise(b,t,d)},
    prop:function(){var g=steady(1,.22,.35),tr=gain(.62,g),lf=c.createOscillator(),lg=c.createGain();lf.type='triangle';lf.frequency.setValueAtTime(21,t);lf.frequency.linearRampToValueAtTime(27,t+d*.6);lg.gain.value=.3;lf.connect(lg);lg.connect(tr.gain);lf.start(t);lf.stop(t+d+.05);var lp=filt('lowpass',520,.9,tr);[[ 'sawtooth',58,.24],['sawtooth',87.4,.14],['square',116.8,.07],['sawtooth',29,.2]].forEach(function(q){var o=osc(q[0],q[1]*.94,gain(q[2],lp),t,d);o.frequency.linearRampToValueAtTime(q[1]*1.1,t+d*.55);o.frequency.linearRampToValueAtTime(q[1],t+d)});noise(filt('bandpass',260,.7,gain(.35,tr)),t,d)},
    drone:function(){var g=steady(.3,.18,.3),lp=filt('lowpass',1700,.8,filt('highpass',150,.5,g));[196,199.5,293,297.6,588].forEach(function(f,i){var o=osc(i>3?'triangle':'sawtooth',f*.8,gain(i>3?.12:.13,lp),t,d);o.frequency.exponentialRampToValueAtTime(f,t+.3);for(var k=.6;k<d-.2;k+=.38)o.frequency.linearRampToValueAtTime(f*(1+(k*7%3-1)*.025),t+k)});noise(filt('bandpass',2600,.6,gain(.16,g)),t,d)},
    rocket:function(){var g=steady(.8,.12,.5),lp=filt('lowpass',240,.8,g);lp.frequency.setValueAtTime(240,t);lp.frequency.exponentialRampToValueAtTime(1300,t+Math.min(.8,d*.4));lp.frequency.exponentialRampToValueAtTime(420,t+d);noise(lp,t,d);osc('sawtooth',46,gain(.16,lp),t,d,62)}
    }[name]||function(){bell(523,t,.15,.25)})();
    return end}
  function play(name,secs){try{
    if(!C){var A=window.AudioContext||window.webkitAudioContext;C=new A();var k=C.createDynamicsCompressor();k.threshold.value=-14;k.ratio.value=6;out=C.createGain();out.gain.value=.5;out.connect(k);k.connect(C.destination)}
    if(C.state==='suspended')C.resume();
    var g=C.createGain(),now=C.currentTime;g.connect(out);var end=build(C,g,now+.01,name,secs);live.push(g);
    setTimeout(function(){live=live.filter(function(x){return x!==g});g.disconnect()},(end-now)*1000+400)}catch(e){}}
  function hush(){live.forEach(function(g){try{g.gain.setTargetAtTime(0,C.currentTime,.05)}catch(e){}})}
  document.addEventListener('visibilitychange',function(){if(document.hidden)hush()});
  return{play:play,hush:hush,build:build};
})();
