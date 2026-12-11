(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var form = document.getElementById('enquire');
  var hotel = form && form.querySelector('select[name="hotel"]');
  var lines = document.querySelector('.lines');
  var ring = lines && lines.querySelector('.ring');
  var stops = document.querySelectorAll('.stop');

  // Place the orange ring on a stop's dot. The ring's spring lives in world.css (linear() easing).
  function place(stop, instant) {
    if (!ring || !stop) return;
    var d = stop.querySelector('.dot').getBoundingClientRect(), box = lines.getBoundingClientRect();
    if (!d.width) return;
    if (instant) ring.classList.add('still');
    ring.style.transform = 'translate(' + (d.left - box.left + d.width / 2) + 'px,' + (d.top - box.top + d.height / 2) + 'px)';
    if (instant) { void ring.offsetWidth; ring.classList.remove('still'); }
  }
  function pick(stop, instant) {
    stops.forEach(function (s) {
      var on = s === stop;
      s.classList.toggle('on', on);
      s.querySelector('.pick').setAttribute('aria-pressed', on ? 'true' : 'false');
      var c = document.getElementById(s.dataset.card); if (c) c.hidden = !on;
    });
    place(stop, instant || reduce);
  }
  if (lines && ring) {
    lines.classList.add('has-ring');
    var current = document.querySelector('.stop.on');
    place(current, true);
    window.addEventListener('resize', function () { place(document.querySelector('.stop.on'), true); });
    if (document.fonts) document.fonts.ready.then(function () { place(document.querySelector('.stop.on'), true); });
  }
  stops.forEach(function (s) {
    s.querySelector('.pick').addEventListener('click', function () { pick(s); });
  });

  // "Request a room here" picks that hotel in the form and takes the visitor there.
  document.querySelectorAll('[data-hotel]').forEach(function (b) {
    if (b.tagName !== 'BUTTON') return;
    b.addEventListener('click', function () {
      if (!hotel) return;
      hotel.value = b.dataset.hotel;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { form.querySelector('input[name="name"]').focus({ preventScroll: true }); }, reduce ? 0 : 500);
    });
  });
  // Picking a hotel in the form moves the route to that stop too.
  if (hotel) hotel.addEventListener('change', function () {
    stops.forEach(function (s) { if (s.dataset.hotel === hotel.value) pick(s); });
  });
})();
