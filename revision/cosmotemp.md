# Revisión: RSWC Super Stellar Cosmotemp

Fuente: hilo HdR t/249259 (abierto el 15-9-2024), posts #1, #65, #151, #215, #698, #1545, #1549, #1654, #2384, #2447, #2669 y #2720.

## Errores corregidos en el zine

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Tapa trasera roscada grabada | Trasera grabada con 4 tornillos | #1 «Fondo atornillado», #65 y #1654: «atornillada con cuatro tornillos». |
| Especificaciones | Correa de acero sólido con ajuste rápido | Brazalete macizo con cierre tipo Citizen | #1 y #698: es el San Martin del Iberia con un cierre tipo Citizen anadigi. |
| Especificaciones | Módulo digital SKMEI 2198 | Ana-digi SKMEI 2198 + recambio | Tiene agujas: #2384, #2447 («solo la horaria y la minutera» llevan lume), #2669 y #2720. #1 incluye un módulo de recambio. |
| Primeros digitales | El primer reloj completamente digital de RSWC | Con el World Timer, abre la línea Super Stellar: los primeros RSWC con pantalla | Se presentaron juntos como los primeros RSWC digitales (#1). No es totalmente digital. |
| Primeros digitales | Tributo a los Casio digitales clásicos | Tributo al Citizen Ana-Digi-Temp, con esfera rediseñada | #1: se homenajea al Citizen Ana-Digi-Temp y se mantiene su caja. El homenaje a Casio es el World Timer. |
| Años 80 | cronógrafo de precisión milimétrica | a la milésima de segundo | Error de unidad. |
| Batería | CR2016 o CR2025 | CR2016 | #215 y #1654: Cosmotemp CR2016, World Timer CR2025. |
| Trasera | tapa roscada | tapa atornillada | Igual que arriba. |

También he compactado algunas líneas de especificaciones (calendario, dual time, luz e indicador de batería) para que no se salgan de la página.

## Cambios en `zines_data.json`

- `movement_type`: `digital` pasa a `anadigi`.
- `case_height`: 11 pasa a 10.7. El 11 es el grosor del World Timer (#1549). Los planos del Cosmotemp dan 10,7 (#151), y #1545 lo estima en 10,5.
- `description_es`: «Homenaje a los Casio clásicos» pasa a «Homenaje al Citizen Ana-Digi-Temp».

## Verificado y correcto

316L, zafiro con AR interno, 5 ATM (los planos ponían 3 por error, #1), cronógrafo a la milésima, termómetro, segunda zona horaria, alarma con señal horaria, 105 €, trasera de temática cósmica y año 2024.

## Dudas que no puedo cerrar

- **Rango del termómetro** (-10 a +50 °C), **cuenta atrás**, «automático hasta 2099» y **duración de la pila**: no aparecen en el hilo. La lista de funciones de #1 no incluye cuenta atrás, pero el JSON y el zine sí. Habría que comprobarlo con el manual del 2198.
- **Mes**: el JSON dice septiembre de 2024 (la presentación). Las entregas fueron en mayo de 2025.

## Versión alemana (`cosmotemp_de.typ`)

Corregida igual que la española: fondo con 4 tornillos, brazalete con cierre tipo Citizen, ana-digi con módulo de recambio, homenaje al Citizen Ana-Digi-Temp en lugar de a Casio, «Tausendstelsekunde» en lugar de «Millimeterpräzision» y CR2016.
