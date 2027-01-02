#!/usr/bin/env python3
"""Empaqueta las tres propuestas en una carpeta autocontenida.

Las propuestas funcionan de dos maneras:

* Desde el repositorio, tal cual: leen ``zines_data.json`` y las imágenes
  originales (``shared/config.js``). No hace falta ejecutar nada.
* Empaquetadas: este script copia las páginas y prepara al lado una carpeta
  ``data/`` con los datos y con las imágenes reducidas, para publicarlas en
  un sitio que no tenga el resto del repositorio.

Las imágenes solo se redimensionan: no se recortan ni se retocan.

Uso:  python3 propuestas/empaquetar.py <carpeta de salida> [carpeta de páginas grandes]

Las páginas de los zines del repositorio miden 255 x 454 px y se ven borrosas
al ampliarlas. Si se pasa una segunda carpeta con las mismas páginas exportadas
al doble de resolución (``<id>-1.png`` … ``<id>-8.png``), el paquete usa esas.
Se obtienen con la misma orden que usa CMake, añadiendo ``--ppi 288``:

    typst compile --root . --font-path <fuentes> --input digital=true --ppi 288 \
        hdr_zines_src/<id>/<id>.typ "<carpeta>/<id>-{p}.png"
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

from PIL import Image

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / "propuestas"
LIVE = "https://jefebus.github.io/hdr-watch-zines/"

# Campos que ninguna página enseña.
DROP = {"notes", "_comment_project_status"}

PHOTO_MAX = 1100      # lado mayor de las fotos de portada y trasera
PHOTO_QUALITY = 80
PAGE_QUALITY = 82
FOLDING_WIDTH = 900   # ancho del esquema de plegado, en píxeles


def real_folder(folder: str) -> str:
    """Carpeta que existe de verdad en disco para un ``pdfFolder`` del JSON."""
    if (REPO / folder).is_dir():
        return folder
    head, _, tail = folder.rpartition("-")
    candidate = f"{head}/{tail}"
    if head and (REPO / candidate).is_dir():
        return candidate
    return folder


def is_placeholder(src: Path) -> bool:
    """Una foto de 1 x 1 px (o poco más) es un marcador vacío, no una foto."""
    with Image.open(src) as im:
        return im.width < 8 or im.height < 8


def save_folding(out: Path) -> str:
    """Guarda el esquema de plegado y devuelve el nombre del archivo.

    El esquema es un SVG sin texto. Se pasa a PNG porque no todos los sitios
    admiten SVG como imagen. Hace falta ``cairosvg`` (``pip install cairosvg``)
    o la orden ``rsvg-convert``; si no hay ninguno, se copia el SVG tal cual.
    """
    svg = REPO / "src" / "folding_schema.svg"
    png = out / "plegado.png"
    try:
        import cairosvg
        cairosvg.svg2png(url=str(svg), write_to=str(png), output_width=FOLDING_WIDTH)
        return png.name
    except ImportError:
        pass
    if shutil.which("rsvg-convert"):
        done = subprocess.run(["rsvg-convert", "-w", str(FOLDING_WIDTH), "-o", str(png), str(svg)])
        if done.returncode == 0 and png.exists():
            return png.name
    shutil.copy2(svg, out / "plegado.svg")
    print("Aviso: sin cairosvg ni rsvg-convert, el esquema de plegado se copia como SVG.")
    return "plegado.svg"


def save_photo(src: Path, dst: Path) -> None:
    im = Image.open(src)
    im = im.convert("RGB")
    im.thumbnail((PHOTO_MAX, PHOTO_MAX), Image.LANCZOS)
    dst.parent.mkdir(parents=True, exist_ok=True)
    im.save(dst, "JPEG", quality=PHOTO_QUALITY, optimize=True, progressive=True)


def save_pages(folder: Path, zid: str, suffix: str, out: Path, large: Path | None = None) -> bool:
    pages = [folder / f"{zid}{suffix} zine-{i}.png" for i in range(1, 9)]
    if large is not None:
        big = [large / f"{zid}{suffix}-{i}.png" for i in range(1, 9)]
        if all(p.exists() for p in big):
            pages = big
    if not all(p.exists() for p in pages):
        return False
    ims = [Image.open(p).convert("RGB") for p in pages]
    w, h = ims[0].size
    sheet = Image.new("RGB", (w * 8, h), "white")
    for i, im in enumerate(ims):
        if im.size != (w, h):
            im = im.resize((w, h), Image.LANCZOS)
        sheet.paste(im, (i * w, 0))
    (out / "p").mkdir(parents=True, exist_ok=True)
    (out / "c").mkdir(parents=True, exist_ok=True)
    sheet.save(out / "p" / f"{zid}{suffix}.webp", "WEBP", quality=PAGE_QUALITY, method=6)
    ims[0].save(out / "c" / f"{zid}{suffix}.webp", "WEBP", quality=PAGE_QUALITY, method=6)
    return True


def main() -> None:
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    dist = Path(sys.argv[1]).resolve()
    large = Path(sys.argv[2]).resolve() if len(sys.argv) == 3 else None
    if dist.exists():
        shutil.rmtree(dist)
    dist.mkdir(parents=True)

    # 1. Las páginas.
    for name in ("index.html", "shared", "p1", "p2", "p3"):
        src = SRC / name
        if src.is_dir():
            shutil.copytree(src, dist / name)
        elif src.exists():
            shutil.copy2(src, dist / name)

    data = json.loads((REPO / "zines_data.json").read_text(encoding="utf-8-sig"))
    img = dist / "data" / "img"
    texts = {}
    records = []
    missing = []

    for z in data:
        rec = {k: v for k, v in z.items() if k not in DROP}
        if z.get("has_zine") is not False and z.get("sourceFolder"):
            zid = z["id"]
            source = REPO / z["sourceFolder"]
            folder = real_folder(z["pdfFolder"])
            rec["pdfFolder"] = folder

            front = source / f"{zid}_front.jpeg"
            back = source / f"{zid}_back.jpeg"
            if front.exists():
                save_photo(front, img / "f" / f"{zid}.jpg")
            else:
                missing.append(str(front))
            if back.exists() and not is_placeholder(back):
                save_photo(back, img / "b" / f"{zid}.jpg")
            else:
                rec["no_back"] = True

            langs = ["es"] + [l for l in (z.get("pdf_langs") or []) if l != "es"]
            texts[zid] = {}
            for lang in langs:
                suffix = "" if lang == "es" else f"_{lang}"
                if not save_pages(REPO / folder, zid, suffix, img, large):
                    missing.append(f"{folder}/{zid}{suffix} zine-N.png")
                typ = source / f"{zid}{suffix}.typ"
                if typ.exists():
                    texts[zid][lang] = typ.read_text(encoding="utf-8-sig").replace("\r\n", "\n")
                else:
                    missing.append(str(typ))
        records.append(rec)

    out = dist / "data"
    out.mkdir(parents=True, exist_ok=True)
    lines = ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in records)
    (out / "zines.json").write_text("[\n" + lines + "\n]\n", encoding="utf-8")
    # Un registro por zine y por línea: {id, es, de}.
    text_lines = ",\n".join(
        json.dumps({"id": zid, **langs}, ensure_ascii=False, separators=(",", ":"))
        for zid, langs in texts.items())
    (out / "textos.json").write_text("[\n" + text_lines + "\n]\n", encoding="utf-8")
    folding = save_folding(out)

    config = f"""// Generado por empaquetar.py: rutas de la versión empaquetada.
(function (global) {{
  'use strict';
  var BASE = '../data/';
  var LIVE = {json.dumps(LIVE)};
  function sfx(z, lang) {{
    return lang && lang !== 'es' && z.pdf_langs && z.pdf_langs.indexOf(lang) !== -1 ? '_' + lang : '';
  }}
  global.HDR_ASSETS = {{
    mode: 'paquete',
    data: BASE + 'zines.json',
    texts: BASE + 'textos.json',
    folding: BASE + {json.dumps(folding)},
    front: function (z) {{ return BASE + 'img/f/' + z.id + '.jpg'; }},
    back: function (z) {{ return z.no_back ? null : BASE + 'img/b/' + z.id + '.jpg'; }},
    cover: function (z, lang) {{ return BASE + 'img/c/' + z.id + sfx(z, lang) + '.webp'; }},
    page: function (z, n, lang) {{
      return {{ url: BASE + 'img/p/' + z.id + sfx(z, lang) + '.webp', sprite: n - 1 }};
    }},
    pdf: function (z, lang) {{
      return {{ href: LIVE + encodeURI(z.pdfFolder + '/' + z.id + sfx(z, lang) + ' zine.pdf'), external: true }};
    }}
  }};
}})(window);
"""
    (dist / "shared" / "config.js").write_text(config, encoding="utf-8")

    files = [p for p in dist.rglob("*") if p.is_file()]
    total = sum(p.stat().st_size for p in files)
    print(f"{len(files)} archivos, {total / 1e6:.1f} MB en {dist}")
    for kind in ("f", "b", "c", "p"):
        group = list((img / kind).glob("*"))
        print(f"  img/{kind}: {len(group)} archivos, {sum(p.stat().st_size for p in group) / 1e6:.1f} MB")
    if missing:
        print("Faltan:")
        for m in missing:
            print("  ", m)


if __name__ == "__main__":
    main()
