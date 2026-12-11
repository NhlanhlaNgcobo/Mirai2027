(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var form = document.getElementById('enquire');

  if (form) {
    var slots = form.querySelectorAll('input[name="time"]');
    var label = form.querySelector('.send-slot');
    var note = form.querySelector('[data-note]');
    var noteText = note ? note.textContent : '';
    var date = form.querySelector('input[name="date"]');

    // The chosen consulting time prints itself into the submit button.
    function show() {
      var c = form.querySelector('input[name="time"]:checked');
      if (c && label) label.textContent = c.value;
    }
    slots.forEach(function (s) { s.addEventListener('change', show); });

    // Picking a date picks that weekday's consulting time.
    if (date) date.addEventListener('change', function () {
      if (!date.value) return;
      var d = new Date(date.value + 'T12:00:00').getDay();
      var match = form.querySelector('input[name="time"][data-day="' + d + '"]');
      if (match) {
        match.checked = true; show();
        note.textContent = noteText; note.classList.remove('warn');
      } else {
        note.textContent = 'The doctor consults from Monday to Friday. Please choose a weekday.';
        note.classList.add('warn');
      }
    });
    show();
  }

  // The one motion moment: the lift indicator rides up to the 4th floor when "Find the practice" arrives.
  var ride = document.querySelector('.ride');
  if (ride && !reduce && 'IntersectionObserver' in window) {
    ride.classList.add('armed');
    var io = new IntersectionObserver(function (e) {
      if (!e[0].isIntersecting) return;
      io.disconnect();
      ride.classList.add('go');
      setTimeout(function () { ride.classList.remove('armed'); }, 2200);
    }, { threshold: 0.8 });
    io.observe(ride);
  }
})();
