/* Ginkgo-Menü: am Computer beim Darüberfahren öffnen, mit kurzer Nachlaufzeit, damit man in Ruhe ins Menü fahren kann */
(function () {
  var w = document.querySelector('.site-header .brand-wrap');
  if (!w) return;
  var btn = w.querySelector('.logo-btn'), m = w.querySelector('.ginkgo-menu');
  if (!btn || !m) return;
  var t;
  function show() { clearTimeout(t); w.classList.add('hov'); }
  function hide() { clearTimeout(t); t = setTimeout(function () { w.classList.remove('hov'); }, 350); }
  if (matchMedia('(hover:hover)').matches) {
    [btn, m].forEach(function (el) { el.addEventListener('mouseenter', show); el.addEventListener('mouseleave', hide); });
  }
  m.addEventListener('click', function (e) { if (e.target.closest('a')) { clearTimeout(t); w.classList.remove('hov'); } });
  // Handy: Antippen selbst auswerten (iPhone löst sonst erst „Darüberfahren“ statt Klick aus)
  function setOpen(o) { w.classList.toggle('open', o); w.classList.remove('hov'); btn.setAttribute('aria-expanded', String(o)); btn.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen'); }
  btn.addEventListener('touchend', function (e) { e.preventDefault(); e.stopPropagation(); setOpen(!w.classList.contains('open')); }, { passive: false });
  document.addEventListener('touchstart', function (e) { if (w.classList.contains('open') && !w.contains(e.target)) setOpen(false); }, { passive: true });
})();

/* Handy: fester Balken „Jetzt anfragen“ unten – verschwindet beim Kontaktformular und in der Fußzeile */
(function () {
  var onHome = !!document.getElementById('kontakt');
  var a = document.createElement('a');
  a.className = 'm-cta';
  a.href = onHome ? '#kontakt' : 'index.html#kontakt';
  a.innerHTML = '<span class="m-cta-dot" aria-hidden="true"></span><span><strong>Jetzt anfragen</strong><small>Kostenloses Erstgespräch</small></span>' + (onHome ? '<span class="m-cta-proof" aria-hidden="true"><span class="mp-faces"><img src="assets/img/benjamin-welker.jpg" alt=""><img src="assets/img/uwe-hippmann.jpg" alt=""><img src="assets/img/nicolai-gruber.jpg" alt=""></span><span class="mp-stars">★★★★★</span></span>' : '') + '<i aria-hidden="true">→</i>';
  document.body.appendChild(a);
  document.body.classList.add('has-m-cta');
  window.dispatchEvent(new Event('resize'));
  var k = document.getElementById('kontakt'), f = document.querySelector('footer.footer');
  function upd() {
    var h = innerHeight, end = false;
    if (k) { var r = k.getBoundingClientRect(); if (r.top < h * 0.75 && r.bottom > 0) end = true; }
    if (f && f.getBoundingClientRect().top < h) end = true;
    a.classList.toggle('m-cta-hide', end);
    document.body.classList.toggle('m-end-zone', end);
  }
  addEventListener('scroll', upd, { passive: true });
  addEventListener('resize', upd);
  upd();
})();
