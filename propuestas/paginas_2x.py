#!/usr/bin/env python3
"""Exporta las páginas de los zines al doble de resolución (510 x 907 px).

Es la misma orden que usa CMake para las páginas digitales, con ``--ppi 288``.
``empaquetar.py`` usa estas páginas si se le pasa la carpeta como segundo
argumento.

Uso:  python3 propuestas/paginas_2x.py <carpeta de salida> [carpeta de fuentes]

Necesita la orden ``typst`` o el paquete de Python ``typst``
(``pip install typst``). Sin carpeta de fuentes se usa ``~/.local/share/fonts``,
como en CMakeLists.txt.

Para que el texto caiga igual que en el PDF publicado hay que usar la misma
serie de Typst con la que se hizo. El script lo comprueba y, al terminar, lista
los zines cuyo PDF es de otra serie: esos conviene exportarlos con la suya.
"""
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

from empaquetar import REPO, real_folder

PPI = 288


def installed():
    """Devuelve la orden ``typst`` (o None si se usa el paquete) y su serie."""
    exe = shutil.which("typst")
    if exe:
        version = subprocess.run([exe, "--version"], capture_output=True, text=True).stdout
        return exe, ".".join(re.findall(r"\d+", version)[:2])
    try:
        import typst  # noqa: F401
        from importlib.metadata import version
    except ImportError:
        sys.exit("Hace falta la orden typst o el paquete de Python typst (pip install typst).")
    return None, ".".join(version("typst").split(".")[:2])


def compile_pages(exe, source: Path, target: Path, fonts: Path) -> None:
    if exe:
        subprocess.run(
            [exe, "compile", "--root", str(REPO), "--font-path", str(fonts), "--input", "digital=true",
             "--ppi", str(PPI), str(source), str(target)],
            check=True, capture_output=True, text=True)
    else:
        import typst
        typst.compile(str(source), output=str(target), root=str(REPO), format="png", ppi=float(PPI),
                      sys_inputs={"digital": "true"}, font_paths=[str(fonts)])


def main() -> None:
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    out = Path(sys.argv[1]).resolve()
    out.mkdir(parents=True, exist_ok=True)
    fonts = Path(sys.argv[2]).expanduser() if len(sys.argv) > 2 else Path.home() / ".local/share/fonts"
    exe, series = installed()

    data = json.loads((REPO / "zines_data.json").read_text(encoding="utf-8-sig"))
    done, other, failed = 0, [], []
    for z in data:
        if z.get("has_zine") is False or not z.get("sourceFolder"):
            continue
        folder = REPO / real_folder(z["pdfFolder"])
        for lang in ["es"] + [l for l in (z.get("pdf_langs") or []) if l != "es"]:
            name = z["id"] + ("" if lang == "es" else f"_{lang}")
            source = REPO / z["sourceFolder"] / f"{name}.typ"
            if not source.exists():
                failed.append(f"{name}: falta {source.name}")
                continue
            pdf = folder / f"{name} zine.pdf"
            made = re.search(rb"Typst (\d+\.\d+)", pdf.read_bytes()) if pdf.exists() else None
            if made and made.group(1).decode() != series:
                other.append(f"{name} (Typst {made.group(1).decode()})")
            try:
                compile_pages(exe, source, out / f"{name}-{{p}}.png", fonts)
                done += 1
            except Exception as error:  # el mensaje de Typst dice qué zine y qué línea
                failed.append(f"{name}: {str(error)[:300]}")

    print(f"{done} zines exportados a {PPI} ppp con Typst {series} en {out}")
    if other:
        print(f"Su PDF se hizo con otra serie de Typst ({len(other)}); conviene exportarlos con ella:")
        for item in other:
            print("  ", item)
    if failed:
        print("No se han podido exportar:")
        for item in failed:
            print("  ", item)


if __name__ == "__main__":
    main()
