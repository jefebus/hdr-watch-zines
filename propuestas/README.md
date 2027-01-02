# Propuestas para la web

Tres prototipos de mejora para las páginas de la web (zines, cronología, fichas y
estadísticas). Son alternativas para comparar, elegir o mezclar: **no sustituyen
a las páginas actuales** y no tocan ningún archivo fuera de esta carpeta.

| | Propuesta | Idea |
|---|---|---|
| `p1/` | 1 · Afinada | La misma web, puesta a punto. Mismo aspecto, en ES/DE/EN. |
| `p2/` | 2 · Impresa | La web con el carácter de los zines. Papel claro, portadas, lámina a escala. |
| `p3/` | 3 · Viva | El archivo como herramienta. Filtros comunes, gráficas enlazadas, comparador. |

`index.html` es el comparador: una pestaña por propuesta y otra con la comparativa,
la recomendación y lo encontrado en la web actual.

## Verlas

Desde la raíz del repositorio:

```
python3 -m http.server 8000
```

y abrir `http://localhost:8000/propuestas/`. No hay nada que compilar: las páginas
leen `zines_data.json`, las fotos, las páginas de los zines y los `.typ` tal como
están en el repositorio (`shared/config.js`). No hay datos inventados ni corregidos.

## Cómo están hechas

HTML, CSS y JavaScript sin dependencias ni paso de compilación. Cada propuesta es una
sola página con varias vistas (`#zines`, `#cronologia`, `#ficha-<id>`…).

- `shared/core.js`: carga de datos, formatos, textos de los zines, lector de páginas,
  dibujo de la caja a escala.
- `shared/charts.js` y `shared/analisis.js`: las gráficas, sin librerías, en tres idiomas.
- `shared/typ.js`: lee el texto de los `.typ`.
- `shared/base.css`: estilos comunes (lector, gráficas, tablas).

## Empaquetarlas

Para publicarlas en un sitio que no tenga el resto del repositorio:

```
python3 propuestas/paginas_2x.py /tmp/paginas            # opcional: páginas nítidas
python3 propuestas/empaquetar.py /tmp/paquete /tmp/paginas
```

`empaquetar.py` copia las páginas y prepara una carpeta `data/` con los datos y con
las imágenes reducidas (solo se redimensionan). `paginas_2x.py` exporta las páginas
de los zines a 510 × 907 px con la misma orden de CMake más `--ppi 288`; sin ese
paso, el paquete usa las páginas de 255 × 454 px del repositorio.
