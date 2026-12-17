# Revisión: RSWC Takamori

Hilos: https://www.hablemosderelojes.com/t/274977 (#1, actualizado con medidas en #1418) y https://www.hablemosderelojes.com/t/275380 (bonus Kiiro).

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Caja: acero 316L, 43,8 mm | 41 mm (43,45 mm con corona) | #1418: «Diámetro de 41mm en caja. Anchura horizontal total 43,45mm (incluida corona)». Los 43,8 eran de la presentación inicial, antes de tener los planos |
| Especificaciones | Lug to lug: 48 mm | 48,5 mm | #1418: «LtL (medida máxima vertical) 48,50mm» |
| Especificaciones | Ancho brazalete: 22/20 mm | 20/18 mm | #1 actualizado: brazalete «medida 20/18»; #1133: «la caja lleva una distancia entre asas de 20mm» |

## Cambios en zines_data.json
- `case_diameter`: 43.8 → 41
- `lug_to_lug`: 48 → 48.5
- `strap_width`: 22 → 20
- `description_es`: «cinco variantes: Murasaki, Aiiro, Akoya, Tsukimi y Bushidō» → «seis variantes: …, Bushidō y Kiiro» (el JSON ya tenía seis modelos)

## Verificado y correcto
- Miyota 9015, 28.800 vph, 42 h; bisel de acero o PVD con inserto cerámico negro y BGW9; esfera de 30,5 mm; corona de 6 mm; lupa opcional; brazalete con ajuste fino de 5 puntos y endlinks hembra; 200 m; tapa grabada al ácido y numerada por color con «Revere Heaven, love mankind».
- Kiiro solo sin lupa (#1 del 275380; #2390).
- Historia: Restauración Meiji, Haitōrei 1876, rebelión de 1877 con 40.000 hombres frente a 70.000, Shiroyama, indulto de 1889, estatua de Ueno.
- Precio 207 € con envío por Yun; 19º aniversario de HdR.

## Dudas que no puedo cerrar
- Grosor 11,8 mm: viene de la presentación inicial y no se repite en la actualización de medidas.
- Unidades por color (68/39/39/96/75/35): no encuentro el recuento en el hilo (está en un Excel enlazado).
- `project_status` «prototyping»: el #1 se editó en octubre de 2026 con «PENDIENTE DE APROBACION POR FABRICANTE Y VIABILIDAD»; no lo cambio.
