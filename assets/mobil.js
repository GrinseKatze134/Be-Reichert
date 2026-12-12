/* Handy: fester Balken „Jetzt anfragen“ unten – verschwindet beim Kontaktformular und in der Fußzeile */
(function () {
  var onHome = !!document.getElementById('kontakt');
  var a = document.createElement('a');
  a.className = 'm-cta';
  a.href = onHome ? '#kontakt' : 'index.html#kontakt';
  a.innerHTML = '<span class="m-cta-dot" aria-hidden="true"></span><span><strong>Jetzt anfragen</strong><small>Kostenloses Erstgespräch</small></span><i aria-hidden="true">→</i>';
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
