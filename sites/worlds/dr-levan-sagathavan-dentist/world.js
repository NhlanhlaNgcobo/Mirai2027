(function () {
  'use strict';
  var form = document.getElementById('enquire');
  if (!form) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var call = form.querySelector('.call-pick');
  var num = call && call.querySelector('.call-num');
  var nm = call && call.querySelector('.call-name');
  var radios = form.querySelectorAll('input[name="practice"]');

  // The call button follows the chosen practice, so the number is right before anyone taps it.
  function follow(r) {
    if (!call || !r) return;
    call.href = 'tel:' + r.dataset.tel;
    num.textContent = r.dataset.num;
    nm.textContent = r.dataset.name;
  }
  radios.forEach(function (r) { r.addEventListener('change', function () { follow(r); }); });

  // "Book at ..." on a practice picks that practice in the form and takes the patient there.
  document.querySelectorAll('[data-pick]').forEach(function (b) {
    b.addEventListener('click', function () {
      var r = form.querySelector('input[name="practice"][value="' + b.dataset.pick + '"]');
      if (!r) return;
      r.checked = true; follow(r);
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { form.querySelector('input[name="name"]').focus({ preventScroll: true }); }, reduce ? 0 : 560);
    });
  });
})();
