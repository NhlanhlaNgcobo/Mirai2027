(function () {
  'use strict';
  // "Book" on any piece of the flash sheet picks that treatment in the appointment form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="treatment"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-book]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.book;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="date"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 550);
    });
  });
  // The salon prints arrive scattered and settle into their pinned places, once.
  var prints = document.querySelector('.prints');
  if (prints && !reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return; io.disconnect();
      if (e[0].boundingClientRect.top < window.innerHeight * .6) return; // already in view on load: leave them pinned
      prints.classList.add('scatter'); void prints.offsetWidth;
      requestAnimationFrame(function () { prints.classList.remove('scatter'); });
    }, { threshold: .04 });
    io.observe(prints);
  }
})();
