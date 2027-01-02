#import "../../src/lib.typ": watch_zine

#set document(author: "HdR", title: "RSWF Ichi – Rising Sun Watch Forum")
#set text(font: "Carlito", size: 7pt, lang: "es")
#set page("a4")

#show heading.where(level: 1): hd => {
  pad(top: 2em, text(10em, align(center, hd.body)))
}

#show: watch_zine.with(
  digital: json(bytes(sys.inputs.at("digital", default: "false"))),
  draw-border: true // draw border boxes in printing mode
)

// cover
#block({
  image("ichi_front.jpeg", width: 100%, height: 100%, fit: "cover")
  place(top + center, dy: 3mm, box(
    fill: rgb(0, 0, 0, 150),
    inset: 8pt,
    radius: 4pt,
    text(white, stroke: 0.5pt + black)[
      #text(size: 12pt)[*RSWF*]\ 
      #text(size: 10pt)[*Ichi*]
    ]
  ))
})#pagebreak()

*ESPECIFICACIONES TÉCNICAS*
- Base: Orient Mako azul
- Movimiento automático Orient 46943, día y fecha
- Sin cuerda manual ni parada de segundero
- Cristal mineral
- Esfera personalizada con el logo RSWF y la grafía いち
- Grabado en el canto: «P.Izquierdo para RSWF»
- Armis original y correa Hirsch azul de fibra de carbono
- Resistencia al agua: 200 metros (especificación Orient Mako)
- Caja, papeles y garantía internacional de Orient

#pagebreak()

*DESCRIPCIÓN DEL RELOJ*

El RSWF Ichi fue el primer reloj personalizado del foro, 
cuando todavía se llamaba RSWF (The Rising Sun Watch 
Forum), el foro de relojes japoneses en español del 
que nació HdR.

Partiendo de un Orient Mako azul, se personalizó la 
esfera con el logo del foro y la grafía japonesa いち, 
y se grabó el canto de la caja.

Precio: unos 200 €, 30 € por debajo del PVP del Mako 
en España. Reservas hasta el 11 de junio de 2007.

#pagebreak()

*EL ORIENT MAKO*

La base del proyecto es el Orient Mako, un reloj diver 
automático japonés reconocido por su excelente calidad 
y fiabilidad.

El Mako de entonces montaba el calibre Orient 46943: 
automático, con día y fecha, sin cuerda manual ni 
parada de segundero.

Su caja de acero inoxidable y resistencia de 200 metros 
lo convierten en un reloj versátil para uso diario y 
actividades acuáticas.

Se mantuvieron las agujas originales: pocas agujas 
encajan en el calibre del Mako, y las originales eran 
las que mejor quedaban.

#pagebreak()

*LA HISTORIA DEL PROYECTO*

La primera idea fue modificar un Seiko SKX007 con 
Bill Yao, pero Yao ya no aceptaba encargos de relojes 
completos.

Pedro Izquierdo, relojero con taller propio y bien 
provisto de piezas para Orient, propuso personalizar 
desde cero un Orient Mako. Él se encargó de la esfera 
y del grabado.

No se numeraron: el número de serie encarecía mucho 
el grabado. Y la tapa ya venía grabada por Orient, así 
que el texto fue al canto de la caja.

#pagebreak()

*ICHI: EL PRIMERO*

RSWF nació en 2007 como foro de relojes japoneses en 
español. Con los años amplió su temática y pasó a 
llamarse Hablemos de Relojes.

«Ichi» (いち) significa «uno» en japonés: el primer 
reloj del foro, y el primero de una larga tradición 
de proyectos en HdR.

#pagebreak()

*INSTRUCCIONES DE USO*

El movimiento automático Orient no tiene cuerda manual. 
Para un uso óptimo, llevar el reloj al menos 8 horas 
al día.

Si el reloj está detenido, agitar suavemente en 
movimientos circulares durante 30 segundos para 
activar el rotor automático.

*Importante:* No cambiar la fecha entre las 21:00 y 
03:00 para evitar dañar el mecanismo de calendario.

Para mantener la precisión óptima, se recomienda 
revisión cada 3-5 años por un relojero cualificado.

#pagebreak()

#image("ichi_side.jpeg", width: 100%, height: 50%, fit: "cover")

#place(top + left, dx: 5mm, dy: 45mm, box(width: 100% - 10mm, text(black, size: 7pt)[
El canto de la caja lleva grabado «P.Izquierdo para RSWF». 
El primer reloj personalizado del foro, cuando aún se 
llamaba The Rising Sun Watch Forum.
]))

#place(bottom + left, dx: 5mm, dy: -5mm, text(black, size: 7pt)[
_RSWF · Hablemos de Relojes_
])
