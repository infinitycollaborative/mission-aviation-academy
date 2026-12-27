// count.js: counts visits and a few useful clicks with Vercel Web Analytics.
// No cookies, no names, no contact details. Only campaign labels are kept from a web address.
// Loaded by maa-nav.js, and directly on the three pages that have no shared menu.
(function () {
  if (window.va) return;
  window.va = function () { (window.vaq = window.vaq || []).push(arguments); };
  window.va('beforeSend', function (event) {
    // Keep campaign labels (utm_...) and drop everything else after the page address.
    const u = new URL(event.url);
    const keep = new URLSearchParams();
    u.searchParams.forEach(function (value, key) { if (/^utm_/.test(key)) keep.append(key, value); });
    const q = keep.toString();
    event.url = u.origin + u.pathname + (q ? '?' + q : '');
    return event;
  });

  const s = document.createElement('script');
  s.defer = true;
  s.src = '/_vercel/insights/script.js';
  document.head.appendChild(s);

  // Finished forms are counted by visits to the thank-you pages, so they need no event here.
  function nameFor(url) {
    const host = url.hostname.replace(/^www\./, '');
    if (/\.pdf$/i.test(url.pathname)) return 'Download';
    if (host === 'calendly.com') return 'Booking click';
    if (host === 'flightcircle.com') return 'Ticket or flight click';
    if (host === 'givebutter.com') return 'Give click';
    if (host === 'amazon.com') return 'Buy Ricky click';
    if (host === 'link.fastpaydirect.com') return 'Buy click';
    if (/\/(sponsor-intake|partner-intake)$/.test(url.pathname)) return 'Sponsor or partner form click';
    return '';
  }
  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    let url;
    try { url = new URL(a.href, location.href); } catch (err) { return; }
    if (!/^https?:$/.test(url.protocol)) return;
    const name = nameFor(url);
    if (!name) return;
    const data = { page: location.pathname };
    if (a.dataset.buy) data.item = a.dataset.buy;
    if (name === 'Download') data.file = url.pathname.split('/').pop();
    window.va('event', { name: name, data: data });
  }, true);
})();
