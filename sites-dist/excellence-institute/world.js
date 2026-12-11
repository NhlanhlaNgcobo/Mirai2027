(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Ask about engineering", "Study online" and the rest set that pad on the board, which lights its trace.
  var form = document.getElementById('enquire');
  document.querySelectorAll('[data-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!form) return;
      var r = form.querySelector('input[name="' + b.dataset.set + '"][value="' + b.dataset.value + '"]');
      if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (r || form.querySelector('input')).focus({ preventScroll: true }); }, reduce ? 0 : 550);
    });
  });
})();
