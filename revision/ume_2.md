# Revisión: RSWC UME Tipo 2

Fuentes: hilo HdR t/238801, posts #1, #236, #246 y #388 de manrique, y #213 de Gasparacha. También el manual del NH34 (Unimatic) y la foto de la trasera del propio zine.

## Errores corregidos en el zine (`ume_2.typ`)

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | (no figuraba) | Fecha a las 3 | #246: «el Tipo1 la lleva a las 6 y el Tipo2… a las 3». |
| Especificaciones | Luminiscencia: Superluminova | Superluminova BGW9, también en la aguja GMT | #388. |
| Especificaciones | Diámetro, largo y grosor en tres apartados | Agrupados en «Medidas» | Para que quepa la fecha; los valores no cambian. |
| Instrucciones | La primera posición ajusta la aguja GMT | Primera posición: en sentido horario, aguja GMT; en antihorario, fecha | Así funciona el NH34 según su manual. |
| Instrucciones | Hora en segunda posición | Añadido que el segundero se detiene | El NH34 para el segundero. |

He compilado el zine y todo cabe en sus páginas.

## Cambios en `zines_data.json`

- `ume_2.complications`: `["gmt"]` → `["gmt", "date"]`.

## Verificado y correcto

- Precio 82 €: el pack Tipo 1 + Tipo 2 costaba 180 € (#236) y el Tipo 1, 98 €. Solo se vendía junto con el Tipo 1.
- Medidas y cristal iguales a los del Tipo 1 (#1). Tapa con escudo y lema de la UME (#1 y la foto).

## Dudas que no puedo cerrar

- **«Molde propio Astar»**: la misma duda que en el Tipo 1. #213 confirma que el molde es exclusivo de Astar y que el bisel es el del San Martin.
- **Bisel**: en la foto de portada parece una escala de 12 h, como en el Tipo 1, pero no lo he confirmado en el hilo.
