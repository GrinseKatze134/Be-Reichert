/* Suche mit Lupe – funktioniert auf allen Seiten */
(function () {
  var nav = document.querySelector('.site-header .nav');
  if (!nav || !window.BR_SUCHE) return;

  var LUPE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'search-btn';
  btn.setAttribute('aria-label', 'Suche öffnen');
  btn.setAttribute('aria-expanded', 'false');
  btn.innerHTML = LUPE;
  nav.appendChild(btn);

  var box = document.createElement('div');
  box.className = 'search-panel';
  box.hidden = true;
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Suche');
  box.innerHTML =
    '<div class="sp-inner">' +
      '<div class="sp-field">' + LUPE +
        '<input type="search" placeholder="Wonach suchst du? z. B. Schlaf, Gruppen, Ablauf …" aria-label="Suchbegriff" autocomplete="off">' +
        '<button type="button" class="sp-close" aria-label="Suche schließen">×</button>' +
      '</div>' +
      '<ul class="sp-results" aria-live="polite"></ul>' +
      '<p class="sp-tip">Tipp: Probiere Begriffe wie <em>Stress</em>, <em>Kontrolle</em>, <em>Preis</em> oder <em>Team</em>.</p>' +
    '</div>';
  document.body.appendChild(box);

  var input = box.querySelector('input');
  var list = box.querySelector('.sp-results');
  var tip = box.querySelector('.sp-tip');

  function norm(s) {
    return (s || '').toLowerCase()
      .replace(/ä/g, 'a').replace(/ö/g, 'o').replace(/ü/g, 'u').replace(/ß/g, 's');
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; });
  }
  var data = window.BR_SUCHE.map(function (e) {
    return { e: e, nt: norm(e.t), nk: norm(e.k) };
  });

  // Links auf der Startseite: auf der Startseite selbst nur den Anker benutzen
  var onHome = /(^|\/)(index\.html)?$/.test(location.pathname) || document.querySelector('.hero-duo');
  function link(u) {
    if (onHome && u.indexOf('index.html') === 0) return u.replace('index.html', '') || '#';
    return u;
  }

  function snippet(text, word) {
    var n = norm(text), i = n.indexOf(word);
    if (i < 0) return esc(text.slice(0, 140)) + (text.length > 140 ? ' …' : '');
    var start = Math.max(0, i - 60), end = Math.min(text.length, i + word.length + 90);
    var part = text.slice(start, end);
    var rel = i - start;
    return (start > 0 ? '… ' : '') + esc(part.slice(0, rel)) + '<mark>' + esc(part.slice(rel, rel + word.length)) + '</mark>' + esc(part.slice(rel + word.length)) + (end < text.length ? ' …' : '');
  }

  function search() {
    var q = norm(input.value.trim()).replace(/ae/g, 'a').replace(/oe/g, 'o').replace(/ue/g, 'u').replace(/ss/g, 's');
    if (q.length < 2) { list.innerHTML = ''; tip.hidden = false; return; }
    tip.hidden = true;
    var words = q.split(/\s+/).filter(Boolean);
    var hits = data.map(function (d) {
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i], inT = d.nt.indexOf(w) > -1, inK = d.nk.indexOf(w) > -1;
        if (!inT && !inK) return null;
        score += (inT ? 10 : 0) + (inK ? 2 : 0);
      }
      return { d: d, s: score };
    }).filter(Boolean).sort(function (a, b) { return b.s - a.s; }).slice(0, 8);

    if (!hits.length) {
      list.innerHTML = '<li class="sp-none">Dazu habe ich leider nichts gefunden. Schreib mir einfach – ich helfe dir gern weiter: <a href="' + link('index.html#kontakt') + '">Kontakt aufnehmen</a></li>';
      return;
    }
    list.innerHTML = hits.map(function (h) {
      var e = h.d.e;
      return '<li><a href="' + esc(link(e.u)) + '"' + (/\.pdf$|^https?:/.test(e.u) ? ' target="_blank" rel="noopener"' : '') + '>' +
        '<span class="sp-page">' + esc(e.p) + '</span>' +
        '<strong>' + esc(e.t) + '</strong>' +
        '<span class="sp-snip">' + snippet(e.k, words[0]) + '</span></a></li>';
    }).join('');
  }

  function open() {
    box.hidden = false; btn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(function () { box.classList.add('open'); input.focus(); });
  }
  function close() {
    box.classList.remove('open'); btn.setAttribute('aria-expanded', 'false');
    setTimeout(function () { box.hidden = true; }, 200);
  }
  btn.addEventListener('click', function () { box.hidden ? open() : close(); });
  box.querySelector('.sp-close').addEventListener('click', function () { close(); btn.focus(); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); if (e.target.closest('.sp-results a')) close(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !box.hidden) { close(); btn.focus(); }
  });
  input.addEventListener('input', search);

  // Frage aus der Suche direkt aufklappen (Fragen zur Hypnose)
  function openHash() {
    if (!location.hash) return;
    var el = document.getElementById(location.hash.slice(1));
    if (el && el.tagName === 'DETAILS') { el.open = true; setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 60); }
  }
  openHash();
  addEventListener('hashchange', openHash);
})();
