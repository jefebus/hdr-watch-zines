#import "../../src/lib.typ": watch_zine

#set document(author: "HdR", title: "Roquina – Skindiver")
#set text(font: "Carlito", size: 7pt, lang: "es")
#set page("a4")

#show heading.where(level: 1): hd => {
  pad(top: 2em, text(10em, align(center, hd.body)))
}

// Paleta muestreada de los anuncios de la marca
#let crema = rgb("#FCEBD1")
#let rojo = rgb("#C53C18")
#let negro = rgb("#13130F")

// Página de contenido (2-7): fondo crema a sangre en el panel (45 x 80 mm),
// imagen opcional en la cabecera y filete rojo, como en los anuncios.
// El título va como contenido ([*Título*]) porque la ficha web lee el texto de este .typ.
// El panel tiene 5 mm de margen interior: por eso todo arranca en (-5mm, -5mm).
// Las imágenes son recortes sin retocar. El estilo vive dentro de la función: un
// #set/#show suelto entre páginas rompería el reparto en 8 paneles de watch_zine.
#let pagina(titulo, img: none, alto: 0mm, body) = {
  place(top + left, dx: -5mm, dy: -5mm,
    rect(width: 45mm, height: 80mm, fill: crema, stroke: none))
  if img != none {
    place(top + left, dx: -5mm, dy: -5mm,
      image(img, width: 45mm, height: alto, fit: "cover"))
  }
  place(top + left, dx: -5mm, dy: -5mm + alto,
    rect(width: 45mm, height: 1mm, fill: rojo, stroke: none))
  set text(fill: negro)
  set par(spacing: 0.9em)
  set list(marker: text(fill: rojo)[•], spacing: 0.62em)
  if img != none { v(alto - 1.5mm) }
  text(size: 8.5pt, upper(titulo))
  parbreak()
  body
}

#show: watch_zine.with(
  digital: json(bytes(sys.inputs.at("digital", default: "false"))),
  draw-border: true
)

///////////////////////////////////////////////////////////////////////////////
// 1) PORTADA
///////////////////////////////////////////////////////////////////////////////
#block({
  place(top + left, image("roquina_skindiver_front.jpeg", width: 45mm, height: 34mm, fit: "cover"))
  place(top + left, dy: 46mm, image("roquina_skindiver_front_black.jpeg", width: 45mm, height: 34mm, fit: "cover"))
  place(top + left, dy: 34mm, rect(width: 45mm, height: 12mm, fill: crema, stroke: (top: 1mm + rojo, bottom: 1mm + rojo)))
  place(top + left, dy: 34mm, box(width: 45mm, height: 12mm, align(center + horizon)[
    #set par(spacing: 0.45em)
    #text(negro, size: 13pt, weight: "bold", tracking: 1pt)[ROQUINA]

    #text(negro, size: 8pt, weight: "bold", tracking: 1.5pt)[SKINDIVER]
  ]))
})
#pagebreak()

///////////////////////////////////////////////////////////////////////////////
// 2) ESPECIFICACIONES TÉCNICAS
///////////////////////////////////////////////////////////////////////////////
#pagina([*Ficha técnica*])[
- Caja: acero 316L pulido
- Diámetro: 39 mm
- Lug to lug: 49,5 mm
- Grosor: unos 14 mm con cristal
- Hermeticidad: 70 m (7 ATM)
- Plexiglás abombado con lupa moldeada en el interior
- Bisel bidireccional sin clics, con inserto de aluminio
- Corona roscada, sin firmar
- Luminiscencia blanca verdosa
- Fecha en rojo a las 3
- Automático Miyota 8215
- 21 rubíes, 21.600 a/h, reserva de marcha de 42 h
- Trasera roscada lobulada
- Correa de caucho FKM: 20 mm, hebilla de 18 mm
- Versiones: Worldtimer y Black
- Edición limitada: 75 unidades de cada versión
]
#pagebreak()

///////////////////////////////////////////////////////////////////////////////
// 3) EL NOMBRE
///////////////////////////////////////////////////////////////////////////////
#pagina([*Tan duro como su nombre*], img: "roquina_skindiver_logo.jpeg", alto: 12mm)[
En _Yo hice a Roque III_ (Mariano Ozores, 1980), la roquina es el golpe especial de un boxeador aficionado: peculiar y contundente.

El nombre suena a roca. Y suena a relojería: Certina, Alpina, Festina… Roquina. En una esfera de los setenta, a nadie le habría extrañado.

Un reloj económico, con personalidad propia y sin complejos.

*El carácter no se mide en milímetros.*
]
#pagebreak()

///////////////////////////////////////////////////////////////////////////////
// 4) LA ÉPOCA
///////////////////////////////////////////////////////////////////////////////
#pagina([*La relojería de barrio*], img: "roquina_skindiver_strap.jpeg", alto: 20mm)[
Años setenta. En el escaparate brillan Mortima, Sicura, Kelton o Difor: relojes deportivos, alegres y asequibles, para la playa, la piscina y las vacaciones.

Mortima, de Morteau, junto a la frontera suiza, es la referencia directa del Skindiver. Hacía relojes de batalla, pero con mucha personalidad.

Este no imita un reloj viejo. Es el que podrías haber estrenado entonces: la pátina la pones tú.
]
#pagebreak()

///////////////////////////////////////////////////////////////////////////////
// 5) CONSTRUCCIÓN
///////////////////////////////////////////////////////////////////////////////
#pagina([*Plástico, y a mucha honra*], img: "roquina_skindiver_profile.jpeg", alto: 20mm)[
*Plexiglás.* Abombado y cálido, con la lupa moldeada en su cara interior. Encaja bien los golpes y los arañazos leves salen puliendo.

*Aro de expansión.* Un aro metálico tensa el cristal contra la caja y asegura la estanqueidad.

*Bisel.* De aluminio. Gira en ambos sentidos, sin clics y con cierta resistencia.

*Agua.* Para nadar, no para bucear. Evita el agua muy caliente y no toques la corona bajo el agua.
]
#pagebreak()

///////////////////////////////////////////////////////////////////////////////
// 6) DOS VERSIONES
///////////////////////////////////////////////////////////////////////////////
#pagina([*Dos versiones*], img: "roquina_skindiver_bezel.jpeg", alto: 20mm)[
*Black.* Esfera negra. Lleva el triángulo del bisel al minutero y lee el tiempo transcurrido.

*Worldtimer.* Esfera azul y bisel de ciudades:

- Lleva tu ciudad a la aguja horaria. En España, #box[PARIS-ROME].
- Lee en la esfera la hora que señala cada ciudad.
- Cada pareja comparte cifra, con doce horas de diferencia.

SKAGWAI o TOKIO se escriben como en los biseles de época. No se cuenta el horario de verano.
]
#pagebreak()

///////////////////////////////////////////////////////////////////////////////
// 7) LA ESFERA
///////////////////////////////////////////////////////////////////////////////
#pagina([*La esfera habla*], img: "roquina_skindiver_dial.jpeg", alto: 24mm)[
En los setenta, la esfera era también un anuncio. Esta recupera aquel lenguaje:

*Roquimatic.* Su forma de decir «automático», como el Gyromatic de Girard-Perregaux o el Powerwind de Mido.

*Unbreakable Mainspring.* El «muelle real irrompible» del que presumían los relojes de antaño.

*de Luxe.* Otra fórmula clásica de la época, con significado propio en Roquina.
]
#pagebreak()

///////////////////////////////////////////////////////////////////////////////
// 8) CONTRAPORTADA
///////////////////////////////////////////////////////////////////////////////
#block(width: 45mm, height: 80mm, {
  place(top + left, rect(width: 45mm, height: 80mm, fill: crema, stroke: none))
  place(top + left, image("roquina_skindiver_back.jpeg", width: 45mm, height: 40mm, fit: "cover"))
  place(top + left, dy: 40mm, rect(width: 45mm, height: 1mm, fill: rojo, stroke: none))
})

#place(top + left, dx: 5mm, dy: 44mm, box(width: 35mm, text(negro, size: 7pt)[
  #set par(spacing: 0.9em)
  #text(size: 8.5pt)[*EL BUZO Y SU PEZ*]

  El submarinista esquelético y su pez adornaban las traseras de muchos relojes deportivos de la época, como los Mortima.

  _To be serviced with care and love by a qualified watchmaker_: que lo cuide un buen relojero.
]))

#place(bottom + left, dx: 5mm, dy: -5mm, text(negro, size: 7pt)[
_Roquina · Hablemos de Relojes_
])
