(function () {
  'use strict';
  // "I want to volunteer" and "I want to donate or partner" choose that reason in the message form.
  var form = document.getElementById('enquire');
  var who = form && form.querySelector('select[name="who"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-who]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!who) return;
      who.value = b.dataset.who;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { form.querySelector('input[name="name"]').focus({ preventScroll: true }); }, reduce ? 0 : 600);
    });
  });
})();
