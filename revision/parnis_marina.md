# Revisión: Parnis Marina / Marina Militare

Fuentes: hilo HdR t/32745 (abierto el 26-6-2009), post #1, y la ficha del Seagull ST2542 en Caliber Corner.

## Errores corregidos en el zine (`parnis_marina.typ`)

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Seagull ST-2542 manual | ST-2542 automático, perlado | Post #1: «Movimiento automático Seagull ST-2542 decorado perlado». El JSON ya decía `automatic`. |
| Especificaciones | «Reserva: Indicador de marcha visible» | Indicador de reserva de marcha | Redacción. |
| Movimiento | Basado en el ETA 6497, manual, 17 rubíes, 18.000 A/h, 42 h, Côtes de Genève y tornillos azulados | Familia ST25 de diseño propio de Seagull, automático, 34 rubíes, 21.600 A/h, unas 45 h, segundero pequeño e indicador de reserva | Ficha del ST2542. El 6497 es la base del ST36, no del ST25. Lo de las Côtes de Genève y los tornillos azulados no tiene fuente. |
| Movimiento | «Aro metálico garantiza estabilidad con golpes» | El aro metálico sujeta el calibre en la caja | Post #1: «aro de sujeción calibre metálico». |
| Instrucciones | Carga manual de 30-40 vueltas, 42 h | Carga automática; admite cuerda manual; unas 45 h y el indicador muestra la cuerda | Mismo motivo. |

He compilado el zine y todo cabe en sus páginas.

## Cambios en `zines_data.json`

Ninguno.

## Verificado y correcto

- X002 (blanco) y X014 (negro) personalizados, 39,06 € (55 USD) con envío, acero 316L, correa negra símil piel, trasera vista, personalización elegida por encuesta, junio de 2009.

## Dudas que no puedo cerrar

- **Foto de portada**: muestra un Marina Militare con protector de corona y «Automatic» en la esfera. Puede que sea otro modelo de la conjunta y no el X002 personalizado.
- **Triángulo a las 12 y segundero a las 9**: el zine lo dice dos veces, pero en la foto hay un «12» y no he podido ver la esfera del X002 personalizado.
- **`case_diameter` 44 y `water_resist` 10**: no salen en el hilo.
