(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // The seal's pressed ring spreads from wherever the seal sits in the certificate.
  var seal = document.querySelector('.seal');
  var mat = seal && seal.closest('.mat');
  function placeRing() {
    if (!seal || !mat) return;
    mat.style.setProperty('--seal-x', seal.offsetLeft + 'px');
    mat.style.setProperty('--seal-y', seal.offsetTop + 'px');
    mat.style.setProperty('--seal-d', seal.offsetWidth + 'px');
  }
  placeRing();
  if (seal && !seal.complete) seal.addEventListener('load', placeRing);

  // "How many of you?" reprices every tour label from its own price table.
  var pax = 2, MAX = 11;
  var out = document.getElementById('pax');
  var words = document.querySelector('[data-pax-words]');
  var steps = document.querySelectorAll('[data-step]');
  var prices = document.querySelectorAll('.price[data-prices]');
  function rand(n) { return 'R' + n.toLocaleString('en-ZA').replace(/\s| /g, ','); }
  function people(n) { return n >= MAX ? '11 or more people' : n === 1 ? '1 person' : n + ' people'; }
  function render(animate) {
    if (out) out.textContent = pax >= MAX ? '11+' : String(pax);
    if (words) words.textContent = people(pax);
    steps.forEach(function (b) { b.disabled = (b.dataset.step === '-1' && pax <= 1) || (b.dataset.step === '1' && pax >= MAX); });
    prices.forEach(function (p) {
      var v = p.dataset.prices.split(',')[pax - 1];
      var b = p.querySelector('b'), s = p.querySelector('span');
      if (v === 'q') { b.textContent = 'Ask us'; s.textContent = 'for a quote for 11 or more people'; }
      else { b.textContent = rand(+v); s.textContent = 'per person for ' + people(pax); }
      if (animate && !reduce) { p.classList.remove('bump'); void p.offsetWidth; p.classList.add('bump'); }
    });
  }
  steps.forEach(function (b) {
    b.addEventListener('click', function () {
      pax = Math.min(MAX, Math.max(1, pax + (+b.dataset.step)));
      render(true);
    });
  });
  render(false);

  // "Book tour 1B" picks that tour in the booking form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="tour"]');
  var frame = form && form.closest('.frame');
  document.querySelectorAll('[data-book]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.book;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      if (frame) { frame.classList.remove('flash'); void frame.offsetWidth; frame.classList.add('flash'); }
      setTimeout(function () {
        var next = select.value ? form.querySelector('input[name="date"]') : select;
        (next || select).focus({ preventScroll: true });
      }, reduce ? 0 : 550);
    });
  });
})();
