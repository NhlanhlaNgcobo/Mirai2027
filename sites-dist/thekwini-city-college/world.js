(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // A course group on the directory picks it in the enquiry form and takes the visitor there.
  var form = document.getElementById('enquire');
  var select = form && form.querySelector('select[name="course"]');
  document.querySelectorAll('[data-course]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!select) return;
      select.value = b.dataset.course;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="name"]') || select).focus({ preventScroll: true }); }, reduce ? 0 : 550);
    });
  });
  // The lift goes up to the 6th floor once, each floor slower than the last.
  var n = document.querySelector('.lift-n');
  if (!n || reduce || !('IntersectionObserver' in window)) return;
  var floors = ['G', '1', '2', '3', '4', '5', '6'];
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return; io.disconnect();
    var i = 0; n.textContent = 'G';
    (function next() {
      i++; if (i >= floors.length) return;
      // exponential ease-out over the ride: short waits first, long ones as the lift slows into the floor
      var t = 1 - Math.pow(2, -10 * (i / (floors.length - 1)));
      setTimeout(function () { n.textContent = floors[i]; next(); }, 140 + 520 * t * t);
    })();
  }, { threshold: .6 });
  io.observe(n);
})();
