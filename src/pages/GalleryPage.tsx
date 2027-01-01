import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { ALL_PROJECTS, getProjectCover } from '../content/projects';

interface GalleryPageProps {
  onBack: () => void;
}

export default function GalleryPage({ onBack }: GalleryPageProps) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const ctx = gsap.context(() => {
      gsap.from('[data-gallery-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="min-h-screen bg-black pt-[104px] pb-20 text-white sm:pt-[124px] sm:pb-28"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div data-gallery-reveal>
          <button
            type="button"
            onClick={onBack}
            className="inline-flex cursor-pointer items-center gap-2 font-sans text-xs font-medium tracking-[0.12em] text-white/55 uppercase transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            Back to Home
          </button>
        </div>

        <header className="mt-8 border-b border-white/15 pb-10 sm:pb-12">
          <h1
            data-gallery-reveal
            className="font-['Inter_Tight',sans-serif] text-[clamp(2.15rem,9.5vw,7.5rem)] leading-[0.9] font-bold tracking-[-0.05em] text-white"
          >
            Project Gallery
          </h1>
          <p
            data-gallery-reveal
            className="mt-4 max-w-xl font-sans text-[clamp(0.85rem,3.6vw,1rem)] leading-relaxed text-white/65 sm:mt-5"
          >
            Every autonomous vehicle, robot, research internship, and hardware
            prototype — click any project to read its full experience blog.
          </p>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:mt-14 sm:gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {ALL_PROJECTS.map((project) => {
            const imgSrc = project.comingSoon
              ? undefined
              : getProjectCover(project);
            const pill = project.comingSoon
              ? 'Coming Soon'
              : (project.badge ?? project.status);

            return (
              <article
                key={project.id}
                data-gallery-reveal
                className="group flex flex-col"
              >
                <a
                  href={`#/work/${project.id}`}
                  className={`relative aspect-[4/3] max-h-[clamp(200px,56vw,340px)] w-full overflow-hidden rounded-[14px] sm:max-h-none ${
                    imgSrc
                      ? 'bg-[#151515]'
                      : 'border border-white/14 bg-black transition-colors duration-300 group-hover:border-white/30'
                  }`}
                >
                  {imgSrc ? (
                    <img
                      src={imgSrc}
                      alt={project.title}
                      className="h-full w-full object-cover grayscale-[35%] contrast-[1.08] transition-all duration-700 ease-out group-hover:scale-[1.08] group-hover:grayscale-0"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                      <span className="font-['Inter_Tight',sans-serif] text-xl font-bold tracking-[-0.03em] text-white/75 sm:text-2xl">
                        {project.comingSoon ? 'Coming Soon' : project.index}
                      </span>
                      {project.comingSoon && (
                        <span className="mt-2 font-sans text-[11px] tracking-[0.1em] text-white/40 uppercase">
                          In Progress
                        </span>
                      )}
                    </div>
                  )}
                  {pill && (
                    <span className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-0.5 font-sans text-[10px] font-semibold tracking-[0.06em] text-black uppercase">
                      {pill}
                    </span>
                  )}
                </a>

                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h2 className="relative overflow-hidden font-display text-lg leading-[1.2] font-medium tracking-[-0.015em] text-white">
                    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
                      {project.title}
                    </span>
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
                    >
                      {project.title}
                    </span>
                  </h2>
                  <span className="shrink-0 font-sans text-xs text-white/45 tabular-nums">
                    ({project.index})
                  </span>
                </div>

                {/* Individual project subtitle */}
                <p className="mt-1.5 font-sans text-xs font-medium text-white/80">
                  {project.subtitle}
                </p>

                <p className="mt-2 font-sans text-xs text-white/50">
                  {project.role} · {project.period}
                </p>

                <p className="mt-2.5 flex-1 font-sans text-sm leading-relaxed text-white/60">
                  {project.summary}
                </p>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/10 pt-3">
                  <span className="truncate font-sans text-[11px] text-white/40 uppercase">
                    {project.tags.slice(0, 2).join(' · ')}
                  </span>
                  <a
                    href={`#/work/${project.id}`}
                    className="inline-flex shrink-0 items-center gap-1 font-sans text-xs font-medium text-white/85 transition-colors hover:text-white"
                  >
                    Read blog
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
