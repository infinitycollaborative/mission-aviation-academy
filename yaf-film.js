/* Airplane that builds itself as you scroll, on /youth-aircraft-factory#film.
   80 pictures packed 8 to a file in /images/yaf-film/. They load only when a visitor gets close. */
(function(){
  var film=document.getElementById('film');if(!film)return;
  var cv=film.querySelector('canvas'),x=cv.getContext('2d'),caps=[].slice.call(film.querySelectorAll('.film-cap')),AT=[0,.11,.27,.45,.63,.86],N=80,im=[],cur=-1,on=false,W=1120,H=630;
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(calm)film.classList.add('calm');
  function has(f){return f>=0&&f<N&&im[f>>3]&&im[f>>3].ok}
  function draw(){
    var pin=cv.parentNode,top=parseFloat(getComputedStyle(pin).top)||0,p=calm?1:Math.max(0,Math.min(1,(top-film.getBoundingClientRect().top)/(film.offsetHeight-pin.offsetHeight))),f=Math.round(p*(N-1)),k=0;
    if(!calm){AT.forEach(function(a,i){if(p>=a)k=i});caps.forEach(function(c,i){c.classList.toggle('on',i===k)})}
    for(var d=0;d<N;d++){if(has(f-d)){f=f-d;break}if(has(f+d)){f=f+d;break}}
    if(!has(f)||f===cur)return;cur=f;
    var w=cv.width,h=cv.height,s=innerWidth<700?Math.max(w/W,Math.min(h/H,w/W*1.45)):Math.max(w/W,h/H),a=W*s,b=H*s;
    x.fillStyle='#070d16';x.fillRect(0,0,w,h);x.drawImage(im[f>>3],(f&1)*W,((f&7)>>1)*H,W,H,(w-a)/2,(h-b)/2,a,b)}
  function size(){var d=Math.min(2,window.devicePixelRatio||1);cv.width=cv.clientWidth*d;cv.height=cv.clientHeight*d;cur=-1;draw()}
  var todo=calm?[9]:[0,1,2,3,4,5,6,7,8,9];
  function next(){if(!todo.length)return;var i=todo.shift(),g=new Image();im[i]=g;g.onload=function(){g.ok=true;cur=-1;draw();next()};g.onerror=next;g.src='/images/yaf-film/film'+i+'.webp'}
  function begin(){if(on)return;on=true;next();next();next()}
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){if(e.some(function(q){return q.isIntersecting}))begin()},{rootMargin:'120% 0px'}).observe(film);else begin();
  addEventListener('scroll',function(){requestAnimationFrame(draw)},{passive:true});addEventListener('resize',size);size();
})();
