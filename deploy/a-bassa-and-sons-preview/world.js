(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // "Ask about this" on a range writes it into the enquiry and takes the buyer to the form.
  var form = document.getElementById('enquire');
  var need = form && form.querySelector('textarea[name="need"]');
  document.querySelectorAll('[data-ask]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!need) return;
      var line = 'I am looking for ' + b.dataset.ask.toLowerCase() + ': ';
      need.value = line + need.value.replace(/^I am looking for [^:]*: /, '');
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { need.focus({ preventScroll: true }); need.setSelectionRange(need.value.length, need.value.length); }, reduce ? 0 : 520);
    });
  });

  // Signature: the aisle bars fill to each range's real product count, once, when the list comes into view.
  var aisles = document.querySelector('.aisles');
  if (aisles) {
    if (reduce || !('IntersectionObserver' in window)) { aisles.classList.add('is-in'); }
    else {
      aisles.classList.add('will-fill');
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { aisles.classList.add('is-in'); io.disconnect(); } });
      }, { threshold: 0.2 });
      io.observe(aisles);
    }
  }
})();
