(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A trade on the board puts that trade on the quote request and takes the visitor to the form.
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
      setTimeout(function () { (form.querySelector('input[name="name"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 560);
    });
  });
})();
