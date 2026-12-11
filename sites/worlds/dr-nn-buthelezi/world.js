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
        if (note) { note.textContent = noteText; note.classList.remove('warn'); }
      } else if (note) {
        note.textContent = 'The doctor consults from Monday to Friday. Please choose a weekday.';
        note.classList.add('warn');
      }
    });
    show();

    // Any "Request an appointment" link lands on the timetable and marks it once.
    document.querySelectorAll('a[href="#enquire"]').forEach(function (a) {
      a.addEventListener('click', function () {
        form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      });
    });
  }

  // Signature: the board's floor lamps climb G, 1, 2, 3 and stop on 4, once, after the hero has settled.
  var board = document.querySelector('.board');
  if (board && !reduce) {
    board.classList.add('armed');
    setTimeout(function () {
      board.classList.add('go');
      setTimeout(function () { board.classList.remove('armed', 'go'); }, 1600);
    }, 1100);
  }
})();
