(function () {
  'use strict';
  // "Ask the price" on any tour picks that tour in the price request and takes the traveller there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="tour"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-ask]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.ask;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="date"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 550);
    });
  });
})();
