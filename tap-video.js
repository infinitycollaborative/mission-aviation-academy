// Videos load only when someone taps play, so pages open fast.
// Markup: <iframe data-tap="embed address" title="..."> inside a sized, positioned box.
(function () {
  var css = document.createElement('style');
  css.textContent = '.tap-video{position:absolute;inset:0;width:100%;height:100%;border:0;padding:0;cursor:pointer;background:#0D2240 center/cover no-repeat;color:#fff;font:700 16px/1.3 Arial,sans-serif;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center}' +
    '.tap-video i{width:72px;height:72px;border-radius:50%;background:#C9A227;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 14px rgba(0,0,0,.5)}' +
    '.tap-video i::after{content:"";margin-left:6px;border:solid transparent;border-width:15px 0 15px 25px;border-left-color:#0D2240}' +
    '.tap-video span{background:rgba(13,34,64,.88);padding:5px 12px;border-radius:5px;max-width:88%}' +
    '.tap-video:focus-visible{outline:4px solid #4A90D9;outline-offset:-4px}';
  document.head.appendChild(css);
  document.querySelectorAll('iframe[data-tap]').forEach(function (frame) {
    var url = frame.getAttribute('data-tap');
    var yt = url.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/);
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'tap-video';
    b.setAttribute('aria-label', 'Play video: ' + frame.title);
    b.innerHTML = '<i aria-hidden="true"></i><span aria-hidden="true">Tap to play</span>';
    if (yt) b.style.backgroundImage = 'url(https://i.ytimg.com/vi/' + yt[1] + '/hqdefault.jpg)';
    frame.hidden = true;
    frame.parentNode.appendChild(b);
    b.addEventListener('click', function () {
      frame.src = url + (yt ? (url.indexOf('?') < 0 ? '?' : '&') + 'autoplay=1' : '');
      if (!/autoplay/.test(frame.allow)) frame.allow = 'autoplay; ' + frame.allow;
      frame.hidden = false;
      b.remove();
      frame.focus();
    });
  });
})();
