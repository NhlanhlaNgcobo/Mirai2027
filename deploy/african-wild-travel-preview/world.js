(function () {
  'use strict';
  // "Ask for a quote" on any package picks it on the write-in tag and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="package"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-quote]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.quote;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="date"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 550);
    });
  });
})();
