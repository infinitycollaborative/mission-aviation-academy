// Short silent clips: <video data-clip muted loop playsinline preload="none" poster="…">.
// Plays while on screen, with one small pause button. Stays still for people who ask for less motion.
(function () {
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('video[data-clip]').forEach(function (v) {
    var stopped = calm, seen = false, box = document.createElement('div'), b = document.createElement('button');
    box.style.cssText = 'position:relative';
    v.parentNode.insertBefore(box, v); box.appendChild(v); box.appendChild(b);
    v.removeAttribute('controls'); v.muted = true;
    b.type = 'button';
    b.style.cssText = 'position:absolute;right:10px;bottom:10px;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:rgba(13,34,64,.6);color:#fff;cursor:pointer;display:grid;place-items:center';
    function show() {
      b.setAttribute('aria-label', stopped ? 'Play clip' : 'Pause clip');
      b.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true"><path d="' + (stopped ? 'M4 2l12 7-12 7z' : 'M3 2h4v14H3zM11 2h4v14h-4z') + '"/></svg>';
    }
    function go() {
      if (stopped || !seen) { v.pause(); return; }
      var p = v.play(); if (p) p.catch(function (e) { if (e.name === 'NotAllowedError') { stopped = true; show(); } });
    }
    b.addEventListener('click', function () { stopped = !stopped; seen = true; show(); go(); });
    show();
    if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; go(); }, { threshold: .35 }).observe(v);
    else { seen = true; go(); }
  });
})();
