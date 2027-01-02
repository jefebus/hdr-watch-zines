// Dónde están los datos y las imágenes: todo sale de los mismos archivos del repositorio
// (zines_data.json, las fotos de hdr_zines_src y las páginas y PDF de "HdR zines").
(function (global) {
  'use strict';
  var V = '?v=2';   // mismo sufijo que ya usaban las páginas: obliga a refrescar las imágenes antiguas
  function sfx(z, lang) {
    return lang && lang !== 'es' && z.pdf_langs && z.pdf_langs.indexOf(lang) !== -1 ? '_' + lang : '';
  }
  global.HDR_ASSETS = {
    data: 'zines_data.json',
    front: function (z) { return encodeURI(z.sourceFolder + '/' + z.id + '_front.jpeg') + V; },
    back: function (z) { return encodeURI(z.sourceFolder + '/' + z.id + '_back.jpeg') + V; },
    cover: function (z, lang) { return encodeURI(z.pdfFolder + '/' + z.id + sfx(z, lang) + ' zine-1.png') + V; },
    page: function (z, n, lang) {
      return { url: encodeURI(z.pdfFolder + '/' + z.id + sfx(z, lang) + ' zine-' + n + '.png') + V };
    },
    typ: function (z, lang) { return encodeURI(z.sourceFolder + '/' + z.id + sfx(z, lang) + '.typ'); },
    pdf: function (z, lang) {
      return { href: encodeURI(z.pdfFolder + '/' + z.id + sfx(z, lang) + ' zine.pdf') };
    }
  };
})(window);
