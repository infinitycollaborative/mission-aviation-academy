/* Shared helpers. No network use: nothing here sends or fetches anything. */
var Kit=(function(){
  var KEY='ricky-passport-v1', mem={};
  function load(){try{return JSON.parse(localStorage.getItem(KEY))||mem}catch(e){return mem}}
  function save(o){mem=o;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
  function get(k,d){var o=load();return k in o?o[k]:d}
  function set(k,v){var o=load();o[k]=v;save(o)}
  function el(id){return document.getElementById(id)}
  var calm=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  /* Sound: tiny built-in tones. Every sound has matching words on screen. */
  var ctx=null;
  function tone(list){
    if(get('mute',false))return;
    try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
      list.forEach(function(f,i){var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+i*.12;
        o.frequency.value=f;g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);
        o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+.22)})}catch(e){}
  }
  /* Real sounds come from /games/sound.js. */
  function sfx(name,secs){if(!get('mute',false)&&window.Snd)Snd.play(name,secs)}
  function quiet(){if(window.Snd)Snd.hush()}
  /* Read aloud: only voices that live on the device, so no text leaves it. */
  function voice(){try{return speechSynthesis.getVoices().filter(function(v){return v.localService&&/^en/i.test(v.lang)})[0]}catch(e){return null}}
  function read(text){var v=voice();if(!v)return;speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(text);u.voice=v;u.rate=.9;speechSynthesis.speak(u)}
  function controls(box,getText){
    var m=document.createElement('button');
    function lab(){m.textContent=get('mute',false)?'Sound: off':'Sound: on'}
    lab();m.onclick=function(){set('mute',!get('mute',false));lab();if(get('mute',false))quiet();else sfx('pick')};box.appendChild(m);
    var r=document.createElement('button');r.textContent='Read it to me';r.hidden=true;r.onclick=function(){read(getText())};box.appendChild(r);
    function chk(){r.hidden=!voice()}
    chk();try{speechSynthesis.addEventListener('voiceschanged',chk)}catch(e){}
  }
  function stamp(id){var s=get('stamps',{});s[id]=true;set('stamps',s)}
  /* Payment slots. Price and link come only from the manifest. */
  function pay(node){
    var id=node.getAttribute('data-pay'),s=((window.MAA_PAYMENTS||{}).slots||{})[id];
    node.textContent='';
    if(s&&s.status==='live'&&s.approved_by_ricardo===true&&/^https:\/\//.test(s.url)){
      var a=document.createElement('a');a.className='btn main';a.href=s.url;a.rel='noopener';
      a.textContent=(s.type==='donation'?'Give: ':'Buy: ')+s.item+(s.price?', '+s.price:'');node.appendChild(a);
    }else if(node.hasAttribute('data-hide')){node.hidden=true}
    else{var n=document.createElement('span');n.className='soon';n.textContent=(s?s.item+': ':'')+'Coming soon';node.appendChild(n)}
  }
  function levels(box,n,key,go){
    function draw(cur){box.textContent='';var d=get(key,{});
      for(let i=0;i<n;i++){var b=document.createElement('button');b.className='lv'+(d[i]?' done':'');b.textContent=i+1;
        b.setAttribute('aria-label','Level '+(i+1)+(d[i]?', done':''));b.setAttribute('aria-current',i===cur);b.onclick=function(){go(i)};box.appendChild(b)}}
    return {draw:draw,done:function(i){var d=get(key,{});d[i]=true;set(key,d);return Object.keys(d).length>=n}};
  }
  document.addEventListener('DOMContentLoaded',function(){document.querySelectorAll('[data-pay]').forEach(pay)});
  return {get:get,set:set,el:el,calm:calm,tone:tone,sfx:sfx,quiet:quiet,controls:controls,stamp:stamp,pay:pay,levels:levels};
})();
