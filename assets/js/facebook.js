/* Facebook-boks på forsiden: lastes først når den besøkende ber om det,
   siden Facebook setter informasjonskapsler. Valget huskes i nettleseren. */
(function () {
  var boks = document.getElementById('fb-boks');
  if (!boks) return;
  var KEY = 'ak28-fb-ok';
  var side = boks.getAttribute('data-side');
  var plass = boks.querySelector('.fb-plass');
  var glem = document.getElementById('fb-glem');

  function husk(v) { try { v ? localStorage.setItem(KEY, '1') : localStorage.removeItem(KEY); } catch (e) {} }
  function husket() { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } }

  function vis() {
    var w = Math.max(180, Math.min(500, Math.floor(plass.clientWidth || 500)));
    var h = 640;
    var src = 'https://www.facebook.com/plugins/page.php?href=' + encodeURIComponent(side) +
      '&tabs=timeline&width=' + w + '&height=' + h +
      '&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=false&locale=nb_NO';
    plass.innerHTML = '<iframe title="Siste innlegg fra AK28 på Facebook" src="' + src + '" width="' + w +
      '" height="' + h + '" style="border:0;overflow:hidden;max-width:100%" scrolling="no" allowfullscreen ' +
      'allow="clipboard-write; encrypted-media; picture-in-picture; web-share" loading="lazy"></iframe>';
    plass.classList.add('lastet');
    if (glem) glem.hidden = false;
  }

  boks.querySelector('.fb-vis').addEventListener('click', function () { husk(true); vis(); });
  if (glem) glem.addEventListener('click', function (e) { e.preventDefault(); husk(false); location.reload(); });
  if (husket()) vis();
})();
