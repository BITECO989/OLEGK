/* Skrypty strony Dla profesjonalistow. Po zmianie wgraj plik i podbij ?v= w index.html (skrypt.js?v=...). */
(function () {
  var R = document.querySelector('.lp');
  if (!R) return;
  R.classList.remove('no-js');

  var DOLNE = 'https://kapitanhak.iai-shop.com//data/include/cms/konfiguratory/dla-profesjonalistow/dolne-bloki.js?v=1';
  var plynnie = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  /* wejscie elementow przy przewijaniu */
  var io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
  }
  function obserwuj(lista) {
    [].forEach.call(lista, function (el) {
      if (!el.classList.contains('lp-r')) return;
      if (io) io.observe(el); else el.classList.add('in');
    });
  }
  obserwuj(R.querySelectorAll('.lp-r'));

  /* liczba opinii i ocena pobierane z odznaki Zaufanych Opinii IdoSell */
  function pl(n) { var a = n % 10, b = n % 100; return n === 1 ? 'opinia' : (a >= 2 && a <= 4 && (b < 12 || b > 14)) ? 'opinie' : 'opinii'; }
  function odznaka() {
    var c = document.querySelector('.opinions_badge__count'), r = document.querySelector('.opinions_badge__notes');
    if (c) {
      var n = parseInt(c.textContent.replace(/\D/g, ''), 10);
      if (n > 0) [].forEach.call(R.querySelectorAll('[data-lp-opn]'), function (e) { e.textContent = n.toLocaleString('pl-PL') + ' ' + pl(n); });
    }
    if (r) {
      var v = parseFloat((r.firstChild && r.firstChild.textContent || r.textContent).replace(',', '.'));
      if (v > 0 && v <= 5) [].forEach.call(R.querySelectorAll('[data-lp-rate]'), function (e) { e.textContent = v.toFixed(1).replace('.', ','); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', odznaka); else odznaka();

  window.LP = { obserwuj: obserwuj, odznaka: odznaka };

  /* dolne bloki (opinie i kontakt) dogrywane osobnym plikiem, gdy uzytkownik zbliza sie do konca strony */
  var dolne = null;
  function wczytajDolne() {
    if (!dolne) dolne = new Promise(function (ok, zle) {
      var s = document.createElement('script');
      s.src = DOLNE;
      s.onload = ok;
      s.onerror = function () { dolne = null; s.remove(); zle(); };
      document.head.appendChild(s);
    });
    return dolne;
  }
  var ostatni = R.querySelector('#x-faq');
  if (ostatni && 'IntersectionObserver' in window) {
    var wz = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) { wz.disconnect(); wczytajDolne().catch(function () {}); }
    }, { rootMargin: '0px 0px 1500px 0px' });
    wz.observe(ostatni);
  } else {
    window.addEventListener('load', function () { wczytajDolne().catch(function () {}); });
  }

  /* przewijanie do sekcji (niezalezne od <base href> sklepu) */
  R.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-go]');
    if (!a) return;
    e.preventDefault();
    var id = a.getAttribute('data-go');
    var idz = function () {
      var t = R.querySelector('[data-lp-id="' + id + '"]');
      if (t) window.scrollTo({ top: t.getBoundingClientRect().top + pageYOffset - 70, behavior: 'smooth' });
    };
    if (R.querySelector('[data-lp-id="' + id + '"]')) idz(); else wczytajDolne().then(idz, function () {});
  });

  /* przyciski prowadzace do konfiguratora: przewijaja na gore i zaznaczaja kafelek o podanej nazwie (data-cfg) */
  R.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-cfg]');
    var kat = R.querySelector('#x-cfg');
    if (!a || !kat) return;
    e.preventDefault();
    var nazwa = a.getAttribute('data-cfg').toLowerCase();
    var kafel = function () {
      return [].filter.call(kat.querySelectorAll('button.docierajka__tile'), function (t) { return t.textContent.toLowerCase().indexOf(nazwa) > -1; })[0];
    };
    kat.scrollIntoView({ behavior: plynnie, block: 'center' });
    if (!kafel()) { var wstecz = kat.querySelector('.docierajka__back'); if (wstecz) wstecz.click(); }
    setTimeout(function () { var k = kafel(); if (k) k.click(); }, 400);
  });

  /* wejscie z linku (np. z bloga): ?cfg=tylne-stopnie zaznacza kafelek o tej nazwie w konfiguratorze */
  var zLinku = (location.search.match(/[?&]cfg=([^&#]*)/) || [])[1];
  if (zLinku) {
    var szukana = decodeURIComponent(zLinku.replace(/\+/g, ' ')).replace(/-/g, ' ').toLowerCase();
    var proby = 0;
    var zaznacz = function () {
      var kat = R.querySelector('#x-cfg');
      var k = kat && [].filter.call(kat.querySelectorAll('button.docierajka__tile'), function (t) {
        return t.textContent.replace(/\s+/g, ' ').toLowerCase().indexOf(szukana) > -1;
      })[0];
      if (!k) { if (++proby < 40) setTimeout(zaznacz, 250); return; }
      kat.scrollIntoView({ behavior: 'auto', block: 'center' });
      k.click();
    };
    zaznacz();
  }

  /* pytania i odpowiedzi - plynne otwieranie */
  [].forEach.call(R.querySelectorAll('.lp-q'), function (d) {
    var s = d.querySelector('summary'), a = d.querySelector('.lp-faq__answer');
    s.addEventListener('click', function (e) {
      if (!a.animate) return;
      e.preventDefault();
      if (d.open) {
        var h = a.offsetHeight;
        a.animate([{ height: h + 'px' }, { height: '0px' }], { duration: 280, easing: 'ease' }).onfinish = function () { d.open = false; };
      } else {
        d.open = true;
        var h2 = a.offsetHeight;
        a.animate([{ height: '0px' }, { height: h2 + 'px' }], { duration: 320, easing: 'ease' });
      }
    });
  });

  /* tytul pytan: zostaje na srodku ekranu podczas przewijania listy (do konca sekcji) */
  var qa = R.querySelector('.lp-qa-l');
  if (qa) {
    var srodek = function () { qa.style.top = Math.max(16, (window.innerHeight - qa.offsetHeight) / 2) + 'px'; };
    srodek();
    window.addEventListener('resize', srodek);
  }

  /* filmy w poradnikach: odtwarzanie takze gdy przegladarka wstrzyma autoplay */
  [].forEach.call(R.querySelectorAll('.lp-media video'), function (v) {
    v.muted = true;
    var p = v.play();
    if (p && p.catch) p.catch(function () {});
  });

  /* poradniki: pokaz wiecej */
  var lista = R.querySelector('.lp-blogs'), wiecej = R.querySelector('.lp-more');
  if (lista && wiecej) {
    var b = wiecej.querySelector('button');
    var ile = lista.querySelectorAll('article').length;
    if (ile <= 6) {
      wiecej.hidden = true;
    } else {
      lista.classList.add('lim');
      b.textContent = 'Pokaż więcej poradników (' + (ile - 6) + ')';
      b.addEventListener('click', function () { lista.classList.remove('lim'); wiecej.hidden = true; });
    }
  }

  /* poradniki: artykuly sa w HTML (zwiniete panele pod kafelkami); klik rozwija, drugi klik zwija */
  if (lista) {
    var zamknij = function () {
      [].forEach.call(lista.querySelectorAll('.lp-panel'), function (p) { p.hidden = true; });
      [].forEach.call(lista.querySelectorAll('.lp-blog.is-open'), function (k) {
        k.classList.remove('is-open');
        var x = k.querySelector('[data-art].lp-btn--outline');
        if (x) { x.textContent = 'Czytaj artykuł'; x.setAttribute('aria-expanded', 'false'); }
      });
    };
    lista.addEventListener('click', function (e) {
      var zwin = e.target.closest('.lp-art__close');
      if (zwin) {
        var karta0 = zwin.closest('.lp-panel').previousElementSibling;
        zamknij();
        karta0.scrollIntoView({ behavior: plynnie, block: 'start' });
        return;
      }
      var cel = e.target.closest('.lp-blog [data-art]');
      if (!cel) return;
      e.preventDefault();
      var karta = cel.closest('.lp-blog'), p = lista.querySelector('#art-' + cel.getAttribute('data-art'));
      if (!p) return;
      var byl = karta.classList.contains('is-open');
      zamknij();
      if (byl) return;
      p.hidden = false;
      karta.classList.add('is-open');
      var x = karta.querySelector('[data-art].lp-btn--outline');
      if (x) { x.textContent = 'Zwiń artykuł'; x.setAttribute('aria-expanded', 'true'); }
      p.scrollIntoView({ behavior: plynnie, block: 'start' });
    });
  }

  /* plywajacy przycisk powrotu do katalogu produktow (konfiguratora) */
  var katalog = R.querySelector('#x-cfg');
  if (katalog) {
    var gora = document.createElement('button');
    gora.type = 'button';
    gora.className = 'lp-btn lp-up';
    gora.textContent = 'Wróć do katalogu produktów ↑';
    R.appendChild(gora);
    var stopka = document.querySelector('footer');
    var pozycja = function () {
      gora.classList.toggle('is-visible', katalog.getBoundingClientRect().bottom < window.innerHeight * 0.25 && R.getBoundingClientRect().bottom > 0);
      var koniec = (stopka ? stopka.getBoundingClientRect().top : R.getBoundingClientRect().bottom);
      gora.style.setProperty('--lp-up-lift', Math.max(0, window.innerHeight - koniec) + 'px');
    };
    gora.addEventListener('click', function () { katalog.scrollIntoView({ behavior: plynnie, block: 'center' }); });
    window.addEventListener('scroll', pozycja, { passive: true });
    window.addEventListener('resize', pozycja);
    pozycja();
  }
})();
