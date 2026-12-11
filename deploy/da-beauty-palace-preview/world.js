(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Request" on any treatment picks it in the appointment form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="treatment"]');
  document.querySelectorAll('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.pick;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="name"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 520);
    });
  });
  // Treatments list: the salon photo beside the list follows the row being read (hover or keyboard focus).
  var figs = document.querySelectorAll('.preview figure');
  function show(name) { figs.forEach(function (f) { f.classList.toggle('on', f.dataset.for === name); }); }
  document.querySelectorAll('.menu li[data-show]').forEach(function (li) {
    li.addEventListener('pointerenter', function () { show(li.dataset.show); });
    li.addEventListener('focusin', function () { show(li.dataset.show); });
  });
})();
