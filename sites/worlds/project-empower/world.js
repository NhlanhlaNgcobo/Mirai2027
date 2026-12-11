(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var table = document.querySelector('.record');
  if (!table) return;
  var rows = table.querySelectorAll('tbody tr');
  var key = table.querySelector('tr.key');
  var buttons = document.querySelectorAll('[data-partner]');

  // The one motion moment: a highlighter sweeps across the trial's finding when Table 1 arrives.
  if (key && !reduce && 'IntersectionObserver' in window) {
    key.classList.remove('on');
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      setTimeout(function () { if (!table.classList.contains('isolate')) key.classList.add('on'); }, 250);
    }, { threshold: 0.5 });
    io.observe(key);
  }

  // Picking a partner isolates the work done with them in Table 1.
  function reset() {
    table.classList.remove('isolate');
    rows.forEach(function (r) { r.classList.remove('match', 'on'); });
    if (key) key.classList.add('on');
  }
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var was = b.getAttribute('aria-pressed') === 'true';
      buttons.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      if (was) { reset(); return; }
      b.setAttribute('aria-pressed', 'true');
      table.classList.add('isolate');
      rows.forEach(function (r) {
        var hit = (' ' + r.dataset.p + ' ').indexOf(' ' + b.dataset.partner + ' ') > -1;
        r.classList.toggle('match', hit); r.classList.toggle('on', hit);
      });
      var first = table.querySelector('tr.match');
      if (first) {
        var y = first.getBoundingClientRect().top + window.scrollY - 160;
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
      }
    });
  });
})();
