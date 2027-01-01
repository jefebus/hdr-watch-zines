# Revisión: RSWC Majetek (Fuerza Aérea Checoslovaca)

Fuente: hilo HdR t/233295 (abierto el 29-6-2023), posts #1, #26, #495 y #526. Los datos históricos dudosos los he contrastado con las páginas de la RAF y de Wikipedia sobre el 312 Squadron y Karel Kuttelwascher.

## Errores corregidos en el zine

Sin cambios en el texto: Jefebus decidió mantener lo que dice el hilo (post #1) aunque no coincida con otras fuentes históricas (fecha de formación del 312, escuadrón de František, avión de Kuttelwascher).

## Cambios en `zines_data.json`

- `models` y `units`: solo figuraba «Escuadrón 312» con 50 unidades. Faltaba el Piloto Checo (dial negro), que era el modelo principal, también de 50 unidades (#1). Ahora: `["Piloto Checo", "Escuadrón 312"]` y `[50, 50]`.

## Verificado y correcto

- **Especificaciones**: 40 mm, corona roscada RSWC, ST17, zafiro con AR, 100 m, piel de 22 mm y hebilla grabada.
- **Versiones**: Piloto Checo negro con C3 y Escuadrón 312 granate con BGW9 (#26, #495). Leyendas en checo y en inglés, león alado en la subesfera del 312.
- **Precio**: 113 € (el 312 costaba 75 € dentro del pack).
- **Historia del reloj Majetek** (Longines, Lemania y Eterna): según #1.

## Dudas que no puedo cerrar

- «Resistencia: 100m. No sumergir en agua» en las instrucciones es contradictorio. Lo he dejado porque puede ser una recomendación prudente.
- «Escuadrón checoslovaco más condecorado de la RAF»: lo dice #1, pero no lo he podido verificar.
- **Grosor**: el JSON da 11,5 mm (`case_height`). No aparece en el hilo.
