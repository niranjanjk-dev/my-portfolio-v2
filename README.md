# my-portfolio-v2

Personal portfolio of **Niranjan Jagadeesh Kumar S** — Mechatronics Engineering student building autonomous vehicles, robotics, and sensor-fusion systems.

## Tech Stack
- **React 18 + TypeScript + Vite 5** — SPA bundling and lazy code-splitting
- **Tailwind CSS v4** — Utility styling & monochrome Swiss editorial theme
- **GSAP 3.15 + ScrollTrigger** — Cinematic split-text preloader, parallax, and scroll choreography
- **Lenis 1.3** — Smooth inertia scrolling synced to GSAP's ticker
- **Static Modular Content** — Zero-database project gallery, blogs, and certifications via Vite `import.meta.glob`

## Local Development
```bash
npm install
npm run dev
```

## Production Build
```bash
npm run build
npm run preview
```

## Updating Content
- **Projects & Blogs:** Copy `src/content/projects/_template.ts` (see `src/content/projects/README.md`)
- **Project Photos:** Drop images into `src/assets/projects/` (auto-compressed to `.webp` on `npm run dev` or `npm run optimize:hero`)
- **Hero Slideshow:** Drop images into `src/assets/hero/`
- **About Portrait:** Drop your photo into `src/assets/about/`
- **Experience Thumbnails:** Drop images into `src/assets/experience/`
- **Certificates:** Add entries in `src/content/certifications.ts` and drop images into `src/assets/certifications/`
- **CV PDF:** Place at `public/cv.pdf`
