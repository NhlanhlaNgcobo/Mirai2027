(function () {
  'use strict';
  // "Book this" on any cruise picks that cruise in the booking form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="cruise"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-book]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.book;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="date"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 500);
    });
  });
  // Mark the current month on the season calendar.
  var m = new Date().getMonth();
  var now = document.querySelector('.cal-months [data-m="' + m + '"]');
  if (now) { now.classList.add('now'); now.setAttribute('aria-current', 'date'); now.title = 'This month'; }
})();
