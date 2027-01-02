/* 3D opening screen for the games. Put it right after <body>:
   <script src="/games/opening.js" data-game="glider-lab" data-title="Glider Lab" data-line="One short line." data-alt="What the picture shows."></script>
   Uses /games/<game>/lib/open.mp4 and open.jpg. Shows once per tab. Nothing is saved on a server or sent. */
(function(){
  var s=document.currentScript,g=s.dataset.game,key='maa-open-'+g,dir='/games/'+g+'/lib/open';
  try{if(sessionStorage.getItem(key)||/[?&]stamp=/.test(location.search))return}catch(e){}
  var calm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
  var css=document.createElement('style');
  css.textContent='#open3d{position:fixed;inset:0;z-index:99;overflow:auto;background:#07101f;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:20px;padding:18px;text-align:center;transition:opacity .3s}'+
   '#open3d.bye{opacity:0}#open3d .pic{width:100%;max-width:min(1040px,calc((100vh - 270px)*1.6));aspect-ratio:8/5;border-radius:18px;background:#07101f center/cover;box-shadow:0 0 90px #2b7fff59;object-fit:cover;display:block;flex:none}'+
   '#open3d h2{font:700 clamp(32px,5.4vw,54px)/1.05 Georgia,serif;margin:0;color:#fff}#open3d p{font:19px/1.4 Arial,Helvetica,sans-serif;margin:8px auto 0;max-width:34em;color:#dbe8f6}'+
   '#open3d button{font:bold 21px Arial,Helvetica,sans-serif;min-height:58px;min-width:190px;padding:12px 34px;border:0;border-radius:14px;background:#F8C22B;color:#14213d;cursor:pointer}#open3d button:hover{background:#ffd75e}#open3d button:focus-visible{outline:4px solid #8fe0ff;outline-offset:4px}'+
   '@media(max-width:600px){#open3d{padding:0 0 24px;justify-content:flex-start}#open3d .pic{max-width:none;border-radius:0}#open3d p{padding:0 18px}}@media print{#open3d{display:none}}@media(prefers-reduced-motion:reduce){#open3d{transition:none}}';
  document.head.appendChild(css);
  var d=document.createElement('div');d.id='open3d';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-labelledby','open3d-t');
  var v=document.createElement(calm?'img':'video');v.className='pic';
  if(calm){v.src=dir+'.jpg';v.alt=s.dataset.alt}
  else{v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('playsinline','');v.poster=dir+'.jpg';v.setAttribute('role','img');v.setAttribute('aria-label',s.dataset.alt);v.src=dir+'.mp4'}
  var t=document.createElement('div'),h=document.createElement('h2'),p=document.createElement('p'),b=document.createElement('button');
  h.id='open3d-t';h.textContent=s.dataset.title;p.textContent=s.dataset.line;b.type='button';b.textContent='Play';t.append(h,p);d.append(v,t,b);
  document.body.appendChild(d);
  if(!calm){var q=v.play();if(q&&q.catch)q.catch(function(){})}
  var shut=false;
  function rest(on){Array.prototype.forEach.call(document.body.children,function(x){if(x!==d&&x.tagName!=='SCRIPT')x.inert=on});document.documentElement.style.overflow=on?'hidden':''}
  function ready(){if(shut)return;rest(true);b.focus()}
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',ready);else ready();
  function go(){if(shut)return;shut=true;try{sessionStorage.setItem(key,'1')}catch(e){}rest(false);d.classList.add('bye');if(!calm)v.pause();
    setTimeout(function(){d.remove()},calm?0:300);var m=document.querySelector('main h1');if(m){m.tabIndex=-1;m.style.outline='none';m.focus({preventScroll:true})}}
  b.onclick=go;d.addEventListener('keydown',function(e){e.stopPropagation();if(e.key==='Escape')go();if(e.key==='Tab'){e.preventDefault();b.focus()}});
})();
