# Rebuilding the article’s figures

Run this from the article directory in an environment with the Python packages in `artwork/requirements.txt`.

```sh
python3 -B artwork/rebuild.py
```

This offline check renders eleven equations and six diagrams, compares each SVG byte for byte with its counterpart in `src/figures/`, and writes one JSON result to standard output. Missing or changed SVGs produce a nonzero exit status. The report lists each rendered SHA-256 digest and all mismatches. It does not update the checked-in assets.

To inspect an edit, run `python3 -B artwork/rebuild.py --out candidate-figures` with a directory name that does not exist. This still reports differences and exits nonzero if the rendering has changed. Inspect the changed files, review any related proof obligations, examples and alt text, then copy the approved files into `src/figures/` and rerun the check.

## Sources and scope

- `mathfig.py` contains the exact MathText expressions from the draft. The dictionary keys identify the displayed equations in the article. The formal checks use the same IDs. Regeneration verifies that each figure matches its typesetting source. Mathematical correctness and the correspondence of each expression to its formal statement are separate review concerns.
- `diagrams.py` contains the editable ReportLab drawings. The six files cover the commuting square, both states of the partition frontier, the history replacement, the recovery state machine and the backlog chart. The interactive page uses `finished.svg` after closing the gap.
- The script renders temporary vector PDFs and converts the first and only page of each to SVG via PyMuPDF with text as paths. It removes the temporary PDFs and Matplotlib cache on completion. The intermediate PDFs may contain timestamps. Only SVG bytes are compared.
- The original generated warehouse illustration in `src/figures/hero.png` is a supplied raster asset. The rendering check omits that file and the surrounding HTML, tables and controls.

## Environment and notices

The reference run used CPython 3.12.16 on Linux x86-64, PyMuPDF 1.26.6 with MuPDF 1.26.11, Matplotlib 3.10.8 and ReportLab 4.4.10. The requirements file records the installed package versions. Use a pre-provisioned environment or a local wheelhouse for offline setup. The package binaries are external build tools and are not included. Other platforms, fonts or rendering-library versions may change paths or numeric formatting. A byte mismatch deserves inspection even when the picture looks the same.

The drawings load DM Sans Regular and Bold, DM Mono Regular and Lora Italic from `src/fonts/`. The page also uses Fraunces Regular and Lora Regular and Bold. The seven font files are unmodified. Copyright notices and the SIL Open Font License 1.1 from each bundled family are preserved in `licenses/*-OFL.txt`.

Matplotlib supplies STIXGeneral for the equation glyphs. `licenses/LICENSE_STIX` includes its OTF-to-TTF conversion note, copyright notices and license. The output contains glyph outlines. No separate STIX font binary is distributed here.
