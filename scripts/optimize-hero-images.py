"""Automatically compresses and converts any newly added hero images in
src/assets/hero/ to lightweight, EXIF-corrected WebP files.

Runs automatically before `npm run dev` and `npm run build`, or manually via:
    npm run optimize:hero
"""

import os
import re
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    print("[optimize-hero] Pillow not installed; skipping image optimization.")
    sys.exit(0)

ROOT = Path(__file__).resolve().parent.parent
ASSET_DIRS = [
    ROOT / "src" / "assets" / "hero",
    ROOT / "src" / "assets" / "about",
    ROOT / "src" / "assets" / "projects",
    ROOT / "src" / "assets" / "experience",
    ROOT / "src" / "assets" / "certifications",
]
RAW_EXTENSIONS = {".jpg", ".jpeg", ".png", ".bmp", ".tif", ".tiff"}
MAX_DIMENSION = 1400
WEBP_QUALITY = 82


def slugify_stem(stem: str) -> str:
    """Turn '03-bosch-romania(top 22).jpeg' into '03-bosch-romania-top-22'."""
    s = stem.lower()
    s = s.replace("+", "-plus")
    s = re.sub(r"[^a-z0-9]+", "-", s)
    s = re.sub(r"-{2,}", "-", s).strip("-")
    return s or "image"


def optimize_folder(target_dir: Path) -> int:
    if not target_dir.exists():
        return 0

    raw_files = sorted(
        p for p in target_dir.iterdir()
        if p.is_file() and p.suffix.lower() in RAW_EXTENSIONS
    )

    for src in raw_files:
        clean_stem = slugify_stem(src.stem)
        dst = target_dir / f"{clean_stem}.webp"

        # Avoid overwriting an unrelated existing webp file
        counter = 2
        while dst.exists():
            dst = target_dir / f"{clean_stem}-{counter}.webp"
            counter += 1

        before_kb = src.stat().st_size / 1024
        with Image.open(src) as im:
            im = ImageOps.exif_transpose(im).convert("RGB")
            im.thumbnail((MAX_DIMENSION, MAX_DIMENSION), Image.Resampling.LANCZOS)
            w, h = im.size
            im.save(dst, "WEBP", quality=WEBP_QUALITY, method=6)

        after_kb = dst.stat().st_size / 1024
        os.remove(src)
        print(
            f"[optimize-images] {target_dir.name}/{src.name} ({before_kb:.1f} KB) -> "
            f"{dst.name} ({w}x{h}, {after_kb:.1f} KB)"
        )

    return len(raw_files)


def main() -> None:
    total = sum(optimize_folder(d) for d in ASSET_DIRS)
    if total == 0:
        print("[optimize-images] All images are already optimized.")


if __name__ == "__main__":
    main()
