"""Rebuild v2 artwork offline and compare the SVG bytes with article/src/figures."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import tempfile

ROOT = Path(__file__).resolve().parents[1]
FIGURES = ROOT / "src" / "figures"
FONTS = ROOT / "src" / "fonts"
MATH = {"receipts", "forget", "invar", "step", "update", "vector",
        "ready", "count", "error", "queue", "work"}
DRAWINGS = {"square", "frontier", "finished", "machine", "replacement", "lag"}


def render(pages):
    # Avoid writing caches into the checkout or loading a per-user style.
    os.environ["MPLCONFIGDIR"] = str(pages / "matplotlib")
    import pymupdf as fitz
    import diagrams
    import mathfig

    if set(mathfig.eqn) != MATH:
        raise ValueError("Unexpected equation IDs in mathfig.py")
    diagrams.render(pages, FONTS)
    mathfig.render(pages)
    if {p.stem for p in pages.glob("*.pdf")} != MATH | DRAWINGS:
        raise ValueError("Unexpected intermediate PDF set")
    for key in sorted(MATH | DRAWINGS):
        with fitz.open(pages / (key + ".pdf")) as document:
            if len(document) != 1:
                raise ValueError(f"{key} must have exactly one page")
            # Matches the original exporter, including the absence of an
            # extra newline or XML reserialization. All glyphs become paths.
            yield key + ".svg", document[0].get_svg_image(text_as_path=1).encode("utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--out", type=Path,
                        help="Also write candidate SVGs to a new directory for review.")
    args = parser.parse_args()
    if args.out:
        args.out.mkdir(exist_ok=False)
    hashes, mismatches = {}, []
    with tempfile.TemporaryDirectory(prefix="incrementality-") as work:
        for name, svg in render(Path(work)):
            if args.out:
                (args.out / name).write_bytes(svg)
            hashes[name] = hashlib.sha256(svg).hexdigest()
            target = FIGURES / name
            if not target.is_file() or target.read_bytes() != svg:
                mismatches.append(name)
    print(json.dumps({"equations": len(MATH), "drawings": len(DRAWINGS),
                      "mismatches": mismatches, "sha256": hashes}, sort_keys=True))
    return 1 if mismatches else 0


if __name__ == "__main__":
    raise SystemExit(main())
