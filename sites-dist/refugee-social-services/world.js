(function () {
  'use strict';
  // "I want to volunteer" and "I want to donate or partner" choose that reason in the message form and take the visitor there.
  var form = document.getElementById('enquire');
  var who = form && form.querySelector('select[name="who"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-who]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!who) return;
      who.value = b.dataset.who;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { var n = form.querySelector('input[name="name"]'); if (n) n.focus({ preventScroll: true }); }, reduce ? 0 : 600);
    });
  });
})();
