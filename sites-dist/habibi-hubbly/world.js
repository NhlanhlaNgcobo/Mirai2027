(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // "Ask about ..." on a shelf starts the enquiry for that line and takes the buyer to the form.
  var form = document.getElementById('enquire');
  var need = form && form.querySelector('textarea[name="need"]');
  document.querySelectorAll('[data-ask]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!need) return;
      var line = 'I would like to ask about ' + b.dataset.ask + ': ';
      if (need.value.indexOf(line) === -1) need.value = need.value ? need.value + '\n' + line : line;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="name"]') || need).focus({ preventScroll: true }); }, reduce ? 0 : 520);
    });
  });
})();
