/* Ressurser: henter data/ressurser.json og viser dokumentene, med filter på målgruppe. */
(function () {
  var liste = document.getElementById('res-liste');
  var filter = document.getElementById('res-filter');
  if (!liste) return;
  var GRUPPER = ['Alle', 'Trenere', 'Foreldre', 'Spillere'];
  var REKKEFOLGE = ['Lover og vedtekter', 'Planer og strategi', 'Instrukser og rutiner', 'Veiledninger', 'Skjemaer'];
  var valgt = 'Alle', data = [];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function href(u) { u = String(u || '').trim(); return u.replace(/\.html(?=$|[?#])/, ''); }
  function dato(d) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); if (!m) return '';
    return new Date(+m[1], +m[2] - 1, +m[3]).toLocaleDateString('nb-NO', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function visFilter() {
    filter.innerHTML = GRUPPER.map(function (g) {
      return '<button type="button" class="chip" aria-pressed="' + (g === valgt) + '" data-g="' + g + '">' + (g === 'Alle' ? 'Alle' : 'For ' + g.toLowerCase()) + '</button>';
    }).join('');
  }
  function kort(r) {
    var hoved = r.lenke ? href(r.lenke) : r.fil;
    var d = dato(r.oppdatert);
    return '<article class="card res-kort">' +
      '<div class="res-tags">' + (r.malgruppe || []).map(function (g) { return '<span class="pill">' + esc(g) + '</span>'; }).join('') + '</div>' +
      '<h3><a href="' + esc(hoved) + '">' + esc(r.tittel) + '</a></h3>' +
      '<p>' + esc(r.beskrivelse) + '</p>' +
      '<div class="res-bunn">' +
        (r.lenke ? '<a class="link-strong" href="' + esc(href(r.lenke)) + '">Les på nettsiden →</a>' : '') +
        (r.fil ? '<a class="link-strong" href="' + esc(r.fil) + '">Last ned PDF ↓</a>' : '') +
        (d ? '<span class="muted">Oppdatert ' + esc(d) + '</span>' : '') +
      '</div></article>';
  }
  function vis() {
    var utvalg = data.filter(function (r) { return valgt === 'Alle' || (r.malgruppe || []).indexOf(valgt) >= 0; });
    if (!utvalg.length) { liste.innerHTML = '<p class="muted">Ingen dokumenter for denne gruppen ennå.</p>'; return; }
    var kat = [];
    utvalg.forEach(function (r) { var k = r.kategori || 'Annet'; if (kat.indexOf(k) < 0) kat.push(k); });
    kat.sort(function (a, b) { var x = REKKEFOLGE.indexOf(a), y = REKKEFOLGE.indexOf(b); return (x < 0 ? 99 : x) - (y < 0 ? 99 : y); });
    liste.innerHTML = kat.map(function (k) {
      return '<section class="res-gruppe"><h2 class="res-kat">' + esc(k) + '</h2><div class="res-grid">' +
        utvalg.filter(function (r) { return (r.kategori || 'Annet') === k; }).map(kort).join('') + '</div></section>';
    }).join('');
  }
  filter.addEventListener('click', function (e) {
    var b = e.target.closest('[data-g]'); if (!b) return;
    valgt = b.getAttribute('data-g'); visFilter(); vis();
  });
  visFilter();
  fetch('data/ressurser.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).then(function (j) {
    data = (j.ressurser || []).filter(function (r) { return r && r.tittel; }); vis();
  }).catch(function () { liste.innerHTML = '<p class="muted">Kunne ikke laste dokumentene. Prøv igjen senere.</p>'; });
})();
