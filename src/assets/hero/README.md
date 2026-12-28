# Hero Images

Drop your images into this folder — **everything else happens automatically** when you run `npm run dev` or `npm run build` (or manually via `npm run optimize:hero`):

1. **Auto-compress & convert** — Any `.jpg`, `.jpeg`, `.png`, `.bmp`, or `.tiff` file you drop in is automatically resized (max `1400px`), EXIF-corrected, compressed to `.webp`, and cleaned up (`scripts/optimize-hero-images.py`).
2. **Auto-detect & order** — Vite's `import.meta.glob` automatically discovers every `.webp` and sorts by leading number (`01-`, `02-`, `03-`, `04-`).
3. **Auto-caption** — Filename is converted into a clean caption with smart acronym casing (`NAAC`, `NIRF`, `A+`, `IIT`, `ROS`, `IoT`, `AI`, `TENS`, etc.).

## Recommended Naming Format
- `01-autonomous-vehicle-v1.webp` → **Autonomous Vehicle V1**
- `02-solar-panel-cleaning-robot.webp` → **Solar Panel Cleaning Robot**
- `03-bosch-romania-top-22.webp` → **Bosch Romania Top 22**
- `04-osmania-university-naac-a-plus-nirf-top-30.jpg` → auto-converts & displays **Osmania University NAAC A+ NIRF Top 30**
