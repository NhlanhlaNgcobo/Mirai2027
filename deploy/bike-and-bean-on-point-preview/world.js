(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Opening hours from the pack: every day from 05:30; Saturdays until 19:00, other days until 17:00.
  var CLOSE = { 0: 17, 1: 17, 2: 17, 3: 17, 4: 17, 5: 17, 6: 19 };
  var status = document.querySelector('.status');
  var day = null, mins = null;
  try {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Africa/Johannesburg', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date());
    var get = function (t) { for (var i = 0; i < parts.length; i++) if (parts[i].type === t) return parts[i].value; };
    day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    mins = (+get('hour')) * 60 + (+get('minute'));
  } catch (e) { /* leave the static line */ }

  if (status && day >= 0 && mins !== null) {
    var open = 5 * 60 + 30, close = CLOSE[day] * 60;
    var isOpen = mins >= open && mins < close;
    var now = status.querySelector('.open-now'), today = status.querySelector('.today');
    status.dataset.open = isOpen ? 'yes' : 'no';
    if (isOpen) { now.textContent = 'Open now'; today.textContent = 'Until ' + CLOSE[day] + ':00 today, at On Point Waterfront'; }
    else if (mins < open) { now.textContent = 'Closed now'; today.textContent = 'We open at 05:30 today'; }
    else { now.textContent = 'Closed now'; today.textContent = 'We open at 05:30 tomorrow'; }
    // The motion moment: the umbrella opens, but only when we are open.
    var umb = status.querySelector('.umb');
    if (isOpen && !reduce) {
      umb.classList.add('furled');
      requestAnimationFrame(function () { requestAnimationFrame(function () { umb.classList.add('opening'); umb.classList.remove('furled'); }); });
    } else if (!isOpen) umb.classList.add('furled');
    // Mark today in the week's hours.
    document.querySelectorAll('.hours tr[data-days]').forEach(function (tr) {
      if (tr.dataset.days.split(',').indexOf(String(day)) > -1) { tr.classList.add('is-today'); tr.setAttribute('aria-current', 'date'); }
    });
  }
})();
