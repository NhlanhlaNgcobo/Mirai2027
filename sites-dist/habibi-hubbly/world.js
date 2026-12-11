(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Ask about ..." under a range column writes that range into the enquiry and takes the buyer there.
  var form = document.getElementById('enquire');
  var need = form && form.querySelector('textarea[name="need"]');
  document.querySelectorAll('[data-ask]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!need) return;
      var line = 'I would like to ask about ' + b.dataset.ask + ': ';
      need.value = line + need.value.replace(/^I would like to ask about [^:]*: /, '');
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { need.focus({ preventScroll: true }); need.setSelectionRange(need.value.length, need.value.length); }, reduce ? 0 : 520);
    });
  });
  // The foil disc: holes poked ring by ring from the centre, then the coal goes on the side and warms.
  // Without script, or with reduced motion, the finished disc shows as drawn.
  var disc = document.querySelector('.disc');
  if (disc && !reduce && 'IntersectionObserver' in window) {
    disc.classList.add('armed');
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      disc.classList.add('go'); disc.classList.remove('armed'); io.disconnect();
    }, { threshold: 0.45 });
    io.observe(disc);
  }
})();
