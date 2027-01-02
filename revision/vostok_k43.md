# Revisión: Vostok K43

Fuentes: hilo HdR t/100300 (abierto el 2-2-2017), ficha de Meranom citada en el hilo (#289, #343).

## Errores corregidos en el zine (`vostok_k43.typ`)

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Movimiento: Vostok 2415B | Vostok 2415 | La trasera dice «Calibre automático Vostok 2415» (#66). |
| Especificaciones | (no figuraban) | Caja Retro 540, 42 mm sin corona; cristal mineral; 2 atm; 75 unidades numeradas | #89, #113, #289 (Meranom: 42 mm, asas de 20, 2 atm), #343 (cristal de silicato), #432, #125. |
| 75 aniversario | «K por Kama, 43 por 1943» | El K43 de 1943 fue el primer reloj de la factoría | Lo de «K por Kama» no tiene fuente; el hilo solo habla del K43 de 1943 (#86). |
| Agujas | Movimiento 2415B bidireccional | 2415 automático, sin fecha | El rotor del 2415 carga en un solo sentido. |
| Instrucciones | Bidireccional; *hacking seconds* | Rotor de carga en un sentido; sin parada de segundero | El 2415 no para el segundero. |
| Instrucciones | «Empujar cuando segundera pase por 12» | «Empujar firmemente al terminar» y nota de 2 atm | Sin *hacking* no tiene sentido sincronizar así. Con 2 atm conviene avisar del agua. |

He compilado el zine y todo cabe en sus páginas.

## Cambios en `zines_data.json`

- `movement_type`: manual → **automatic** (2415 automático; el propio JSON lo contradecía).
- `water_resist`: 200 → **20** (2 atm según Meranom, #289).
- `strap_width`: null → **20** (#115, #289).
- `units`: 50 → **75** (#125: tirada de 75 unidades numeradas).

## Verificado y correcto

- Precio 172 € (179 USD + 6 de envío, #1), febrero de 2017, 42 mm, esfera con tipografía eslava y logo ЧЧЗ, agujas catedral, corona cebolla firmada, trasera con estrella y amanecer, correa y hebilla firmadas, venta por Meranom.

## Dudas que no puedo cerrar

- **Unidades totales**: Meranom fabricó 100 (#303): 75 numeradas para HdR y 25 sin grabado, y luego vendió también numeradas sobrantes (#422–#430). Pongo 75, que es la serie HdR.
- **Foto de contraportada**: muestra una trasera con cristal y el movimiento a la vista, no la trasera grabada con estrella del K43 que describe el texto. Quizá sea de un Retro de serie.
- **Grosor 12 mm**: sale de la reseña de Worn & Wound del Retro de 44 mm (#87), no del 540 de 42 mm.
