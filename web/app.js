// La web entera en una sola aplicación: catálogo, cronología, gráficas, comparador y ficha lateral.
// Cada vista conserva su dirección de siempre (index.html, timeline.html, stats.html y
// watch.html?id=…) y el comparador tiene la suya (compare.html?ids=…), así que los enlaces
// antiguos siguen valiendo. Los filtros son comunes a todas las vistas.
(function () {
  'use strict';
  var H = window.HDR, HC = window.HC, UI = window.HDR_UI, esc = H.esc, f = H.fmt;
  var doc = document;
  var app = doc.getElementById('app');
  var view, drawer, scrim;

  var PAGE = { catalogo: 'index.html', cronologia: 'timeline.html', graficas: 'stats.html', comparar: 'compare.html' };
  var FICHA_PAGE = 'watch.html';
  var FILE_VIEW = { 'index.html': 'catalogo', 'timeline.html': 'cronologia', 'stats.html': 'graficas', 'compare.html': 'comparar', 'watch.html': 'catalogo' };
  var SITE = 'HdR Watch Zines';
  var MAX_COMPARE = 4;
  var CARD_MM = { w: 85.6, h: 53.98 };   // tarjeta bancaria (ISO/IEC 7810 ID-1), para calibrar el tamaño real
  var WATER_STEPS = [30, 50, 100, 200, 300, 500];

  function u() { return UI[H.lang] || UI.es; }
  function tx(str, vars) {
    return String(str).replace(/\{(\w+)\}/g, function (_, k) { return vars && vars[k] !== undefined && vars[k] !== null ? vars[k] : ''; });
  }

  // Filtros comunes a todas las vistas.
  function noFilters() {
    return { q: '', lanes: [], movement: null, y0: null, y1: null, dMin: null, dMax: null, waterMin: null, zine: false, maker: null, complication: null, layout: null, water: null };
  }
  var F = noFilters();
  // Estado de las vistas.
  var S = { view: 'catalogo', mode: 'grid', sort: 'recent', col: 'when', dir: -1, zoom: 1, ax: 'case_diameter', ay: 'case_height', cumulative: false, overlay: false, real: false, calibrating: false, panel: false };
  var rendered = null, drawerId = null, opener = null, bounds = null;

  var compare = [];
  var pxmm = null;
  function persist() { H.store('hdr-comparar', compare.join(',')); }

  // ---------------------------------------------------------------- Estructura
  function buildChrome() {
    var brand = '<a class="brand" href="' + PAGE.catalogo + '" data-view="catalogo"><b>HdR</b><span>Watch Zines</span><em data-t="brandTag"></em></a>';
    app.innerHTML =
      '<div class="brandbar">' + brand + '<div class="langs" role="group"></div></div>' +
      '<div class="stack" id="stack">' +
        '<header class="top">' + brand + '<nav id="tabs"></nav><div class="langs" role="group"></div></header>' +
        '<div class="fbar" id="fbar"></div>' +
      '</div>' +
      '<main id="view"><p class="empty">…</p></main>' +
      '<div class="scrim" id="scrim" hidden></div>' +
      '<aside class="drawer" id="drawer" role="dialog" aria-modal="true" hidden></aside>' +
      '<footer><div class="wrap" id="foot"></div></footer>';
    view = doc.getElementById('view');
    drawer = doc.getElementById('drawer');
    scrim = doc.getElementById('scrim');
    scrim.addEventListener('click', closeFicha);
  }
  // Textos fijos que cambian con el idioma.
  function paintChrome() {
    var L = u();
    app.querySelectorAll('[data-t="brandTag"]').forEach(function (n) { n.textContent = L.brandTag; });
    doc.getElementById('tabs').setAttribute('aria-label', L.views);
    app.querySelectorAll('.langs').forEach(function (box) {
      box.setAttribute('aria-label', L.language);
      box.innerHTML = H.LANGS.map(function (l) {
        return '<button type="button" data-act="lang" data-lang="' + l + '" lang="' + l + '" aria-pressed="' + (l === H.lang) + '">' + l.toUpperCase() + '</button>';
      }).join('');
    });
    doc.getElementById('foot').innerHTML =
      '<p>' + esc(L.footer) + ' <a href="https://github.com/jefebus/hdr-watch-zines" target="_blank" rel="noopener">GitHub</a></p>' +
      '<p>' + esc(L.sources) + ': <a href="https://www.hablemosderelojes.com/t/268418" target="_blank" rel="noopener">' + esc(L.srcIndex) + '</a> · ' +
      '<a href="https://www.hablemosderelojes.com/t/228190/71" target="_blank" rel="noopener">' + esc(L.srcTimeline) + '</a></p>';
  }

  // ---------------------------------------------------------------- Filtros
  function complicationKeys(z) {
    if (H.isDigital(z)) return ['digital'];
    return z.complications || [];
  }
  var TESTS = {
    q: function (z) {
      var terms = H.norm(F.q).split(/\s+/).filter(Boolean);
      return terms.every(function (t) { return z.hay.indexOf(t) !== -1; });
    },
    lanes: function (z) { return !F.lanes.length || F.lanes.indexOf(z.lane) !== -1; },
    movement: function (z) { return !F.movement || z.movement_type === F.movement; },
    year: function (z) { return (F.y0 === null || z.year >= F.y0) && (F.y1 === null || z.year <= F.y1); },
    diameter: function (z) {
      if (F.dMin === null && F.dMax === null) return true;
      var d = H.val(z, 'case_diameter');
      return Boolean(d) && (F.dMin === null || d >= F.dMin) && (F.dMax === null || d <= F.dMax);
    },
    waterMin: function (z) { return F.waterMin === null || (H.isNum(z.water_resist) && z.water_resist >= F.waterMin); },
    zine: function (z) { return !F.zine || z.hasZine; },
    maker: function (z) { return !F.maker || z.movement_company === F.maker; },
    complication: function (z) { return !F.complication || complicationKeys(z).indexOf(F.complication) !== -1; },
    layout: function (z) { return !F.layout || z.chronograph_layout === F.layout; },
    water: function (z) { return F.water === null || String(z.water_resist) === String(F.water); }
  };
  function passes(z, except) {
    for (var k in TESTS) { if (k !== except && !TESTS[k](z)) return false; }
    return true;
  }
  // Lista con todos los filtros menos uno: así cada control enseña cuántos hay en cada opción.
  function listFor(dim) { return H.all.filter(function (z) { return passes(z, dim); }); }
  function activeCount() {
    return (F.q ? 1 : 0) + (F.lanes.length ? 1 : 0) + (F.movement ? 1 : 0) + (F.y0 !== null || F.y1 !== null ? 1 : 0) +
      (F.dMin !== null || F.dMax !== null ? 1 : 0) + (F.waterMin !== null ? 1 : 0) + (F.zine ? 1 : 0) + (F.maker ? 1 : 0) +
      (F.complication ? 1 : 0) + (F.layout ? 1 : 0) + (F.water !== null ? 1 : 0);
  }
  function clearFilters() {
    F = noFilters();
    var q = doc.getElementById('f-q'); if (q) q.value = '';
  }
  // Pulsar una barra o una columna de una gráfica pone o quita ese filtro.
  function chartFilter(dim, key) {
    if (dim === 'year') {
      if (F.y0 === key && F.y1 === key) { F.y0 = F.y1 = null; } else { F.y0 = F.y1 = key; }
    } else {
      F[dim] = (F[dim] !== null && String(F[dim]) === String(key)) ? null : key;
    }
    render(true);
  }

  function buildBar() {
    var L = u(), years = '';
    for (var y = bounds.y0; y <= bounds.y1; y++) years += '<option value="' + y + '">' + y + '</option>';
    doc.getElementById('fbar').innerHTML =
      '<div class="fbar-in">' +
        '<label class="f-search"><span class="sr-only">' + esc(L.search) + '</span><input type="search" id="f-q" placeholder="' + esc(L.searchPh) + '" autocomplete="off"></label>' +
        '<button type="button" class="bt f-toggle" id="f-toggle" aria-expanded="false" aria-controls="f-panel"></button>' +
        '<div class="f-panel" id="f-panel">' +
          '<div class="f-group f-lanes" role="group" aria-label="' + esc(L.collection) + '"><div class="chips" id="f-lanes">' + H.LANES.map(function (l) {
            return '<button type="button" class="chip hc-k-' + l + '" data-act="lane" data-lane="' + l + '" aria-pressed="false"><i class="lane-dot"></i>' + esc(H.laneName(l)) + ' <small></small></button>';
          }).join('') + '</div></div>' +
          '<label class="f-group"><span class="lab">' + esc(L.movement) + '</span><select id="f-mov"></select></label>' +
          '<div class="f-group"><span class="lab">' + esc(L.years) + '</span><div class="f-years"><select id="f-y0" aria-label="' + esc(L.yearFrom) + '">' + years + '</select><span>–</span><select id="f-y1" aria-label="' + esc(L.yearTo) + '">' + years + '</select></div></div>' +
          '<div class="f-group f-range"><span class="lab">Ø<b id="f-dlabel"></b></span><div class="range2" id="f-d" style="flex:1">' +
            '<input type="range" id="f-dmin" min="' + bounds.d0 + '" max="' + bounds.d1 + '" step="0.5" aria-label="' + esc(L.dMin) + '">' +
            '<input type="range" id="f-dmax" min="' + bounds.d0 + '" max="' + bounds.d1 + '" step="0.5" aria-label="' + esc(L.dMax) + '">' +
          '</div></div>' +
          '<label class="f-group"><span class="lab">' + esc(L.water) + '</span><select id="f-wmin"><option value="">' + esc(L.any) + '</option>' + bounds.waters.map(function (w) {
            return '<option value="' + w + '">≥ ' + esc(f.m(w)) + '</option>';
          }).join('') + '</select></label>' +
          '<label class="f-check"><input type="checkbox" id="f-zine"> ' + esc(L.withZine) + '</label>' +
        '</div>' +
        '<div class="f-count" id="f-count" aria-live="polite"></div><i class="f-break" aria-hidden="true"></i>' +
      '</div><div class="f-active" id="f-active"></div>';

    var q = doc.getElementById('f-q');
    q.value = F.q;
    q.addEventListener('input', function (e) { F.q = e.target.value; render(true); });
    doc.getElementById('f-mov').addEventListener('change', function (e) { F.movement = e.target.value || null; render(true); });
    doc.getElementById('f-y0').addEventListener('change', function (e) {
      F.y0 = Number(e.target.value); if (F.y1 === null) F.y1 = bounds.y1;
      if (F.y0 > F.y1) F.y1 = F.y0;
      if (F.y0 === bounds.y0 && F.y1 === bounds.y1) F.y0 = F.y1 = null;
      render(true);
    });
    doc.getElementById('f-y1').addEventListener('change', function (e) {
      F.y1 = Number(e.target.value); if (F.y0 === null) F.y0 = bounds.y0;
      if (F.y1 < F.y0) F.y0 = F.y1;
      if (F.y0 === bounds.y0 && F.y1 === bounds.y1) F.y0 = F.y1 = null;
      render(true);
    });
    function onRange(e) {
      var lo = Number(doc.getElementById('f-dmin').value), hi = Number(doc.getElementById('f-dmax').value);
      if (lo > hi) { if (e.target.id === 'f-dmin') lo = hi; else hi = lo; }
      F.dMin = lo <= bounds.d0 ? null : lo;
      F.dMax = hi >= bounds.d1 ? null : hi;
      render(true);
    }
    doc.getElementById('f-dmin').addEventListener('input', onRange);
    doc.getElementById('f-dmax').addEventListener('input', onRange);
    doc.getElementById('f-wmin').addEventListener('change', function (e) { F.waterMin = e.target.value ? Number(e.target.value) : null; render(true); });
    doc.getElementById('f-zine').addEventListener('change', function (e) { F.zine = e.target.checked; render(true); });
    doc.getElementById('f-toggle').addEventListener('click', function () { S.panel = !S.panel; syncBar(); measure(); });
  }

  function syncBar() {
    var L = u(), V = H.v(), list = listFor(null);
    var byLane = listFor('lanes');
    doc.querySelectorAll('#f-lanes .chip').forEach(function (chip) {
      var lane = chip.getAttribute('data-lane');
      chip.setAttribute('aria-pressed', String(F.lanes.indexOf(lane) !== -1));
      chip.querySelector('small').textContent = byLane.filter(function (z) { return z.lane === lane; }).length;
    });
    var byMov = H.countBy(listFor('movement'), function (z) { return z.movement_type || null; });
    var mov = doc.getElementById('f-mov');
    mov.innerHTML = '<option value="">' + esc(L.all) + '</option>' + byMov.map(function (g) {
      return '<option value="' + esc(g.key) + '">' + esc((V.movement[g.key] || g.key) + ' (' + g.total + ')') + '</option>';
    }).join('') + (F.movement && !byMov.some(function (g) { return g.key === F.movement; }) ? '<option value="' + esc(F.movement) + '">' + esc((V.movement[F.movement] || F.movement) + ' (0)') + '</option>' : '');
    mov.value = F.movement || '';
    doc.getElementById('f-y0').value = F.y0 === null ? bounds.y0 : F.y0;
    doc.getElementById('f-y1').value = F.y1 === null ? bounds.y1 : F.y1;
    var lo = F.dMin === null ? bounds.d0 : F.dMin, hi = F.dMax === null ? bounds.d1 : F.dMax;
    doc.getElementById('f-dmin').value = lo;
    doc.getElementById('f-dmax').value = hi;
    var box = doc.getElementById('f-d'), span = bounds.d1 - bounds.d0;
    box.style.setProperty('--lo', ((lo - bounds.d0) / span * 100) + '%');
    box.style.setProperty('--hi', ((hi - bounds.d0) / span * 100) + '%');
    doc.getElementById('f-dlabel').textContent = F.dMin === null && F.dMax === null ? L.dAll : f.num(lo) + '–' + f.mm(hi);
    doc.getElementById('f-wmin').value = F.waterMin === null ? '' : String(F.waterMin);
    doc.getElementById('f-zine').checked = F.zine;
    doc.getElementById('f-count').innerHTML = '<b>' + list.length + '</b> ' + esc(tx(L.countOf, { total: H.all.length }));

    // Filtros puestos desde las gráficas o la ficha: se quitan aquí.
    var tags = [];
    function tag(label, dim) { tags.push('<span class="tag">' + esc(label) + '<button type="button" data-act="unfilter" data-dim="' + dim + '" aria-label="' + esc(tx(L.removeFilter, { v: label })) + '">×</button></span>'); }
    if (F.maker) tag(tx(L.tagMaker, { v: F.maker }), 'maker');
    if (F.complication) tag(tx(L.tagComplication, { v: F.complication === 'digital' ? V.digitalGroup : (V.complications[F.complication] || F.complication) }), 'complication');
    if (F.layout) tag(tx(L.tagLayout, { v: V.chrono[F.layout] || F.layout }), 'layout');
    if (F.water !== null) tag(tx(L.tagWater, { v: f.m(Number(F.water)) }), 'water');
    var n = activeCount();
    doc.getElementById('f-active').innerHTML = tags.join('') + (n ? '<button type="button" class="link-btn" data-act="clear">' + esc(L.clearAll) + '</button>' : '');
    var toggle = doc.getElementById('f-toggle');
    toggle.textContent = L.filters + (n ? ' (' + n + ')' : '');
    toggle.setAttribute('aria-expanded', String(S.panel));
    doc.getElementById('f-panel').classList.toggle('is-open', S.panel);

    doc.getElementById('tabs').innerHTML = Object.keys(PAGE).map(function (k) {
      return '<a href="' + urlFor({ view: k }) + '" data-view="' + k + '"' + (k === S.view ? ' aria-current="page"' : '') + '>' + esc(L.tabs[k]) +
        (k === 'comparar' && compare.length ? '<i>' + compare.length + '</i>' : '') + '</a>';
    }).join('');
  }
  function measure() {
    doc.documentElement.style.setProperty('--stack-h', doc.getElementById('stack').offsetHeight + 'px');
  }

  // ----------------------------------------------------------------- Piezas
  function shortDate(z) { return H.v().monthsShort[(z.month || 1) - 1] + ' ' + z.year; }
  function fichaHref(z) { return FICHA_PAGE + '?id=' + encodeURIComponent(z.id); }
  function thumb(z) {
    var c = H.url.cover(z);
    return c ? '<img src="' + esc(c) + '" alt="" loading="lazy" decoding="async">' : '<span class="ph" aria-hidden="true">' + esc(H.emoji(z) || '⌚') + '</span>';
  }
  function cmpButton(z) {
    var L = u(), on = compare.indexOf(z.id) !== -1;
    return '<button type="button" class="cmp-btn" data-act="cmp" data-id="' + esc(z.id) + '" aria-pressed="' + on + '" aria-label="' +
      esc(tx(on ? L.cmpRemove : L.cmpAdd, { t: z.title })) + '" title="' + esc(on ? L.cmpOn : L.cmpOff) + '">' + (on ? '✓' : '+') + '</button>';
  }
  function pdfButton(z, cls) {
    var L = u();
    return z.hasZine ? H.pdfLink(z, cls, esc(L.pdf), tx(L.pdfOf, { t: z.title })) : '';
  }
  function toggleCompare(id) {
    var i = compare.indexOf(id);
    if (i !== -1) compare.splice(i, 1);
    else if (compare.length < MAX_COMPARE) compare.push(id);
    else return false;
    persist();
    return true;
  }
  function emptyState() {
    var L = u();
    return '<p class="empty">' + esc(L.none) + ' <button type="button" class="link-btn" data-act="clear">' + esc(L.clearAll) + '</button></p>';
  }

  // --------------------------------------------------------------- Catálogo
  function byDiameter(dir) {
    return function (a, b) {
      var x = H.val(a, 'case_diameter'), y = H.val(b, 'case_diameter');
      if (x === null || y === null) return (x === null ? 1 : 0) - (y === null ? 1 : 0) || H.byTitle(a, b);
      return ((x - y) * dir) || H.byTitle(a, b);
    };
  }
  var SORTS = { recent: H.byDateDesc, old: H.byDateAsc, name: H.byTitle, big: byDiameter(-1), small: byDiameter(1) };
  var COLS = [
    ['title', function (z) { return z.title; }, null],
    ['when', function (z) { return z.when; }, function (z) { return shortDate(z); }],
    ['d', function (z) { return H.val(z, 'case_diameter'); }, function (z) { return f.num(z.case_diameter); }],
    ['h', function (z) { return H.val(z, 'case_height'); }, function (z) { return f.num(z.case_height); }],
    ['l2l', function (z) { return H.val(z, 'lug_to_lug'); }, function (z) { return f.num(z.lug_to_lug); }],
    ['strap', function (z) { return H.val(z, 'strap_width'); }, function (z) { return f.num(z.strap_width); }],
    ['wr', function (z) { return H.isNum(z.water_resist) ? z.water_resist : null; }, function (z) { return f.int(z.water_resist); }],
    ['caliber', function (z) { return z.caliber || null; }, function (z) { return z.caliber; }],
    ['maker', function (z) { return z.movement_company || null; }, function (z) { return z.movement_company; }]
  ];
  function viewCatalog() {
    var L = u(), list = listFor(null);
    var head = '<div class="vh"><h1>' + esc(L.catTitle) + '</h1><p>' + esc(L.catIntro) + '</p><div class="tools">' +
      (S.mode === 'grid' ? '<label><span class="sr-only">' + esc(L.sort) + '</span><select id="c-sort">' + Object.keys(SORTS).map(function (k) {
        return '<option value="' + k + '"' + (k === S.sort ? ' selected' : '') + '>' + esc(L.sorts[k]) + '</option>';
      }).join('') + '</select></label>' : '') +
      '<div class="seg" role="group" aria-label="' + esc(L.mode) + '"><button type="button" data-act="mode" data-m="grid" aria-pressed="' + (S.mode === 'grid') + '">' + esc(L.modeGrid) + '</button>' +
      '<button type="button" data-act="mode" data-m="table" aria-pressed="' + (S.mode === 'table') + '">' + esc(L.modeTable) + '</button></div></div></div>';
    var body;
    if (!list.length) body = emptyState();
    else if (S.mode === 'grid') {
      body = '<div class="grid">' + list.slice().sort(SORTS[S.sort]).map(function (z) {
        var l1 = [H.val(z, 'case_diameter') ? 'Ø ' + f.num(z.case_diameter) : null, H.val(z, 'case_height') ? f.mm(z.case_height) : null, H.isNum(z.water_resist) ? f.m(z.water_resist) : null].filter(Boolean).join(' · ');
        var l2 = [z.caliber, z.movement_company].filter(Boolean).join(' · ');
        var st = z.project_status && z.project_status !== 'delivered' ? '<span class="card-st">' + esc(H.statusName(z.project_status, true)) + '</span>' : '';
        return '<article class="card"><a class="card-link" href="' + fichaHref(z) + '" data-ficha="' + esc(z.id) + '">' +
          '<span class="card-img">' + thumb(z) + '</span>' +
          '<span class="card-body"><span class="card-top hc-k-' + z.lane + '"><i class="lane-dot"></i><span>' + esc(H.laneName(z.lane)) + ' · ' + esc(shortDate(z)) + '</span>' + st + '</span>' +
          '<b class="card-title">' + esc(z.title) + '</b>' +
          '<span class="card-specs">' + [l1, l2].filter(Boolean).map(function (l) { return '<span>' + esc(l) + '</span>'; }).join('') + '</span></span></a>' +
          cmpButton(z) + pdfButton(z, 'card-pdf') + '</article>';
      }).join('') + '</div>';
    } else {
      var col = COLS.filter(function (c) { return c[0] === S.col; })[0] || COLS[1];
      var rows = list.slice().sort(function (a, b) {
        var x = col[1](a), y = col[1](b);
        if (x === null && y === null) return H.byTitle(a, b);
        if (x === null) return 1;
        if (y === null) return -1;
        var d = typeof x === 'string' ? x.localeCompare(y, 'es', { numeric: true }) : x - y;
        return (d * S.dir) || H.byTitle(a, b);
      });
      body = '<div class="tbl-box"><table class="tbl"><thead><tr>' + COLS.map(function (c) {
        var sort = c[0] === S.col ? ' aria-sort="' + (S.dir > 0 ? 'ascending' : 'descending') + '"' : '';
        return '<th scope="col"' + sort + '><button type="button" data-act="col" data-c="' + c[0] + '">' + esc(L.cols[c[0]]) + '</button></th>';
      }).join('') + '<th scope="col"><span class="sr-only">' + esc(L.pdf) + '</span></th><th scope="col"><span class="sr-only">' + esc(L.cmpOff) + '</span></th></tr></thead><tbody>' + rows.map(function (z) {
        return '<tr>' + COLS.map(function (c, i) {
          if (i === 0) return '<td><a class="hc-k-' + z.lane + '" href="' + fichaHref(z) + '" data-ficha="' + esc(z.id) + '"><i class="lane-dot"></i>' + esc(z.title) + '</a></td>';
          return '<td>' + (c[1](z) === null ? '—' : esc(c[2](z))) + '</td>';
        }).join('') + '<td>' + pdfButton(z, 'tbl-pdf') + '</td><td>' + cmpButton(z) + '</td></tr>';
      }).join('') + '</tbody></table></div>';
    }
    view.innerHTML = '<div class="wrap">' + head + body + '</div>';
    var sort = doc.getElementById('c-sort');
    if (sort) sort.addEventListener('change', function (e) { S.sort = e.target.value; render(true); });
  }

  // ------------------------------------------------------------- Cronología
  var ZOOMS = [0, 84, 150, 260];   // 0: toda la historia en el ancho disponible
  var tlKeep = null;
  function viewTimeline() {
    var L = u(), y0 = bounds.y0, y1 = bounds.y1;
    var room = Math.min(view.clientWidth, 1320) - (window.innerWidth <= 900 ? 32 : 40) - 2;
    var ppy = ZOOMS[S.zoom] || Math.max(40, Math.floor((room - 34) / (y1 + 1 - y0)));
    var wide = ppy >= 150, small = ppy < 80;
    var tw = wide ? 156 : (small ? 24 : 30), th = wide ? 60 : (small ? 43 : 53), gap = small ? 4 : 6, imgW = wide ? 34 : tw;
    var W = Math.round((y1 + 1 - y0) * ppy + (wide ? tw - ppy / 12 + 16 : 12));
    var html = '';
    H.LANES.forEach(function (lane) {
      var items = H.all.filter(function (z) { return z.lane === lane; }).sort(H.byDateAsc);
      if (!items.length) return;
      var rows = [], on = 0, tiles = '';
      items.forEach(function (z) {
        var x = Math.round((z.when - y0) * ppy) + 3, r = 0;
        while (rows[r] !== undefined && rows[r] > x) r++;
        rows[r] = x + tw + gap;
        var ok = passes(z, null);
        if (ok) on++;
        var c = H.url.cover(z);
        tiles += '<a class="tl-item hc-k-' + z.lane + (ok ? '' : ' is-off') + '" href="' + fichaHref(z) + '" data-ficha="' + esc(z.id) + '" style="left:' + x + 'px;top:' + (r * (th + gap)) + 'px;width:' + tw + 'px;height:' + th + 'px"' + (wide ? '' : ' aria-label="' + esc(z.title + ', ' + shortDate(z)) + '"') + '>' +
          '<span class="tl-thumb" style="width:' + imgW + 'px;height:' + th + 'px">' + (c ? '<img src="' + esc(c) + '" alt="" loading="lazy" decoding="async">' : esc(H.emoji(z) || '⌚')) + '</span>' +
          (wide ? '<span><b>' + esc(z.title) + '</b><small>' + esc(shortDate(z)) + '</small></span>' : '') + '</a>';
      });
      html += '<div class="tl-lane"><div class="tl-name hc-k-' + lane + '"><i class="lane-dot"></i><b>' + esc(H.laneName(lane, true)) + '</b>' + esc(tx(L.nOf, { n: on, total: items.length })) + '</div>' +
        '<div class="tl-track" style="height:' + (rows.length * (th + gap)) + 'px">' + tiles + '</div></div>';
    });
    var years = '', rules = '';
    for (var y = y0; y <= y1; y++) {
      var x = Math.round((y - y0) * ppy);
      if (ppy >= 80 || (y - y0) % 2 === 0) years += '<span style="left:' + x + 'px">' + y + '</span>';
      rules += '<i class="tl-rule" style="left:' + x + 'px"></i>';
    }
    view.innerHTML = '<div class="wrap"><div class="vh"><h1>' + esc(L.tlTitle) + '</h1><p>' + esc(L.tlIntro) + '</p>' +
      '<div class="tools"><div class="zoom"><span class="lab">' + esc(L.zoom) + '</span>' +
      '<button type="button" class="icon-btn" data-act="zoom" data-d="-1" aria-label="' + esc(L.zoomOut) + '"' + (S.zoom === 0 ? ' disabled' : '') + '>−</button>' +
      '<button type="button" class="icon-btn" data-act="zoom" data-d="1" aria-label="' + esc(L.zoomIn) + '"' + (S.zoom === ZOOMS.length - 1 ? ' disabled' : '') + '>+</button></div></div></div>' +
      '<div class="tl-scroll" id="tl-scroll" tabindex="0" role="region" aria-label="' + esc(L.tlRegion) + '"><div class="tl-canvas" style="width:' + W + 'px">' + rules +
      '<div class="tl-years">' + years + '</div>' + html + '</div></div></div>';
    var sc = doc.getElementById('tl-scroll');
    // Se conserva la fecha que estaba en el centro; la primera vez se enseña lo más reciente.
    sc.scrollLeft = tlKeep === null ? sc.scrollWidth : Math.max(0, (tlKeep - y0) * ppy - sc.clientWidth / 2);
    sc.addEventListener('scroll', function () { tlKeep = y0 + (sc.scrollLeft + sc.clientWidth / 2) / ppy; });
    if (tlKeep === null) tlKeep = y0 + (sc.scrollLeft + sc.clientWidth / 2) / ppy;
    sc.addEventListener('pointerover', function (e) {
      var a = e.target.closest('.tl-item');
      if (!a || e.pointerType === 'touch') return;
      var z = H.byId[a.getAttribute('data-ficha')];
      H.tip.show(e.clientX, e.clientY, function (box) {
        var rows = [{ label: H.laneName(z.lane, true), value: H.released(z) }];
        if (z.project_status && z.project_status !== 'delivered') rows.push({ label: H.v().spec.status, value: H.statusName(z.project_status, true) });
        H.tip.fill(box, z.title, rows, u().openHint);
      });
    });
    sc.addEventListener('pointerout', function (e) { if (e.target.closest('.tl-item')) H.tip.hide(); });
  }

  // --------------------------------------------------------------- Gráficas
  function when(x) {
    var y = Math.floor(x + 1e-6), m = Math.round((x - y) * 12);
    return H.v().monthsShort[Math.min(11, m)] + ' ' + y;
  }
  // Ejes del explorador: medida, formato del valor y, si hace falta, formato de las marcas.
  var AXES = {
    when: [function (z) { return z.when; }, when, function (x) { return String(Math.round(x)); }],
    case_diameter: [function (z) { return H.val(z, 'case_diameter'); }, f.mm],
    case_height: [function (z) { return H.val(z, 'case_height'); }, f.mm],
    lug_to_lug: [function (z) { return H.val(z, 'lug_to_lug'); }, f.mm],
    strap_width: [function (z) { return H.val(z, 'strap_width'); }, f.mm],
    lift_angle: [function (z) { return H.val(z, 'lift_angle'); }, f.deg]
  };
  // Enlaces antiguos a una gráfica concreta (stats.html#…): llevan a la que la sustituye.
  var OLD_CHARTS = {
    'yearly-cumulative': { card: 'proyectos', cumulative: true },
    'diameter-strap': { card: 'correa' },
    'diameter-height': { card: 'explorador', axes: ['case_diameter', 'case_height'] },
    'diameter-lug': { card: 'explorador', axes: ['case_diameter', 'lug_to_lug'] },
    'water-resist': { card: 'hermeticidad' },
    'lift-angle': { card: 'angulo' },
    'movement-type': { card: 'tipo' },
    'movement-company': { card: 'fabricante' },
    'complications': { card: 'complicaciones' },
    'chronograph-layout': { card: 'cronografos' }
  };
  function chartTarget(hash) {
    var o = OLD_CHARTS[hash];
    if (!o) return /^[a-z0-9]+$/.test(hash || '') ? hash : null;
    if (o.cumulative) S.cumulative = true;
    if (o.axes) { S.ax = o.axes[0]; S.ay = o.axes[1]; }
    return o.card;
  }
  function viewCharts() {
    var L = u(), list = listFor(null), A = H.analisis.txt();
    var cards = H.analisis.build(list, {
      cumulative: S.cumulative, onPick: openFicha, onFilter: chartFilter, listFor: listFor,
      selected: { year: F.y0 !== null && F.y0 === F.y1 ? F.y0 : null, movement: F.movement, maker: F.maker, complication: F.complication, layout: F.layout, water: F.water }
    });
    view.innerHTML = '<div class="wrap"><div class="vh"><h1>' + esc(L.chTitle) + '</h1><p>' + esc(L.chIntro) + '</p>' +
      '<div class="tools"><div class="seg" role="group" aria-label="' + esc(L.seriesLabel) + '"><button type="button" data-act="cum" data-v="0" aria-pressed="' + !S.cumulative + '">' + esc(A.perYear) + '</button>' +
      '<button type="button" data-act="cum" data-v="1" aria-pressed="' + S.cumulative + '">' + esc(A.cumulative) + '</button></div></div></div>' +
      (list.length ? '<div class="g-grid" id="g-grid"></div>' : emptyState()) + '</div>';
    if (!list.length) return;
    var grid = doc.getElementById('g-grid');
    function cell(id, wide) {
      var d = doc.createElement('div');
      d.className = 'g-cell' + (wide ? ' g-wide' : '');
      d.id = 'g-' + id;
      grid.appendChild(d);
      return d;
    }

    // Explorador: dos medidas cualesquiera, una frente a otra.
    var ax = AXES[S.ax], ay = AXES[S.ay], nx = L.axes[S.ax], ny = L.axes[S.ay];
    var pts = list.filter(function (z) { return ax[0](z) !== null && ay[0](z) !== null; });
    var fig = HC.card(cell('explorador', true), {
      title: L.explorer, desc: tx(L.explorerDesc, { n: pts.length, total: list.length }), legend: HC.laneLegend(), tableLabels: A.table,
      draw: function (plot) {
        HC.scatter(plot, {
          points: pts.map(function (z) { return { x: ax[0](z), y: ay[0](z), key: z.group, label: z.title, id: z.id }; }),
          xLabel: nx, yLabel: ny, fmtX: ax[1], fmtY: ay[1], tickX: ax[2], tickY: ay[2], height: 360,
          onPick: openFicha, pickHint: A.pick, empty: L.explorerEmpty
        });
      },
      table: function () {
        return { cols: [A.watch, nx, ny], rows: pts.slice().sort(H.byTitle).map(function (z) { return [z.title, ax[1](ax[0](z)), ay[1](ay[0](z))]; }) };
      }
    });
    var ctl = doc.createElement('div');
    ctl.className = 'ex-ctl';
    function options(sel) { return Object.keys(AXES).map(function (k) { return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' + esc(L.axes[k]) + '</option>'; }).join(''); }
    ctl.innerHTML = '<label><span class="lab">' + esc(L.axisX) + '</span><select id="ex-x">' + options(S.ax) + '</select></label>' +
      '<label><span class="lab">' + esc(L.axisY) + '</span><select id="ex-y">' + options(S.ay) + '</select></label>';
    fig.insertBefore(ctl, fig.children[1]);
    ctl.querySelector('#ex-x').addEventListener('change', function (e) { S.ax = e.target.value; render(true); });
    ctl.querySelector('#ex-y').addEventListener('change', function (e) { S.ay = e.target.value; render(true); });

    var skip = { l2l: 1, grosor: 1 };   // ya se pueden ver en el explorador
    H.analisis.groups.forEach(function (g) {
      var mine = cards.filter(function (c) { return c.group === g && !skip[c.id]; });
      if (!mine.length) return;
      var h = doc.createElement('div');
      h.className = 'sec';
      h.innerHTML = '<h2>' + esc(A.groups[g]) + '</h2>';
      grid.appendChild(h);
      // Con un número impar de gráficas estrechas, la primera ocupa todo el ancho: no quedan huecos.
      var narrow = mine.filter(function (c) { return !c.wide; });
      var stretch = narrow.length % 2 ? narrow[0] : null;
      mine.forEach(function (c) { HC.card(cell(c.id, c.wide || c === stretch), c); });
    });
  }

  // -------------------------------------------------------------- Comparador
  var DASH = ['', '9 5', '2 5', '14 4 2 4'];
  var LETTERS = ['A', 'B', 'C', 'D'];
  function overlaySvg(list, s) {
    var L = u();
    var maxD = Math.max.apply(null, list.map(function (z) { return z.case_diameter; }));
    var maxL = Math.max.apply(null, list.map(function (z) { return Math.max(H.val(z, 'lug_to_lug') || 0, z.case_diameter); }));
    var thick = list.filter(function (z) { return H.val(z, 'case_height'); });
    var maxH = thick.length ? Math.max.apply(null, thick.map(function (z) { return z.case_height; })) : 0;
    var pad = 18, cx = pad + maxD * s / 2, cy = pad + maxL * s / 2;
    var sideX = cx + maxD * s / 2 + 44, W = thick.length ? sideX + maxD * s + pad : cx + maxD * s / 2 + pad, Ht = maxL * s + pad * 2 + 18;
    var base = cy + maxH * s / 2, parts = [];
    parts.push('<line class="ov-axis" x1="' + (cx - maxD * s / 2 - 8) + '" y1="' + cy + '" x2="' + (cx + maxD * s / 2 + 8) + '" y2="' + cy + '"/>');
    parts.push('<line class="ov-axis" x1="' + cx + '" y1="' + (cy - maxL * s / 2 - 6) + '" x2="' + cx + '" y2="' + (cy + maxL * s / 2 + 6) + '"/>');
    list.forEach(function (z, i) {
      var D = z.case_diameter, R = D / 2 * s, L2 = H.val(z, 'lug_to_lug'), dash = DASH[i] ? ' stroke-dasharray="' + DASH[i] + '"' : '';
      if (z.case_shape === 'square') parts.push('<rect x="' + (cx - R).toFixed(1) + '" y="' + (cy - R).toFixed(1) + '" width="' + (2 * R).toFixed(1) + '" height="' + (2 * R).toFixed(1) + '" rx="' + (R * 0.28).toFixed(1) + '"' + dash + '/>');
      else parts.push('<circle cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + R.toFixed(1) + '"' + dash + '/>');
      if (L2 && L2 > D) {
        // Extremos de las asas: hasta dónde llega el reloj sobre la muñeca.
        var half = (H.val(z, 'strap_width') || D * 0.48) * s / 2 + 3 * s;
        [-1, 1].forEach(function (v) {
          var y = (cy + v * L2 * s / 2).toFixed(1);
          parts.push('<line x1="' + (cx - half).toFixed(1) + '" y1="' + y + '" x2="' + (cx + half).toFixed(1) + '" y2="' + y + '"' + dash + '/>');
        });
      }
      if (H.val(z, 'case_height')) {
        var hh = z.case_height * s, x = sideX + (maxD - D) * s / 2;
        parts.push('<rect x="' + x.toFixed(1) + '" y="' + (base - hh).toFixed(1) + '" width="' + (D * s).toFixed(1) + '" height="' + hh.toFixed(1) + '" rx="' + Math.min(hh * 0.28, 10).toFixed(1) + '"' + dash + '/>');
      }
    });
    if (thick.length) {
      parts.push('<line class="ov-axis" x1="' + (sideX - 8) + '" y1="' + base + '" x2="' + (sideX + maxD * s + 8) + '" y2="' + base + '"/>');
      parts.push('<text x="' + (sideX + maxD * s / 2) + '" y="' + (base + 16) + '" text-anchor="middle">' + esc(L.profile) + '</text>');
    }
    parts.push('<text x="' + cx + '" y="' + (Ht - 4) + '" text-anchor="middle">' + esc(L.plan) + '</text>');
    return '<svg class="ov" xmlns="http://www.w3.org/2000/svg" width="' + Math.ceil(W) + '" height="' + Math.ceil(Ht) + '" viewBox="0 0 ' + Math.ceil(W) + ' ' + Math.ceil(Ht) + '" role="img" aria-label="' + esc(L.overlayAria) + '">' + parts.join('') + '</svg>';
  }
  function viewCompare() {
    var L = u(), V = H.v();
    var list = compare.map(function (id) { return H.byId[id]; }).filter(Boolean);
    var drawable = list.filter(function (z) { return H.val(z, 'case_diameter'); });
    var slots = list.map(function (z, i) {
      return '<div class="slot">' + thumb(z) + '<span><span class="ltr">' + LETTERS[i] + '</span><b>' + esc(z.title) + '</b><small>' + esc(H.laneName(z.lane) + ' · ' + z.year) + '</small></span>' +
        '<button type="button" class="icon-btn" style="width:32px;height:32px" data-act="cmp" data-id="' + esc(z.id) + '" aria-label="' + esc(tx(L.remove, { t: z.title })) + '">×</button></div>';
    }).join('');
    var add = list.length < MAX_COMPARE ? '<div class="slot-add"><label class="sr-only" for="c-add">' + esc(L.addWatch) + '</label><input type="text" id="c-add" list="c-list" placeholder="' + esc(L.addWatch) + '" autocomplete="off">' +
      '<datalist id="c-list">' + H.all.filter(function (z) { return compare.indexOf(z.id) === -1; }).sort(H.byTitle).map(function (z) { return '<option value="' + esc(z.title) + '">'; }).join('') + '</datalist></div>' : '';
    // Ideas para empezar, sacadas de los datos.
    var withD = H.all.filter(function (z) { return H.val(z, 'case_diameter'); }).sort(function (a, b) { return (a.case_diameter - b.case_diameter) || H.byTitle(a, b); });
    var withH = H.all.filter(function (z) { return H.val(z, 'case_height') && H.val(z, 'case_diameter'); }).sort(function (a, b) { return (a.case_height - b.case_height) || H.byTitle(a, b); });
    var recent = H.all.slice().sort(H.byDateDesc).slice(0, 3);
    var ideas = list.length < 2 && withD.length > 1 && withH.length > 1 ? '<div class="ideas"><span>' + esc(L.ideas) + '</span>' +
      '<button type="button" class="bt" data-act="idea" data-ids="' + esc(withD[withD.length - 1].id + ',' + withD[0].id) + '">' + esc(L.ideaSize) + '</button>' +
      '<button type="button" class="bt" data-act="idea" data-ids="' + esc(withH[withH.length - 1].id + ',' + withH[0].id) + '">' + esc(L.ideaThick) + '</button>' +
      '<button type="button" class="bt" data-act="idea" data-ids="' + esc(recent.map(function (z) { return z.id; }).join(',')) + '">' + esc(L.ideaRecent) + '</button></div>' : '';

    var stage = '';
    if (drawable.length) {
      var narrow = window.innerWidth <= 900;
      var avail = Math.max(240, Math.min(view.clientWidth, 1320) - (narrow ? 32 + 26 : 40 + 38) - 6);
      var real = S.real && pxmm;
      var s = pxmm;
      if (!real) {
        var tries = [5, 4.2, 3.5, 3, 2.5, 2.1, 1.8];
        var fit = function (k) {
          if (S.overlay) {
            var maxD = Math.max.apply(null, drawable.map(function (z) { return z.case_diameter; }));
            return maxD * k * (drawable.some(function (z) { return H.val(z, 'case_height'); }) ? 2 : 1) + 100 <= avail;
          }
          var widths = drawable.map(function (z) { return H.caseDrawing(z, { scale: k }).width; });
          return narrow ? Math.max.apply(null, widths) <= avail : H.sum(widths) + 26 * (widths.length - 1) <= avail;
        };
        s = tries.filter(fit)[0] || tries[tries.length - 1];
      }
      var drawn = S.overlay
        ? overlaySvg(drawable, s) + '<div class="ov-legend">' + drawable.map(function (z, i) {
            var dims = ['Ø ' + f.num(z.case_diameter), H.val(z, 'lug_to_lug') ? 'L2L ' + f.num(z.lug_to_lug) : null, H.val(z, 'case_height') ? V.spec.height.toLowerCase() + ' ' + f.num(z.case_height) : null].filter(Boolean).join(' · ');
            return '<span><svg width="38" height="8" aria-hidden="true"><line x1="0" y1="4" x2="38" y2="4"' + (DASH[i] ? ' stroke-dasharray="' + DASH[i] + '"' : '') + '/></svg><b>' + LETTERS[list.indexOf(z)] + '</b>' + esc(z.title) + '<small>' + esc(dims) + '</small></span>';
          }).join('') + '</div>'
        : '<div class="stage-row' + (real ? ' is-real' : '') + '">' + drawable.map(function (z) {
            return '<figure>' + H.caseDrawing(z, { scale: s }).svg + '<figcaption><b>' + LETTERS[list.indexOf(z)] + '</b>' + esc(z.title) + '</figcaption></figure>';
          }).join('') + '</div>';
      var cal = '';
      if (S.calibrating) {
        var k = pxmm || 96 / 25.4, portrait = CARD_MM.w * 6 > avail;
        cal = '<div class="cal"><p>' + esc(tx(L.calText, { how: portrait ? L.calPortrait : '' })) + '</p>' +
          '<div class="cal-card" id="cal-card" data-portrait="' + (portrait ? 1 : 0) + '">' + esc(tx(L.calCard, { w: f.num(CARD_MM.w), h: f.num(CARD_MM.h, 2) })) + '</div>' +
          '<div class="cal-row"><input type="range" id="cal-k" min="2.4" max="9" step="0.01" value="' + k.toFixed(2) + '" aria-label="' + esc(L.calSize) + '">' +
          '<button type="button" class="bt bt-main" data-act="cal-save">' + esc(L.save) + '</button><button type="button" class="bt" data-act="cal-cancel">' + esc(L.cancel) + '</button></div></div>';
      }
      stage = '<div class="sec"><h2>' + esc(L.silhouettes) + '</h2></div>' +
        '<div class="vh" style="padding:0 0 12px"><div class="seg" role="group" aria-label="' + esc(L.layout) + '"><button type="button" data-act="ov" data-v="0" aria-pressed="' + !S.overlay + '">' + esc(L.side) + '</button>' +
        '<button type="button" data-act="ov" data-v="1" aria-pressed="' + S.overlay + '">' + esc(L.overlay) + '</button></div>' +
        '<div class="seg" role="group" aria-label="' + esc(L.scale) + '"><button type="button" data-act="real" data-v="0" aria-pressed="' + !real + '">' + esc(L.fitted) + '</button>' +
        '<button type="button" data-act="real" data-v="1" aria-pressed="' + Boolean(real) + '">' + esc(L.real) + '</button></div>' +
        (pxmm ? '<button type="button" class="link-btn" data-act="cal">' + esc(L.recal) + '</button>' : '') +
        '<p style="flex:1 1 240px">' + esc(real ? L.realNote : tx(L.scaleNote, { s: f.num(s) })) + ' ' + esc(L.generic) + '</p></div>' +
        cal + '<div class="stage">' + drawn + '</div>';
    }

    var table = '';
    if (list.length) {
      var rows = [
        [V.spec.collection, function (z) { return H.laneName(z.lane, true); }],
        [V.spec.released, function (z) { return H.released(z); }],
        [V.spec.diameter, function (z) { return H.val(z, 'case_diameter'); }, f.mm],
        [V.spec.height, function (z) { return H.val(z, 'case_height'); }, f.mm],
        [V.spec.l2l, function (z) { return H.val(z, 'lug_to_lug'); }, f.mm],
        [V.spec.strap, function (z) { return H.val(z, 'strap_width'); }, f.mm],
        [V.spec.water, function (z) { return H.isNum(z.water_resist) ? z.water_resist : null; }, f.m],
        [L.rowMovement, function (z) { return H.movementName(z); }],
        [V.spec.caliber, function (z) { return z.caliber; }],
        [V.spec.maker, function (z) { return z.movement_company; }],
        [V.spec.liftAngle, function (z) { return H.val(z, 'lift_angle'); }, f.deg],
        [V.spec.complications, function (z) { return H.complications(z).join(' · '); }]
      ];
      table = '<div class="sec"><h2>' + esc(L.versus) + '</h2></div><div class="ct-box"><table class="ct" style="min-width:' + (150 + 170 * list.length) + 'px"><colgroup><col style="width:150px">' +
        list.map(function () { return '<col>'; }).join('') + '</colgroup><thead><tr><td></td>' + list.map(function (z, i) {
        return '<th scope="col"><b>' + LETTERS[i] + '</b><a href="' + fichaHref(z) + '" data-ficha="' + esc(z.id) + '">' + esc(z.title) + '</a></th>';
      }).join('') + '</tr></thead><tbody>' + rows.map(function (r) {
        var vals = list.map(r[1]);
        var nums = r[2] ? vals.filter(function (x) { return x !== null && x !== undefined; }) : [];
        var max = nums.length ? Math.max.apply(null, nums) : 0, differ = nums.length > 1 && Math.min.apply(null, nums) !== max;
        return '<tr><th scope="row">' + esc(r[0]) + '</th>' + vals.map(function (x) {
          if (x === null || x === undefined || x === '') return '<td>—</td>';
          if (!r[2]) return '<td class="txt">' + esc(x) + '</td>';
          return '<td' + (differ && x === max ? ' class="is-max"' : '') + '>' + esc(r[2](x)) + '<i class="bar" style="width:' + (max ? x / max * 100 : 0).toFixed(1) + '%"></i></td>';
        }).join('') + '</tr>';
      }).join('') + '</tbody></table></div>';
    }

    view.innerHTML = '<div class="wrap"><div class="vh"><h1>' + esc(L.cmpTitle) + '</h1><p>' + esc(tx(L.cmpIntro, { n: MAX_COMPARE })) + '</p>' +
      (list.length ? '<div class="tools"><button type="button" class="bt" data-act="cmp-clear">' + esc(L.empty) + '</button></div>' : '') + '</div>' +
      '<div class="slots">' + slots + add + '</div>' + ideas + stage + table + '</div>';

    var input = doc.getElementById('c-add');
    if (input) input.addEventListener('input', function () {
      var z = H.all.filter(function (w) { return w.title === input.value; })[0];
      if (z && toggleCompare(z.id)) { syncCompareUrl(); render(true); }
    });
    var range = doc.getElementById('cal-k');
    if (range) {
      var card = doc.getElementById('cal-card');
      var size = function () {
        var k2 = Number(range.value), p = card.getAttribute('data-portrait') === '1';
        card.style.width = ((p ? CARD_MM.h : CARD_MM.w) * k2) + 'px';
        card.style.height = ((p ? CARD_MM.w : CARD_MM.h) * k2) + 'px';
      };
      range.addEventListener('input', size);
      size();
    }
  }

  // ------------------------------------------------------------ Ficha lateral
  // Dónde queda cada medida del reloj entre las de todo el archivo.
  var METRICS = [
    ['diameter', function (z) { return H.val(z, 'case_diameter'); }, f.mm, false],
    ['height', function (z) { return H.val(z, 'case_height'); }, f.mm, false],
    ['l2l', function (z) { return H.val(z, 'lug_to_lug'); }, f.mm, false],
    ['water', function (z) { return H.isNum(z.water_resist) && z.water_resist > 0 ? z.water_resist : null; }, f.m, true]
  ];
  function context(z) {
    var L = u(), V = H.v();
    return METRICS.map(function (m) {
      var mine = m[1](z);
      if (mine === null) return '';
      var vals = H.all.map(m[1]).filter(function (x) { return x !== null; });
      if (vals.length < 3) return '';
      var lo = Math.min.apply(null, vals), hi = Math.max.apply(null, vals);
      var t = m[3] ? Math.log : function (x) { return x; };
      var pos = function (x) { return hi === lo ? 50 : (t(x) - t(lo)) / (t(hi) - t(lo)) * 100; };
      var below = vals.filter(function (x) { return x < mine; }).length, above = vals.filter(function (x) { return x > mine; }).length;
      var others = vals.length - 1;
      var text = !below ? L.lowest + (vals.length - above - 1 ? L.tied : '') : !above ? L.highest + (vals.length - below - 1 ? L.tied : '') : tx(L.above, { p: Math.round(below / others * 100) });
      var among = tx(L.among, { n: vals.length });
      var seen = {}, ticks = '';
      vals.forEach(function (x) { if (!seen[x]) { seen[x] = 1; ticks += '<i style="left:' + pos(x).toFixed(2) + '%"></i>'; } });
      return '<div class="ctx-row"><dt>' + esc(V.spec[m[0]]) + '<b>' + esc(m[2](mine)) + '</b></dt>' +
        '<div><div class="ctx-track" role="img" aria-label="' + esc(V.spec[m[0]] + ': ' + text + ', ' + among) + '">' + ticks + '<i class="me" style="left:' + pos(mine).toFixed(2) + '%"></i></div>' +
        '<div class="ctx-ends"><span>' + esc(m[2](lo)) + '</span><span>' + (m[3] ? esc(L.logScale) : '') + '</span><span>' + esc(m[2](hi)) + '</span></div></div>' +
        '<dd>' + esc(text) + '<br>' + esc(among) + '</dd></div>';
    }).join('');
  }
  // Parecidos: distancia sobre las medidas y la hermeticidad, cada una en su propia escala.
  var FEATS = [
    [function (z) { return H.val(z, 'case_diameter'); }, false], [function (z) { return H.val(z, 'case_height'); }, false],
    [function (z) { return H.val(z, 'lug_to_lug'); }, false],
    [function (z) { return H.isNum(z.water_resist) && z.water_resist > 0 ? z.water_resist : null; }, true]
  ];
  var featScale = null;
  function similar(z, n) {
    if (!featScale) {
      featScale = FEATS.map(function (ft) {
        var v = H.all.map(ft[0]).filter(function (x) { return x !== null; }).map(function (x) { return ft[1] ? Math.log(x) : x; });
        if (!v.length) return 1;
        var mean = H.sum(v) / v.length;
        return Math.sqrt(H.sum(v.map(function (x) { return (x - mean) * (x - mean); })) / v.length) || 1;
      });
    }
    if (!H.val(z, 'case_diameter')) return [];
    return H.all.filter(function (w) { return w !== z; }).map(function (w) {
      var sum = 0, shared = 0;
      FEATS.forEach(function (ft, i) {
        var a = ft[0](z), b = ft[0](w);
        if (a === null || b === null) return;
        var d = ((ft[1] ? Math.log(a) : a) - (ft[1] ? Math.log(b) : b)) / featScale[i];
        sum += d * d; shared++;
      });
      if (shared < 3) return null;
      return { z: w, d: sum / shared + (w.movement_type !== z.movement_type ? 0.3 : 0) };
    }).filter(Boolean).sort(function (a, b) { return a.d - b.d; }).slice(0, n).map(function (x) { return x.z; });
  }
  function specLine(z) {
    return [H.val(z, 'case_diameter') ? 'Ø ' + f.num(z.case_diameter) : null, H.val(z, 'case_height') ? f.mm(z.case_height) : null,
      H.isNum(z.water_resist) ? f.m(z.water_resist) : null].filter(Boolean).join(' · ');
  }
  // Orden en el que se pasa de una ficha a otra: el del catálogo, con los filtros puestos.
  function fichaOrder(id) {
    var list = listFor(null);
    if (!list.some(function (z) { return z.id === id; })) list = H.all;
    return list.slice().sort(SORTS[S.sort] || SORTS.recent);
  }
  // Con la ficha abierta, lo de debajo queda fuera del teclado y de los lectores de pantalla.
  function setBackground(off) {
    app.querySelectorAll('.brandbar, .stack, main, footer').forEach(function (n) { n.inert = off; });
  }
  function showDrawer(keep) {
    drawer.hidden = false; scrim.hidden = false;
    doc.documentElement.classList.add('dw-open');
    setBackground(true);
    var target = keep && drawer.querySelector('[data-focus="' + keep + '"]');
    (target || drawer.querySelector('[data-act="close"]')).focus();
  }
  function openDrawer(id) {
    var z = H.byId[id], L = u(), V = H.v();
    var keep = drawerId && drawer.contains(doc.activeElement) ? doc.activeElement.getAttribute('data-focus') : null;
    var sameTop = drawerId === id ? drawer.scrollTop : 0;
    if (!drawerId) opener = doc.activeElement;
    drawerId = id;
    var closeBtn = '<button type="button" class="icon-btn" data-act="close" aria-label="' + esc(L.closeFicha) + '">×</button>';
    if (!z) {
      drawer.setAttribute('aria-label', L.notFoundTitle);
      drawer.innerHTML = '<div class="dw-head"><div class="dw-kicker"></div>' + closeBtn + '</div>' +
        '<h2 class="dw-title">' + esc(L.notFoundTitle) + '</h2><p class="dw-desc">' + esc(L.notFound) + '</p>' +
        '<div class="dw-acts"><a class="bt bt-main" href="' + PAGE.catalogo + '" data-view="catalogo">' + esc(L.seeCatalog) + '</a></div>';
      showDrawer(null);
      return;
    }
    var specs = H.specs(z), variants = H.variants(z), near = similar(z, 4);
    var maxUnits = Math.max.apply(null, variants.map(function (x) { return x.units || 0; }).concat([1]));
    var front = H.url.front(z), back = H.url.back(z);
    var drawing = H.caseDrawing(z, { scale: window.innerWidth < 560 ? 2.4 : 3.1 });
    var ctx = context(z);
    var inCmp = compare.indexOf(z.id) !== -1;
    var order = fichaOrder(id), at = order.indexOf(z), nav = '';
    if (order.length > 1 && at !== -1) {
      var prev = order[(at - 1 + order.length) % order.length], next = order[(at + 1) % order.length];
      nav = '<a class="icon-btn" href="' + fichaHref(prev) + '" data-ficha="' + esc(prev.id) + '" data-focus="prev" aria-label="' + esc(tx(L.prevFicha, { t: prev.title })) + '" title="' + esc(prev.title) + '">‹</a>' +
        '<a class="icon-btn" href="' + fichaHref(next) + '" data-ficha="' + esc(next.id) + '" data-focus="next" aria-label="' + esc(tx(L.nextFicha, { t: next.title })) + '" title="' + esc(next.title) + '">›</a>';
    }
    var pages = '';
    if (z.hasZine) for (var n = 1; n <= 8; n++) pages += '<button type="button" data-act="read" data-id="' + esc(z.id) + '" data-n="' + n + '" aria-label="' + esc(V.page + ' ' + n) + '">' + H.pageDiv(z, n) + '</button>';
    function specValue(r) {
      if (r.key === 'maker') return '<button type="button" data-act="filter" data-dim="maker" data-key="' + esc(z.movement_company) + '" title="' + esc(L.sameMaker) + '">' + esc(r.value) + '</button>';
      if (r.key === 'movementType' && z.movement_type) return '<button type="button" data-act="filter" data-dim="movement" data-key="' + esc(z.movement_type) + '" title="' + esc(L.sameType) + '">' + esc(r.value) + '</button>';
      return esc(r.value);
    }
    drawer.setAttribute('aria-label', z.title);
    drawer.innerHTML =
      '<div class="dw-head"><div class="dw-kicker hc-k-' + z.lane + '"><i class="lane-dot"></i><span>' + esc(H.laneName(z.lane, true) + ' · ' + H.released(z)) + (z.project_status ? ' · ' + esc(H.statusName(z.project_status)) : '') + '</span></div>' +
        nav + closeBtn + '</div>' +
      '<h2 class="dw-title">' + esc(z.title) + '</h2><p class="dw-desc">' + esc(H.desc(z)) + '</p>' +
      (z.hasZine ? '<div class="dw-photos"><figure><img src="' + esc(front) + '" alt="' + esc(tx(L.frontAlt, { t: z.title })) + '" decoding="async"><figcaption>' + esc(L.front) + '</figcaption></figure>' +
        (back ? '<figure data-optional><img src="' + esc(back) + '" alt="' + esc(tx(L.backAlt, { t: z.title })) + '" decoding="async"><figcaption>' + esc(L.back) + '</figcaption></figure>' : '') + '</div>' : '') +
      '<div class="dw-acts">' +
        (z.hasZine ? '<button type="button" class="bt bt-main" data-act="read" data-id="' + esc(z.id) + '">' + esc(L.read) + '</button>' + H.pdfLink(z, 'bt', esc(L.pdfLong)) : '') +
        (z.hdr_link ? '<a class="bt" href="' + esc(z.hdr_link) + '" target="_blank" rel="noopener">' + esc(L.thread) + ' ↗</a>' : '') +
        '<button type="button" class="bt" data-act="cmp" data-id="' + esc(z.id) + '" data-focus="cmp" aria-pressed="' + inCmp + '"' + (!inCmp && compare.length >= MAX_COMPARE ? ' disabled' : '') + '>' + esc(inCmp ? L.compareOn : L.compareAdd) + '</button>' +
      '</div>' +
      (z.hasZine && !H.hasZineFor(z, H.lang) ? '<p class="dw-note">' + esc(L.onlySpanish) + '</p>' : '') +
      (ctx ? '<div class="dw-sec"><h3>' + esc(L.context) + '</h3><small>' + esc(L.contextHint) + '</small></div><dl class="ctx">' + ctx + '</dl>' : '') +
      '<div class="dw-sec"><h3>' + esc(L.specs) + '</h3></div><dl class="specs">' + specs.map(function (r) {
        return '<div><dt>' + esc(r.label) + '</dt><dd>' + specValue(r) + '</dd></div>';
      }).join('') + '</dl>' +
      (variants.length ? '<div class="dw-sec"><h3>' + esc(L.variants) + '</h3></div><table class="vt hc-k-' + z.lane + '"><tbody>' + variants.map(function (x) {
        return '<tr><td>' + esc(x.name) + '</td><td class="num">' + (x.units === null ? '—' : f.int(x.units)) + '</td><td class="bar">' + (x.units ? '<i style="width:' + (x.units / maxUnits * 100).toFixed(1) + '%"></i>' : '') + '</td></tr>';
      }).join('') + '</tbody></table>' : '') +
      (drawing ? '<div class="dw-sec"><h3>' + esc(L.planTitle) + '</h3></div><div class="dw-plan">' + drawing.svg + '</div><p class="dw-note">' + esc(L.planNote) + '</p>' : '') +
      (near.length ? '<div class="dw-sec"><h3>' + esc(L.similar) + '</h3><small>' + esc(L.similarHint) + '</small></div><div class="near">' + near.map(function (w) {
        return '<a href="' + fichaHref(w) + '" data-ficha="' + esc(w.id) + '">' + thumb(w) + '<span><b>' + esc(w.title) + '</b><small>' + esc(specLine(w)) + '</small></span></a>';
      }).join('') + '</div>' : '') +
      (pages ? '<div class="dw-sec"><h3>' + esc(L.pages) + '</h3></div><div class="dw-pages">' + pages + '</div>' : '') +
      (z.hasZine ? '<div class="dw-text" id="dw-text" hidden></div>' : '');
    H.optionalPhotos(drawer);
    showDrawer(keep);
    drawer.scrollTop = sameTop;
    H.lazy(drawer);
    zineText(z);
  }
  // El texto completo del zine, plegado: sale de su .typ, igual que las páginas.
  function zineText(z) {
    var box = doc.getElementById('dw-text'), lang = H.lang;
    if (!box) return;
    H.text(z).then(function (text) {
      if (drawerId !== z.id || H.lang !== lang || !doc.contains(box) || !text || !text.pages || !text.pages.length) return;
      var L = u();
      var pages = text.pages.map(function (p) {
        return '<div class="dw-text-page">' + (p.title ? '<h4>' + esc(p.title) + '</h4>' : '') + H.textHtml(p.content) + '</div>';
      }).join('');
      var back = text.back && text.back.content && text.back.content.length ? '<div class="dw-text-page">' + H.textHtml(text.back.content) + '</div>' : '';
      box.innerHTML = '<details' + (H.stored('zineTextOpen') === 'true' ? ' open' : '') + '><summary><span>' + esc(L.zineText) + '</span><small>' +
        esc(text.pages.length + ' ' + L.pagesWord + ' · ' + f.int(H.textWords(text)) + ' ' + L.wordsWord) + '</small></summary>' + pages + back + '</details>';
      box.hidden = false;
      box.firstChild.addEventListener('toggle', function (e) { H.store('zineTextOpen', String(e.target.open)); });
    });
  }
  function closeDrawer() {
    if (!drawerId) return;
    drawerId = null;
    drawer.hidden = true; scrim.hidden = true; drawer.innerHTML = '';
    doc.documentElement.classList.remove('dw-open');
    setBackground(false);
    if (opener && doc.contains(opener)) { try { opener.focus(); } catch (e) { /* nada */ } }
    opener = null;
  }

  // ------------------------------------------------------------- Navegación
  // La dirección manda: cada vista tiene su página y la ficha es watch.html?id=…
  // Si el navegador no deja cambiar la dirección (p. ej. al abrir los archivos sin servidor),
  // se navega con la almohadilla: #cronologia, #ficha-<id>…
  var pushOK = Boolean(window.history && history.pushState);
  var depth = 0;          // pasos dados dentro de la web: permiten cerrar la ficha volviendo atrás
  var fichaStep = null;   // paso en el que se abrió la ficha desde una vista
  function urlFor(r) {
    if (r.ficha) return FICHA_PAGE + '?id=' + encodeURIComponent(r.ficha);
    if (r.view === 'comparar' && compare.length) return PAGE.comparar + '?ids=' + compare.map(encodeURIComponent).join(',');
    return PAGE[r.view] || PAGE.catalogo;
  }
  function readRoute() {
    var hash = '';
    try { hash = decodeURIComponent(location.hash.replace(/^#/, '')); } catch (e) { /* almohadilla ilegible */ }
    if (hash.indexOf('ficha-') === 0) return { ficha: hash.slice(6) };
    if (PAGE[hash]) return { view: hash };
    var file = (/([^\/]*)$/.exec(location.pathname) || [])[1] || 'index.html';
    var q = new URLSearchParams(location.search);
    if (file === FICHA_PAGE && q.get('id')) return { ficha: q.get('id') };
    var v = FILE_VIEW[file] || 'catalogo';
    return { view: v, ids: v === 'comparar' ? q.get('ids') : null, chart: v === 'graficas' ? hash : '' };
  }
  function go(r, replace) {
    if (pushOK) {
      try {
        if (replace) history.replaceState({ n: depth }, '', urlFor(r));
        else { history.pushState({ n: depth + 1 }, '', urlFor(r)); depth++; }
      } catch (e) { pushOK = false; }
    }
    if (!pushOK) {
      var h = '#' + (r.ficha ? 'ficha-' + r.ficha : r.view);
      if (location.hash === h) route();
      else if (replace) location.replace(h);
      else location.hash = h;
      return;
    }
    route();
  }
  function openFicha(id) {
    var fromFicha = Boolean(drawerId);
    if (!fromFicha) fichaStep = depth + 1;
    go({ ficha: id }, fromFicha);   // de ficha a ficha se sustituye el paso: «atrás» siempre cierra
  }
  function closeFicha() {
    if (!drawerId) return;
    if (pushOK && fichaStep !== null && fichaStep === depth && depth > 0) history.back();
    else go({ view: S.view }, true);
  }
  // En el comparador la dirección lleva los relojes elegidos, para poder compartirla.
  function syncCompareUrl() {
    if (!pushOK || S.view !== 'comparar' || drawerId) return;
    try { history.replaceState({ n: depth }, '', urlFor({ view: 'comparar' })); } catch (e) { pushOK = false; }
  }
  function setTitle() {
    var z = drawerId && H.byId[drawerId];
    doc.title = z ? z.title + ' · ' + SITE : (S.view === 'catalogo' ? SITE : u().tabs[S.view] + ' · ' + SITE);
  }

  var VIEWS = { catalogo: viewCatalog, cronologia: viewTimeline, graficas: viewCharts, comparar: viewCompare };
  var lastChart = '';   // gráfica pedida en la dirección (stats.html#…), para no volver a saltar a ella
  function render(keep) {
    var y = window.scrollY;
    H.tip.hide(); HC.reset();
    doc.body.setAttribute('data-view', S.view);
    syncBar();
    VIEWS[S.view]();
    H.lazy(view);
    rendered = S.view;
    measure();
    window.scrollTo(0, keep ? y : 0);
  }
  function route() {
    var r = readRoute();
    H.reader.close();
    if (r.ficha) {
      if (!rendered) render(false);
      if (r.ficha !== drawerId) openDrawer(r.ficha);
      setTitle();
      return;
    }
    closeDrawer();
    fichaStep = null;
    if (r.view === 'comparar' && r.ids) {
      var ids = r.ids.split(',').filter(function (id, i, all) { return H.byId[id] && all.indexOf(id) === i; }).slice(0, MAX_COMPARE);
      if (ids.join(',') !== compare.join(',')) { compare = ids; persist(); rendered = null; }
    }
    var chart = r.chart || '';
    if (r.view !== rendered || (chart && chart !== lastChart)) {
      var target = chart ? chartTarget(chart) : null;
      S.view = r.view; S.panel = false;
      render(false);
      var el = target && doc.getElementById('g-' + target);
      if (el) el.scrollIntoView();
      if (r.view === 'comparar') syncCompareUrl();
    }
    lastChart = chart;
    setTitle();
  }

  doc.addEventListener('click', function (e) {
    var plain = e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
    var a = e.target.closest('a[data-ficha], a[data-view]');
    if (a && plain) {
      e.preventDefault();
      H.tip.hide();
      if (a.hasAttribute('data-ficha')) openFicha(a.getAttribute('data-ficha'));
      else go({ view: a.getAttribute('data-view') }, false);
      return;
    }
    var t = e.target.closest('[data-act]');
    if (!t) return;
    var act = t.getAttribute('data-act'), id = t.getAttribute('data-id');
    if (act === 'lane') {
      var lane = t.getAttribute('data-lane'), i = F.lanes.indexOf(lane);
      if (i === -1) F.lanes.push(lane); else F.lanes.splice(i, 1);
      render(true);
    }
    else if (act === 'unfilter') { F[t.getAttribute('data-dim')] = null; render(true); }
    else if (act === 'clear') { clearFilters(); render(true); }
    else if (act === 'mode') { S.mode = t.getAttribute('data-m'); render(true); }
    else if (act === 'col') {
      var c = t.getAttribute('data-c');
      if (S.col === c) S.dir = -S.dir; else { S.col = c; S.dir = c === 'title' || c === 'caliber' || c === 'maker' ? 1 : -1; }
      render(true);
    }
    else if (act === 'cmp') {
      e.preventDefault();
      toggleCompare(id);
      if (drawerId) openDrawer(drawerId);
      render(true);
      syncCompareUrl();
    }
    else if (act === 'cmp-clear') { compare = []; persist(); render(true); syncCompareUrl(); }
    else if (act === 'idea') {
      compare = t.getAttribute('data-ids').split(',').filter(function (x) { return H.byId[x]; }).slice(0, MAX_COMPARE);
      persist(); render(true); syncCompareUrl();
    }
    else if (act === 'zoom') {
      S.zoom = Math.max(0, Math.min(ZOOMS.length - 1, S.zoom + Number(t.getAttribute('data-d'))));
      render(true);
    }
    else if (act === 'cum') { S.cumulative = t.getAttribute('data-v') === '1'; render(true); }
    else if (act === 'ov') { S.overlay = t.getAttribute('data-v') === '1'; render(true); }
    else if (act === 'real') {
      S.real = t.getAttribute('data-v') === '1';
      if (S.real && !pxmm) S.calibrating = true;
      render(true);
    }
    else if (act === 'cal') { S.calibrating = true; render(true); }
    else if (act === 'cal-save') {
      pxmm = Number(doc.getElementById('cal-k').value);
      H.store('hdr-pxmm', String(pxmm));
      S.calibrating = false; S.real = true; render(true);
    }
    else if (act === 'cal-cancel') { S.calibrating = false; if (!pxmm) S.real = false; render(true); }
    else if (act === 'read') { H.reader.open(H.byId[id], Number(t.getAttribute('data-n')) || 1, { withText: true, actions: H.pdfLink(H.byId[id], 'rd-action', esc(u().pdf)) }); }
    else if (act === 'filter') {
      // Desde la ficha: ver todos los relojes con ese fabricante o ese tipo de movimiento.
      clearFilters();
      F[t.getAttribute('data-dim')] = t.getAttribute('data-key');
      rendered = null;
      go({ view: S.view === 'comparar' ? 'catalogo' : S.view }, false);
    }
    else if (act === 'close') { closeFicha(); }
    else if (act === 'lang') {
      H.setLang(t.getAttribute('data-lang'));
      paintChrome(); buildBar(); render(true);
      if (drawerId) { var open = drawerId; drawerId = null; openDrawer(open); }
      setTitle();
    }
  });
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawerId && !doc.documentElement.classList.contains('rd-open')) closeFicha();
  });
  window.addEventListener('resize', measure);

  H.initLang();
  buildChrome();
  paintChrome();
  H.load().then(function () {
    var ds = H.all.map(function (z) { return H.val(z, 'case_diameter'); }).filter(Boolean);
    var span = H.yearSpan(H.all);
    var maxWater = Math.max.apply(null, H.all.map(function (z) { return H.isNum(z.water_resist) ? z.water_resist : 0; }));
    bounds = {
      y0: span.min, y1: span.max, d0: Math.floor(Math.min.apply(null, ds)), d1: Math.ceil(Math.max.apply(null, ds)),
      waters: WATER_STEPS.filter(function (w) { return w <= maxWater; })
    };
    compare = (H.stored('hdr-comparar') || '').split(',').filter(function (id) { return H.byId[id]; }).slice(0, MAX_COMPARE);
    var k = Number(H.stored('hdr-pxmm'));
    pxmm = k >= 2.4 && k <= 9 ? k : null;
    S.zoom = window.innerWidth <= 900 ? 1 : 0;
    buildBar();
    window.addEventListener('popstate', function () { depth = (history.state && history.state.n) || 0; route(); });
    window.addEventListener('hashchange', route);
    route();
  }).catch(function (err) {
    view.innerHTML = '<p class="empty">' + esc(u().error) + '</p>';
    if (window.console) console.error(err);
  });
})();
