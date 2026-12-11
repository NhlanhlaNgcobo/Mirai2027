(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Enquire" on any course path or group picks it in the enquiry form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="course"]');
  document.querySelectorAll('[data-course]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.course;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="name"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 550);
    });
  });
})();
