// Testata che si riempie scorrendo, menu su telefono, comparsa delle sezioni.
(function () {
  var testata = document.getElementById('testata');
  var menu = document.getElementById('menu');
  var apri = document.getElementById('apri-menu');

  function scorri() { testata.classList.toggle('piena', window.scrollY > 40); }
  window.addEventListener('scroll', scorri, { passive: true });
  scorri();

  apri.addEventListener('click', function () {
    var aperto = menu.classList.toggle('aperto');
    apri.setAttribute('aria-expanded', aperto);
    apri.textContent = aperto ? 'Chiudi' : 'Menu';
  });
  menu.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { menu.classList.remove('aperto'); apri.setAttribute('aria-expanded', false); apri.textContent = 'Menu'; }
  });

  var pezzi = document.querySelectorAll('.appare');
  if (!('IntersectionObserver' in window)) { pezzi.forEach(function (p) { p.classList.add('visto'); }); return; }
  var occhio = new IntersectionObserver(function (voci) {
    voci.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('visto'); occhio.unobserve(v.target); } });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  pezzi.forEach(function (p) { occhio.observe(p); });
})();
