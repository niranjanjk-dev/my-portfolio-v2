import type { ProjectDefinition } from './types';

// Automatically discovers every .ts file in this folder except types.ts, index.ts, and _template.ts
const projectModules = import.meta.glob<{ default: ProjectDefinition }>(
  ['./*.ts', '!./types.ts', '!./index.ts', '!./_*.ts'],
  { eager: true }
);

// Automatically discovers all dedicated project images + hero fallback images
const projectImageModules = import.meta.glob<{ default: string }>(
  '../../assets/projects/*.{webp,jpg,jpeg,png,avif}',
  { eager: true }
);
const heroImageModules = import.meta.glob<{ default: string }>(
  '../../assets/hero/*.{webp,jpg,jpeg,png,avif}',
  { eager: true }
);

export const ALL_PROJECTS: ProjectDefinition[] = Object.entries(projectModules)
  .sort(([pathA], [pathB]) =>
    pathA.localeCompare(pathB, undefined, { numeric: true })
  )
  .map(([, mod]) => mod.default);

export const FEATURED_PROJECTS: ProjectDefinition[] = ALL_PROJECTS.filter(
  (p) => p.featured
);

export function getProjectById(id: string): ProjectDefinition | undefined {
  return ALL_PROJECTS.find((p) => p.id === id);
}

/**
 * Returns ALL matching photos for a project (sorted numerically), so you can
 * attach multiple photos to a project's blog page simply by naming them:
 * e.g. `iit-bombay-01.jpg`, `iit-bombay-02.jpg`, `iit-bombay-03.jpg`.
 */
export function getProjectImages(project: ProjectDefinition): string[] {
  const dedicated = Object.entries(projectImageModules)
    .filter(([path]) =>
      path.toLowerCase().includes(project.imageKeyword.toLowerCase())
    )
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([, mod]) => mod.default);

  if (dedicated.length > 0) return dedicated;

  if (project.heroFallbackKeyword) {
    return Object.entries(heroImageModules)
      .filter(([path]) =>
        path.toLowerCase().includes(project.heroFallbackKeyword!.toLowerCase())
      )
      .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
      .map(([, mod]) => mod.default);
  }

  return [];
}

/** Returns the primary cover photo for a project card (or undefined if none yet). */
export function getProjectCover(project: ProjectDefinition): string | undefined {
  return getProjectImages(project)[0];
}

export type { ProjectDefinition, ProjectBlogSection } from './types';
