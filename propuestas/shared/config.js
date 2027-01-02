// Rutas de las propuestas cuando se abren desde el repositorio (o desde GitHub Pages):
// se usan los mismos datos e imágenes que la web publicada, sin copiar nada.
// empaquetar.py sustituye este archivo por otro con las rutas del paquete.
(function (global) {
  'use strict';
  var ROOT = '../../';
  function sfx(z, lang) {
    return lang && lang !== 'es' && z.pdf_langs && z.pdf_langs.indexOf(lang) !== -1 ? '_' + lang : '';
  }
  global.HDR_ASSETS = {
    mode: 'repo',
    data: ROOT + 'zines_data.json',
    folding: ROOT + 'src/folding_schema.svg',
    front: function (z) { return ROOT + encodeURI(z.sourceFolder + '/' + z.id + '_front.jpeg'); },
    back: function (z) { return ROOT + encodeURI(z.sourceFolder + '/' + z.id + '_back.jpeg'); },
    cover: function (z, lang) {
      return ROOT + encodeURI(z.pdfFolder + '/' + z.id + sfx(z, lang) + ' zine-1.png');
    },
    page: function (z, n, lang) {
      return { url: ROOT + encodeURI(z.pdfFolder + '/' + z.id + sfx(z, lang) + ' zine-' + n + '.png') };
    },
    typ: function (z, lang) { return ROOT + encodeURI(z.sourceFolder + '/' + z.id + sfx(z, lang) + '.typ'); },
    pdf: function (z, lang) {
      return { href: ROOT + encodeURI(z.pdfFolder + '/' + z.id + sfx(z, lang) + ' zine.pdf'), download: true };
    }
  };
})(window);
