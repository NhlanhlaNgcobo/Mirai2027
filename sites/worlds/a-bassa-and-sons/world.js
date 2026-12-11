(function () {
  'use strict';
  // "Ask about this" on a packing-slip line writes that range into the enquiry and takes the buyer there.
  var form = document.getElementById('enquire');
  var need = form && form.querySelector('textarea[name="need"]');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-ask]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!need) return;
      var line = 'I am looking for ' + b.dataset.ask.toLowerCase() + ': ';
      if (need.value.indexOf(line) === -1) need.value = line + need.value.replace(/^I am looking for [^:]*: /, '');
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { need.focus({ preventScroll: true }); need.setSelectionRange(need.value.length, need.value.length); }, reduce ? 0 : 520);
    });
  });
})();
