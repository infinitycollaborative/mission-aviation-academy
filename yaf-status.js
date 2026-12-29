// Youth Aircraft Factory sign-ups: registration or waitlist.
// The waitlist opens by itself on February 1, 2027 (Eastern).
// If all 16 seats fill sooner, change false to true below and publish.
(function () {
  var FULL = false;
  var waitlist = FULL || Date.now() >= Date.parse('2027-02-01T00:00:00-05:00');
  document.querySelectorAll('[data-yaf]').forEach(function (el) {
    el.hidden = (el.getAttribute('data-yaf') === 'waitlist') !== waitlist;
  });
  if (waitlist && location.hash === '#waitlist') {
    var box = document.getElementById('waitlist');
    if (box) box.scrollIntoView();
  }
})();
