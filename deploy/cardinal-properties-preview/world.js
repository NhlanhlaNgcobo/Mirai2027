(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var form = document.getElementById('enquire');
  var building = form && form.querySelector('select[name="building"]');
  var size = form && form.querySelector('input[name="size"]');
  function toForm(focusEl) {
    form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
    setTimeout(function () { (focusEl || form.querySelector('input')).focus({ preventScroll: true }); }, reduce ? 0 : 500);
  }
  // Any "ask about" control picks that building in the enquiry form.
  document.querySelectorAll('[data-building]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!building) return;
      building.value = b.dataset.building;
      toForm(form.querySelector('input[name="name"]'));
    });
  });
  document.querySelectorAll('[data-size-focus]').forEach(function (b) {
    b.addEventListener('click', function () { toForm(size); });
  });

  // The size you type slides a marker along the scale and lights the buildings that have it.
  var scale = document.querySelector('.scale');
  var runs = scale ? scale.querySelectorAll('.runs li') : [];
  var fits = scale && scale.querySelector('.fits');
  var lo = 1, span = Math.log10(4000) - 1;
  function mark() {
    var v = parseFloat(String(size.value).replace(/[\s,]/g, '').replace(/[^\d.]/g, ''));
    if (!v || v <= 0) { scale.classList.remove('marked'); runs.forEach(function (r) { r.classList.remove('fit', 'nofit'); }); fits.textContent = ''; return; }
    var p = Math.max(0, Math.min(100, (Math.log10(v) - lo) / span * 100));
    scale.style.setProperty('--mf', p / 100);
    scale.classList.add('marked');
    var names = [];
    runs.forEach(function (r) {
      var ok = v >= +r.dataset.from && v <= +r.dataset.to;
      r.classList.toggle('fit', ok); r.classList.toggle('nofit', !ok);
      if (ok) names.push(r.querySelector('button').textContent.trim());
    });
    fits.textContent = names.length ? v.toLocaleString('en-ZA') + ' m² is within the range at ' + names.join(', ').replace(/, ([^,]*)$/, ' and $1') + '.'
      : v.toLocaleString('en-ZA') + ' m² is outside the sizes listed here. Call us to ask.';
  }
  if (scale && size) { size.addEventListener('input', mark); mark(); }

  // The motion moment: the dimension lines draw out from smallest to largest size.
  if (scale && !reduce) {
    scale.classList.add('drawing');
    requestAnimationFrame(function () { requestAnimationFrame(function () { scale.classList.add('drawn'); }); });
  }
})();
