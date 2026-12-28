export interface ProjectBlogSection {
  /** Small heading, e.g. "Overview", "The Challenge", "Localization & Navigation" */
  heading: string;
  /** Optional paragraph(s) of your experience */
  paragraphs?: string[];
  /** Optional bullet list of key technical details */
  bullets?: string[];
  /** Set true to render this section inside a highlighted #151515 callout box */
  highlight?: boolean;
}

export interface ProjectDefinition {
  /** Unique URL slug -> opens at #/work/<id> */
  id: string;
  /** Display order number, e.g. "01", "02", "09" */
  index: string;
  /** Show on the Home page "Featured Works" grid? (All projects still show in #/gallery) */
  featured?: boolean;
  /** Optional status pill for prototypes, e.g. "Ongoing", "Prototype", "Completed" */
  status?: string | null;
  /** Project title */
  title: string;
  /** Individual subtitle shown under the title (custom per project!) */
  subtitle: string;
  /** Organization / competition / university */
  organization: string;
  /** Category shown on the white hover strip */
  category: string;
  /** Your specific role, e.g. "Team Lead — Team Alpha (5 Members)" */
  role: string;
  /** Time period, e.g. "Dec 2026" */
  period: string;
  /** Optional achievement badge, e.g. "2nd Place", "Top 22 / 156" */
  badge?: string | null;
  /** Short 1-2 line card summary */
  summary: string;
  /** Tech stack & focus tags */
  tags: string[];
  /**
   * Keyword used to auto-match photos inside `src/assets/projects/`
   * (e.g. "spider-robot" matches `spider-robot-01.webp`, `spider-robot-02.webp`).
   */
  imageKeyword: string;
  /** Optional fallback keyword inside `src/assets/hero/` */
  heroFallbackKeyword?: string | null;
  /** Optional demo video URL (YouTube unlisted/public recommended, Google Drive link, or direct .mp4). Use null if none. */
  videoUrl?: string | null;
  /** Optional label above the video preview (defaults to "Working Demo"). Use null if none. */
  videoLabel?: string | null;
  /** Set true to display a clean "Coming Soon" page instead of the full blog */
  comingSoon?: boolean;
  /** Optional note shown on the Coming Soon page. Use null if none. */
  comingSoonNote?: string | null;
  /** Flexible blog content — add as many sections as you want! */
  blog: {
    sections: ProjectBlogSection[];
  };
}
