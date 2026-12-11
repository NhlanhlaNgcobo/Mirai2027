(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Book" on any cruise picks that cruise in the booking form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="cruise"]');
  document.querySelectorAll('[data-book]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.book;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="date"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 520);
    });
  });
  // Cruises list: the boat photo beside the list follows the row being read (hover or keyboard focus).
  var figs = document.querySelectorAll('.preview figure');
  function show(name) { figs.forEach(function (f) { f.classList.toggle('on', f.dataset.for === name); }); }
  document.querySelectorAll('.fares li[data-show]').forEach(function (li) {
    li.addEventListener('pointerenter', function () { show(li.dataset.show); });
    li.addEventListener('focusin', function () { show(li.dataset.show); });
  });
  // Mark the current month on the season calendar.
  var now = document.querySelector('.cal-months [data-m="' + new Date().getMonth() + '"]');
  if (now) { now.classList.add('now'); now.setAttribute('aria-current', 'date'); now.title = 'This month'; }
})();
