# Revisión: RSWC Racing (Karussell & Moeris Lacus Space)

Fuente: hilo HdR t/230699 (abierto el 18-3-2023), post #1 con las fichas de los dos modelos, y la foto de portada del zine.

## Errores corregidos en el zine (ES y DE)

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Instrucciones, cronógrafo | Subesferas: minutos (9h) y horas (3h) | minutos del crono (6h), 24 h (3h), segundos (9h) | La portada muestra a las 9 una escala 20-40-60 (pequeño segundero), a las 3 una de 8-16-24 (24 horas) y a las 6 una de 15-30-45 (minutos del cronógrafo). Además, #1 explica que la aguja de las 6 es de cronógrafo. Corregido también en `racing_de.typ`. |
| ExoMars | Misión de la ESA y NASA | Misión de la ESA (con Roscosmos) | #1: ExoMars es de la ESA y el módulo de aterrizaje era de Roscosmos. La NASA se retiró de la misión en 2012. El texto alemán ya decía solo «ESA». |

## Cambios en `zines_data.json`

- `case_diameter`: 42 pasa a 42.5. #1 da 42,5 × 47 mm.
- `strap_width`: 22 pasa a 20. #1: «Entre garras: 20mm».

## Verificado y correcto

- **Caja y movimiento**: 316L, 10 ATM, corona roscada RSWC, trasera oil press, Seiko Epson VS75 solar, zafiro plano con AR, BGW9 de grado X1, taquímetro y brazalete macizo con microajuste.
- **Precio**: 132 €.
- **Historia**: Nordschleife con 90 curvas, desde 1927; el GP de 1968 que ganó Stewart con la muñeca fracturada; Schiaparelli en 2016; Moeris Lacus en 7,91° N y 90° E, aprobado por la IAU en 1958; la cita de Aldrin. Todo según #1.

## Dudas que no puedo cerrar

- **«26 km»**: es la longitud de la Nordschleife junto con el GP-Strecke, como dice #1. La Nordschleife sola mide unos 20,8 km.
- **«Se cree que albergó agua y posiblemente vida»**: lo afirma #1, pero es especulativo.
- **Unidades**: el JSON da 280 y 170. No he encontrado la cifra final en el hilo.
