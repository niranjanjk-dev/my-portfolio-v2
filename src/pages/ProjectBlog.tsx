import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gsap } from '../lib/gsap';
import { ALL_PROJECTS, getProjectImages } from '../content/projects';

interface ProjectBlogProps {
  projectId: string;
  onBack: () => void;
}

type VideoEmbedInfo =
  | { kind: 'video'; src: string }
  | { kind: 'iframe'; src: string };

type MediaItem =
  | { type: 'image'; src: string; alt: string }
  | { type: 'video'; embed: VideoEmbedInfo; rawUrl: string; label: string };

/** Auto-converts YouTube, Shorts, Google Drive, or direct .mp4 links into embeddable players */
function resolveVideoEmbed(rawUrl: string): VideoEmbedInfo | null {
  const url = rawUrl.trim();
  if (!url) return null;

  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: 'video', src: url };
  }

  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{6,})/
  );
  if (ytMatch) {
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0&modestbranding=1`,
    };
  }

  const driveMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
  if (driveMatch) {
    return {
      kind: 'iframe',
      src: `https://drive.google.com/file/d/${driveMatch[1]}/preview`,
    };
  }

  return { kind: 'iframe', src: url };
}

interface GalleryMosaicProps {
  media: MediaItem[];
  title: string;
}

function MediaTile({
  item,
  className,
  onOpen,
  badge,
  extraCount,
}: {
  item: MediaItem;
  className: string;
  onOpen: () => void;
  badge?: string;
  extraCount?: number;
}) {
  if (item.type === 'video') {
    return (
      <div
        className={`relative overflow-hidden rounded-xl border border-white/10 bg-[#0d0d0d] ${className}`}
      >
        {item.embed.kind === 'video' ? (
          <video
            src={item.embed.src}
            controls
            playsInline
            preload="metadata"
            className="h-full w-full bg-black object-cover"
          />
        ) : (
          <iframe
            src={item.embed.src}
            title={item.label}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="h-full w-full border-0 bg-black"
          />
        )}

        <button
          type="button"
          onClick={onOpen}
          title="Open in fullscreen viewer"
          className="absolute top-3 right-3 z-10 inline-flex cursor-pointer items-center gap-1 rounded-full border border-white/20 bg-black/75 px-2.5 py-1 font-sans text-[10px] font-medium tracking-[0.06em] text-white/90 uppercase backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
        >
          Expand ↗
        </button>

        {extraCount && extraCount > 0 ? (
          <span className="pointer-events-none absolute right-3 bottom-3 rounded-full bg-white px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.04em] text-black">
            +{extraCount} more
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#141414] focus:outline-none focus:ring-1 focus:ring-white/50 ${className}`}
    >
      <img
        src={item.src}
        alt={item.alt}
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      {badge && (
        <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-sans text-[11px] font-medium tracking-[0.06em] text-white/90 backdrop-blur-sm">
          {badge}
        </span>
      )}
      {extraCount && extraCount > 0 ? (
        <span className="absolute right-3 bottom-3 rounded-full bg-white px-3 py-1 font-sans text-[11px] font-semibold tracking-[0.04em] text-black">
          +{extraCount} more
        </span>
      ) : null}
    </button>
  );
}

function ProjectGalleryMosaic({ media, title }: GalleryMosaicProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const total = media.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }, [total]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total);
  }, [total]);

  const openLightbox = (idx: number) => {
    setActiveIndex(idx);
    setLightboxOpen(true);
  };

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, goPrev, goNext]);

  useEffect(() => {
    setActiveIndex(0);
    setLightboxOpen(false);
  }, [title]);

  if (total === 0) return null;

  const ordered = media.map((item, i) => ({ item, originalIndex: i }));
  const rotated = [
    ...ordered.slice(activeIndex),
    ...ordered.slice(0, activeIndex),
  ];

  const extraCount = Math.max(0, total - 4);
  const current = media[activeIndex];

  return (
    <div data-blog-reveal className="mt-12">
      {/* Compact mosaic header with prev/next arrows matching our monochrome theme */}
      {total > 1 && (
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="font-sans text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase tabular-nums">
            Gallery · {String(activeIndex + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
            {current?.type === 'video' ? ' · Video' : ''}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous media"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black text-sm text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              ←
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next media"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black text-sm text-white transition-colors hover:border-white hover:bg-white hover:text-black"
            >
              →
            </button>
          </div>
        </div>
      )}

      {/* Adaptive Unified Bento Mosaic (video sits directly in slot 1 when present) */}
      {total === 1 && (
        <MediaTile
          item={rotated[0].item}
          onOpen={() => openLightbox(rotated[0].originalIndex)}
          className="block aspect-video w-full"
        />
      )}

      {total === 2 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {rotated.map((entry) => (
            <MediaTile
              key={entry.originalIndex}
              item={entry.item}
              onOpen={() => openLightbox(entry.originalIndex)}
              className="aspect-[4/3] w-full"
            />
          ))}
        </div>
      )}

      {total === 3 && (
        <div className="grid grid-cols-1 gap-3 md:h-[460px] md:grid-cols-12 md:grid-rows-2">
          <MediaTile
            item={rotated[0].item}
            onOpen={() => openLightbox(rotated[0].originalIndex)}
            className="aspect-[4/3] w-full md:col-span-7 md:row-span-2 md:aspect-auto md:h-full"
          />
          <MediaTile
            item={rotated[1].item}
            onOpen={() => openLightbox(rotated[1].originalIndex)}
            className="aspect-[16/10] w-full md:col-span-5 md:aspect-auto md:h-full"
          />
          <MediaTile
            item={rotated[2].item}
            onOpen={() => openLightbox(rotated[2].originalIndex)}
            className="aspect-[16/10] w-full md:col-span-5 md:aspect-auto md:h-full"
          />
        </div>
      )}

      {total >= 4 && (
        <div className="grid grid-cols-2 gap-3 md:h-[480px] md:grid-cols-12 md:grid-rows-2">
          {/* Slot 1: Left tall cover image */}
          <MediaTile
            item={rotated[0].item}
            onOpen={() => openLightbox(rotated[0].originalIndex)}
            badge={rotated[0].item.type === 'image' ? 'View Gallery ↗' : undefined}
            className="col-span-2 aspect-[4/3] max-h-[clamp(210px,62vw,420px)] w-full md:col-span-6 md:row-span-2 md:aspect-auto md:max-h-none md:h-full"
          />
          {/* Slot 2: Right top WIDE tile so video's native play button stays perfectly centered */}
          <MediaTile
            item={rotated[1].item}
            onOpen={() => openLightbox(rotated[1].originalIndex)}
            className="col-span-2 aspect-[16/9] max-h-[clamp(180px,50vw,320px)] w-full md:col-span-6 md:aspect-auto md:max-h-none md:h-full"
          />
          {/* Slot 3 & 4: Right bottom pair */}
          <MediaTile
            item={rotated[2].item}
            onOpen={() => openLightbox(rotated[2].originalIndex)}
            className="aspect-[4/3] w-full md:col-span-3 md:aspect-auto md:h-full"
          />
          <MediaTile
            item={rotated[3].item}
            onOpen={() => openLightbox(rotated[3].originalIndex)}
            extraCount={extraCount}
            className="aspect-[4/3] w-full md:col-span-3 md:aspect-auto md:h-full"
          />
        </div>
      )}

      {/* Fullscreen monochrome lightbox viewer mounted via portal */}
      {lightboxOpen &&
        current &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`${title} media viewer`}
            className="fixed inset-0 z-[9995] flex flex-col items-center justify-center bg-black/95 p-3 backdrop-blur-md sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="mb-4 flex w-full max-w-5xl items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="truncate font-sans text-xs font-medium tracking-[0.14em] text-white/60 uppercase tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} /{' '}
                {String(total).padStart(2, '0')} · {title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close viewer"
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 text-sm text-white transition-colors hover:bg-white hover:text-black"
              >
                ✕
              </button>
            </div>

            <div
              className="relative flex w-full max-w-5xl flex-1 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {total > 1 && (
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous media"
                  className="absolute left-1 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/80 text-sm text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-black sm:left-4 sm:h-11 sm:w-11 sm:text-base"
                >
                  ←
                </button>
              )}

              {current.type === 'video' ? (
                current.embed.kind === 'video' ? (
                  <video
                    src={current.embed.src}
                    controls
                    autoPlay
                    playsInline
                    className="max-h-[78vh] w-full max-w-4xl rounded-xl bg-black"
                  />
                ) : (
                  <iframe
                    src={current.embed.src}
                    title={current.label}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                    className="aspect-video w-full max-w-4xl rounded-xl border-0 bg-black"
                  />
                )
              ) : (
                <img
                  src={current.src}
                  alt={current.alt}
                  className="max-h-[78vh] w-auto max-w-full rounded-xl bg-[#0d0d0d] object-contain"
                />
              )}

              {total > 1 && (
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next media"
                  className="absolute right-1 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/80 text-sm text-white backdrop-blur-sm transition-colors hover:border-white hover:bg-white hover:text-black sm:right-4 sm:h-11 sm:w-11 sm:text-base"
                >
                  →
                </button>
              )}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

export default function ProjectBlog({ projectId, onBack }: ProjectBlogProps) {
  const containerRef = useRef<HTMLElement>(null);

  const projectIndex = ALL_PROJECTS.findIndex((p) => p.id === projectId);
  const project = ALL_PROJECTS[projectIndex];

  const mediaItems = useMemo<MediaItem[]>(() => {
    if (!project) return [];
    const items: MediaItem[] = [];
    const images = getProjectImages(project);

    // First tile: cover image (if available)
    if (images.length > 0) {
      items.push({
        type: 'image',
        src: images[0],
        alt: `${project.title} — photo 1`,
      });
    }

    // Second tile: working demo video (if available)
    if (project.videoUrl) {
      const embed = resolveVideoEmbed(project.videoUrl);
      if (embed) {
        items.push({
          type: 'video',
          embed,
          rawUrl: project.videoUrl,
          label: `${project.title} — ${project.videoLabel ?? 'Working Demo'}`,
        });
      }
    }

    // Remaining photos
    images.slice(1).forEach((src, i) => {
      items.push({
        type: 'image',
        src,
        alt: `${project.title} — photo ${i + 2}`,
      });
    });

    return items;
  }, [project]);

  const prevProject = projectIndex > 0 ? ALL_PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex >= 0 && projectIndex < ALL_PROJECTS.length - 1
      ? ALL_PROJECTS[projectIndex + 1]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const ctx = gsap.context(() => {
      gsap.from('[data-blog-reveal]', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, [projectId]);

  if (!project) {
    return (
      <section className="min-h-screen bg-black pt-36 pb-24">
        <div className="mx-auto max-w-[980px] px-5 sm:px-8">
          <h1 className="font-display text-4xl font-medium text-white">
            Project not found.
          </h1>
          <button
            type="button"
            onClick={onBack}
            className="mt-8 inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-sm font-semibold text-black"
          >
            ← Back to Home
          </button>
        </div>
      </section>
    );
  }

  const pill = project.comingSoon
    ? 'Coming Soon'
    : (project.badge ?? project.status);

  if (project.comingSoon) {
    return (
      <article
        ref={containerRef}
        className="flex min-h-screen flex-col justify-between bg-black pt-[104px] pb-16 text-white sm:pt-[124px] sm:pb-24"
      >
        <div className="mx-auto w-full max-w-[1040px] px-4 sm:px-8">
          <div data-blog-reveal>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex cursor-pointer items-center gap-2 font-sans text-xs font-medium tracking-[0.12em] text-white/55 uppercase transition-colors hover:text-white"
            >
              <span aria-hidden="true">←</span>
              Back
            </button>
          </div>

          <div
            data-blog-reveal
            className="mt-10 rounded-2xl border border-white/14 bg-[#0d0d0d] px-5 py-12 text-center sm:mt-16 sm:px-14 sm:py-28"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 font-sans text-[10px] font-semibold tracking-[0.1em] text-black uppercase">
              Coming Soon
            </span>

            <h1 className="mt-6 font-['Inter_Tight',sans-serif] text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.0] font-bold tracking-[-0.045em] text-white">
              {project.title}
            </h1>

            <p className="mx-auto mt-5 max-w-xl font-sans text-base leading-relaxed text-white/70 sm:text-lg">
              {project.subtitle}
            </p>

            {project.comingSoonNote && (
              <p className="mx-auto mt-4 max-w-md font-sans text-sm leading-relaxed text-white/45">
                {project.comingSoonNote}
              </p>
            )}

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <a
                href="#/gallery"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 font-sans text-xs font-semibold tracking-[0.06em] text-black uppercase transition-transform duration-200 hover:scale-[1.03]"
              >
                Explore Other Projects ↗
              </a>
            </div>
          </div>

          {mediaItems.length > 0 && (
            <ProjectGalleryMosaic media={mediaItems} title={project.title} />
          )}

          <nav
            aria-label="Project navigation"
            data-blog-reveal
            className="mt-16 grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-2"
          >
            <div>
              {prevProject && (
                <a
                  href={`#/work/${prevProject.id}`}
                  className="group block rounded-2xl bg-[#151515] p-5 transition-colors hover:bg-[#1e1e1e]"
                >
                  <span className="font-sans text-[11px] tracking-[0.12em] text-white/45 uppercase">
                    ← Previous Project
                  </span>
                  <p className="mt-2 font-display text-lg font-medium text-white">
                    {prevProject.title}
                  </p>
                </a>
              )}
            </div>
            <div>
              {nextProject && (
                <a
                  href={`#/work/${nextProject.id}`}
                  className="group block rounded-2xl bg-[#151515] p-5 text-right transition-colors hover:bg-[#1e1e1e]"
                >
                  <span className="font-sans text-[11px] tracking-[0.12em] text-white/45 uppercase">
                    Next Project →
                  </span>
                  <p className="mt-2 font-display text-lg font-medium text-white">
                    {nextProject.title}
                  </p>
                </a>
              )}
            </div>
          </nav>
        </div>
      </article>
    );
  }

  return (
    <article
      ref={containerRef}
      className="min-h-screen bg-black pt-[104px] pb-16 text-white sm:pt-[124px] sm:pb-24"
    >
      <div className="mx-auto max-w-[1040px] px-4 sm:px-8">
        {/* Top navigation row */}
        <div data-blog-reveal>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 font-sans text-xs font-medium tracking-[0.12em] text-white/55 uppercase transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Back
          </button>
        </div>

        {/* Header */}
        <header className="mt-10 border-b border-white/15 pb-12">
          <div
            data-blog-reveal
            className="flex flex-wrap items-center gap-3 font-sans text-xs tracking-[0.12em] text-white/55 uppercase"
          >
            <span>{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.organization}</span>
            {pill && (
              <span className="rounded-full bg-white px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-black uppercase">
                {pill}
              </span>
            )}
          </div>

          <h1
            data-blog-reveal
            className="mt-5 font-['Inter_Tight',sans-serif] text-[clamp(1.75rem,7.5vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.04em] text-white"
          >
            {project.title}
          </h1>

          <p
            data-blog-reveal
            className="mt-4 max-w-2xl font-sans text-[clamp(0.95rem,4vw,1.25rem)] leading-relaxed text-white/75 sm:mt-5"
          >
            {project.subtitle}
          </p>

          <dl
            data-blog-reveal
            className="mt-10 grid grid-cols-1 gap-6 rounded-2xl bg-[#151515] p-6 sm:grid-cols-3"
          >
            <div>
              <dt className="font-sans text-[11px] tracking-[0.12em] text-white/45 uppercase">
                Role
              </dt>
              <dd className="mt-1.5 font-sans text-sm text-white">
                {project.role}
              </dd>
            </div>
            <div>
              <dt className="font-sans text-[11px] tracking-[0.12em] text-white/45 uppercase">
                Category
              </dt>
              <dd className="mt-1.5 font-sans text-sm text-white">
                {project.category}
              </dd>
            </div>
            <div>
              <dt className="font-sans text-[11px] tracking-[0.12em] text-white/45 uppercase">
                Timeline
              </dt>
              <dd className="mt-1.5 font-sans text-sm text-white">
                {project.period}
              </dd>
            </div>
          </dl>
        </header>

        {/* Single unified bento mosaic: video sits right in slot 1 when available */}
        <ProjectGalleryMosaic media={mediaItems} title={project.title} />

        {/* Flexible modular blog sections */}
        <div className="space-y-12 py-14">
          {project.blog.sections.map((section) => (
            <section
              key={section.heading}
              data-blog-reveal
              className={
                section.highlight ? 'rounded-2xl bg-[#151515] p-7 sm:p-9' : ''
              }
            >
              <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-white/45 uppercase">
                {section.heading}
              </h2>

              {section.paragraphs?.map((text, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    section.highlight
                      ? 'mt-4 font-display text-[clamp(1.08rem,4.5vw,1.5rem)] leading-snug font-medium tracking-[-0.015em] text-white'
                      : 'mt-4 font-sans text-[clamp(0.9rem,3.6vw,1.125rem)] leading-relaxed text-white/75'
                  }
                >
                  {text}
                </p>
              ))}

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-3 font-sans text-base leading-relaxed text-white/75">
                  {section.bullets.map((point, bIdx) => (
                    <li key={bIdx} className="flex gap-3">
                      <span aria-hidden="true" className="text-white/40">
                        —
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          <section data-blog-reveal>
            <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-white/45 uppercase">
              Stack &amp; Focus
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/15 px-3.5 py-1.5 font-sans text-xs text-white/75"
                >
                  {tag}
                </span>
              ))}
            </div>
          </section>
        </div>

        {/* Previous / Next project navigation */}
        <nav
          aria-label="Project navigation"
          data-blog-reveal
          className="grid gap-4 border-t border-white/15 pt-10 sm:grid-cols-2"
        >
          <div>
            {prevProject && (
              <a
                href={`#/work/${prevProject.id}`}
                className="group block rounded-2xl bg-[#151515] p-5 transition-colors hover:bg-[#1e1e1e]"
              >
                <span className="font-sans text-[11px] tracking-[0.12em] text-white/45 uppercase">
                  ← Previous Project
                </span>
                <p className="mt-2 font-display text-lg font-medium text-white">
                  {prevProject.title}
                </p>
              </a>
            )}
          </div>
          <div>
            {nextProject && (
              <a
                href={`#/work/${nextProject.id}`}
                className="group block rounded-2xl bg-[#151515] p-5 text-right transition-colors hover:bg-[#1e1e1e]"
              >
                <span className="font-sans text-[11px] tracking-[0.12em] text-white/45 uppercase">
                  Next Project →
                </span>
                <p className="mt-2 font-display text-lg font-medium text-white">
                  {nextProject.title}
                </p>
              </a>
            )}
          </div>
        </nav>
      </div>
    </article>
  );
}
