(function () {
  'use strict';
  // Picking a partner answers in place: it lists the work done together under the names,
  // and marks the same rows in Our work (the others dim). Picking it again clears the pick.
  var record = document.querySelector('.record');
  var out = document.querySelector('.together');
  var buttons = document.querySelectorAll('[data-partner]');
  if (!record || !out || !buttons.length) return;
  var rows = record.querySelectorAll('li');
  var empty = out.innerHTML;

  function clear() {
    record.classList.remove('isolate');
    rows.forEach(function (r) { r.classList.remove('match'); });
    out.innerHTML = empty;
  }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var was = b.getAttribute('aria-pressed') === 'true';
      buttons.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      if (was) { clear(); return; }
      b.setAttribute('aria-pressed', 'true');
      record.classList.add('isolate');
      var items = [];
      rows.forEach(function (r) {
        var hit = (' ' + r.dataset.p + ' ').indexOf(' ' + b.dataset.partner + ' ') > -1;
        r.classList.toggle('match', hit);
        if (hit) items.push('<li>' + esc(r.querySelector('h3').textContent) + '<span>: ' + esc(r.querySelector('.r-line').textContent) + '</span></li>');
      });
      out.innerHTML = '<p>Work with <b>' + esc(b.textContent) + '</b>, also marked in Our work above:</p><ul>' + items.join('') + '</ul>';
    });
  });
})();
