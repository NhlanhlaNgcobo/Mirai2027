(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A trade on the wall puts that trade on the quote request and takes the visitor to it.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="service"]');
  var trades = document.querySelectorAll('[data-trade]');
  trades.forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.trade;
      trades.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('textarea') || select).focus({ preventScroll: true }); }, reduce ? 0 : 550);
    });
  });
  // The crew photos sit like sheets in a row: picking one opens it, the others close up.
  var leaves = document.querySelectorAll('.squeeze .leaf');
  leaves.forEach(function (l) {
    l.addEventListener('click', function () {
      leaves.forEach(function (o) { var on = o === l; o.classList.toggle('open', on); o.setAttribute('aria-pressed', String(on)); });
    });
  });
})();
