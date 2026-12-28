# Projects & Blogs Guide (Static, Zero Database)

Every `.ts` file inside `src/content/projects/` (except `types.ts`, `index.ts`, and files starting with `_`) is **automatically detected and published** across:
- **Home — Featured Works** (when `featured: true`)
- **All Projects Gallery** (`#/gallery`)
- **Dedicated Project Blog Page** (`#/work/<id>`)

No edits to `App.tsx`, `Work.tsx`, `GalleryPage.tsx`, or `ProjectBlog.tsx` are ever needed.

---

## 1. Add a New Project (3 Steps)
1. **Copy `_template.ts`** and rename it (remove the leading underscore, e.g. `11-my-new-robot.ts`).
2. **Edit the fields** — title, individual subtitle, role, category, period, tags, and `blog.sections`.
3. **Add photos (optional)** in `src/assets/projects/` containing your `imageKeyword` — then run `npm run dev` or `npm run optimize:hero` to auto-compress them to `.webp`.

---

## 2. Field Reference

| Field | Required | Description |
| :--- | :--- | :--- |
| `id` | Yes | Unique URL slug — opens at `#/work/<id>`. |
| `index` | Yes | Display order number (`'01'`, `'02'`, `'11'`). |
| `featured` | No | Set `true` to show on the Home page **Featured Works** grid. |
| `status` | No | Pill label for ongoing/prototype builds (e.g. `'Ongoing'`, `'Completed'`). |
| `badge` | No | Highlight pill (e.g. `'2nd Place · v2 Done'`, `'Top 22 / 156'`). |
| `title` | Yes | Project title. |
| `subtitle` | Yes | Custom subtitle unique to each project. |
| `organization` | Yes | Competition, university, or build type. |
| `category` | Yes | Shown on the white hover strip in Featured Works. |
| `role` | Yes | Your specific role (e.g. `'Localization, Sign Detection & Dashboard'`). |
| `period` | Yes | Timeline (e.g. `'Dec 2026'`). |
| `summary` | Yes | Short 1–2 line summary shown on cards. |
| `tags` | Yes | Array of stack/focus tags. |
| `imageKeyword` | Yes | Keyword matched against filenames in `src/assets/projects/`. |
| `heroFallbackKeyword` | No | Optional fallback keyword inside `src/assets/hero/`. |
| `videoUrl` | No | Optional demo video URL (see Section 4 below). |
| `videoLabel` | No | Optional label above the video (defaults to `'Working Demo'`). |
| `comingSoon` | No | Set `true` to display a clean **Coming Soon** page (see Section 5 below). |
| `comingSoonNote` | No | Optional note shown on the Coming Soon page. |
| `blog.sections` | Yes | Flexible array of blog sections (see Section 6 below). |

---

## 3. Single or Multiple Photos (Bento Mosaic + Lightbox)
Drop images into **`src/assets/projects/`** using your project's `imageKeyword`:
```text
<imageKeyword>-01.jpg
<imageKeyword>-02.jpg
<imageKeyword>-03.jpg
<imageKeyword>-04.jpg
```
- **First photo (`-01`)** → Card cover on **Featured Works** & **`#/gallery`**, plus the large hero photo on the project page.
- **All photos** → Automatically arranged in an adaptive **bento photo mosaic** inside the project page:
  - `1` photo → Full-width frame
  - `2` photos → Side-by-side 2-column grid
  - `3` photos → Large tall left + 2 stacked right
  - `4+` photos → Large tall left + 2 top-right + 1 wide bottom-right (with **`+N more`** badge)
- Includes **`←` / `→` arrows** to rotate photos and a **fullscreen monochrome lightbox** on click (`ArrowLeft`, `ArrowRight`, `Esc`).
- **Auto-compression:** Run `npm run optimize:hero` (or `npm run dev`) to automatically fix rotation, resize to max `1400px`, convert to lightweight `.webp`, and delete raw `.jpg`/`.png` originals.

---

## 4. Adding a Working Demo Video
Add `videoUrl` (and optional `videoLabel`) right inside any project's `.ts` file:
```ts
videoUrl: 'https://youtu.be/YOUR_VIDEO_ID',
videoLabel: 'Working Demo', // optional
```
Supported links:
- **YouTube (Recommended — Unlisted or Public):** `youtube.com/watch?v=...`, `youtu.be/...`, `shorts/...`
- **Google Drive:** `https://drive.google.com/file/d/<ID>/view` *(auto-converts to `/preview`)*
- **Direct video file:** `.mp4`, `.webm`, `.ogg`

---

## 5. Showing a "Coming Soon" Page
For an ongoing project (like the **4-Legged Spider Robot**), add one flag:
```ts
comingSoon: true,
comingSoonNote: 'Mechanical assembly is complete — RL locomotion demo and build log coming soon.',
```
When ready to publish the full blog, simply delete `comingSoon: true` (or set it to `false`).

---

## 6. Flexible Blog Sections
Add as many sections as you want inside `blog.sections`:
```ts
blog: {
  sections: [
    {
      heading: 'Overview',
      paragraphs: ['First paragraph...', 'Optional second paragraph...'],
    },
    {
      heading: 'What I Built',
      bullets: ['Bullet point 1', 'Bullet point 2'],
    },
    {
      heading: 'Outcome',
      highlight: true, // Renders inside a highlighted #151515 card
      paragraphs: ['Key result or takeaway.'],
    },
  ],
},
```
*(Section titles render cleanly without numeric prefixes.)*
