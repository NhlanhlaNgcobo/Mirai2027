// MiraiStack premium kit runtime (vanilla, ~1 kB). Reveal once and never re-hide; before/after wipe.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // P3 curtain and any [data-reveal]: add .is-in once, when a third of it is on screen
  var els = document.querySelectorAll('.k-curtain, [data-reveal]');
  if (!('IntersectionObserver' in window) || reduce) els.forEach(function (e) { e.classList.add('is-in'); });
  else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { threshold: 0.3 });
    els.forEach(function (e) { io.observe(e); });
    // A fully clipped lazy img may never count as visible, so start curtain images loading ~800px early
    var pre = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.querySelectorAll('img[loading=lazy]').forEach(function (i) { i.loading = 'eager'; });
        pre.unobserve(e.target);
      });
    }, { rootMargin: '0px 0px 800px 0px' });
    document.querySelectorAll('.k-curtain').forEach(function (e) { pre.observe(e); });
  }

  // P6 before/after: a range input drives --pos (keyboard and touch work natively)
  document.querySelectorAll('.k-wipe').forEach(function (w) {
    var r = w.querySelector('input[type=range]');
    if (!r) return;
    var set = function () { w.style.setProperty('--pos', r.value + '%'); };
    r.addEventListener('input', set); set();
  });
})();
