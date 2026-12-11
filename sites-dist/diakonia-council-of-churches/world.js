(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Topic buttons pick that topic in the message form and take the visitor there.
  var form = document.getElementById('enquire');
  var topic = form && form.querySelector('select[name="topic"]');
  document.querySelectorAll('[data-topic]').forEach(function (b) {
    b.addEventListener('click', function () {
      if (!topic) return;
      topic.value = b.dataset.topic;
      form.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
      form.classList.remove('flash'); void form.offsetWidth; form.classList.add('flash');
      setTimeout(function () { (form.querySelector('input[name="name"]') || topic).focus({ preventScroll: true }); }, reduce ? 0 : 500);
    });
  });
  // The motion moment: the member churches start scattered and gather into one roll.
  var roll = document.querySelector('.churches');
  if (!roll || reduce || !('IntersectionObserver' in window)) return;
  if (roll.getBoundingClientRect().top < window.innerHeight) return;   // already on screen: leave it gathered
  var items = roll.querySelectorAll('li');
  var w = roll.offsetWidth;
  items.forEach(function (li, i) {
    var a = i * 2.39996;                       // golden angle: an even, unrandom scatter
    var r = 0.32 + (i % 5) * 0.09;
    li.style.setProperty('--sx', Math.round(Math.cos(a) * r * w * 0.6) + 'px');
    li.style.setProperty('--sy', Math.round(Math.sin(a) * r * 260) + 'px');
    li.style.setProperty('--sr', ((i % 7) - 3) * 4 + 'deg');
    li.style.setProperty('--i', i);
  });
  roll.classList.add('scattered');
  var io = new IntersectionObserver(function (e) {
    if (!e[0].isIntersecting) return;
    roll.classList.add('gathering');
    roll.classList.remove('scattered');
    io.disconnect();
  }, { threshold: 0.3 });
  io.observe(roll);
})();
