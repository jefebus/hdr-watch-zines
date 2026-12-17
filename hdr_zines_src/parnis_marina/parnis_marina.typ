#import "../../src/lib.typ": watch_zine

#set document(author: "HdR", title: "Parnis Marina Militare")
#set text(font: "Carlito", size: 7pt, lang: "es")
#set page("a4")

#show heading.where(level: 1): hd => {
  pad(top: 2em, text(10em, align(center, hd.body)))
}

#show: watch_zine.with(
  digital: json(bytes(sys.inputs.at("digital", default: "false"))),
  draw-border: true
)

// cover
#block({
  image("parnis_marina_front.jpeg", width: 100%, height: 100%, fit: "cover")
  place(top + center, dy: 3mm, box(
    fill: rgb(0, 0, 0, 150),
    inset: 8pt,
    radius: 4pt,
    [
      #text(white, size: 12pt, stroke: 0.5pt + black)[*Parnis*]\ 
      #text(white, size: 10pt, stroke: 0.5pt + black)[*Marina / Marina Militare*]
    ]
  ))
})
#pagebreak()

*ESPECIFICACIONES TÉCNICAS*

- Modelos: X002 (dial blanco), X014 (dial negro)
- Movimiento: Seagull ST-2542 automático, perlado
- Caja: Acero 316L
- Trasera: Vista con aro metálico
- Correa: Símil piel negra
- Indicador de reserva de marcha
- Dial: Personalizado HdR
- Año: 2009
#pagebreak()

*INSPIRACIÓN ITALIANA CLÁSICA*

Junio 2009: nace proyecto Parnis Marina/Marina 
Militare. Inspiración directa relojes Panerai 
italianos Marina Militare. Estética militar 
mediterránea con alma asiática.

Diseño minimalista elegante: números arábigos grandes, 
pequeños segundos a las 9, triángulo a las 12. 
Manecillas espada características. Proporciones 
heredadas modelos italianos históricos.

Personalización HdR logró dial único sin perder 
esencia original. Compra conjunta democratizó acceso 
estética premium marina militar mediante producción 
coordinada desde Asia.

#pagebreak()

*MOVIMIENTO SEAGULL ST-2542*

El ST-2542 es un calibre automático de la familia 
ST25, diseñado y fabricado por Tianjin Seagull. 
34 rubíes, 21.600 A/h, unos 45 horas de reserva, 
segundero pequeño e indicador de reserva de marcha.

Decoración perlada visible a través de la trasera. 
Calibre robusto y fiable, pensado para un servicio 
prolongado.

Trasera vista permite admirar mecánica completa. 
Un aro metálico sujeta el calibre dentro de la caja. 
Rotor y volante a la vista. Hipnótico espectáculo 
mecánico accesible.

#pagebreak()

*PANERAI Y MARINA MILITARE*

Antes Segunda Guerra Mundial, Marina Militare italiana 
necesitaba relojes sumergibles precisos. Panerai 
recibió encargo fabricar instrumentos funcionales 
para comandos submarinos.

Radiomir original 1936: caja cushion característica, 
números sandwich luminosos, cristal fijo sin bisel. 
Diseño revolucionario dictado por función pura: 
legibilidad máxima oscuridad total submarina.

Legado Panerai inspira incontables homenajes. Parnis 
Marina captura esencia diseño histórico: proporciones 
auténticas, dial minimalista, manecillas espada. 
Acceso democratizado a icono relojero italiano.

#pagebreak()

*DIAL PERSONALIZADO HdR*

Diseño ganador votado comunidad. Logotipo HdR 
integrado sutilmente sin romper armonía italiana 
original. Tipografía serif elegante, posicionamiento 
equilibrado.

Dos versiones: dial blanco puro contraste máximo, 
dial negro elegante militar. Ambas comparten diseño 
personalización idéntico. Color tinta ajustado 
según fondo para legibilidad perfecta.

Pequeños segundos a las 9 con números 15-30-45-60. 
Triángulo luminoso a las 12. Manecillas espada 
anchas con superlume. Estética militar funcional 
pura: nada superfluo, todo necesario.

#pagebreak()

*INSTRUCCIONES DE USO*

*Carga:* Automática con el movimiento de la muñeca. 
Admite cuerda manual girando la corona (20-30 vueltas). 
Reserva unas 45 horas; el indicador muestra la cuerda 
restante.

*Ajuste hora:* Tirar corona una posición. Girar para 
ajustar hora. Empujar corona al terminar.

*Pequeños segundos:* Subesfera a las 9 muestra segundos. 
Permite verificar reloj funcionando observando oscilación 
constante.

*Trasera vista:* Admirar movimiento sin abrir. Evitar 
golpes. Limpiar cristal trasero con paño suave.

#pagebreak()

// back cover
#block({
  image("parnis_marina_back.jpeg", width: 100%, height: 50%, fit: "cover")
})

#place(top + left, dx: 5mm, dy: 45mm, box(width: 100% - 10mm, text(black, size: 7pt)[
 Inspirado en clásicos italianos 
Panerai Marina Militare. Movimiento Seagull ST-2542.
]))

#place(bottom + left, dx: 5mm, dy: -5mm, text(black, size: 7pt)[
_Parnis · Hablemos de Relojes_
])
