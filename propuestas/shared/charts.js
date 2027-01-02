// Gráficas de las propuestas: SVG y HTML a mano, sin bibliotecas.
// Cuatro formas bastan para todo lo que enseña hoy la página de estadísticas:
//   columnas apiladas (evolución por años), puntos (correlaciones),
//   histograma de puntos (un punto por reloj) y barras ordenadas.
// Los colores vienen de variables CSS (--c-rswc, --c-sys, --c-otros, --c-one),
// así cada propuesta las viste a su manera.
(function (global) {
  'use strict';

  var HDR = global.HDR;
  var HC = global.HC = {};
  var NS = 'http://www.w3.org/2000/svg';
  var doc = global.document;

  function svg(name, attrs, parent) {
    var n = doc.createElementNS(NS, name);
    for (var k in attrs) if (Object.prototype.hasOwnProperty.call(attrs, k)) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }
  function html(tag, cls, text, parent) {
    var n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  // Paso "redondo" para unas cuantas marcas de eje.
  function niceStep(range, target) {
    var raw = range / Math.max(1, target);
    var pow = Math.pow(10, Math.floor(Math.log10(raw)));
    var f = raw / pow;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10) * pow;
  }
  HC.niceStep = niceStep;

  function widthOf(box) { return Math.max(240, Math.floor(box.clientWidth || 600)); }

  // -------------------------------------------------------------------------
  // Columnas apiladas
  // -------------------------------------------------------------------------
  HC.columns = function (box, o) {
    box.textContent = '';
    var W = widthOf(box), n = o.cats.length;
    var m = { l: 40, r: 6, t: 18, b: 24 };
    var plotH = o.height || 190, plotW = W - m.l - m.r;
    var totals = o.cats.map(function (_, i) {
      return HDR.sum(o.series.map(function (s) { return s.values[i] || 0; }));
    });
    var max = Math.max.apply(null, totals.concat([1]));
    var step = niceStep(max, 4);
    if (o.integer && step < 1) step = 1;
    var top = Math.ceil(max / step) * step;
    var fmt = o.fmt || HDR.fmt.int;
    var root = svg('svg', { width: W, height: plotH + m.t + m.b, 'class': 'hc-svg' }, box);
    var y0 = m.t + plotH;

    for (var t = 0; t <= top + step / 2; t += step) {
      var y = y0 - t / top * plotH;
      svg('line', { x1: m.l, x2: W - m.r, y1: y, y2: y, 'class': t === 0 ? 'hc-axis' : 'hc-grid' }, root);
      svg('text', { x: m.l - 6, y: y + 3.5, 'text-anchor': 'end', 'class': 'hc-tick' }, root).textContent = (o.axisFmt || fmt)(t);
    }

    var band = plotW / n, bw = Math.min(24, Math.max(3, band * 0.66));
    var labelW = Math.max.apply(null, o.cats.map(function (c) { return String(c).length; })) * 6.4 + 10;
    var every = Math.max(1, Math.ceil(labelW / band));
    var best = totals.indexOf(max);

    o.cats.forEach(function (cat, i) {
      var x = m.l + band * i + (band - bw) / 2;
      var g = svg('g', { 'class': 'hc-col' }, root);
      var cursor = y0;
      var segs = o.series.filter(function (s) { return (s.values[i] || 0) > 0; });
      segs.forEach(function (s, j) {
        var h = s.values[i] / top * plotH;
        var topSeg = j === segs.length - 1;
        var yTop = cursor - h;
        var gap = topSeg || h < 3.5 ? 0 : 2;       // hueco de 2 px entre tramos apilados
        if (topSeg) {
          var r = Math.min(4, bw / 2, h);
          svg('path', {
            'class': 'hc-mark hc-k-' + s.key,
            d: 'M' + x + ',' + cursor + 'V' + (yTop + r) + 'Q' + x + ',' + yTop + ' ' + (x + r) + ',' + yTop +
              'H' + (x + bw - r) + 'Q' + (x + bw) + ',' + yTop + ' ' + (x + bw) + ',' + (yTop + r) + 'V' + cursor + 'Z'
          }, g);
        } else {
          svg('rect', { 'class': 'hc-mark hc-k-' + s.key, x: x, y: yTop + gap, width: bw, height: Math.max(0.5, h - gap) }, g);
        }
        cursor = yTop;
      });
      if ((n - 1 - i) % every === 0) {
        svg('text', { x: m.l + band * (i + 0.5), y: y0 + 16, 'text-anchor': 'middle', 'class': 'hc-tick' }, root).textContent = cat;
      }
      if (i === best && o.labelMax !== false) {
        svg('text', { x: m.l + band * (i + 0.5), y: cursor - 5, 'text-anchor': 'middle', 'class': 'hc-dlabel' }, root).textContent = fmt(totals[i]);
      }
      var hit = svg('rect', { x: m.l + band * i, y: m.t, width: band, height: plotH, 'class': 'hc-hit' }, root);
      function show(e) {
        g.classList.add('is-hot');
        HDR.tip.show(e.clientX, e.clientY, function (boxTip) {
          var rows = o.series.filter(function (s) { return (s.values[i] || 0) > 0; }).map(function (s) {
            return { key: s.key, label: s.label, value: fmt(s.values[i]) };
          });
          if (rows.length > 1) rows.push({ label: HDR.v().total, value: fmt(totals[i]) });
          if (!rows.length) rows.push({ label: HDR.v().total, value: fmt(0) });
          HDR.tip.fill(boxTip, o.tipTitle ? o.tipTitle(i) : String(cat), rows, o.tipNote ? o.tipNote(i) : null);
        });
      }
      hit.addEventListener('pointermove', show);
      hit.addEventListener('pointerdown', show);
      hit.addEventListener('pointerleave', function () { g.classList.remove('is-hot'); HDR.tip.hide(); });
      if (o.dim && o.dim(i)) g.classList.add('is-dim');
      if (o.onPick) {
        hit.style.cursor = 'pointer';
        hit.addEventListener('click', function () { HDR.tip.hide(); o.onPick(i); });
      }
    });
  };

  // -------------------------------------------------------------------------
  // Puntos (dos medidas por reloj)
  // -------------------------------------------------------------------------
  HC.scatter = function (box, o) {
    box.textContent = '';
    var W = widthOf(box);
    var m = { l: 44, r: 16, t: 26, b: 40 };
    var plotH = o.height || Math.min(340, Math.max(240, W * 0.62)), plotW = W - m.l - m.r;
    var pts = o.points;
    var root = svg('svg', { width: W, height: plotH + m.t + m.b, 'class': 'hc-svg' }, box);
    if (!pts.length) {
      svg('text', { x: W / 2, y: m.t + plotH / 2, 'text-anchor': 'middle', 'class': 'hc-tick' }, root).textContent = o.empty || '—';
      return;
    }
    function domain(values) {
      var lo = Math.min.apply(null, values), hi = Math.max.apply(null, values);
      if (lo === hi) { lo -= 1; hi += 1; }
      var step = niceStep(hi - lo, 6);
      var a = Math.floor(lo / step) * step, b = Math.ceil(hi / step) * step;
      if (a === lo) a -= step / 2;
      if (b === hi) b += step / 2;
      return { a: a, b: b, step: step };
    }
    var dx = domain(pts.map(function (p) { return p.x; })), dy = domain(pts.map(function (p) { return p.y; }));
    function px(v) { return m.l + (v - dx.a) / (dx.b - dx.a) * plotW; }
    function py(v) { return m.t + plotH - (v - dy.a) / (dy.b - dy.a) * plotH; }
    var fx = o.fmtX || HDR.fmt.num, fy = o.fmtY || HDR.fmt.num;
    var t;
    for (t = Math.ceil(dx.a / dx.step) * dx.step; t <= dx.b + 1e-9; t += dx.step) {
      svg('line', { x1: px(t), x2: px(t), y1: m.t, y2: m.t + plotH, 'class': 'hc-grid' }, root);
      svg('text', { x: px(t), y: m.t + plotH + 16, 'text-anchor': 'middle', 'class': 'hc-tick' }, root).textContent = (o.tickX || HDR.fmt.num)(t);
    }
    for (t = Math.ceil(dy.a / dy.step) * dy.step; t <= dy.b + 1e-9; t += dy.step) {
      svg('line', { x1: m.l, x2: m.l + plotW, y1: py(t), y2: py(t), 'class': 'hc-grid' }, root);
      svg('text', { x: m.l - 6, y: py(t) + 3.5, 'text-anchor': 'end', 'class': 'hc-tick' }, root).textContent = (o.tickY || HDR.fmt.num)(t);
    }
    svg('text', { x: m.l + plotW, y: m.t + plotH + 34, 'text-anchor': 'end', 'class': 'hc-axis-title' }, root).textContent = o.xLabel;
    svg('text', { x: 4, y: 12, 'text-anchor': 'start', 'class': 'hc-axis-title' }, root).textContent = o.yLabel;

    // Los relojes con medidas idénticas se abren en corro para que no se tapen.
    var groups = {};
    pts.forEach(function (p) { var k = p.x + '|' + p.y; (groups[k] = groups[k] || []).push(p); });
    Object.keys(groups).forEach(function (k) {
      var g = groups[k], nG = g.length;
      g.forEach(function (p, i) {
        var rad = nG > 1 ? Math.min(9, 4 + nG) : 0, ang = (i / nG) * Math.PI * 2 - Math.PI / 2;
        p._x = px(p.x) + Math.cos(ang) * rad;
        p._y = py(p.y) + Math.sin(ang) * rad;
        p._mates = g;
      });
    });
    pts.forEach(function (p) {
      p._el = svg('circle', { cx: p._x.toFixed(1), cy: p._y.toFixed(1), r: 4.5, 'class': 'hc-dot hc-k-' + p.key }, root);
    });
    (o.labelIds || []).forEach(function (id) {
      var p = pts.filter(function (q) { return q.id === id; })[0];
      if (!p) return;
      // La etiqueta va al lado donde cabe.
      var textW = p.label.length * 6.4;
      var end = p._x + 9 + textW > m.l + plotW + m.r && p._x - 9 - textW > 0;
      svg('text', { x: p._x + (end ? -9 : 9), y: p._y + 3.5, 'text-anchor': end ? 'end' : 'start', 'class': 'hc-dlabel' }, root).textContent = p.label;
    });

    var hot = null, armed = null;
    var hit = svg('rect', { x: m.l - 10, y: m.t - 10, width: plotW + 20, height: plotH + 20, 'class': 'hc-hit' }, root);
    function nearest(e) {
      var r = root.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, best = null, bd = 28 * 28;
      pts.forEach(function (p) {
        var d = (p._x - x) * (p._x - x) + (p._y - y) * (p._y - y);
        if (d < bd) { bd = d; best = p; }
      });
      return best;
    }
    function clear() {
      if (hot) hot._mates.forEach(function (q) { q._el.classList.remove('is-hot'); });
      hot = null; HDR.tip.hide(); hit.style.cursor = '';
    }
    function move(e) {
      var p = nearest(e);
      if (!p) { clear(); return p; }
      if (hot !== p) {
        if (hot) hot._mates.forEach(function (q) { q._el.classList.remove('is-hot'); });
        hot = p;
        p._mates.forEach(function (q) { q._el.classList.add('is-hot'); });
      }
      hit.style.cursor = o.onPick ? 'pointer' : '';
      HDR.tip.show(e.clientX, e.clientY, function (boxTip) {
        var mates = p._mates;
        if (mates.length === 1) {
          HDR.tip.fill(boxTip, p.label, [{ key: p.key, label: o.xLabel, value: fx(p.x) }, { label: o.yLabel, value: fy(p.y) }], o.pickHint);
        } else {
          HDR.tip.fill(boxTip, fx(p.x) + ' · ' + fy(p.y), mates.map(function (q) {
            return { key: q.key, label: q.label, value: '' };
          }), null);
        }
      });
      return p;
    }
    hit.addEventListener('pointermove', move);
    hit.addEventListener('pointerleave', function () { clear(); armed = null; });
    hit.addEventListener('click', function (e) {
      var p = move(e);
      if (!p || !o.onPick) return;
      // Con el dedo, el primer toque enseña el nombre y el segundo abre la ficha.
      if (e.pointerType === 'touch' && armed !== p.id) { armed = p.id; return; }
      HDR.tip.hide();
      o.onPick(p.id);
    });
  };

  // -------------------------------------------------------------------------
  // Histograma de puntos: cada punto es un reloj, apilado en su tramo.
  // Con varias filas (HC.strips) compara la misma medida entre categorías.
  // -------------------------------------------------------------------------
  function dotRows(box, o, rows, single) {
    box.textContent = '';
    var W = widthOf(box);
    var order = { rswc: 0, sys: 1, otros: 2, one: 0 };
    var fmtV = o.fmt || HDR.fmt.num, fmtAxis = o.axisFmt || HDR.fmt.num;
    var labelW = single ? 0 : (o.labelWidth || 64);
    var m = { l: 10 + labelW, r: 10, t: single ? 32 : 8, b: o.unit ? 34 : 24 };
    // centered: cada tramo está centrado en su valor (35, 35,5, 36…); si no, va de borde a borde (0–25, 25–50…).
    var centered = Boolean(o.centered);
    var bin = o.bin, unitStep = o.tickEvery || 1;
    // En pantallas estrechas los tramos finos no caben: se pasa a los tramos gruesos (o.coarse).
    if (o.coarse && (W - m.l - m.r - 60) / (Math.round((o.max - o.min) / bin) + 1) < 9) {
      bin = o.coarse.bin; unitStep = o.coarse.tickEvery || 1;
    }
    var nb = Math.round((o.max - o.min) / bin) + (centered ? 1 : 0);
    function isOver(v) { return centered ? v > o.max + 1e-9 : v >= o.max; }
    function binOf(v) {
      return centered ? Math.min(nb - 1, Math.round((v - o.min) / bin)) : Math.min(nb - 1, Math.floor((v - o.min) / bin + 1e-9));
    }
    // Los valores que se salen de la escala van después de un corte del eje, cada uno con su marca.
    var all = [], overVals = [];
    rows.forEach(function (r) { all = all.concat(r.items); });
    all.forEach(function (it) { if (isOver(it.v) && overVals.indexOf(it.v) === -1) overVals.push(it.v); });
    overVals.sort(function (a, b) { return a - b; });
    var breakW = 22, overSlot = 36;
    var overW = overVals.length ? breakW + overVals.length * overSlot : 0;
    var plotW = W - m.l - m.r - overW;
    var slot = plotW / nb;
    var d = Math.max(4, Math.min(o.dot || 12, slot - 1.5));
    var pitch = d + 1.5;
    function overX(v) { return m.l + plotW + breakW + overSlot * (overVals.indexOf(v) + 0.5); }

    var y = m.t, geo = [];
    rows.forEach(function (r) {
      var stacks = [], over = {};
      var tallest = 1;
      r.items.slice().sort(function (a, b) { return (order[a.key] - order[b.key]) || (a.v - b.v); }).forEach(function (it) {
        var stack;
        if (isOver(it.v)) { stack = over[it.v] = over[it.v] || []; }
        else {
          if (it.v < o.min - (centered ? bin / 2 : 0)) return;
          var b = binOf(it.v);
          stack = stacks[b] = stacks[b] || [];
        }
        stack.push(it);
        if (stack.length > tallest) tallest = stack.length;
      });
      var h = Math.max(single ? 70 : 30, Math.ceil(tallest * pitch) + 8);
      geo.push({ row: r, stacks: stacks, over: over, base: y + h });
      y += h + (single ? 0 : 8);
    });
    var y0 = geo[geo.length - 1].base;
    var root = svg('svg', { width: W, height: y0 + m.b, 'class': 'hc-svg' }, box);

    // Eje y marcas
    var every = unitStep * Math.max(1, Math.ceil((o.tickWidth || 30) / (slot * unitStep)));
    var marks = centered ? nb - 1 : nb;
    for (var i = 0; i <= marks; i += every) {
      var x = m.l + slot * (centered ? i + 0.5 : i);
      svg('line', { x1: x, x2: x, y1: y0, y2: y0 + 4, 'class': 'hc-axis' }, root);
      svg('text', { x: x, y: y0 + 17, 'text-anchor': 'middle', 'class': 'hc-tick' }, root).textContent = fmtAxis(o.min + i * bin);
    }
    overVals.forEach(function (v) {
      svg('line', { x1: overX(v), x2: overX(v), y1: y0, y2: y0 + 4, 'class': 'hc-axis' }, root);
      svg('text', { x: overX(v), y: y0 + 17, 'text-anchor': 'middle', 'class': 'hc-tick' }, root).textContent = fmtAxis(v);
    });
    if (overVals.length) {
      // Dos trazos inclinados: el eje se interrumpe.
      var bx = m.l + plotW + breakW / 2 - 6;
      svg('path', { d: 'M' + bx + ',' + (y0 + 5) + 'l5,-10 M' + (bx + 6) + ',' + (y0 + 5) + 'l5,-10', 'class': 'hc-axis', fill: 'none' }, root);
    }
    if (o.unit) svg('text', { x: W - m.r, y: y0 + 30, 'text-anchor': 'end', 'class': 'hc-axis-title' }, root).textContent = o.unit;

    // Mediana: línea de referencia discontinua con su nombre y su cifra.
    if (single && o.median !== undefined && o.median !== null && !isOver(o.median)) {
      var mx = m.l + ((o.median - o.min) / bin + (centered ? 0.5 : 0)) * slot;
      svg('line', { x1: mx, x2: mx, y1: m.t - 10, y2: y0, 'class': 'hc-ref' }, root);
      var endSide = mx > m.l + plotW * 0.6;
      svg('text', { x: mx + (endSide ? -6 : 6), y: m.t - 14, 'text-anchor': endSide ? 'end' : 'start', 'class': 'hc-ref-label' }, root).textContent = o.medianLabel;
    }

    var dotsAll = [], overDots = [];
    function place(it, cx, cy) {
      it._x = cx; it._y = cy;
      it._el = svg('circle', { cx: cx.toFixed(1), cy: cy.toFixed(1), r: (d / 2).toFixed(1), 'class': 'hc-dot hc-dot-flat hc-k-' + it.key }, root);
      dotsAll.push(it);
    }
    geo.forEach(function (g, gi) {
      var last = gi === geo.length - 1;
      svg('line', { x1: m.l, x2: m.l + plotW, y1: g.base, y2: g.base, 'class': last ? 'hc-axis' : 'hc-grid' }, root);
      if (overVals.length) svg('line', { x1: m.l + plotW + breakW - 4, x2: W - m.r, y1: g.base, y2: g.base, 'class': last ? 'hc-axis' : 'hc-grid' }, root);
      if (!single) {
        svg('text', { x: m.l - 10, y: g.base - 15, 'text-anchor': 'end', 'class': 'hc-dlabel' }, root).textContent = g.row.label;
        if (g.row.sub) svg('text', { x: m.l - 10, y: g.base - 3, 'text-anchor': 'end', 'class': 'hc-tick' }, root).textContent = g.row.sub;
      }
      g.stacks.forEach(function (stack, b) {
        stack.forEach(function (it, k) { place(it, m.l + slot * (b + 0.5), g.base - d / 2 - 2 - k * pitch); });
      });
      overVals.forEach(function (v) {
        (g.over[v] || []).forEach(function (it, k) {
          place(it, overX(v), g.base - d / 2 - 2 - k * pitch);
          it._stack = g.over[v].length;
          overDots.push(it);
        });
      });
    });

    // Con pocos casos fuera de escala, cada uno lleva su nombre, unido por un trazo fino.
    if (single && overDots.length && overDots.length <= 3 && W >= 460) {
      var g0 = geo[0], prevY = null;
      overDots.forEach(function (it) {
        var textW = it.label.length * 6.4 + 8;
        var from = it._x - 6 - textW;
        var clear = it._stack * pitch;
        g0.stacks.forEach(function (stack, b) {
          if (m.l + slot * (b + 1) >= from) clear = Math.max(clear, stack.length * pitch);
        });
        overVals.forEach(function (v) {
          if (overX(v) < it._x && overX(v) + overSlot / 2 >= from) clear = Math.max(clear, (g0.over[v] || []).length * pitch);
        });
        var ly = y0 - clear - 12;
        if (prevY !== null) ly = Math.min(ly, prevY - 14);
        ly = Math.max(ly, 10);
        prevY = ly;
        svg('line', { x1: it._x, x2: it._x, y1: it._y - d / 2 - 2, y2: ly - 4, 'class': 'hc-leader' }, root);
        svg('text', { x: it._x - 5, y: ly, 'text-anchor': 'end', 'class': 'hc-dlabel' }, root).textContent = it.label;
      });
    }

    var hot = null, armed = null;
    var hit = svg('rect', { x: 0, y: 0, width: W, height: y0 + 6, 'class': 'hc-hit' }, root);
    function nearest(e) {
      var r = root.getBoundingClientRect(), x = e.clientX - r.left, y2 = e.clientY - r.top, best = null, bd = 22 * 22;
      dotsAll.forEach(function (p) {
        var dd = (p._x - x) * (p._x - x) + (p._y - y2) * (p._y - y2);
        if (dd < bd) { bd = dd; best = p; }
      });
      return best;
    }
    function clear() { if (hot) hot._el.classList.remove('is-hot'); hot = null; HDR.tip.hide(); hit.style.cursor = ''; }
    function move(e) {
      var p = nearest(e);
      if (!p) { clear(); return null; }
      if (hot !== p) { if (hot) hot._el.classList.remove('is-hot'); hot = p; p._el.classList.add('is-hot'); }
      hit.style.cursor = o.onPick ? 'pointer' : '';
      HDR.tip.show(e.clientX, e.clientY, function (boxTip) {
        HDR.tip.fill(boxTip, p.label, [{ key: p.key, label: o.valueLabel || '', value: fmtV(p.v) }], o.pickHint);
      });
      return p;
    }
    hit.addEventListener('pointermove', move);
    hit.addEventListener('pointerleave', function () { clear(); armed = null; });
    hit.addEventListener('click', function (e) {
      var p = move(e);
      if (!p || !o.onPick) return;
      // Con el dedo, el primer toque enseña el nombre y el segundo abre la ficha.
      if (e.pointerType === 'touch' && armed !== p.id) { armed = p.id; return; }
      HDR.tip.hide();
      o.onPick(p.id);
    });
  }

  HC.dots = function (box, o) { dotRows(box, o, [{ items: o.items }], true); };
  HC.strips = function (box, o) { dotRows(box, o, o.rows, false); };

  // -------------------------------------------------------------------------
  // Barras ordenadas (HTML): una fila por categoría, tramos por colección o variante
  // -------------------------------------------------------------------------
  HC.bars = function (box, o) {
    box.textContent = '';
    var fmt = o.fmt || HDR.fmt.int;
    var max = o.max || Math.max.apply(null, o.rows.map(function (r) { return r.total; }).concat([1]));
    var list = html('div', 'hc-bars' + (o.dense ? ' hc-bars-dense' : ''), null, box);
    var limit = o.limit && o.rows.length > o.limit ? o.limit : null;
    o.rows.forEach(function (r, i) {
      var row = html(o.onPick && r.id ? 'button' : 'div', 'hc-bar-row', null, list);
      if (row.tagName === 'BUTTON') { row.type = 'button'; }
      else { row.tabIndex = 0; }
      if (limit && i >= limit) row.classList.add('hc-extra');
      if (r.dim) row.classList.add('is-dim');
      if (r.on) row.setAttribute('aria-pressed', 'true');
      var label = html('span', 'hc-bar-label', null, row);
      html('span', 'hc-bar-name', r.label, label);
      if (r.sub) html('span', 'hc-bar-sub', r.sub, label);
      var track = html('span', 'hc-bar-track', null, row);
      var fill = html('span', 'hc-bar-fill', null, track);
      fill.style.width = (r.total / max * 100).toFixed(2) + '%';
      r.segs.filter(function (s) { return s.v > 0; }).forEach(function (s) {
        var seg = html('i', 'hc-seg hc-k-' + s.key, null, fill);
        seg.style.flexGrow = s.v;
      });
      html('span', 'hc-bar-val', r.value !== undefined ? r.value : fmt(r.total), row);
      function show(e) {
        var rect = row.getBoundingClientRect();
        var x = e && e.clientX ? e.clientX : rect.left + rect.width / 2;
        var y = e && e.clientY ? e.clientY : rect.top;
        HDR.tip.show(x, y, function (boxTip) {
          var rows = r.segs.filter(function (s) { return s.v > 0; }).map(function (s) {
            return { key: s.key, label: s.label, value: fmt(s.v) };
          });
          if (rows.length > 1) rows.push({ label: HDR.v().total, value: fmt(r.total) });
          HDR.tip.fill(boxTip, r.tip || r.label, rows, r.note || (o.onPick && r.id ? o.pickHint : null));
        });
      }
      row.addEventListener('pointermove', show);
      row.addEventListener('pointerleave', HDR.tip.hide);
      row.addEventListener('focus', function () { show(null); });
      row.addEventListener('blur', HDR.tip.hide);
      if (o.onPick && r.id) row.addEventListener('click', function () { HDR.tip.hide(); o.onPick(r.id); });
    });
    if (limit) {
      var more = html('button', 'hc-more', o.moreLabel, box);
      more.type = 'button';
      more.setAttribute('aria-expanded', 'false');
      more.addEventListener('click', function () {
        var open = list.classList.toggle('hc-all');
        more.setAttribute('aria-expanded', String(open));
        more.textContent = open ? o.lessLabel : o.moreLabel;
      });
    }
  };

  // -------------------------------------------------------------------------
  // Tabla gemela y tarjeta
  // -------------------------------------------------------------------------
  HC.table = function (box, data) {
    box.textContent = '';
    var wrap = html('div', 'hc-table-wrap', null, box);
    var table = html('table', 'hc-table', null, wrap);
    var head = html('tr', null, null, html('thead', null, null, table));
    data.cols.forEach(function (c, i) { html('th', i && data.num !== false ? 'num' : null, c, head).scope = 'col'; });
    var body = html('tbody', null, null, table);
    data.rows.forEach(function (r) {
      var tr = html('tr', null, null, body);
      r.forEach(function (c, i) { html(i ? 'td' : 'th', i && data.num !== false ? 'num' : null, c, tr); });
    });
  };

  var watched = [];
  var ro = 'ResizeObserver' in global ? new ResizeObserver(function (entries) {
    entries.forEach(function (entry) {
      var w = watched.filter(function (x) { return x.el === entry.target; })[0];
      if (!w) return;
      var width = Math.floor(entry.contentRect.width);
      if (!width || width === w.width) return;
      w.width = width;
      clearTimeout(w.timer);
      w.timer = setTimeout(w.draw, 80);
    });
  }) : null;

  // Crea la tarjeta de una gráfica: título, frase, leyenda, dibujo y su tabla.
  HC.card = function (parent, o) {
    var fig = html('figure', 'hc-card' + (o.wide ? ' hc-wide' : ''), null, parent);
    if (o.id) fig.id = o.id;
    var head = html('figcaption', 'hc-head', null, fig);
    if (o.kicker) html('span', 'hc-kicker', o.kicker, head);
    html('h3', null, o.title, head);
    if (o.desc) html('p', null, o.desc, head);
    if (o.legend && o.legend.length > 1) {
      var lg = html('div', 'hc-legend', null, fig);
      o.legend.forEach(function (l) {
        var item = html('span', 'hc-legend-item', null, lg);
        html('i', 'hc-sw hc-k-' + l.key, null, item);
        html('span', null, l.label, item);
      });
    }
    var plot = html('div', 'hc-plot', null, fig);
    function draw() { o.draw(plot); }
    draw();
    if (ro && o.redraw !== false) {
      watched.push({ el: plot, draw: draw, width: Math.floor(plot.clientWidth) });
      ro.observe(plot);
    }
    if (o.note) html('p', 'hc-note', o.note, fig);
    if (o.table) {
      var foot = html('div', 'hc-foot', null, fig);
      var btn = html('button', 'hc-toggle', o.tableLabels.show, foot);
      btn.type = 'button';
      btn.setAttribute('aria-expanded', 'false');
      var tbl = html('div', 'hc-table-box', null, fig);
      tbl.hidden = true;
      btn.addEventListener('click', function () {
        var open = tbl.hidden;
        if (open && !tbl.firstChild) HC.table(tbl, o.table());
        tbl.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.textContent = open ? o.tableLabels.hide : o.tableLabels.show;
      });
    }
    return fig;
  };

  HC.reset = function () {
    if (ro) watched.forEach(function (w) { ro.unobserve(w.el); });
    watched = [];
  };

  // Leyenda de las tres colecciones de las gráficas.
  HC.laneLegend = function () {
    return HDR.GROUPS.map(function (k) { return { key: k, label: HDR.laneName(k) }; });
  };
  HC.laneSegs = function (by) {
    return HDR.GROUPS.map(function (k) { return { key: k, v: by[k] || 0, label: HDR.laneName(k) }; });
  };
})(window);
