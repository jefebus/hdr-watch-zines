# Revisión: Candino Grand Belize

Fuentes: el hilo del JSON (t/105642, julio de 2018) solo anuncia la marca Candino. La ficha técnica está en «Grand Belize: Presentación completa» (t/86462, enero de 2015) y el precio en «Hilo oficial de reservas» (t/86461).

## Errores corregidos en el zine (`grand_belize.typ`)

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones y Diseño | Caja de 43 mm | 42,5 mm (bisel 44 mm), 12,7 mm de alto | Ficha técnica t/86462: caja 42,5, bisel 44, altura 12,7, largo 50, garras 22. |
| Especificaciones | Luminova BGW9 Swiss Made | Superluminova C3 en bisel, índices y agujas | La ficha dice C‑3 en todo. |
| Especificaciones, Diseño e Instrucciones | Válvula de helio | Eliminada | La ficha no tiene válvula de helio y no se menciona en los hilos. El párrafo de Diseño ahora habla de los 300 m certificados. |
| Especificaciones | Correa integrada acero | Brazalete de acero de 22 mm y correa sailcloth extra | Ficha (brazalete con extensión de buceo) y t/86461 (el precio incluye la correa sailcloth). |

He compilado el zine y todo cabe en sus páginas.

## Cambios en `zines_data.json`

- `price`: null → **1070** (precio de reserva con IVA, t/86461; después de la presentación del prototipo subía a 1.595 €).
- `case_diameter`: 44 → **42,5** (44 es el bisel).
- `strap_width`: 20 → **22**.
- `notes`: quitado «Price not found in thread 105642».

## Verificado y correcto

- Soprod A10 sin fecha con COSC, 300 m, zafiro con AR, bisel unidireccional de 120 pasos con inserto de zafiro, corona roscada, 200 unidades numeradas, trasera mecanizada (4 prototipos), historia 2011 → Basilea 2012 → 2014 → Candino en 2018, recuerdo a Casva.

## Dudas que no puedo cerrar

- **Fecha**: el JSON dice febrero de 2017. Las reservas se abrieron en enero de 2015 y las entregas fueron en julio y agosto de 2018. No sé qué fecha queréis usar aquí; no la he cambiado.
- **`hdr_link`**: apunta al anuncio de Candino (t/105642). Quizá sea mejor la presentación completa (t/86462) o el hilo de reservas (t/86461).
- **Contraportada**: dice que el grabado de la trasera incluye el número de serie de cada calibre. El hilo habla de calibres numerados y de una chapa grabada con el número de serie en la caja de presentación, pero no he confirmado que el número esté en la trasera.
