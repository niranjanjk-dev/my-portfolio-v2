import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { ALL_PROJECTS, getProjectImages } from '../content/projects';

interface ProjectBlogProps {
  projectId: string;
  onBack: () => void;
}

export default function ProjectBlog({ projectId, onBack }: ProjectBlogProps) {
  const containerRef = useRef<HTMLElement>(null);

  const projectIndex = ALL_PROJECTS.findIndex((p) => p.id === projectId);
  const project = ALL_PROJECTS[projectIndex];
  const images = project ? getProjectImages(project) : [];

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

  const pill = project.badge ?? project.status;

  return (
    <article
      ref={containerRef}
      className="min-h-screen bg-black pt-[124px] pb-24 text-white"
    >
      <div className="mx-auto max-w-[980px] px-5 sm:px-8">
        {/* Top navigation row */}
        <div
          data-blog-reveal
          className="flex flex-wrap items-center justify-between gap-4"
        >
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 font-sans text-xs font-medium tracking-[0.12em] text-white/55 uppercase transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Back to Work
          </button>
          <a
            href="#/gallery"
            className="font-sans text-xs font-medium tracking-[0.12em] text-white/55 uppercase transition-colors hover:text-white"
          >
            All Projects ↗
          </a>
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
            className="mt-5 font-['Inter_Tight',sans-serif] text-[clamp(2.4rem,5.4vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.04em] text-white"
          >
            {project.title}
          </h1>

          {/* Individual custom project subtitle */}
          <p
            data-blog-reveal
            className="mt-5 max-w-2xl font-sans text-lg leading-relaxed text-white/75 sm:text-xl"
          >
            {project.subtitle}
          </p>

          {/* Key facts strip */}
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

        {/* Auto-loaded cover photo (and extra photos if multiple match imageKeyword) */}
        {images.length > 0 && (
          <div data-blog-reveal className="mt-12 space-y-5">
            <div className="overflow-hidden rounded-2xl bg-[#151515]">
              <img
                src={images[0]}
                alt={project.title}
                className="max-h-[540px] w-full object-cover"
              />
            </div>

            {images.length > 1 && (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {images.slice(1).map((src, i) => (
                  <div
                    key={src}
                    className="overflow-hidden rounded-2xl bg-[#151515]"
                  >
                    <img
                      src={src}
                      alt={`${project.title} — photo ${i + 2}`}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Flexible modular blog sections */}
        <div className="space-y-12 py-14">
          {project.blog.sections.map((section, idx) => (
            <section
              key={section.heading}
              data-blog-reveal
              className={
                section.highlight ? 'rounded-2xl bg-[#151515] p-7 sm:p-9' : ''
              }
            >
              <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-white/45 uppercase">
                {String(idx + 1).padStart(2, '0')} · {section.heading}
              </h2>

              {section.paragraphs?.map((text, pIdx) => (
                <p
                  key={pIdx}
                  className={
                    section.highlight
                      ? 'mt-4 font-display text-xl leading-snug font-medium tracking-[-0.015em] text-white sm:text-2xl'
                      : 'mt-4 font-sans text-base leading-relaxed text-white/75 sm:text-lg'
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
