// Los análisis de la página de estadísticas, rehechos con las formas de charts.js.
// Cada análisis sabe dibujarse y dar su tabla; cada propuesta decide dónde y cómo lo enseña.
// Las frases llevan cifras calculadas de los datos en el momento: no hay números escritos a mano.
(function (global) {
  'use strict';

  var HDR = global.HDR, HC = global.HC;
  var doc = global.document;

  var TXT = {
    es: {
      groups: { evolucion: 'Año a año', medidas: 'Medidas de la caja', precio: 'Precio y tirada', movimiento: 'Movimiento y funciones' },
      perYear: 'Por año', cumulative: 'Acumulado',
      table: { show: 'Ver tabla', hide: 'Ocultar tabla' },
      pick: 'Pulsa para abrir la ficha', filter: 'Pulsa para filtrar',
      more: 'Ver todos', less: 'Ver menos',
      year: 'Año', watch: 'Reloj', watches: 'relojes', projects: 'Proyectos', median: 'Mediana',
      variants: 'Variantes', and: 'y', over: 'más de {v}',
      proyectos: { title: 'Proyectos por año', titleCum: 'Proyectos acumulados', desc: '{n} proyectos entre {y0} y {y1}. El año con más lanzamientos es {peak}, con {peakN}.' },
      unidades: { title: 'Unidades por año', titleCum: 'Unidades acumuladas', desc: '{units} unidades producidas en total. El año con más es {peak}: {peakN}.' },
      volumen: { title: 'Volumen contratado por año', titleCum: 'Volumen contratado acumulado', desc: 'Unidades por precio de salida: {vol} en total.', note: 'Sin precio o sin unidades conocidas: {names}.' },
      diametro: { title: 'Diámetro de la caja', desc: 'Cada punto es un reloj. La mitad mide entre {q1} y {q3}; la mediana es {med}.' },
      l2l: { title: 'Diámetro y lug to lug', desc: '{n} de {total} proyectos tienen anotado el lug to lug.' },
      grosor: { title: 'Diámetro y grosor', desc: '{n} de {total} proyectos tienen anotado el grosor; la mediana es {med}.' },
      correa: { title: 'Diámetro y ancho de correa', desc: 'Cada fila es un ancho de correa y cada punto, un reloj según su diámetro. El ancho más común es {top}.' },
      precio: { title: 'Precio de salida', desc: 'Cada punto es un proyecto, en tramos de 25 €. La mediana es {med}.' },
      precioAno: { title: 'Precio de salida a lo largo de los años', desc: 'Cada punto es un proyecto, colocado en su fecha de presentación.', note: 'Fuera de la escala: {names}.' },
      tirada: { title: 'Unidades por proyecto', desc: 'De mayor a menor tirada. Los cortes de cada barra separan sus variantes.' },
      tipo: { title: 'Tipo de movimiento', desc: 'El más habitual es {top}: {topN} de {total} proyectos.' },
      fabricante: { title: 'Fabricante del calibre', desc: '{a} y {b} suman {n} de los {total} proyectos.' },
      complicaciones: { title: 'Complicaciones', desc: 'Un reloj puede tener varias. Las funciones de los módulos digitales se cuentan juntas como «Digital».' },
      cronografos: { title: 'Disposición de los cronógrafos', desc: '{n} cronógrafos con la disposición de las subesferas anotada.', descOne: 'Un cronógrafo con la disposición de las subesferas anotada.' },
      hermeticidad: { title: 'Hermeticidad', desc: 'De menos a más metros. El valor más repetido es {top}.' },
      angulo: { title: 'Ángulo de levante por calibre', desc: 'Tabla de consulta: cada calibre con su ángulo y los relojes que lo montan.', note: '≈ ángulo supuesto o sin confirmar, según la nota de cada reloj.', cols: ['Calibre', 'Ángulo', 'Relojes'] }
    },
    de: {
      groups: { evolucion: 'Jahr für Jahr', medidas: 'Gehäusemaße', precio: 'Preis und Auflage', movimiento: 'Werk und Funktionen' },
      perYear: 'Pro Jahr', cumulative: 'Kumuliert',
      table: { show: 'Tabelle zeigen', hide: 'Tabelle ausblenden' },
      pick: 'Klicken, um das Datenblatt zu öffnen', filter: 'Klicken zum Filtern',
      more: 'Alle anzeigen', less: 'Weniger anzeigen',
      year: 'Jahr', watch: 'Uhr', watches: 'Uhren', projects: 'Projekte', median: 'Median',
      variants: 'Varianten', and: 'und', over: 'über {v}',
      proyectos: { title: 'Projekte pro Jahr', titleCum: 'Projekte kumuliert', desc: '{n} Projekte zwischen {y0} und {y1}. Das Jahr mit den meisten Starts ist {peak} mit {peakN}.' },
      unidades: { title: 'Stückzahl pro Jahr', titleCum: 'Stückzahl kumuliert', desc: 'Insgesamt {units} produzierte Stück. Das stärkste Jahr ist {peak}: {peakN}.' },
      volumen: { title: 'Auftragsvolumen pro Jahr', titleCum: 'Auftragsvolumen kumuliert', desc: 'Stückzahl mal Startpreis: insgesamt {vol}.', note: 'Ohne Preis oder ohne bekannte Stückzahl: {names}.' },
      diametro: { title: 'Gehäusedurchmesser', desc: 'Jeder Punkt ist eine Uhr. Die Hälfte misst zwischen {q1} und {q3}; der Median liegt bei {med}.' },
      l2l: { title: 'Durchmesser und Bandanstoß-Länge', desc: 'Bei {n} von {total} Projekten ist die Bandanstoß-Länge erfasst.' },
      grosor: { title: 'Durchmesser und Höhe', desc: 'Bei {n} von {total} Projekten ist die Höhe erfasst; der Median liegt bei {med}.' },
      correa: { title: 'Durchmesser und Bandbreite', desc: 'Jede Zeile ist eine Bandbreite, jeder Punkt eine Uhr nach ihrem Durchmesser. Am häufigsten ist {top}.' },
      precio: { title: 'Startpreis', desc: 'Jeder Punkt ist ein Projekt, in Schritten von 25 €. Der Median liegt bei {med}.' },
      precioAno: { title: 'Startpreis im Lauf der Jahre', desc: 'Jeder Punkt ist ein Projekt, an seinem Vorstellungsdatum.', note: 'Außerhalb der Skala: {names}.' },
      tirada: { title: 'Stückzahl pro Projekt', desc: 'Von der größten zur kleinsten Auflage. Die Unterteilungen jedes Balkens trennen die Varianten.' },
      tipo: { title: 'Werktyp', desc: 'Am häufigsten ist {top}: {topN} von {total} Projekten.' },
      fabricante: { title: 'Werkhersteller', desc: '{a} und {b} kommen zusammen auf {n} von {total} Projekten.' },
      complicaciones: { title: 'Komplikationen', desc: 'Eine Uhr kann mehrere haben. Die Funktionen der Digitalmodule zählen gemeinsam als „Digital“.' },
      cronografos: { title: 'Anordnung der Chronographen', desc: '{n} Chronographen mit erfasster Anordnung der Hilfszifferblätter.', descOne: 'Ein Chronograph mit erfasster Anordnung der Hilfszifferblätter.' },
      hermeticidad: { title: 'Wasserdichtigkeit', desc: 'Von wenig zu viel Metern. Der häufigste Wert ist {top}.' },
      angulo: { title: 'Hebewinkel nach Kaliber', desc: 'Nachschlagetabelle: jedes Kaliber mit seinem Winkel und den Uhren, die es verwenden.', note: '≈ angenommener oder unbestätigter Winkel, laut der Notiz zur jeweiligen Uhr.', cols: ['Kaliber', 'Winkel', 'Uhren'] }
    },
    en: {
      groups: { evolucion: 'Year by year', medidas: 'Case measurements', precio: 'Price and run size', movimiento: 'Movement and functions' },
      perYear: 'Per year', cumulative: 'Cumulative',
      table: { show: 'Show table', hide: 'Hide table' },
      pick: 'Click to open the sheet', filter: 'Click to filter',
      more: 'Show all', less: 'Show fewer',
      year: 'Year', watch: 'Watch', watches: 'watches', projects: 'Projects', median: 'Median',
      variants: 'Variants', and: 'and', over: 'over {v}',
      proyectos: { title: 'Projects per year', titleCum: 'Cumulative projects', desc: '{n} projects between {y0} and {y1}. The busiest year is {peak}, with {peakN}.' },
      unidades: { title: 'Units per year', titleCum: 'Cumulative units', desc: '{units} units produced in total. The biggest year is {peak}: {peakN}.' },
      volumen: { title: 'Order volume per year', titleCum: 'Cumulative order volume', desc: 'Units times launch price: {vol} in total.', note: 'No price or no known units: {names}.' },
      diametro: { title: 'Case diameter', desc: 'Each dot is a watch. Half of them measure between {q1} and {q3}; the median is {med}.' },
      l2l: { title: 'Diameter and lug to lug', desc: '{n} of {total} projects have the lug to lug recorded.' },
      grosor: { title: 'Diameter and thickness', desc: '{n} of {total} projects have the thickness recorded; the median is {med}.' },
      correa: { title: 'Diameter and lug width', desc: 'Each row is a lug width and each dot a watch by its diameter. The most common width is {top}.' },
      precio: { title: 'Launch price', desc: 'Each dot is a project, in 25 € steps. The median is {med}.' },
      precioAno: { title: 'Launch price over the years', desc: 'Each dot is a project, placed at its release date.', note: 'Off the scale: {names}.' },
      tirada: { title: 'Units per project', desc: 'From the largest run to the smallest. The breaks in each bar separate its variants.' },
      tipo: { title: 'Movement type', desc: 'The most common is {top}: {topN} of {total} projects.' },
      fabricante: { title: 'Movement maker', desc: '{a} and {b} account for {n} of {total} projects.' },
      complicaciones: { title: 'Complications', desc: 'A watch can have several. The functions of digital modules are counted together as “Digital”.' },
      cronografos: { title: 'Chronograph layout', desc: '{n} chronographs with the subdial layout recorded.', descOne: 'One chronograph with the subdial layout recorded.' },
      hermeticidad: { title: 'Water resistance', desc: 'From fewer to more metres. The most frequent value is {top}.' },
      angulo: { title: 'Lift angle by caliber', desc: 'Lookup table: each caliber with its angle and the watches that use it.', note: '≈ assumed or unconfirmed angle, according to the note of each watch.', cols: ['Caliber', 'Angle', 'Watches'] }
    }
  };

  function t() { return TXT[HDR.lang] || TXT.es; }
  function fill(str, vars) {
    return str.replace(/\{(\w+)\}/g, function (_, k) { return vars[k] !== undefined && vars[k] !== null ? vars[k] : ''; });
  }
  function asc(a, b) { return a - b; }
  function quantile(sorted, q) {
    if (!sorted.length) return null;
    var pos = (sorted.length - 1) * q, lo = Math.floor(pos), hi = Math.ceil(pos);
    return sorted[lo] + (sorted[hi] - sorted[lo]) * (pos - lo);
  }
  // Resumen de una medida: cuartiles, mediana y el mayor valor que no es un caso aislado.
  function summary(values, bin) {
    var s = values.slice().sort(asc);
    var q1 = quantile(s, 0.25), q3 = quantile(s, 0.75);
    var fence = q3 + 2.5 * Math.max(q3 - q1, bin * 2);
    var inside = s.filter(function (v) { return v <= fence; });
    return { min: s[0], max: s[s.length - 1], q1: q1, q3: q3, median: quantile(s, 0.5), insideMax: inside[inside.length - 1] };
  }
  function names(items, max) {
    var list = items.map(function (z) { return z.title; });
    if (list.length <= max) return list.join(', ');
    return list.slice(0, max).join(', ') + '… +' + (list.length - max);
  }
  function el(tag, cls, text, parent) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  HDR.analisis = {
    txt: t,
    groups: ['evolucion', 'medidas', 'precio', 'movimiento'],
    summary: summary,
    quantile: quantile,

    // Devuelve las tarjetas listas para HC.card, cada una con su grupo.
    //   o.cumulative  columnas acumuladas en vez de por año
    //   o.onPick(id)  al pulsar un reloj
    //   o.onFilter(dim, key), o.selected, o.listFor(dim)  gráficas enlazadas (propuesta 3)
    build: function (list, options) {
      var o = options || {};
      if (!list.length) return [];
      var L = t(), V = HDR.v(), f = HDR.fmt;
      var total = list.length;
      var hint = o.onPick ? L.pick : null;
      var selected = o.selected || {};
      var cards = [];
      function add(card) { card.tableLabels = L.table; cards.push(card); }
      function listFor(dim) { return o.listFor ? o.listFor(dim) : list; }
      function dot(z, v) { return { v: v, key: z.group, label: z.title, id: z.id }; }
      function laneCols() { return HDR.GROUPS.map(function (g) { return HDR.laneName(g); }); }

      // ------------------------------------------------------------ Año a año
      var yearList = listFor('year');
      var yearly = HDR.yearly(yearList);
      var cats = yearly.map(function (r) { return String(r.year); });
      function rowSum(by) { return by.rswc + by.sys + by.otros; }
      function peak(field) {
        var best = null;
        yearly.forEach(function (r) { var v = rowSum(r[field]); if (!best || v > best.v) best = { year: r.year, v: v }; });
        return best;
      }
      function series(field) {
        return HDR.GROUPS.map(function (g) {
          var acc = 0;
          return {
            key: g, label: HDR.laneName(g),
            values: yearly.map(function (r) { if (o.cumulative) { acc += r[field][g]; return acc; } return r[field][g]; })
          };
        });
      }
      function yearTable(field, fmt) {
        var s = series(field);
        return {
          cols: [L.year].concat(laneCols(), [V.total]),
          rows: yearly.map(function (r, i) {
            var vals = s.map(function (x) { return x.values[i]; });
            return [String(r.year)].concat(vals.map(fmt), [fmt(HDR.sum(vals))]);
          })
        };
      }
      function yearCard(id, field, fmt, axisFmt, desc, note) {
        add({
          id: id, group: 'evolucion', title: o.cumulative ? L[id].titleCum : L[id].title, desc: desc, note: note,
          legend: HC.laneLegend(),
          draw: function (plot) {
            HC.columns(plot, {
              cats: cats, series: series(field), fmt: fmt, axisFmt: axisFmt, integer: true,
              tipNote: function (i) { return yearly[i].items.length ? names(yearly[i].items.slice().sort(HDR.byDateAsc), 8) : null; },
              onPick: o.onFilter ? function (i) { o.onFilter('year', yearly[i].year); } : null,
              dim: function (i) { return selected.year !== undefined && selected.year !== null && selected.year !== yearly[i].year; }
            });
          },
          table: function () { return yearTable(field, fmt); }
        });
      }
      if (yearly.length) {
        var tot = HDR.totals(yearList);
        var pN = peak('n'), pU = peak('units');
        yearCard('proyectos', 'n', f.int, f.int,
          fill(L.proyectos.desc, { n: f.int(yearList.length), y0: tot.yearMin, y1: tot.yearMax, peak: pN.year, peakN: f.int(pN.v) }));
        yearCard('unidades', 'units', f.int, f.int,
          fill(L.unidades.desc, { units: f.int(tot.units), peak: pU.year, peakN: f.int(pU.v) }));
        var noVolume = yearList.filter(function (z) { return !z.volume; });
        yearCard('volumen', 'volume', f.eur, f.eurShort,
          fill(L.volumen.desc, { vol: f.eur(tot.volume) }),
          noVolume.length ? fill(L.volumen.note, { names: names(noVolume, 8) }) : null);
      }

      // ------------------------------------------------------------- Medidas
      var withD = list.filter(function (z) { return HDR.val(z, 'case_diameter'); });
      var dScale = null;
      if (withD.length) {
        var sD = summary(withD.map(function (z) { return z.case_diameter; }), 0.5);
        dScale = { min: Math.floor(sD.min), max: Math.max(Math.ceil(sD.insideMax), Math.floor(sD.min) + 4) };
        add({
          id: 'diametro', group: 'medidas', title: L.diametro.title,
          desc: fill(L.diametro.desc, { q1: f.num(sD.q1), q3: f.mm(sD.q3), med: f.mm(sD.median) }),
          legend: HC.laneLegend(),
          draw: function (plot) {
            HC.dots(plot, {
              items: withD.map(function (z) { return dot(z, z.case_diameter); }),
              bin: 0.5, min: dScale.min, max: dScale.max, centered: true, tickEvery: 2, coarse: { bin: 1 },
              fmt: f.mm, unit: 'mm', valueLabel: V.spec.diameter,
              median: sD.median, medianLabel: L.median + ' ' + f.mm(sD.median),
              onPick: o.onPick, pickHint: hint
            });
          },
          table: function () {
            return {
              cols: [L.watch, V.spec.diameter],
              rows: withD.slice().sort(function (a, b) { return (b.case_diameter - a.case_diameter) || HDR.byTitle(a, b); })
                .map(function (z) { return [z.title, f.mm(z.case_diameter)]; })
            };
          }
        });
      }

      function scatterCard(id, field, yLabel, desc) {
        var pts = withD.filter(function (z) { return HDR.val(z, field); });
        if (pts.length < 2) return;
        var byY = pts.slice().sort(function (a, b) { return a[field] - b[field]; });
        var labels = [byY[byY.length - 1].id];
        if (byY[0][field] !== byY[byY.length - 1][field]) labels.push(byY[0].id);
        add({
          id: id, group: 'medidas', title: L[id].title, desc: desc, legend: HC.laneLegend(),
          draw: function (plot) {
            HC.scatter(plot, {
              points: pts.map(function (z) { return { x: z.case_diameter, y: z[field], key: z.group, label: z.title, id: z.id }; }),
              xLabel: V.spec.diameter + ' (mm)', yLabel: yLabel + ' (mm)', fmtX: f.mm, fmtY: f.mm,
              labelIds: labels, onPick: o.onPick, pickHint: hint
            });
          },
          table: function () {
            return {
              cols: [L.watch, V.spec.diameter, yLabel],
              rows: pts.slice().sort(HDR.byTitle).map(function (z) { return [z.title, f.mm(z.case_diameter), f.mm(z[field])]; })
            };
          }
        });
      }
      var withL = withD.filter(function (z) { return HDR.val(z, 'lug_to_lug'); });
      var withH = withD.filter(function (z) { return HDR.val(z, 'case_height'); });
      scatterCard('l2l', 'lug_to_lug', V.spec.l2l, fill(L.l2l.desc, { n: withL.length, total: total }));
      scatterCard('grosor', 'case_height', V.spec.height, fill(L.grosor.desc, {
        n: withH.length, total: total,
        med: withH.length ? f.mm(quantile(withH.map(function (z) { return z.case_height; }).sort(asc), 0.5)) : ''
      }));

      var withS = withD.filter(function (z) { return HDR.val(z, 'strap_width'); });
      if (withS.length && dScale) {
        var widths = HDR.countBy(withS, function (z) { return z.strap_width; });
        var topW = widths[0];
        var rowsS = widths.slice().sort(function (a, b) { return b.key - a.key; });
        add({
          id: 'correa', group: 'medidas', title: L.correa.title,
          desc: fill(L.correa.desc, { top: f.mm(topW.key) + ' (' + topW.total + ' ' + L.watches + ')' }),
          legend: HC.laneLegend(),
          draw: function (plot) {
            HC.strips(plot, {
              rows: rowsS.map(function (w) {
                return { label: f.mm(w.key), sub: String(w.total), items: w.items.map(function (z) { return dot(z, z.case_diameter); }) };
              }),
              bin: 0.5, min: dScale.min, max: dScale.max, centered: true, tickEvery: 2, coarse: { bin: 1 }, dot: 10,
              fmt: f.mm, unit: V.spec.diameter + ' (mm)', valueLabel: V.spec.diameter,
              onPick: o.onPick, pickHint: hint
            });
          },
          table: function () {
            return {
              cols: [V.spec.strap, L.watches, V.spec.diameter + ' min', V.spec.diameter + ' max'],
              rows: rowsS.map(function (w) {
                var ds = w.items.map(function (z) { return z.case_diameter; });
                return [f.mm(w.key), String(w.total), f.mm(Math.min.apply(null, ds)), f.mm(Math.max.apply(null, ds))];
              })
            };
          }
        });
      }

      // ------------------------------------------------------ Precio y tirada
      var withP = list.filter(function (z) { return HDR.isNum(z.price); });
      if (withP.length) {
        var sP = summary(withP.map(function (z) { return z.price; }), 25);
        var pMax = Math.max(100, Math.ceil(sP.insideMax / 100) * 100);
        var offScale = withP.filter(function (z) { return z.price >= pMax; });
        add({
          id: 'precio', group: 'precio', title: L.precio.title, desc: fill(L.precio.desc, { med: f.eur(sP.median) }),
          legend: HC.laneLegend(),
          draw: function (plot) {
            HC.dots(plot, {
              items: withP.map(function (z) { return dot(z, z.price); }),
              bin: 25, min: 0, max: pMax, tickEvery: 4, tickWidth: 38, fmt: f.eur, unit: '€', valueLabel: V.spec.price,
              median: sP.median, medianLabel: L.median + ' ' + f.eur(sP.median),
              onPick: o.onPick, pickHint: hint
            });
          },
          table: function () {
            return {
              cols: [L.watch, V.spec.price],
              rows: withP.slice().sort(function (a, b) { return (b.price - a.price) || HDR.byTitle(a, b); })
                .map(function (z) { return [z.title, f.eur(z.price)]; })
            };
          }
        });
        var inScale = withP.filter(function (z) { return z.price < pMax; });
        if (inScale.length > 2) {
          add({
            id: 'precioAno', group: 'precio', title: L.precioAno.title, desc: L.precioAno.desc, legend: HC.laneLegend(),
            note: offScale.length ? fill(L.precioAno.note, {
              names: offScale.map(function (z) { return z.title + ' (' + f.eur(z.price) + ')'; }).join(', ')
            }) : null,
            draw: function (plot) {
              HC.scatter(plot, {
                points: inScale.map(function (z) { return { x: z.when, y: z.price, key: z.group, label: z.title, id: z.id }; }),
                xLabel: V.spec.released, yLabel: V.spec.price + ' (€)',
                tickX: function (x) { return String(Math.round(x)); },
                fmtX: function (x) {
                  var y = Math.floor(x + 1e-6), mth = Math.round((x - y) * 12);
                  return V.monthsShort[Math.min(11, mth)] + ' ' + y;
                },
                fmtY: f.eur, onPick: o.onPick, pickHint: hint
              });
            },
            table: function () {
              return {
                cols: [L.watch, V.spec.released, V.spec.price],
                rows: withP.slice().sort(HDR.byDateAsc).map(function (z) { return [z.title, HDR.released(z), f.eur(z.price)]; })
              };
            }
          });
        }
      }

      var withU = list.filter(function (z) { return z.unitsTotal > 0; })
        .sort(function (a, b) { return (b.unitsTotal - a.unitsTotal) || HDR.byTitle(a, b); });
      if (withU.length) {
        add({
          id: 'tirada', group: 'precio', title: L.tirada.title, desc: L.tirada.desc, legend: HC.laneLegend(),
          draw: function (plot) {
            HC.bars(plot, {
              rows: withU.map(function (z) {
                var models = z.models || [];
                return {
                  id: z.id, label: z.title, total: z.unitsTotal,
                  segs: z.unitsList.map(function (u, i) {
                    return { key: z.group, v: u, label: (models[i] && models[i].trim()) || V.singleVariant };
                  })
                };
              }),
              dense: true, limit: 12, moreLabel: L.more + ' (' + withU.length + ')', lessLabel: L.less,
              onPick: o.onPick, pickHint: hint
            });
          },
          table: function () {
            return {
              cols: [L.watch, L.variants, V.spec.units],
              rows: withU.map(function (z) { return [z.title, String(z.unitsList.length), f.int(z.unitsTotal)]; })
            };
          }
        });
      }

      // ------------------------------------------------ Movimiento y funciones
      // Barras por categoría, repartidas por colección. Con o.onFilter, cada fila filtra el resto.
      function categoryCard(id, dim, rowsOf, desc, extra) {
        var src = listFor(dim);
        var groups = rowsOf(src);
        if (!groups.length) return;
        var x = extra || {};
        add({
          id: id, group: 'movimiento', title: L[id].title,
          desc: typeof desc === 'function' ? desc(groups, src) : desc,
          legend: HC.laneLegend(),
          draw: function (plot) {
            HC.bars(plot, {
              rows: groups.map(function (g) {
                return {
                  id: o.onFilter ? String(g.key) : null, label: g.label, total: g.total, segs: HC.laneSegs(g.by),
                  dim: selected[dim] !== undefined && selected[dim] !== null && String(selected[dim]) !== String(g.key),
                  on: selected[dim] !== undefined && selected[dim] !== null && String(selected[dim]) === String(g.key),
                  note: names(g.items.slice().sort(HDR.byTitle), 6)
                };
              }),
              limit: x.limit, moreLabel: L.more + ' (' + groups.length + ')', lessLabel: L.less,
              onPick: o.onFilter ? function (key) { o.onFilter(dim, key); } : null
            });
          },
          table: function () {
            return {
              cols: [x.col || L[id].title].concat(laneCols(), [V.total]),
              rows: groups.map(function (g) {
                return [g.label].concat(HDR.GROUPS.map(function (k) { return String(g.by[k]); }), [String(g.total)]);
              })
            };
          }
        });
      }
      function labelled(groups, labelOf) {
        groups.forEach(function (g) { g.label = labelOf ? labelOf(g.key) : String(g.key); });
        return groups;
      }

      categoryCard('tipo', 'movement', function (src) {
        return labelled(HDR.countBy(src, function (z) { return z.movement_type || null; }), function (k) { return V.movement[k] || k; });
      }, function (groups, src) {
        return fill(L.tipo.desc, { top: groups[0].label, topN: groups[0].total, total: src.length });
      });

      categoryCard('fabricante', 'maker', function (src) {
        return labelled(HDR.countBy(src, function (z) { return z.movement_company || null; }));
      }, function (groups, src) {
        if (groups.length < 2) return '';
        return fill(L.fabricante.desc, { a: groups[0].label, b: groups[1].label, n: groups[0].total + groups[1].total, total: src.length });
      }, { limit: 8 });

      categoryCard('complicaciones', 'complication', function (src) {
        return labelled(HDR.countBy(src, function (z) {
          if (HDR.isDigital(z)) return ['digital'];
          return (z.complications || []).filter(function (c, i, all) { return all.indexOf(c) === i; });
        }), function (k) { return k === 'digital' ? V.digitalGroup : (V.complications[k] || k); });
      }, L.complicaciones.desc, { limit: 10 });

      categoryCard('cronografos', 'layout', function (src) {
        return labelled(HDR.countBy(src, function (z) { return z.chronograph_layout || null; }), function (k) { return V.chrono[k] || k; });
      }, function (groups) {
        var nChrono = HDR.sum(groups.map(function (g) { return g.total; }));
        return nChrono === 1 ? L.cronografos.descOne : fill(L.cronografos.desc, { n: nChrono });
      });

      categoryCard('hermeticidad', 'water', function (src) {
        var groups = HDR.countBy(src, function (z) { return HDR.isNum(z.water_resist) ? z.water_resist : null; });
        var top = groups[0];
        groups.forEach(function (g) { g.isTop = g === top; });
        return labelled(groups.sort(function (a, b) { return a.key - b.key; }), function (k) { return f.m(k); });
      }, function (groups) {
        var top = groups.filter(function (g) { return g.isTop; })[0];
        return fill(L.hermeticidad.desc, { top: top.label + ' (' + top.total + ' ' + L.watches + ')' });
      });

      // Ángulos de levante: una tabla de consulta, no una gráfica.
      var lift = HDR.liftTable(list);
      if (lift.length) {
        var unsure = function (z) { return z.lift_angle_notes ? !/^Confirmado/.test(z.lift_angle_notes) : false; };
        add({
          id: 'angulo', group: 'movimiento', title: L.angulo.title, desc: L.angulo.desc, wide: true, redraw: false,
          note: lift.some(function (r) { return r.items.some(unsure); }) ? L.angulo.note : null,
          draw: function (plot) {
            plot.textContent = '';
            var grid = el('div', 'la-grid', null, plot);
            lift.forEach(function (r) {
              var row = el('div', 'la-row', null, grid);
              var cal = el('div', 'la-cal', null, row);
              el('strong', null, r.calibre, cal);
              el('span', null, r.maker, cal);
              el('div', 'la-angle', (r.items.some(unsure) ? '≈ ' : '') + f.deg(r.angle), row);
              var who = el('div', 'la-who', null, row);
              r.items.slice().sort(HDR.byTitle).forEach(function (z) {
                var b = el(o.onPick ? 'button' : 'span', 'la-watch', z.title, who);
                if (z.lift_angle_notes) b.title = z.lift_angle_notes;
                if (o.onPick) { b.type = 'button'; b.addEventListener('click', function () { o.onPick(z.id); }); }
              });
            });
          },
          table: null
        });
      }

      return cards;
    }
  };
})(window);
