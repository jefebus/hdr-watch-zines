# Revisión: RSWC UME Tipo 1

Fuentes: hilo HdR t/238801 (páginas 1–3 en raw), foto de la trasera del propio zine (`ume_1_back.jpeg`), Caliber Corner y manual Epson/Orient del calibre, Ministerio de Defensa (UME), Benrus / Worn & Wound (Type I).

## Errores corregidos en el zine (`ume_1.typ`)

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Movimiento: Orient YN55A | Epson YN55A (base Orient F6722) | El YN55A es un calibre Seiko Epson sin marca, versión del Orient F6722. La trasera dice «YN55». El JSON ya ponía `movement_company: Seiko Epson`. |
| Especificaciones | (no figuraba) | Calendario: fecha a las 6 | manrique #246: «el Tipo1 la lleva a las 6». Ulukai #224: «ambos modelos tienen fechador». El YN55A tiene fecha. |
| Especificaciones | Tapa: Roscada | Roscada, grabada con el lema de la UME | La foto de la trasera muestra «UNIDAD MILITAR DE EMERGENCIAS · PERSEVERANDO PARA SERVIR». |
| Especificaciones | Bisel: Cerámico | Cerámico, escala 12 h | Se ve en la foto de portada (números 2–10). |
| Misión y capacidades | Lista con «Desactivación de explosivos» | Incendios forestales, inundaciones y temporales, terremotos y erupciones, búsqueda y rescate, riesgos tecnológicos y NBQR | La desactivación de explosivos no figura entre las capacidades de la UME. La lista nueva sigue el historial oficial de Defensa. |
| Misión y capacidades | La Palma en 2022 | 2021 | La erupción y la intervención de la UME fueron entre septiembre y diciembre de 2021. |
| Referencias históricas | Inspirado en relojes de la Segunda Guerra Mundial y de los años 60 y 70 | Inspirado en el Benrus Type I (MIL-W-50717, 1972–1980). Explica la «Clase A» de la tapa | El hilo (#76, #93, #102) y la tapa («TIPO 1 CLASE A») apuntan al Benrus Type I, no a relojes de la IIGM. |
| Instrucciones | Solo ajuste de hora en 2.ª posición | Corona en 1.ª posición: fecha. En 2.ª: hora con parada de segundero | El YN55A tiene fecha y parada de segundero (*hacking*). |

He compilado el zine con Typst y todas las páginas caben.

## Cambio en `zines_data.json`

- `ume_1.complications`: `[]` → `["date"]`.

## Verificado y correcto

- Precio 98 €: post #1 y Gasparacha #218.
- Unidades 160 y fecha diciembre de 2023: grabado en la trasera («FABRICADOS 160 · DICIEMBRE 2023»). En el post #1, «Fabricados 125» era orientativo.
- Medidas 40/43 mm, 49,8 mm y 14,4 mm, correa de 20 mm: posts #1 y #36.
- Cristal de zafiro con triple antirreflejo interior, 200 m, corona y tapa roscadas: post #1.
- Caja arenada: posts #1 y #55.
- UME creada en 2005 (7 de octubre); Filomena (2021) y terremoto de Turquía (2023).

## Dudas que no puedo cerrar

- **«Molde propio Astar»**: es lo que dice el post #1. Gasparacha (#213) añade que todo es «calidad San Martin», con el mismo bisel y distinta tapa, y las medidas coinciden con el San Martin SN0123-G. No lo cambio, pero quizá la caja sea la del San Martin.
- **Fecha a las 6**: en la foto de portada no se ve claramente; según #234, los calendarios se «camuflaron». Si alguien lo confirma con el reloj delante, mejor.
- **UME Tipo 2** (no revisado aún): su JSON tampoco tiene `date` (#246: fecha a las 3), y su zine comparte buena parte del texto, así que probablemente arrastre los mismos fallos de capacidades e instrucciones.
