# Project Gallery & Blog Photos

Drop one or multiple photos for any project into this folder.
All raw images (`.jpg`, `.jpeg`, `.png`, `.bmp`, `.tif`, `.tiff`) are **automatically resized (max `1400px`), EXIF-corrected, and compressed to `.webp`** whenever you run `npm run dev` or `npm run build` (or manually via `npm run optimize:hero`).

---

## Multi-Image Naming Format
```text
<imageKeyword>-01.jpg
<imageKeyword>-02.jpg
<imageKeyword>-03.jpg
```
You can add descriptive words after the number too (e.g. `iit-bombay-02-track-test.jpg`) — as long as the filename contains the project's `imageKeyword`.

## How the Site Recognizes & Displays Them
`getProjectImages()` in `src/content/projects/index.ts` automatically finds **every** file in this folder whose filename contains a project's `imageKeyword`, sorts them numerically (`01`, `02`, `03`, …), and displays them as:
- **`-01` (first photo)** → Cover image on **Featured Works** & **`#/gallery`**, plus the large hero photo at the top of the project's blog page (`#/work/<id>`).
- **`-02`, `-03`, `-04`… (all extra photos)** → Automatically rendered in a clean **2-column photo gallery grid** inside the project's blog page (`src/pages/ProjectBlog.tsx`).

---

## Exact Keywords for All 10 Projects

| Project | Keyword | Example Filenames |
| :--- | :--- | :--- |
| Urban Autonomous Mobility (IIT Bombay) | `iit-bombay` | `iit-bombay-01.jpg`, `iit-bombay-02.jpg` |
| Bosch Future Mobility Challenge | `bosch-romania` | `bosch-romania-01.jpg`, `bosch-romania-02.jpg` |
| Osmania University Sensor Fusion | `osmania-university` | `osmania-university-01.jpg`, `osmania-university-02.jpg` |
| Autonomous Solar Panel Cleaning Robot | `solar-panel` | `solar-panel-01.jpg`, `solar-panel-02.jpg` |
| Real-Time AI Waste Segregation Line | `ai-waste` | `ai-waste-01.jpg`, `ai-waste-02.jpg` |
| 4-Legged Spider Robot (RL Locomotion) | `spider-robot` | `spider-robot-01.jpg`, `spider-robot-02.jpg` |
| IoT Safety Wearable | `safety-wearable` | `safety-wearable-01.jpg`, `safety-wearable-02.jpg` |
| IoT Water Flow Control System | `water-flow` | `water-flow-01.jpg`, `water-flow-02.jpg` |
| Mini Home Automation System | `home-automation` | `home-automation-01.jpg`, `home-automation-02.jpg` |
| Omnidirectional Mecanum Wheel Car | `mecanum` | `mecanum-01.jpg`, `mecanum-02.jpg` |
