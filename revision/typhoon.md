# Revisión: RSWC Super Stellar Typhoon

Fuente: hilo HdR t/261117 (abierto el 9-6-2025), posts #1, #393, #521, #703, #1210, #1245, #1257, #1325, #1384, #1395, #1549, #1715, #1794, #1889 y #2016.

## Errores corregidos en el zine

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Corona a las 9 roscada | Corona 9h roscada (bisel), 3h a presión (agujas) | Solo la del bisel es roscada; la de las 3 va a presión (#1741: «La corona del ajuste de hora no va roscada porque no es necesario»; #2020). Corregido tras la revisión con Jefebus: en la primera versión puse las dos roscadas por error. |
| Especificaciones | (no aparece) | Sin aguja segundera | #1: «hemos querido prescindir de la aguja segundera». |
| Especificaciones | Correa de nylon azul con hebilla de titanio | Correa militar de tela hecha para el proyecto | Se presentó con una NATO gris. Al final se entregó con una correa militar de tela con hebilla, fabricada solo para este proyecto (#1549, #1889). El hilo no confirma que la hebilla sea de titanio (#2108 lo pregunta). |
| Validación en vuelo | Pruebas a 9G, cambios de presión, de +40 a -50 °C, vibración de los EJ200, radiación a 11.000 m. «Aprobado con Excelencia». | Samples entregados en Los Llanos el 31-10-2025. Volaron el 4-11-2025 en vuelos de exhibición, a +9G/-3G. Al día siguiente el azul volvió a volar. Test superado sin incidencias. La trasera de serie lleva grabada la prueba. | Solo la prueba a 9G tiene fuente (#1245). La presión, las temperaturas, la vibración y la radiación no aparecen en el hilo. Fechas y resultado: #1210, #1245, #1257 y #1325. Texto de la trasera: #1384, #1395 y #1794. |
| Miyota 2035 | Calibre rotor de máxima confiabilidad | Estándar de la industria en fiabilidad | Un 2035 de cuarzo no tiene rotor. «Industry standard» es la expresión de #1. |
| Miyota 2035 | durante 2-3 de uso normal | durante 2-3 años de uso normal | Faltaba la palabra. |
| Trasera | Trasera protegida por zafiro | Trasera roscada protegida por zafiro | #1. |

## Cambios en `zines_data.json`

Ninguno. Están bien el precio (155 €), 48 mm, 24 mm, 52 mm de L2L, 100 m, los módulos SKMEI 2049 y Miyota 2035, y junio de 2025.

## Verificado y correcto

Titanio grado 2 con DLC, zafiro plano con AR azul, esfera azul «tono Aerospace», Super Luminova Swiss azul, bisel interno bidireccional, funciones del 2049 (alarma, crono con split, dual time y cuenta atrás) y escarapelas de los cuatro países del consorcio en la trasera.

## Dudas que no puedo cerrar

- **Pila del módulo digital**: el zine dice CR2025, pero submariner escribe CR2016 en #521, antes de la producción. Conviene mirar las instrucciones o el manual de cambio de pilas de @Omega1.
- **Unidades**: el JSON dice 130. #703 da 247 relojes en total entre Typhoon y Ala 14, más los 35 donados. Con 115 Ala 14 (los packs) salen unos 132 Typhoon. No hay una cifra final exacta en el hilo.

## Versión alemana (`typhoon_de.typ`)

Corregida igual que la española: coronas a las 9 y a las 3, sin segundera, correa militar de tela, prueba de vuelo real con fechas en lugar de la lista inventada, «Industriestandard» en vez de «Rotorkaliber» y fondo atornillado.

- Versión DE: «Verschraubte Kronen» → «Krone 9h verschraubt (Lünette), 3h Drückkrone (Zeiger)» y errata «Zweiweglinnet» → «Zweiweg-Lünette».
