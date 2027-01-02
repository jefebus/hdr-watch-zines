// Núcleo común de las tres propuestas: carga de datos, vocabulario en tres idiomas,
// formatos, rutas de imágenes, texto de los zines, lector de páginas y esquema a escala.
// Todo lo que se enseña sale de zines_data.json y de los .typ: aquí no hay datos escritos a mano.
(function (global) {
  'use strict';

  var A = global.HDR_ASSETS;
  var HDR = global.HDR = {};

  // ---------------------------------------------------------------------------
  // Vocabulario (el mismo que ya usan index, timeline y watch)
  // ---------------------------------------------------------------------------
  var VOCAB = {
    es: {
      locale: 'es-ES',
      lanes: { rswc: 'RSWC', sys: 'Sol y Sombra', roquina: 'Roquina', otros: 'Otros' },
      lanesLong: { rswc: 'RSWC', sys: 'Sol y Sombra', roquina: 'Roquina', otros: 'Otros proyectos' },
      status: {
        active: 'Activo para apuntarse', payment: 'Pago y negociación', prototyping: 'Fase de prototipo',
        production: 'Fase de producción', in_delivery: 'Envío en curso', delivered: 'Entregado'
      },
      statusShort: {
        active: 'Activo', payment: 'En pago', prototyping: 'Prototipo',
        production: 'En producción', in_delivery: 'En reparto', delivered: 'Entregado'
      },
      movement: { automatic: 'Automático', manual: 'Manual', solar: 'Solar', digital: 'Digital', anadigi: 'Ana-digi', quartz: 'Cuarzo' },
      complications: {
        date: 'Fecha', day: 'Día', small_seconds: 'Pequeño segundero', chronograph: 'Cronógrafo',
        gmt: 'GMT', power_reserve: 'Reserva de marcha', full_calendar: 'Calendario completo',
        world_time: 'Hora mundial', dual_time: 'Hora dual', split_time: 'Tiempo parcial',
        countdown_timer: 'Temporizador de cuenta atrás', alarm: 'Alarma', hourly_signal: 'Señal horaria',
        thermometer: 'Termómetro', '24_hour_indicator': 'Indicador de 24 horas'
      },
      digitalGroup: 'Digital',
      chrono: { monocompax: 'Monocompax', bicompax: 'Bicompax', tricompax: 'Tricompax' },
      months: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
      monthsShort: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
      spec: {
        released: 'Presentado', price: 'Precio de salida', diameter: 'Diámetro', height: 'Grosor',
        l2l: 'Lug to lug', strap: 'Ancho de correa', water: 'Hermeticidad', movementType: 'Tipo de movimiento',
        caliber: 'Calibre', maker: 'Fabricante', liftAngle: 'Ángulo de levante', complications: 'Complicaciones',
        chronoLayout: 'Disposición del cronógrafo', category: 'Categoría', units: 'Unidades producidas',
        status: 'Estado', collection: 'Colección'
      },
      groups: { caja: 'Caja', movimiento: 'Movimiento', proyecto: 'Proyecto' },
      noPrice: 'No disponible', singleVariant: 'Edición única', noData: 'Sin dato',
      page: 'Página', of: 'de', close: 'Cerrar', prev: 'Anterior', next: 'Siguiente',
      units: 'uds.', total: 'Total'
    },
    de: {
      locale: 'de-DE',
      lanes: { rswc: 'RSWC', sys: 'Sol y Sombra', roquina: 'Roquina', otros: 'Andere' },
      lanesLong: { rswc: 'RSWC', sys: 'Sol y Sombra', roquina: 'Roquina', otros: 'Andere Projekte' },
      status: {
        active: 'Anmeldung offen', payment: 'Zahlung & Verhandlung', prototyping: 'Prototyp-Phase',
        production: 'Produktionsphase', in_delivery: 'Versand läuft', delivered: 'Ausgeliefert'
      },
      statusShort: {
        active: 'Aktiv', payment: 'Zahlung', prototyping: 'Prototyp',
        production: 'In Produktion', in_delivery: 'Im Versand', delivered: 'Geliefert'
      },
      movement: { automatic: 'Automatik', manual: 'Handaufzug', solar: 'Solar', digital: 'Digital', anadigi: 'Ana-Digi', quartz: 'Quarz' },
      complications: {
        date: 'Datum', day: 'Wochentag', small_seconds: 'Kleine Sekunde', chronograph: 'Chronograph',
        gmt: 'GMT', power_reserve: 'Gangreserve', full_calendar: 'Vollkalender',
        world_time: 'Weltzeit', dual_time: 'Zweite Zeitzone', split_time: 'Zwischenzeit',
        countdown_timer: 'Countdown-Timer', alarm: 'Alarm', hourly_signal: 'Stundensignal',
        thermometer: 'Thermometer', '24_hour_indicator': '24-Stunden-Anzeige'
      },
      digitalGroup: 'Digital',
      chrono: { monocompax: 'Monocompax', bicompax: 'Bicompax', tricompax: 'Tricompax' },
      months: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
      monthsShort: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
      spec: {
        released: 'Vorgestellt', price: 'Startpreis', diameter: 'Durchmesser', height: 'Höhe',
        l2l: 'Bandanstoß-Länge', strap: 'Bandbreite', water: 'Wasserdichtigkeit', movementType: 'Werktyp',
        caliber: 'Kaliber', maker: 'Hersteller', liftAngle: 'Hebewinkel', complications: 'Komplikationen',
        chronoLayout: 'Chronographen-Anordnung', category: 'Kategorie', units: 'Produzierte Stück',
        status: 'Status', collection: 'Kollektion'
      },
      groups: { caja: 'Gehäuse', movimiento: 'Werk', proyecto: 'Projekt' },
      noPrice: 'Nicht verfügbar', singleVariant: 'Einzelausgabe', noData: 'Keine Angabe',
      page: 'Seite', of: 'von', close: 'Schließen', prev: 'Zurück', next: 'Weiter',
      units: 'Stk.', total: 'Gesamt'
    },
    en: {
      locale: 'en-GB',
      lanes: { rswc: 'RSWC', sys: 'Sol y Sombra', roquina: 'Roquina', otros: 'Others' },
      lanesLong: { rswc: 'RSWC', sys: 'Sol y Sombra', roquina: 'Roquina', otros: 'Other projects' },
      status: {
        active: 'Open for sign-up', payment: 'Payment & negotiation', prototyping: 'Prototyping',
        production: 'Production phase', in_delivery: 'Shipping', delivered: 'Delivered'
      },
      statusShort: {
        active: 'Active', payment: 'Payment', prototyping: 'Prototype',
        production: 'In production', in_delivery: 'Shipping', delivered: 'Delivered'
      },
      movement: { automatic: 'Automatic', manual: 'Manual', solar: 'Solar', digital: 'Digital', anadigi: 'Ana-digi', quartz: 'Quartz' },
      complications: {
        date: 'Date', day: 'Day', small_seconds: 'Small seconds', chronograph: 'Chronograph',
        gmt: 'GMT', power_reserve: 'Power reserve', full_calendar: 'Full calendar',
        world_time: 'World time', dual_time: 'Dual time', split_time: 'Split time',
        countdown_timer: 'Countdown timer', alarm: 'Alarm', hourly_signal: 'Hourly signal',
        thermometer: 'Thermometer', '24_hour_indicator': '24-hour indicator'
      },
      digitalGroup: 'Digital',
      chrono: { monocompax: 'Monocompax', bicompax: 'Bicompax', tricompax: 'Tricompax' },
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      spec: {
        released: 'Released', price: 'Launch price', diameter: 'Diameter', height: 'Thickness',
        l2l: 'Lug to lug', strap: 'Lug width', water: 'Water resistance', movementType: 'Movement type',
        caliber: 'Caliber', maker: 'Maker', liftAngle: 'Lift angle', complications: 'Complications',
        chronoLayout: 'Chronograph layout', category: 'Category', units: 'Units produced',
        status: 'Status', collection: 'Collection'
      },
      groups: { caja: 'Case', movimiento: 'Movement', proyecto: 'Project' },
      noPrice: 'Not available', singleVariant: 'Single edition', noData: 'No data',
      page: 'Page', of: 'of', close: 'Close', prev: 'Previous', next: 'Next',
      units: 'units', total: 'Total'
    }
  };

  HDR.VOCAB = VOCAB;
  HDR.LANES = ['rswc', 'sys', 'roquina', 'otros'];
  // En las gráficas solo hay tres colecciones, como en la web actual: el resto cuenta como Otros.
  HDR.GROUPS = ['rswc', 'sys', 'otros'];

  function stored(key) {
    try { return global.localStorage.getItem(key); } catch (e) { return null; }
  }
  function store(key, value) {
    try { global.localStorage.setItem(key, value); } catch (e) { /* sin almacenamiento */ }
  }
  HDR.stored = stored;
  HDR.store = store;

  HDR.lang = 'es';
  HDR.initLang = function (allowed) {
    var saved = stored('preferredLanguage');
    HDR.lang = saved && (allowed || ['es', 'de', 'en']).indexOf(saved) !== -1 ? saved : 'es';
    return HDR.lang;
  };
  HDR.setLang = function (lang) {
    HDR.lang = VOCAB[lang] ? lang : 'es';
    store('preferredLanguage', HDR.lang);
    global.document.documentElement.lang = HDR.lang;
  };
  HDR.v = function () { return VOCAB[HDR.lang]; };

  // ---------------------------------------------------------------------------
  // Utilidades
  // ---------------------------------------------------------------------------
  HDR.esc = function (value) {
    return String(value === null || value === undefined ? '' : value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var esc = HDR.esc;

  HDR.norm = function (value) {
    return String(value === null || value === undefined ? '' : value)
      .toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  };

  function isNum(v) { return typeof v === 'number' && isFinite(v); }
  HDR.isNum = isNum;
  // Medida válida: número mayor que cero (en los datos, 0 y null significan "sin dato").
  HDR.val = function (z, field) { return isNum(z[field]) && z[field] > 0 ? z[field] : null; };

  HDR.sum = function (list) { return list.reduce(function (a, b) { return a + b; }, 0); };
  HDR.median = function (list) {
    if (!list.length) return null;
    var s = list.slice().sort(function (a, b) { return a - b; });
    var mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  };

  function fmtNumber(v, digits) {
    var opts = { maximumFractionDigits: digits === undefined ? 1 : digits, useGrouping: 'always' };
    try { return new Intl.NumberFormat(HDR.v().locale, opts).format(v); } catch (e) {
      return new Intl.NumberFormat(HDR.v().locale, { maximumFractionDigits: opts.maximumFractionDigits }).format(v);
    }
  }
  HDR.fmt = {
    num: fmtNumber,
    int: function (v) { return fmtNumber(Math.round(v), 0); },
    mm: function (v) { return fmtNumber(v, 1) + '\u00a0mm'; },
    m: function (v) { return fmtNumber(v, 0) + '\u00a0m'; },
    eur: function (v) { return fmtNumber(v, 0) + '\u00a0€'; },
    deg: function (v) { return fmtNumber(v, 1) + '°'; },
    // 1.788.222 € -> 1,79 M€
    eurShort: function (v) {
      if (v >= 1e6) return fmtNumber(v / 1e6, 2) + '\u00a0M€';
      if (v >= 1e4) return fmtNumber(v / 1e3, 0) + '\u00a0k€';
      return fmtNumber(v, 0) + '\u00a0€';
    }
  };

  // ---------------------------------------------------------------------------
  // Datos
  // ---------------------------------------------------------------------------
  function normalize(z) {
    z.lane = z.lane_id || 'otros';
    z.group = z.lane === 'rswc' || z.lane === 'sys' ? z.lane : 'otros';
    z.hasZine = z.has_zine !== false;
    z.unitsList = Array.isArray(z.units) ? z.units.filter(isNum) : [];
    z.unitsTotal = HDR.sum(z.unitsList);
    z.caliber = Array.isArray(z.movement_id) ? z.movement_id.join(' / ') : (z.movement_id || '');
    z.when = z.year + ((z.month || 1) - 1) / 12;
    z.ym = z.year + '-' + String(z.month || 1).padStart(2, '0');
    z.volume = isNum(z.price) && z.unitsTotal ? z.price * z.unitsTotal : null;
    z.hay = HDR.norm([z.title, z.brand, z.model, z.id, z.caliber, z.movement_company,
      (z.models || []).join(' '), z.description_es, z.description_de, z.description_en].join(' '));
    return z;
  }

  HDR.all = [];
  HDR.zines = [];
  HDR.byId = {};

  HDR.load = function () {
    return fetch(A.data, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) throw new Error('No se han podido cargar los datos (' + r.status + ')');
      return r.json();
    }).then(function (data) {
      HDR.all = data.filter(function (z) { return z && z.id; }).map(normalize);
      HDR.zines = HDR.all.filter(function (z) { return z.hasZine; });
      HDR.all.forEach(function (z) { HDR.byId[z.id] = z; });
      return HDR;
    });
  };

  HDR.byTitle = function (a, b) { return a.title.localeCompare(b.title, 'es'); };
  HDR.byDateDesc = function (a, b) { return (b.when - a.when) || HDR.byTitle(a, b); };
  HDR.byDateAsc = function (a, b) { return (a.when - b.when) || HDR.byTitle(a, b); };

  // ---------------------------------------------------------------------------
  // Textos derivados de un proyecto
  // ---------------------------------------------------------------------------
  HDR.desc = function (z) { return z['description_' + HDR.lang] || z.description_es || ''; };
  // El emoji de cada reloj, sin caracteres estropeados (U+FFFD).
  HDR.emoji = function (z) { return String(z.emoji || '').replace(/\uFFFD/g, ''); };
  HDR.laneName = function (lane, long) { var v = HDR.v(); return (long ? v.lanesLong : v.lanes)[lane] || lane; };
  HDR.statusName = function (status, short) {
    var v = HDR.v();
    return (short ? v.statusShort : v.status)[status] || status;
  };
  HDR.movementName = function (z) { return HDR.v().movement[z.movement_type] || z.movement_type || ''; };
  HDR.released = function (z) {
    if (!isNum(z.year)) return '';
    return isNum(z.month) ? HDR.v().months[z.month - 1] + ' ' + z.year : String(z.year);
  };
  HDR.complications = function (z) {
    var v = HDR.v();
    if (!Array.isArray(z.complications)) return [];
    return z.complications.filter(function (c, i, all) { return all.indexOf(c) === i; })
      .map(function (c) { return v.complications[c] || c; });
  };
  // Complicaciones tal como las cuenta la página de estadísticas actual:
  // las funciones de los módulos digitales y ana-digi se agrupan en "Digital".
  HDR.isDigital = function (z) {
    return z.movement_type === 'digital' || z.movement_type === 'anadigi' ||
      z.category === 'digital' || z.category === 'anadigi';
  };
  HDR.statComplications = function (z) {
    return HDR.isDigital(z) ? [HDR.v().digitalGroup] : HDR.complications(z);
  };

  // Calibre nominal para agrupar ángulos de levante (misma regla que stats.html).
  HDR.liftCalibre = function (movementId) {
    var raw = Array.isArray(movementId) ? movementId.join(' / ') : String(movementId || '');
    var n = raw.replace(/ /g, '').toUpperCase();
    if (n === '2409/2415' || n === '2415') return '2409 / 2415';
    if (['TY3620-2', 'ST3600', 'ST3620', 'ST3621'].indexOf(n) !== -1) return 'ST36 (familia)';
    if (['ST17', 'ST1700', 'ST1701'].indexOf(n) !== -1) return 'ST17 / ST1701 (familia)';
    if (['ST19', 'ST-19', 'ST1901', 'ST-1901'].indexOf(n) !== -1) return 'ST19 / ST1901';
    if (n === '46943') return '46943 (?)';
    return raw;
  };

  // Ficha técnica agrupada. Solo aparecen los datos que existen.
  HDR.specs = function (z) {
    var v = HDR.v(), f = HDR.fmt, s = v.spec, out = [];
    function add(group, key, value) {
      if (value === null || value === undefined || value === '') return;
      out.push({ group: group, key: key, label: s[key], value: String(value) });
    }
    var comps = HDR.complications(z);
    add('caja', 'diameter', HDR.val(z, 'case_diameter') ? f.mm(z.case_diameter) : null);
    add('caja', 'height', HDR.val(z, 'case_height') ? f.mm(z.case_height) : null);
    add('caja', 'l2l', HDR.val(z, 'lug_to_lug') ? f.mm(z.lug_to_lug) : null);
    add('caja', 'strap', HDR.val(z, 'strap_width') ? f.mm(z.strap_width) : null);
    add('caja', 'water', isNum(z.water_resist) ? f.m(z.water_resist) : null);
    add('movimiento', 'movementType', HDR.movementName(z));
    add('movimiento', 'caliber', z.caliber);
    add('movimiento', 'maker', z.movement_company);
    add('movimiento', 'liftAngle', HDR.val(z, 'lift_angle') ? f.deg(z.lift_angle) : null);
    add('movimiento', 'complications', comps.length ? comps.join(' · ') : null);
    add('movimiento', 'chronoLayout', z.chronograph_layout ? (v.chrono[z.chronograph_layout] || z.chronograph_layout) : null);
    add('proyecto', 'released', HDR.released(z));
    add('proyecto', 'price', isNum(z.price) ? f.eur(z.price) : v.noPrice);
    add('proyecto', 'units', z.unitsTotal > 0 ? f.int(z.unitsTotal) : null);
    add('proyecto', 'category', z.category);
    return out;
  };

  // Variantes con nombre y sus unidades (como en watch.html: solo si hay dos o más).
  HDR.variants = function (z) {
    var models = z.models || [], units = z.units || [];
    if (models.filter(function (m) { return m && m.trim(); }).length < 2) return [];
    return models.map(function (name, i) {
      return { name: name || HDR.v().singleVariant, units: isNum(units[i]) ? units[i] : null };
    });
  };

  // ---------------------------------------------------------------------------
  // Imágenes y PDF
  // ---------------------------------------------------------------------------
  HDR.hasZineFor = function (z, lang) {
    if (!z.hasZine) return false;
    lang = lang || HDR.lang;
    return lang === 'es' || Boolean(z.pdf_langs && z.pdf_langs.indexOf(lang) !== -1);
  };
  // Idioma en el que se enseñan las páginas: el activo si existe el zine, si no el español.
  HDR.zineLang = function (z) { return HDR.hasZineFor(z, HDR.lang) ? HDR.lang : 'es'; };

  HDR.url = {
    front: function (z) { return z.hasZine ? A.front(z) : null; },
    back: function (z) { return z.hasZine ? A.back(z) : null; },
    cover: function (z) { return z.hasZine ? A.cover(z, HDR.zineLang(z)) : null; },
    // Si el zine no existe en el idioma activo, se ofrece el PDF en español.
    pdf: function (z) { return z.hasZine ? A.pdf(z, HDR.zineLang(z)) : null; },
    folding: A.folding
  };

  // Enlace de descarga: en el repositorio descarga el PDF; empaquetado abre el de la web publicada.
  HDR.pdfLink = function (z, cls, label) {
    var p = HDR.url.pdf(z);
    if (!p) return '';
    var attrs = p.external ? ' target="_blank" rel="noopener"' : ' download';
    return '<a class="' + cls + '" href="' + esc(p.href) + '"' + attrs + '>' + label + '</a>';
  };

  // Una página del zine como fondo de un bloque 9:16. La imagen se pide cuando se acerca a la pantalla.
  HDR.pageDiv = function (z, n, cls) {
    var p = A.page(z, n, HDR.zineLang(z));
    var style = p.sprite === undefined
      ? 'background-size:cover;background-position:center'
      : 'background-size:800% 100%;background-position:' + (p.sprite / 7 * 100).toFixed(4) + '% 0';
    return '<div class="zp ' + (cls || '') + '" role="img" aria-label="' + esc(z.title + ' · ' + HDR.v().page.toLowerCase() + ' ' + n) +
      '" data-bg="' + esc(p.url) + '" style="' + style + '"></div>';
  };

  var bgObserver = null;
  function loadBg(el) {
    var url = el.getAttribute('data-bg');
    if (!url) return;
    el.style.backgroundImage = 'url("' + url + '")';
    el.removeAttribute('data-bg');
  }
  // Foto opcional (la trasera): si no existe, o si es solo un marcador vacío de 1 × 1 px,
  // se retira su figura para no dejar un hueco roto ni un bloque de color liso.
  HDR.optionalPhotos = function (root) {
    root.querySelectorAll('figure[data-optional] img').forEach(function (img) {
      function drop() { var f = img.closest('figure'); if (f) f.remove(); }
      function check() { if (img.naturalWidth < 8 || img.naturalHeight < 8) drop(); }
      img.addEventListener('error', drop);
      if (img.complete && img.naturalWidth) check(); else img.addEventListener('load', check);
    });
  };

  HDR.lazy = function (root) {
    var nodes = (root || global.document).querySelectorAll('[data-bg]');
    if (!('IntersectionObserver' in global)) { nodes.forEach(loadBg); return; }
    if (!bgObserver) {
      bgObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) { loadBg(entry.target); bgObserver.unobserve(entry.target); }
        });
      }, { rootMargin: '300px' });
    }
    nodes.forEach(function (n) { bgObserver.observe(n); });
  };

  // ---------------------------------------------------------------------------
  // Texto de los zines (leído de los .typ con el lector de watch.html)
  // ---------------------------------------------------------------------------
  var textCache = {};
  var textBundle = null;
  function loadTyp(z, lang) {
    if (A.texts) {
      if (!textBundle) {
        textBundle = fetch(A.texts).then(function (r) { return r.ok ? r.json() : {}; }).catch(function () { return {}; });
      }
      return textBundle.then(function (all) {
        // El paquete guarda un registro por zine: {id, es, de}.
        if (Array.isArray(all)) {
          var map = {};
          all.forEach(function (rec) { map[rec.id] = rec; });
          textBundle = Promise.resolve(map);
          all = map;
        }
        return (all[z.id] || {})[lang] || null;
      });
    }
    return fetch(A.typ(z, lang), { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.text() : null; })
      .catch(function () { return null; });
  }
  HDR.text = function (z) {
    if (!z.hasZine) return Promise.resolve(null);
    var lang = HDR.zineLang(z);
    var key = z.id + '.' + lang;
    if (!textCache[key]) {
      textCache[key] = loadTyp(z, lang).then(function (src) {
        return src ? global.HDR_TYP.parseZineTyp(src.replace(/\r\n/g, '\n')) : null;
      });
    }
    return textCache[key];
  };
  HDR.textHtml = function (content) {
    return (content || []).map(function (entry) {
      if (entry.type === 'list') {
        return '<ul>' + entry.items.map(function (i) { return '<li>' + esc(i) + '</li>'; }).join('') + '</ul>';
      }
      return '<p>' + esc(entry.text) + '</p>';
    }).join('');
  };
  HDR.textWords = function (text) {
    var blocks = [];
    text.pages.forEach(function (p) { blocks = blocks.concat(p.content || []); });
    blocks = blocks.concat((text.back && text.back.content) || []);
    return blocks.reduce(function (total, b) {
      var words = b.type === 'list' ? b.items.join(' ') : b.text;
      return total + words.trim().split(/\s+/).filter(Boolean).length;
    }, 0);
  };

  // ---------------------------------------------------------------------------
  // Agregados para las gráficas
  // ---------------------------------------------------------------------------
  function emptyBy() { return { rswc: 0, sys: 0, otros: 0 }; }

  // Proyectos, unidades y volumen (unidades × precio de salida) por año y colección.
  HDR.yearly = function (list) {
    var years = list.map(function (z) { return z.year; }).filter(isNum);
    if (!years.length) return [];
    var min = Math.min.apply(null, years), max = Math.max.apply(null, years), rows = [];
    for (var y = min; y <= max; y++) rows.push({ year: y, n: emptyBy(), units: emptyBy(), volume: emptyBy(), items: [] });
    list.forEach(function (z) {
      if (!isNum(z.year)) return;
      var row = rows[z.year - min];
      row.n[z.group] += 1;
      row.units[z.group] += z.unitsTotal;
      if (z.volume) row.volume[z.group] += z.volume;
      row.items.push(z);
    });
    return rows;
  };

  // Recuento por categoría, repartido por colección. keysOf puede devolver una clave o varias.
  HDR.countBy = function (list, keysOf) {
    var map = {}, order = [];
    list.forEach(function (z) {
      var keys = keysOf(z);
      if (keys === null || keys === undefined || keys === '') return;
      (Array.isArray(keys) ? keys : [keys]).forEach(function (key) {
        if (!map[key]) { map[key] = { key: key, total: 0, by: emptyBy(), items: [] }; order.push(key); }
        map[key].total += 1;
        map[key].by[z.group] += 1;
        map[key].items.push(z);
      });
    });
    return order.map(function (k) { return map[k]; })
      .sort(function (a, b) { return (b.total - a.total) || String(a.key).localeCompare(String(b.key), 'es'); });
  };

  // Ángulos de levante agrupados por calibre nominal.
  HDR.liftTable = function (list) {
    var map = {}, rows = [];
    list.forEach(function (z) {
      if (!HDR.val(z, 'lift_angle')) return;
      var key = (z.movement_company || '') + '|' + HDR.liftCalibre(z.movement_id) + '|' + z.lift_angle;
      if (!map[key]) {
        map[key] = { maker: z.movement_company || '', calibre: HDR.liftCalibre(z.movement_id), angle: z.lift_angle, items: [] };
        rows.push(map[key]);
      }
      map[key].items.push(z);
    });
    return rows.sort(function (a, b) {
      return a.maker.localeCompare(b.maker, 'es') || a.calibre.localeCompare(b.calibre, 'es') || (a.angle - b.angle);
    });
  };

  // Posición de un valor dentro de la lista: cuántos quedan por debajo (0–1).
  HDR.rank = function (values, value) {
    if (!values.length) return null;
    var below = values.filter(function (v) { return v < value; }).length;
    var same = values.filter(function (v) { return v === value; }).length;
    return (below + same / 2) / values.length;
  };

  HDR.totals = function (list) {
    var years = list.map(function (z) { return z.year; }).filter(isNum);
    return {
      projects: list.length,
      zines: list.filter(function (z) { return z.hasZine; }).length,
      units: HDR.sum(list.map(function (z) { return z.unitsTotal; })),
      volume: HDR.sum(list.map(function (z) { return z.volume || 0; })),
      yearMin: years.length ? Math.min.apply(null, years) : null,
      yearMax: years.length ? Math.max.apply(null, years) : null
    };
  };

  // ---------------------------------------------------------------------------
  // Esquema a escala de la caja, dibujado solo con las medidas de la ficha.
  // La forma es genérica (círculo o cuadrado con asas): lo que está a escala son las cotas.
  // ---------------------------------------------------------------------------
  HDR.caseDrawing = function (z, options) {
    var o = Object.assign({ scale: 4, dims: true, side: true }, options || {});
    var D = HDR.val(z, 'case_diameter');
    if (!D) return null;
    var L = HDR.val(z, 'lug_to_lug'), H = HDR.val(z, 'case_height'), S = HDR.val(z, 'strap_width');
    var s = o.scale, f = HDR.fmt;
    var hasLugs = L && L > D;
    var extent = hasLugs ? L : D;                 // alto de la planta, en mm
    var strapW = S || D * 0.48;                   // solo para dibujar las asas si falta el dato
    var stub = 6;                                 // tramo de correa que asoma, en mm
    var padL = o.dims && hasLugs ? 40 : 10;
    var padT = stub * s + (o.dims && S ? 24 : 6);
    var padB = stub * s + (o.dims ? 34 : 6);
    var R = D / 2 * s;
    var cx = padL + R, cy = padT + extent * s / 2;
    var showSide = o.side && H;
    var sideGap = 34, sideX = cx + R + sideGap, sideW = D * s, sideH = H ? H * s : 0;
    var width = showSide ? sideX + sideW + (o.dims ? 46 : 10) : cx + R + 10;
    var height = padT + extent * s + padB;
    var parts = [];
    function line(x1, y1, x2, y2, cls) {
      parts.push('<line class="' + cls + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>');
    }
    function text(x, y, str, anchor, rotate) {
      var t = rotate ? ' transform="rotate(-90 ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')"' : '';
      parts.push('<text class="cd-text" x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" text-anchor="' + (anchor || 'middle') + '"' + t + '>' + esc(str) + '</text>');
    }
    // Cota con extremos de trazo corto, como en un plano.
    function dimH(x1, x2, y, label) {
      line(x1, y, x2, y, 'cd-dim');
      line(x1, y - 4, x1, y + 4, 'cd-dim'); line(x2, y - 4, x2, y + 4, 'cd-dim');
      text((x1 + x2) / 2, y + 14, label);
    }
    function dimV(x, y1, y2, label, side) {
      line(x, y1, x, y2, 'cd-dim');
      line(x - 4, y1, x + 4, y1, 'cd-dim'); line(x - 4, y2, x + 4, y2, 'cd-dim');
      text(x + (side === 'right' ? 15 : -7), (y1 + y2) / 2, label, 'middle', true);
    }

    // Correa: un tramo por encima y otro por debajo.
    var sw = strapW * s, top = cy - extent * s / 2, bottom = cy + extent * s / 2;
    if (S) {
      parts.push('<rect class="cd-strap" x="' + (cx - sw / 2).toFixed(1) + '" y="' + (top - stub * s).toFixed(1) + '" width="' + sw.toFixed(1) + '" height="' + (cy - top + stub * s).toFixed(1) + '"/>');
      parts.push('<rect class="cd-strap" x="' + (cx - sw / 2).toFixed(1) + '" y="' + cy.toFixed(1) + '" width="' + sw.toFixed(1) + '" height="' + (bottom - cy + stub * s).toFixed(1) + '"/>');
    }
    // Asas: solo si se conoce el lug to lug.
    if (hasLugs) {
      var lugW = Math.max(2.2, Math.min(3.4, D * 0.07)) * s;
      var hi = sw / 2, ho = hi + lugW;
      [-1, 1].forEach(function (v) {
        [-1, 1].forEach(function (h) {
          var tipY = cy + v * (L * s / 2);
          var baseY = cy + v * R * 0.55;
          var flare = Math.min(R * 0.96, ho + lugW * 0.9);
          parts.push('<polygon class="cd-lug" points="' +
            (cx + h * hi).toFixed(1) + ',' + tipY.toFixed(1) + ' ' +
            (cx + h * ho).toFixed(1) + ',' + tipY.toFixed(1) + ' ' +
            (cx + h * flare).toFixed(1) + ',' + baseY.toFixed(1) + ' ' +
            (cx + h * hi).toFixed(1) + ',' + baseY.toFixed(1) + '"/>');
        });
      });
    }
    // Caja.
    if (z.case_shape === 'square') {
      parts.push('<rect class="cd-case" x="' + (cx - R).toFixed(1) + '" y="' + (cy - R).toFixed(1) + '" width="' + (2 * R).toFixed(1) + '" height="' + (2 * R).toFixed(1) + '" rx="' + (R * 0.28).toFixed(1) + '"/>');
    } else {
      parts.push('<circle class="cd-case" cx="' + cx.toFixed(1) + '" cy="' + cy.toFixed(1) + '" r="' + R.toFixed(1) + '"/>');
    }
    // Ejes.
    line(cx - R - 6, cy, cx + R + 6, cy, 'cd-axis');
    line(cx, top - 4, cx, bottom + 4, 'cd-axis');

    if (o.dims) {
      dimH(cx - R, cx + R, bottom + stub * s + 8, 'Ø ' + f.num(D));
      if (hasLugs) dimV(padL - 22, top, bottom, f.num(L));
      if (S) dimH(cx - sw / 2, cx + sw / 2, top - stub * s - 18, f.num(S));
    }
    // Perfil.
    if (showSide) {
      var sy = cy - sideH / 2;
      parts.push('<rect class="cd-case" x="' + sideX.toFixed(1) + '" y="' + sy.toFixed(1) + '" width="' + sideW.toFixed(1) + '" height="' + sideH.toFixed(1) + '" rx="' + Math.min(sideH * 0.28, 10).toFixed(1) + '"/>');
      line(sideX - 6, cy, sideX + sideW + 6, cy, 'cd-axis');
      if (o.dims) dimV(sideX + sideW + 14, sy, sy + sideH, f.num(H), 'right');
    }
    return {
      width: Math.ceil(width), height: Math.ceil(height), hasLugs: Boolean(hasLugs), hasSide: Boolean(showSide),
      svg: '<svg class="cd" xmlns="http://www.w3.org/2000/svg" width="' + Math.ceil(width) + '" height="' + Math.ceil(height) +
        '" viewBox="0 0 ' + Math.ceil(width) + ' ' + Math.ceil(height) + '" role="img" aria-label="' +
        esc(z.title + ': Ø ' + f.num(D) + ' mm' + (L ? ', lug to lug ' + f.num(L) + ' mm' : '') + (H ? ', ' + HDR.v().spec.height.toLowerCase() + ' ' + f.num(H) + ' mm' : '')) +
        '">' + parts.join('') + '</svg>'
    };
  };

  // ---------------------------------------------------------------------------
  // Lector de páginas: las ocho páginas en una tira que se desliza, a pantalla completa.
  // ---------------------------------------------------------------------------
  var reader = null;
  HDR.reader = {
    open: function (z, startPage, options) {
      HDR.reader.close();
      var o = options || {};
      var v = HDR.v(), doc = global.document;
      var el = doc.createElement('div');
      el.className = 'rd' + (o.withText ? ' rd-with-text' : '');
      el.setAttribute('role', 'dialog');
      el.setAttribute('aria-modal', 'true');
      el.setAttribute('aria-label', z.title);
      var pages = '';
      for (var n = 1; n <= 8; n++) pages += '<div class="rd-page" data-n="' + n + '">' + HDR.pageDiv(z, n) + '</div>';
      el.innerHTML =
        '<div class="rd-bar">' +
          '<div class="rd-title">' + esc(z.title) + '</div>' +
          '<div class="rd-count" aria-live="polite"></div>' +
          (o.actions || '') +
          '<button type="button" class="rd-close" aria-label="' + esc(v.close) + '">' +
            '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' +
          '</button>' +
        '</div>' +
        '<div class="rd-stage">' +
          '<button type="button" class="rd-nav rd-prev" aria-label="' + esc(v.prev) + '">' +
            '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
          '<div class="rd-strip" tabindex="0">' + pages + '</div>' +
          '<button type="button" class="rd-nav rd-next" aria-label="' + esc(v.next) + '">' +
            '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>' +
        '</div>' +
        (o.withText ? '<div class="rd-text"></div>' : '');
      doc.body.appendChild(el);
      doc.documentElement.classList.add('rd-open');
      el.querySelectorAll('[data-bg]').forEach(loadBg);

      var strip = el.querySelector('.rd-strip');
      var count = el.querySelector('.rd-count');
      var textBox = el.querySelector('.rd-text');
      var items = Array.prototype.slice.call(el.querySelectorAll('.rd-page'));
      var current = 0, parsed = null, raf = 0;
      var reduce = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

      function paint() {
        count.textContent = (current + 1) + ' / 8';
        items.forEach(function (it, i) { it.classList.toggle('is-current', i === current); });
        if (textBox) {
          var html = '';
          if (parsed) {
            var page = current === 0 ? null : (current === 7 ? parsed.back : parsed.pages[current - 1]);
            if (page) html = (page.title ? '<h3>' + esc(page.title) + '</h3>' : '') + HDR.textHtml(page.content);
          }
          textBox.innerHTML = html || '<p class="rd-text-empty">' + esc(z.title) + '</p>';
        }
      }
      function nearest() {
        var mid = strip.scrollLeft + strip.clientWidth / 2, best = 0, bestD = Infinity;
        items.forEach(function (it, i) {
          var d = Math.abs(it.offsetLeft + it.offsetWidth / 2 - mid);
          if (d < bestD) { bestD = d; best = i; }
        });
        if (best !== current) { current = best; paint(); }
      }
      function go(i, instant) {
        i = Math.max(0, Math.min(7, i));
        var it = items[i];
        strip.scrollTo({ left: it.offsetLeft + it.offsetWidth / 2 - strip.clientWidth / 2, behavior: instant || reduce ? 'auto' : 'smooth' });
        current = i; paint();
      }
      strip.addEventListener('scroll', function () {
        if (raf) return;
        raf = global.requestAnimationFrame(function () { raf = 0; nearest(); });
      });
      items.forEach(function (it, i) { it.addEventListener('click', function () { if (i !== current) go(i); }); });
      el.querySelector('.rd-prev').addEventListener('click', function () { go(current - 1); });
      el.querySelector('.rd-next').addEventListener('click', function () { go(current + 1); });
      el.querySelector('.rd-close').addEventListener('click', HDR.reader.close);
      el.addEventListener('click', function (e) { if (e.target === el || e.target.classList.contains('rd-stage')) HDR.reader.close(); });
      function onKey(e) {
        if (e.key === 'Escape') { HDR.reader.close(); }
        else if (e.key === 'ArrowLeft') { go(current - 1); e.preventDefault(); }
        else if (e.key === 'ArrowRight') { go(current + 1); e.preventDefault(); }
      }
      el.addEventListener('keydown', onKey);
      reader = { el: el, restore: doc.activeElement };
      if (o.withText) HDR.text(z).then(function (t) { parsed = t; paint(); });
      go((startPage || 1) - 1, true);
      el.querySelector('.rd-close').focus();
    },
    close: function () {
      if (!reader) return;
      reader.el.remove();
      global.document.documentElement.classList.remove('rd-open');
      if (reader.restore && reader.restore.focus) { try { reader.restore.focus(); } catch (e) { /* nada */ } }
      reader = null;
    }
  };

  // ---------------------------------------------------------------------------
  // Pequeño aviso flotante, compartido por fichas y gráficas
  // ---------------------------------------------------------------------------
  var tip = null;
  HDR.tip = {
    show: function (x, y, build) {
      var doc = global.document;
      if (!tip) { tip = doc.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'status'); doc.body.appendChild(tip); }
      tip.textContent = '';
      build(tip);
      tip.style.display = 'block';
      var w = tip.offsetWidth, h = tip.offsetHeight;
      var vw = doc.documentElement.clientWidth, vh = global.innerHeight;
      var left = Math.min(Math.max(8, x + 14), vw - w - 8);
      var topPos = y - h - 12 < 8 ? Math.min(y + 18, vh - h - 8) : y - h - 12;
      tip.style.left = left + 'px';
      tip.style.top = topPos + 'px';
    },
    hide: function () { if (tip) tip.style.display = 'none'; },
    // Filas: título y pares etiqueta/valor, siempre con textContent.
    fill: function (box, title, rows, note) {
      var doc = global.document;
      if (title) { var h = doc.createElement('div'); h.className = 'tip-title'; h.textContent = title; box.appendChild(h); }
      (rows || []).forEach(function (r) {
        var row = doc.createElement('div'); row.className = 'tip-row';
        if (r.key) { var k = doc.createElement('span'); k.className = 'tip-key hc-k-' + r.key; row.appendChild(k); }
        var l = doc.createElement('span'); l.className = 'tip-label'; l.textContent = r.label; row.appendChild(l);
        var val = doc.createElement('span'); val.className = 'tip-value'; val.textContent = r.value; row.appendChild(val);
        box.appendChild(row);
      });
      if (note) { var n = doc.createElement('div'); n.className = 'tip-note'; n.textContent = note; box.appendChild(n); }
    }
  };
})(window);
