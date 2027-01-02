#import "../../src/lib.typ": watch_zine

#set document(author: "HdR", title: "RSWC Super Stellar Typhoon")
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
  image("typhoon_front.jpeg", width: 100%, height: 100%, fit: "cover")
  place(top + center, dy: 3mm, box(
    fill: rgb(0, 0, 0, 150),
    inset: 8pt,
    radius: 4pt,
    text(white, stroke: 0.5pt + black)[
      #text(size: 12pt)[*RSWC*]\ 
      #text(size: 10pt)[*Super Stellar*]\ 
      #text(size: 10pt)[*Typhoon*]
    ]
  ))
})#pagebreak()

*ESPECIFICACIONES TÉCNICAS*

- Titanio grado 2 con DLC
- Diámetro: 48 mm
- Lug to lug: 52 mm
- Ancho de asas: 24 mm
- Cristal frontal: Zafiro con AR azul
- Cristal trasero: Zafiro
- Esfera azul tono Aerospace
- Full Super Luminova Swiss azul
- Bisel interno bidireccional (corona 9h)
- Impermeabilidad: 100 metros (10 bar)
- Corona 9h roscada (bisel), 3h a presión (agujas)
- Sin aguja segundera
- Correa militar de tela hecha para el proyecto
- Módulo digital SKMEI 2049
- Módulo analógico Miyota 2035
- Baterías: CR2025 + SR626SW

#pagebreak()

*DESCRIPCIÓN E INSPIRACIÓN*

El RSWC Super Stellar Typhoon nace de la necesidad de crear un 
instrumento de vuelo moderno, preciso y fiable para los pilotos 
del Ejército del Aire y del Espacio. 

La caja de titanio proporciona una ligereza excepcional sin 
sacrificar resistencia estructural. El tratamiento DLC (Diamond-Like Carbon) 
añade una capa de dureza extrema contra fricción y rayaduras.

Módulo Híbrido: El módulo Skmei 2049 proporciona funciones digitales 
críticas (alarma, cronógrafo split, dual time, cuenta regresiva) 
mientras que el movimiento Miyota 2035 garantiza la precisión analógica 
incluso bajo fuerzas G extremas de hasta 9G en la cabina del Typhoon.

#pagebreak()

*VALIDACIÓN EN VUELO REAL*

Antes de la producción en serie, los dos samples se entregaron en mano en la Base Aérea de Albacete (Los Llanos) el 31 de octubre de 2025.

El 4 de noviembre de 2025 los pilotos del Ala 14 los llevaron en vuelos de exhibición con el Eurofighter Typhoon, a todo lo que da el avión (+9G / -3G). Al día siguiente el Typhoon azul volvió a volar en varias salidas.

Resultado: test superado sin ninguna incidencia.

La trasera de serie lleva grabada la fecha de la prueba de vuelo con el Ala 14.

#pagebreak()

*MÓDULO DIGITAL SKMEI 2049*

BOTONES
#v(-0.5em)

- Superior izq: LIGHT, der: START
- Inferior izq: MODE, der: RESET

HOME Y AJUSTE DE HORA
#v(-0.5em)

- Mantén RESET 3 seg. en modo hora para configurar
- MODE selecciona (segundo/minuto/hora/año/mes/día)
- START ajusta valores

ALARMA
#v(-0.5em)

- Mantén RESET 3 seg. para configurar
- MODE selecciona campo, START ajusta
- Activa/desactiva con RESET en modo alarma

CRONÓGRAFO
#v(-0.5em)

- START: iniciar/pausar
- RESET: split (activo) o reiniciar (parado)

#pagebreak()

*MÓDULO DIGITAL (CONTINUACIÓN)*

HORA DUAL
#v(-0.5em)

- Accede con MODE hasta Dual Time
- Mantén RESET 3 seg. para configurar
- MODE selecciona, START ajusta
- Muestra ambas zonas horarias simultáneamente

TIMER (CUENTA REGRESIVA)
#v(-0.5em)

- Accede con MODE hasta Timer
- Mantén RESET 3 seg. para configurar
- MODE selecciona segundo/minuto/hora, START ajusta
- START inicia/pausa cuenta atrás

OTROS
#v(-0.5em)

- LIGHT: retroiluminación de fondo
- Batería CR2025 (3V, duración 2-3 años)

#pagebreak()

*MOVIMIENTO ANALÓGICO MIYOTA 2035*

CARACTERÍSTICAS
#v(-0.5em)

El Miyota 2035 es un movimiento de precisión de cuarzo:
- Estándar de la industria en fiabilidad
- Duración de batería: 24-36 meses, pila SR626SW / 377
- Frecuencia: 32.768 Hz
- Precisión: ±20 segundos/mes

AJUSTE DE HORA
#v(-0.5em)

- Tira de la corona a las 3
- Rota la corona para avanzar/retroceder la hora
- Cuando sea preciso, empuja la corona para confirmar

MANTENIMIENTO
#v(-0.5em)

- No requiere servicio especial durante 2-3 años de uso normal
- No abra la tapa trasera innecesariamente (sella el reloj)

#pagebreak()

#image("typhoon_back.jpeg", width: 100%, height: 50%, fit: "cover")

#place(top + left, dx: 5mm, dy: 45mm, box(width: 100% - 10mm, text(black, size: 7pt)[
Trasera roscada protegida por zafiro

Escarapelas del Consorcio Eurofighter:

España · Italia · Alemania · \ 
Reino Unido
]))

#place(bottom + left, dx: 5mm, dy: -5mm, text(black, size: 7pt)[
_RSWC · Hablemos de Relojes_
])

