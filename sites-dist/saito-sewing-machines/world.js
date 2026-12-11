(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Ask about ..." on a range row picks that topic in the enquiry form and takes the visitor there.
  var form = document.getElementById('enquire');
  var topic = form && form.querySelector('select[name="topic"]');
  var need = form && form.querySelector('textarea[name="need"]');
  document.querySelectorAll('[data-ask]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!topic) return;
      topic.value = b.dataset.ask;
      if (b.dataset.need && need && !need.value) need.value = b.dataset.need;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { if (need) need.focus({ preventScroll: true }); }, reduce ? 0 : 520);
    });
  });
})();
