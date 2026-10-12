(function () {
  'use strict';
  var BASE = 'https://ehaki.pl';
  var $ = function (s, r) { return (r || document).querySelector(s); };

  /* Drzewo kategorii (jak w obecnym sklepie) */
  var CATS = [
    { t: 'Haki holownicze', u: '/produkty,haki', img: '/media/menu/gcohJkGDGvpPmwS63vfZ.png', sub: [
      ['Haki', '/produkty,haki'], ['Akcesoria', '/akcesoria,sk,57'], ['Stopnie', '/stopnie,sk,159'],
      ['Osłonki kuli haka', '/oslonki-kuli-haka,sk,92'], ['Pokrowce na kulę haka', '/pokrowce-na-kule-haka,sk,94'],
      ['Zaślepki', '/zaslepki,sk,93'], ['Kluczyki', '/kluczyki,sk,109'],
      ['Stopnie do haków', '/stopnie-do-hakow-holowniczych,sk,123'], ['Adaptery do aut z USA', '/adaptery-do-aut-z-usa,sk,136'] ] },
    { t: 'Wiązki elektryczne', u: '/wiazki-elektryczne,sk,2', img: '/media/menu/0FvaG0dowE5DCl9QAdFc.png', sub: [
      ['Wiązki dedykowane', '/produkty,wiazki'], ['Wiązki uniwersalne', '/wiazki-uniwersalne,sk,58'], ['Reduktory', '/reduktory,sk,59'],
      ['Gniazda, uszczelki, podstawki', '/gniazda-usczelki-podstawki,sk,60'],
      ['Wiązki do przyczepy kempingowej', '/wiazki-uzupelniajace-zasilanie-przyczepy-kempingowej,sk,155'] ] },
    { t: 'Bagażniki rowerowe', u: '/bagazniki-rowerowe,sk,12', img: '/media/menu/pwRPFMQrzWGRZsymuXBU.png', sub: [
      ['Na hak holowniczy', '/montowane-na-haku-holowniczym,sk,35'], ['Na dach auta', '/montowane-na-dachu-auta,sk,40'],
      ['Boxy na hak', '/boxy-montowane-na-haku,sk,66'], ['Na tylną klapę', '/montowane-na-tylna-klape,sk,131'],
      ['Adaptery na 3 lub 4 rower', '/adaptery-na-3-lub-4-rower,sk,99'], ['Wieszaki na ścianę', '/wieszaki-na-sciane,sk,95'],
      ['Adaptery ramy', '/adaptery-ramy,sk,97'], ['Pokrowce', '/pokrowce,sk,96'], ['Akcesoria', '/akcesoria,sk,61'] ] },
    { t: 'Boxy dachowe', u: '/boxy-amp-nbsp-dachowe,sk,13', img: '/media/menu/2wbYGCuhn4fcBP7wv9YT.png', sub: [
      ['Boxy', '/boxy,sk,70'], ['Akcesoria', '/akcesoria,sk,71'], ['Wieszaki', '/wieszaki,sk,72'],
      ['Pokrowce', '/pokrowce,sk,73'], ['Boxy do transportu rur', '/boxy-do-transportu-rur,sk,132'] ] },
    { t: 'Bagażniki dachowe', u: '/produkty,bagazniki', img: '/media/menu/riDCzsAGlsA5TOpXCsH8.png', sub: [
      ['Kompletny zestaw bazowy', '/produkty,bagazniki'], ['Uchwyty do drabin', '/uchwyty-do-drabin,sk,121'],
      ['Uchwyty na narty', '/uchwyty-na-narty,sk,50'], ['Kajaki i kanoe', '/bagazniki-na-kajaki-i-kanoe,sk,51'],
      ['Deska surfingowa', '/bagazniki-na-deske-surfingowa,sk,75'], ['Akcesoria', '/akcesoria,sk,133'] ] },
    { t: 'Akcesoria sportowe', u: '/akcesoria-sportowe,sk,3', img: '/media/menu/hE1TvZQbBTb5pYJChH8u.png', sub: [
      ['Przyczepki rowerowe dla dzieci', '/przyczepki-rowerowe-dla-dzieci,sk,110'], ['Sakwy, bagażniki, torby', '/sakwy-bagazniki-torby-na-kierownice,sk,48'],
      ['Kufry do przewozu rowerów', '/kufry-do-przewozu-rowerow,sk,49'], ['Foteliki rowerowe', '/foteliki-rowerowe,sk,118'],
      ['Wózki sportowe', '/wozki-sportowe,sk,157'], ['Akcesoria', '/akcesoria,sk,125'] ] },
    { t: 'Turystyka', u: '/turystyka,sk,52', img: '/media/menu/sGBWxnLTJWlmWFazSA4m.png', sub: [
      ['Plecaki', '/plecaki,sk,53'], ['Walizki, torby', '/walizki-torby,sk,63'], ['Namioty', '/namioty,sk,127'],
      ['Lodówki', '/lodowki,sk,137'], ['Termosy, kubki', '/termosy-kubki,sk,141'],
      ['Przedsionki do przyczep', '/przedsionki-do-przyczep-kempingowych,sk,142'], ['Meble turystyczne', '/meble-turystyczne,sk,145'],
      ['Dometic GO', '/dometic-go,sk,156'], ['Akcesoria', '/akcesoria,sk,153'] ] },
    { t: 'Przyczepy samochodowe', u: '/przyczepy', img: '/media/menu/xpApQz9hlvFssBSh8GEM.png', sub: [
      ['Skrzyniowe', '/skrzyniowe,sk,32'], ['Kontenery', '/kontenery,sk,33'], ['Podłodziowe', '/podlodziowe,sk,34'],
      ['Specjalistyczne', '/specjalistyczne,sk,42'], ['Koła zapasowe', '/kola-zapasowe,sk,100'], ['Plandeki', '/plandeki,sk,101'],
      ['Najazdy', '/najazdy,sk,103'], ['Zabezpieczenia przed kradzieżą', '/zabezpieczenia-przed-kradzieza,sk,104'],
      ['Oświetlenie przyczep', '/oswietlenie-przyczep,sk,111'], ['Błotniki', '/blotniki,sk,112'], ['Zaczepy', '/zaczepy,sk,113'],
      ['Wciągarki', '/wciagarki,sk,116'], ['Akcesoria', '/akcesoria,sk,62'] ] }
  ];

  var PRODUCTS = [
    { n: 'Thule VeloCompact', p: '2549,00 zł', u: '/thule-velocompact-926-wieszak,sp,35,3405/breadcrumbs/', i: '/media/produkty/normal/YzUQw2ELVcgDAT7znn2D.jpg', b: 'Promocja' },
    { n: 'Westfalia BC80 BikeLander', p: '2499,00 zł', u: '/westfalia-bc80-bikelander-3-led,sp,35,31734/breadcrumbs/', i: '/media/produkty/normal/2K6bF3M4PGo6wDRnyXGe.jpg', b: 'Promocja' },
    { n: 'Aguri Active Bike 4', p: '2285,00 zł', u: '/aguri-active-bike-4-black,sp,35,11073/breadcrumbs/', i: '/media/produkty/normal/vpzheYbHG2nZpdQcK2Hi.jpg' },
    { n: 'Dedykowana wiązka elektryczna', p: '700,00 zł', u: '/dedykowana-wiazka-elektryczna-21010513,sp,38,25640/breadcrumbs/', i: '/media/produkty/normal/YHbjPJHgcQpAoioSbDcD.jpg' },
    { n: 'Thule Pacific 600', p: '1699,00 zł', u: '/thule-pacific-600-antracyt-aeroskin,sp,70,4134', i: '/media/produkty/thumb/N1Kf8WmekaVZBCm2LZ6k.jpg', b: 'Box dachowy' },
    { n: 'Thule Pack ’n Pedal Tour Rack', p: '369,00 zł', u: '/bagaznik-thule-pack-rsquo-n-pedal-tour-rack-100090,sp,90,3998', i: '/media/produkty/thumb/4xNzlAoOz0ZyZlrJLM4E.jpg' },
    { n: 'Thule Crossover 21L', p: '418,00 zł', u: '/plecak-miejski-thule-thule-crossover-21l,sp,79,4579', i: '/media/produkty/thumb/Uno439hzBgqYn7VUI7bp.png' },
    { n: 'Rhino SafeClamp', p: '299,00 zł', u: '/rhino-safeclamp-uchwyt-do-mocowania-drabiny,sp,121,11074', i: '/media/produkty/thumb/J1zjfvfR4YGSgreua151.jpg' },
    { n: 'Brink reduktor 7/13 pin', p: '35,00 zł', u: '/brink-reduktor-7-13-pin-768019,sp,59,4803', i: '/media/produkty/thumb/R6lft885E9c1WcQp4X9u.png', b: 'Tylko 35 zł' }
  ];

  var BRANDS = ['Alfa Romeo','Audi','BAIC','BMW','BYD','Chery','Chevrolet','Chrysler','Citroen','Cupra','Dacia','Daihatsu','DFSK','Dodge','Dongfeng','DS Automobiles','EBRO','Fiat','Ford','Honda','Hyundai','Infiniti','Isuzu','Iveco','Jaecoo','Jaguar','Jeep','Kia','Lancia','Land Rover','Lexus','LYNK & CO','MAN','Maserati','Maxus','Mazda','Mercedes','MG','Mini','Mitsubishi','Nissan','Omoda','Opel','Peugeot','Polestar','Porsche','Renault','Saab','Seat','Skoda','Smart','Ssangyong','Subaru','Suzuki','Tesla','Toyota','Volkswagen','Volvo','XPENG'];

  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); };

  /* Kategorie w nagłówku (desktop) */
  $('#topCats').innerHTML = CATS.slice(0, 6).map(function (c) {
    return '<a href="' + BASE + c.u + '">' + esc(c.t) + '</a>';
  }).join('');

  /* Siatka kategorii */
  $('#catGrid').innerHTML = CATS.map(function (c) {
    return '<a class="cat" href="' + BASE + c.u + '"><span class="cat__media"><img src="' + BASE + c.img + '" alt="" loading="lazy"></span><span class="cat__name">' + esc(c.t) + '</span></a>';
  }).join('');

  /* Produkty */
  $('#products').innerHTML = PRODUCTS.map(function (p) {
    return '<a class="product" href="' + BASE + p.u + '">' +
      (p.b ? '<span class="product__badge">' + esc(p.b) + '</span>' : '') +
      '<span class="product__media"><img src="' + BASE + p.i + '" alt="' + esc(p.n) + '" loading="lazy"></span>' +
      '<span class="product__name">' + esc(p.n) + '</span>' +
      '<span class="product__price">' + esc(p.p) + '</span>' +
      '<span class="product__buy">Kup</span></a>';
  }).join('');

  /* Dobór: marki + zakładki */
  $('#fBrand').insertAdjacentHTML('beforeend', BRANDS.map(function (b) { return '<option>' + esc(b) + '</option>'; }).join(''));
  document.querySelectorAll('.tab').forEach(function (t) {
    t.addEventListener('click', function () {
      document.querySelectorAll('.tab').forEach(function (x) { x.classList.remove('is-active'); x.setAttribute('aria-selected', 'false'); });
      t.classList.add('is-active'); t.setAttribute('aria-selected', 'true');
      $('#fCat').value = t.dataset.val;
    });
  });

  /* Menu boczne z dwoma poziomami */
  var drawer = $('#drawer'), overlay = $('#overlay'), body = $('#drawerBody'),
      back = $('#drawerBack'), title = $('#drawerTitle'), openBtn = $('#menuOpen');

  function rootView() {
    title.textContent = 'Menu'; back.hidden = true;
    body.innerHTML = '<ul class="dlist">' + CATS.map(function (c, i) {
      return '<li><button type="button" class="drow" data-i="' + i + '"><img src="' + BASE + c.img + '" alt=""><span>' + esc(c.t) + '</span><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 5 7 7-7 7"/></svg></button></li>';
    }).join('') + '</ul><ul class="dlist dlist--plain"><li><a href="' + BASE + '/kontakt,kw,1">Kontakt</a></li><li><a href="' + BASE + '/zasady-zakupow,aw6,8">Zasady zakupów</a></li><li><a href="' + BASE + '/raty-na-ehaki,aw5,7">Raty na eHAKI</a></li><li><a href="' + BASE + '/koszyk">Koszyk</a></li></ul>';
  }
  function subView(i) {
    var c = CATS[i];
    title.textContent = c.t; back.hidden = false;
    body.innerHTML = '<a class="dall" href="' + BASE + c.u + '">Zobacz wszystko: ' + esc(c.t) + '</a><ul class="dlist dlist--plain">' +
      c.sub.map(function (s) { return '<li><a href="' + BASE + s[1] + '">' + esc(s[0]) + '</a></li>'; }).join('') + '</ul>';
    body.scrollTop = 0;
  }
  body.addEventListener('click', function (e) {
    var r = e.target.closest('.drow'); if (r) subView(+r.dataset.i);
  });
  back.addEventListener('click', rootView);

  function openDrawer() {
    rootView(); drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    overlay.hidden = false; requestAnimationFrame(function () { overlay.classList.add('is-on'); });
    openBtn.setAttribute('aria-expanded', 'true'); document.documentElement.classList.add('lock');
  }
  function closeDrawer() {
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-on'); setTimeout(function () { overlay.hidden = true; }, 250);
    openBtn.setAttribute('aria-expanded', 'false'); document.documentElement.classList.remove('lock');
  }
  openBtn.addEventListener('click', openDrawer);
  $('#menuClose').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeDrawer(); });

  /* Wyszukiwarka */
  var dlg = $('#search');
  $('#searchOpen').addEventListener('click', function () {
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    var i = dlg.querySelector('input'); if (i) i.focus();
  });
  $('#searchClose').addEventListener('click', function () { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg && dlg.close) dlg.close(); });

  /* Nagłówek chowany przy przewijaniu w dół */
  var header = $('#header'), lastY = 0;
  window.addEventListener('scroll', function () {
    var y = window.scrollY;
    header.classList.toggle('is-hidden', y > lastY && y > 240);
    header.classList.toggle('is-stuck', y > 8);
    lastY = y;
  }, { passive: true });

  /* Tekst „odsłaniany” podczas przewijania */
  var rt = $('#revealText');
  if (rt) {
    var words = rt.textContent.trim().split(/\s+/);
    rt.innerHTML = words.map(function (w) { return '<span>' + esc(w) + '</span>'; }).join(' ');
    var spans = rt.querySelectorAll('span');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var update = function () {
      var r = rt.getBoundingClientRect(), vh = window.innerHeight;
      var p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55 + r.height * 0.3)));
      var n = Math.round(p * spans.length);
      spans.forEach(function (s, i) { s.classList.toggle('on', i < n); });
    };
    window.addEventListener('scroll', update, { passive: true }); window.addEventListener('resize', update); update();
  }

  /* Wejście sekcji */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    document.querySelectorAll('.tile, .cat, .product, .post, .duo__card, .usp li').forEach(function (el) { el.classList.add('fx'); io.observe(el); });
  }

  $('#year').textContent = new Date().getFullYear();
})();
