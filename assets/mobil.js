/* Kopfzeile: Ginkgos führen zurück nach oben zur Startseite; Menü öffnet sich über den Knopf „Menü“ rechts */
(function () {
  var head = document.querySelector('.site-header'), nav = head && head.querySelector('.nav');
  if (!nav) return;
  var btn = head.querySelector('.logo-btn'), m = head.querySelector('.ginkgo-menu');
  if (btn) {
    btn.setAttribute('aria-label', 'Zur Startseite');
    btn.removeAttribute('aria-expanded'); btn.removeAttribute('aria-controls');
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (document.getElementById('kontakt')) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (location.hash) history.replaceState(null, '', location.pathname + location.search);
      } else { location.href = 'index.html'; }
    });
  }
  if (!m) return;
  nav.appendChild(m);
  var mb = document.createElement('button');
  mb.type = 'button'; mb.className = 'menu-btn';
  mb.setAttribute('aria-label', 'Menü öffnen'); mb.setAttribute('aria-expanded', 'false'); mb.setAttribute('aria-controls', m.id || 'gmenu');
  mb.innerHTML = '<span class="mb-lines" aria-hidden="true"><i></i><i></i><i></i></span><span class="mb-text">Menü</span>';
  nav.appendChild(mb);
  function setOpen(o) {
    head.classList.toggle('menu-open', o);
    mb.setAttribute('aria-expanded', String(o));
    mb.setAttribute('aria-label', o ? 'Menü schließen' : 'Menü öffnen');
  }
  mb.addEventListener('click', function (e) { e.stopPropagation(); setOpen(!head.classList.contains('menu-open')); });
  m.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', function (e) { if (head.classList.contains('menu-open') && !m.contains(e.target) && !mb.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && head.classList.contains('menu-open')) { setOpen(false); mb.focus(); } });
})();

/* Handy: fester Balken „Jetzt anfragen“ unten – verschwindet beim Kontaktformular und in der Fußzeile */
(function () {
  var onHome = !!document.getElementById('kontakt');
  var a = document.createElement('a');
  a.className = 'm-cta';
  a.href = onHome ? '#kontakt' : 'index.html#kontakt';
  a.innerHTML = '<span class="m-cta-dot" aria-hidden="true"></span><span><strong>Jetzt anfragen</strong><small>Kostenloses Erstgespräch</small></span>' + '<span class="m-cta-proof" aria-hidden="true"><span class="mp-faces"><img src="assets/img/benjamin-welker.jpg" alt=""><img src="assets/img/uwe-hippmann.jpg" alt=""><img src="assets/img/nicolai-gruber.jpg" alt=""></span><span class="mp-stars">★★★★★</span></span>' + '<i aria-hidden="true">→</i>';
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
