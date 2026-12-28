# Adding a New Project (Static, Zero Database)

Every `.ts` file inside `src/content/projects/` (except `types.ts`, `index.ts`, and files starting with `_`) is **automatically detected and published** across the site.

## 3 Simple Steps
1. **Copy `_template.ts`** → rename it (e.g. `09-my-new-robot.ts`).
2. **Edit the fields** — set your custom `title`, `subtitle`, `role`, `category`, `period`, `tags`, `featured` (`true` shows it on the Home page too), and as many `blog.sections` as you want.
3. **Add photos (optional)** — drop one or multiple images into `src/assets/projects/` containing the project's `imageKeyword` (e.g. `my-new-robot-01.jpg`, `my-new-robot-02.jpg`). They auto-compress to `.webp` on `npm run dev` / `npm run build` and automatically appear in the card AND inside the blog page gallery!
