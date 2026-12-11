(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="hotel"]');

  // The street index: picking a street number shows that hotel (tabs, with arrow keys between numbers).
  var tabs = [].slice.call(document.querySelectorAll('.streets [role="tab"]'));
  function pick(tab, focus) {
    tabs.forEach(function (t) {
      var on = t === tab, p = document.getElementById(t.getAttribute('aria-controls'));
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      if (!p) return;
      p.classList.toggle('on', on);
      p.classList.remove('swap');
      if (on) { void p.offsetWidth; p.classList.add('swap'); }
    });
    if (focus) tab.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { if (t.getAttribute('aria-selected') !== 'true') pick(t); });
    t.addEventListener('keydown', function (e) {
      var j = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : null;
      if (j === null) return;
      e.preventDefault();
      pick(tabs[(j + tabs.length) % tabs.length], true);
    });
  });

  // Curtain photos: start loading before the curtain opens, so it never opens on an empty frame.
  var cur = document.querySelectorAll('.k-curtain img[loading="lazy"]');
  if ('IntersectionObserver' in window) {
    var near = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.querySelector('img').loading = 'eager'; near.unobserve(e.target); } });
    }, { rootMargin: '900px 0px' });
    cur.forEach(function (img) { near.observe(img.closest('.k-curtain')); });
  }

  // "Request a room here" picks that hotel in the room request and takes the visitor to it.
  document.querySelectorAll('[data-hotel]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.hotel;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="name"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 560);
    });
  });
})();
