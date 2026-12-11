(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Ask about engineering", "Study online" and the rest pick that option in the enquiry and take the visitor there.
  var form = document.getElementById('enquire');
  document.querySelectorAll('[data-set]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!form) return;
      var sel = form.querySelector('select[name="' + b.dataset.set + '"]');
      if (sel) { sel.value = b.dataset.value; sel.dispatchEvent(new Event('change', { bubbles: true })); }
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      var next = form.querySelector('select:invalid') || form.querySelector('input[name="name"]');
      setTimeout(function () { if (next) next.focus({ preventScroll: true }); }, reduce ? 0 : 560);
    });
  });
})();
