# Revisión: RSWC Super Stellar World Timer

Fuente: hilo HdR t/249259 (el mismo del Cosmotemp), posts #1, #65, #215, #698, #1549 y #1654, y la foto de la trasera del zine.

## Errores corregidos en el zine

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Tapa trasera roscada grabada | Trasera grabada con 4 tornillos | #1 «Fondo atornillado» y #1654. En la foto se ven los cuatro tornillos. |
| Especificaciones | Correa acero con ajuste rápido | Brazalete macizo con cierre tipo Citizen | #1 y #698. |
| Trasera | Grabado inspirado en mapas antiguos y rutas de exploración | Mapamundi y el lema «The world in your hands, time on your wrist» | Es lo que se ve en la foto de la trasera. |

## Cambios en `zines_data.json`

Ninguno. Están bien los 85 €, el SKMEI 1338, las 28 zonas, el cronógrafo a la centésima, la cuenta atrás, la alarma con señal horaria y los 11 mm de grosor (#1549).

## Verificado y correcto

- La pila es CR2025 (#215 y #1654).
- «Primer RSWC completamente digital» vale: se presentó a la vez que el Cosmotemp, pero el Cosmotemp es ana-digi.

## Dudas que no puedo cerrar

- **Lista de zonas**: el zine da 25 husos (de UTC-12 a UTC+12) para un módulo de 28 zonas. Las ciudades parecen genéricas, no las del módulo. Habría que comprobarlas con el manual del 1338.
- **Diámetro**: el JSON pone 37 mm, igual que el Cosmotemp. El hilo no da la medida del World Timer, y #2222 sugiere que es algo más pequeño.
- **Instrucciones**: los nombres de los botones (LED/SET, FUNCTION, COMMAND, ADJUST) y los pasos no se pueden comprobar con el hilo.
