# Revisión: RSWC Supersharkomatic

Hilos: https://www.hablemosderelojes.com/t/244542 (#1, negro) y https://www.hablemosderelojes.com/t/252930 (Special Edition azul, «44 UNIDADES»).

| Dónde | Antes | Ahora | Motivo |
|---|---|---|---|
| Especificaciones | Bisel de aluminio bi-direccional, 120 pasos | unidireccional, 120 pasos | Astar no podía centrar un bidireccional de 120 clics: «El bisel será unidireccional y de 120 clicks» (#1740). La ficha de la Special Edition ya dice unidireccional |
| Diseño y herencia | El bisel bi-direccional de 120 pasos | El bisel unidireccional de 120 pasos | Igual |
| Cierre | Serie limitada de 150 unidades, con dos variantes Cyclops «Original» y Standard | 150 unidades en negro y una edición final de 44 en azul sunray, ambas con o sin cyclops | Incluye la Special Edition azul, que el JSON ya cuenta |

## Cambios en zines_data.json
La entrada parecía copiada de otro reloj (cushion de 44 mm con NH35). El hilo dice otra cosa:
- `case_diameter`: 44 → 41
- `movement_id`: NH35 → PT5000; `movement_company`: Seiko → HK Precision Technology; `lift_angle`: 53 → 50 (igual que el Verne, que también lleva PT5000)
- `description_es`: «Diver vintage cushion 44mm con estética retro de los años 70» → «Diver de 41 mm homenaje al reloj del oceanógrafo de la película de tiburones de 1975, con o sin cyclops. PT5000, 200 m.»

## Verificado y correcto
- L2L 46,5, 13,3 mm con cristal, tapa roscada con grabado oil press, corona roscada, zafiro sobredimensionado con triple AR, C3 verde, correa Tropic FKM, 200 m, cofrecito negro (#1 de ambos hilos).
- Precio 220 € con aduanas, el mismo en las dos ediciones.
- Modelos Azul y Negro con 44 y 149 unidades: la Special Edition es de 44, y el listado del negro tenía 149 (#923).
- Correa de 22 mm (#1791).

## Dudas que no puedo cerrar
- `month` 5 / `year` 2024 corresponden al negro; la edición azul es de diciembre de 2024 a enero de 2025.
- `hdr_link` solo apunta al hilo del negro.
