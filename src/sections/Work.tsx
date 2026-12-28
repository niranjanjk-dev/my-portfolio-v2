import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import {
  FEATURED_PROJECTS,
  getProjectCover,
  type ProjectDefinition,
} from '../content/projects';

interface WorkCardProps {
  project: ProjectDefinition;
  imageSrc?: string;
  aspectClass: string;
}

function WorkCard({ project, imageSrc, aspectClass }: WorkCardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLSpanElement>(null);
  const xToRef = useRef<gsap.QuickToFunc | null>(null);
  const yToRef = useRef<gsap.QuickToFunc | null>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    xToRef.current = gsap.quickTo(cursor, 'x', {
      duration: 0.28,
      ease: 'power4.out',
    });
    yToRef.current = gsap.quickTo(cursor, 'y', {
      duration: 0.28,
      ease: 'power4.out',
    });
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    if (!frame || !xToRef.current || !yToRef.current) return;
    const rect = frame.getBoundingClientRect();
    xToRef.current(e.clientX - rect.left);
    yToRef.current(e.clientY - rect.top);
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>) => {
    const frame = frameRef.current;
    const cursor = cursorRef.current;
    if (!frame || !cursor) return;
    const rect = frame.getBoundingClientRect();
    gsap.set(cursor, {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    gsap.to(cursor, {
      opacity: 1,
      scale: 1,
      duration: 0.25,
      ease: 'power3.out',
    });
  };

  const handleMouseLeave = () => {
    const cursor = cursorRef.current;
    if (!cursor) return;
    gsap.to(cursor, {
      opacity: 0,
      scale: 0.75,
      duration: 0.2,
      ease: 'power2.in',
    });
  };

  return (
    <article data-work-card className="group will-change-transform">
      <a href={`#/work/${project.id}`} className="block">
        <div
          ref={frameRef}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className={`relative max-h-[clamp(240px,68vw,520px)] w-full cursor-pointer overflow-hidden rounded-xl bg-[#141414] lg:max-h-none lg:cursor-none ${aspectClass}`}
        >
          {imageSrc ? (
            <>
              <img
                src={imageSrc}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover grayscale contrast-[1.1] brightness-[0.38] blur-[2px] transition-transform duration-700 ease-out group-hover:scale-[1.22] group-hover:brightness-[0.46]"
              />
              <div className="relative flex h-full w-full items-center justify-center p-[14%] sm:p-[16%]">
                <div className="relative h-full w-full overflow-hidden rounded-lg bg-black shadow-2xl">
                  <img
                    src={imageSrc}
                    alt={project.title}
                    className="h-full w-full object-cover grayscale-[20%] contrast-[1.08] transition-all duration-700 ease-out group-hover:scale-[1.12] group-hover:grayscale-0"
                  />
                </div>
              </div>
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center p-8 text-center">
              <span className="font-display text-2xl font-medium tracking-[-0.03em] text-white/30">
                {project.index}
              </span>
            </div>
          )}

          {/* Mobile subtle category pill (since touch devices don't hover) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 z-20 rounded-full border border-white/15 bg-black/75 px-3 py-1 font-sans text-[10px] font-medium tracking-[0.06em] text-white/90 uppercase backdrop-blur-sm lg:hidden"
          >
            {project.category}
          </div>

          {/* Center crisp white category strip revealed on hover (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 z-20 hidden -translate-y-1/2 scale-y-0 bg-white py-1.5 text-center font-grotesk text-[13px] font-semibold tracking-[-0.01em] text-black opacity-0 transition-all duration-300 ease-out group-hover:scale-y-100 group-hover:opacity-100 lg:block"
          >
            {project.category}
          </div>

          {/* Bold chunky VIEW pill cursor with dedicated Archivo font + mix-blend-difference */}
          <span
            ref={cursorRef}
            aria-hidden="true"
            style={{ fontFamily: "'Archivo', sans-serif" }}
            className="pointer-events-none absolute top-0 left-0 z-30 hidden -translate-x-1/2 -translate-y-1/2 scale-75 rounded-full bg-white px-8 py-3 text-[1.2rem] leading-none font-extrabold tracking-[0.02em] text-black uppercase opacity-0 mix-blend-difference will-change-transform lg:block"
          >
            View
          </span>
        </div>
      </a>

      {/* Rolling slot-machine caption + role/subtitle */}
      <div className="mt-3.5 sm:mt-4">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="relative overflow-hidden font-display text-[clamp(0.95rem,4vw,1.125rem)] leading-[1.2] font-medium tracking-[-0.015em] text-white">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              {project.title}
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
            >
              {project.title}
            </span>
          </h3>
          <span className="relative shrink-0 overflow-hidden font-sans text-xs leading-[1.2] tracking-[0.06em] text-white/50 tabular-nums">
            <span className="block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full">
              ({project.index})
            </span>
            <span
              aria-hidden="true"
              className="absolute inset-0 block translate-y-full text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
            >
              ({project.index})
            </span>
          </span>
        </div>

        <p className="mt-1.5 line-clamp-2 font-sans text-[clamp(0.75rem,3.2vw,0.875rem)] leading-relaxed text-white/60">
          <span className="text-white/85">{project.role}</span> —{' '}
          {project.subtitle}
        </p>
      </div>
    </article>
  );
}

export default function Work() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-work-card]', {
        y: 56,
        scale: 0.95,
        opacity: 0,
        duration: 1.15,
        stagger: 0.14,
        ease: 'expo.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const [p1, p2, p3, p4, p5, ...extra] = FEATURED_PROJECTS;

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/15 bg-black pt-14 pb-20 sm:pt-20 sm:pb-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <h2 className="select-none font-['Inter_Tight',sans-serif] text-[clamp(2.15rem,10.8vw,10.5rem)] leading-[0.9] font-bold tracking-[-0.055em] text-white">
          Featured Works
        </h2>
      </div>

      <div className="mx-auto mt-10 w-full max-w-[1440px] space-y-16 px-4 sm:mt-20 sm:space-y-24 sm:px-8 lg:space-y-32">
        {/* Row 1: Intro + (01) left | (02) right */}
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <div className="mb-12 max-w-sm">
              <p className="font-sans text-sm leading-relaxed text-white/65">
                Every build is an opportunity to merge mechanical design,
                embedded control, and autonomous intelligence into{' '}
                <strong className="font-semibold text-white">
                  real-world machines
                </strong>{' '}
                that perform under pressure.
              </p>
              <a
                href="#/gallery"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full border border-white/80 px-6 py-2 font-sans text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-white hover:text-black"
              >
                See All Works
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {p1 && (
              <WorkCard
                project={p1}
                imageSrc={getProjectCover(p1)}
                aspectClass="aspect-[4/4.2]"
              />
            )}
          </div>

          <div className="lg:col-span-5 lg:col-start-8 lg:mt-4">
            {p2 && (
              <WorkCard
                project={p2}
                imageSrc={getProjectCover(p2)}
                aspectClass="aspect-[4/3.6]"
              />
            )}
          </div>
        </div>

        {/* Row 2: Centered hero project (03) */}
        {p3 && (
          <div className="mx-auto w-full max-w-[460px]">
            <WorkCard
              project={p3}
              imageSrc={getProjectCover(p3)}
              aspectClass="aspect-[3/3.9]"
            />
          </div>
        )}

        {/* Row 3: Wide split pair — (04) left | (05) right */}
        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            {p4 && (
              <WorkCard
                project={p4}
                imageSrc={getProjectCover(p4)}
                aspectClass="aspect-[4/4.1]"
              />
            )}
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            {p5 && (
              <WorkCard
                project={p5}
                imageSrc={getProjectCover(p5)}
                aspectClass="aspect-[3/3.7]"
              />
            )}
          </div>
        </div>

        {/* Any extra projects marked featured: true render automatically here */}
        {extra.length > 0 && (
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-3">
            {extra.map((proj) => (
              <WorkCard
                key={proj.id}
                project={proj}
                imageSrc={getProjectCover(proj)}
                aspectClass="aspect-[4/3.8]"
              />
            ))}
          </div>
        )}

        <div className="flex justify-center pt-4">
          <a
            href="#/gallery"
            className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3 font-sans text-xs font-semibold tracking-[0.08em] text-black uppercase transition-transform duration-200 hover:scale-[1.03]"
          >
            View Full Project Gallery
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </section>
  );
}
