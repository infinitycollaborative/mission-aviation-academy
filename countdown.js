// Countdowns and the Savannah arrival tracker.
// Used on /lindbergh-100, /youth-aircraft-factory, /tuskegee and /bhm2027.
(function () {
  // THE SAVANNAH. Change these two lines as news comes in, then publish.
  var STAGE = 'ordered';   // 'ordered', then 'arrived', then 'building'
  var ARRIVES = '';        // delivery date once confirmed, like '2027-01-22'. Leave empty until then.

  var today = new Date().toLocaleDateString('en-CA', { timeZone: 'America/New_York' });
  function daysTo(date) { return Math.round((Date.parse(date) - Date.parse(today)) / 864e5); }

  // <span data-days-to="2027-05-20" data-today="It's today">fallback</span>
  document.querySelectorAll('[data-days-to]').forEach(function (el) {
    var n = daysTo(el.getAttribute('data-days-to'));
    if (isNaN(n)) return;
    if (n < 0) { el.hidden = true; return; }
    el.textContent = n === 0 ? (el.getAttribute('data-today') || 'Today') : n === 1 ? '1 day to go' : n + ' days to go';
  });

  // Hide anything whose time has passed.
  document.querySelectorAll('[data-hide-after]').forEach(function (el) {
    if (Date.now() > Date.parse(el.getAttribute('data-hide-after'))) el.hidden = true;
  });

  var order = ['ordered', 'arrived', 'building'];
  document.querySelectorAll('[data-kit]').forEach(function (li) {
    var here = order.indexOf(li.getAttribute('data-kit')), now = order.indexOf(STAGE);
    li.classList.toggle('done', here <= now);
    if (here === now) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  var line = document.querySelector('[data-kit-line]');
  if (line) {
    var n = ARRIVES ? daysTo(ARRIVES) : NaN;
    if (STAGE === 'arrived') line.textContent = 'She\'s here! Next we open the crate with students.';
    else if (STAGE === 'building') line.textContent = 'The build is under way.';
    else if (n > 0) line.textContent = n === 1 ? 'She arrives tomorrow!' : 'She arrives in ' + n + ' days!';
  }
})();
