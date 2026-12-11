(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Quote for this" on a schedule row picks that service in the quote form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="service"]');
  document.querySelectorAll('[data-svc]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.svc;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('textarea') || select).focus({ preventScroll: true }); }, reduce ? 0 : 520);
    });
  });
  // The schedule is signed off row by row as it comes into view: a ballpoint tick in each row.
  // Without script, or with reduced motion, the ticks are already there.
  var sched = document.querySelector('.sched');
  if (sched && !reduce && 'IntersectionObserver' in window) {
    sched.classList.add('armed');
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      sched.classList.add('go'); io.disconnect();
      setTimeout(function () { sched.classList.remove('armed'); }, 30);
    }, { threshold: 0.35 });
    io.observe(sched);
  }
})();
