import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { CERTIFICATIONS } from '../content/certifications';

// Automatically discovers certificate images placed in src/assets/certifications/
const certImageModules = import.meta.glob<{ default: string }>(
  '../assets/certifications/*.{webp,jpg,jpeg,png,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

export default function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const imageMap = useMemo(() => {
    const entries = Object.entries(certImageModules);
    const map: Record<string, string> = {};
    for (const cert of CERTIFICATIONS) {
      const match = entries.find(([path]) =>
        path.toLowerCase().includes(cert.imageKeyword.toLowerCase())
      );
      if (match) map[cert.id] = match[1].default;
    }
    return map;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from('[data-cert-row]', {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.06,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeCert = CERTIFICATIONS[activeIndex];
  const activeImage = activeCert ? imageMap[activeCert.id] : undefined;

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative border-t border-white/15 bg-black py-24 sm:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8">
        {/* Heading with auto-calculated count */}
        <div className="mb-14 flex items-baseline justify-between gap-4 sm:mb-16">
          <h2 className="font-['Inter_Tight',sans-serif] text-[clamp(2.4rem,6.6vw,5rem)] leading-[0.94] font-bold tracking-[-0.045em] text-white">
            Certifications
          </h2>
          <span className="shrink-0 font-sans text-sm font-medium tracking-[0.14em] text-white/50 tabular-nums">
            ({CERTIFICATIONS.length})
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Sticky certificate preview updated on hover */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-white/14 bg-[#0d0d0d]">
                {activeImage ? (
                  <img
                    key={activeCert.id}
                    src={activeImage}
                    alt={activeCert.title}
                    className="h-full w-full object-contain p-3 transition-opacity duration-300"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between p-6">
                    <div className="flex items-center justify-between text-[11px] font-medium tracking-[0.14em] text-white/40 uppercase">
                      <span>Certificate</span>
                      <span className="tabular-nums">{activeCert?.index}</span>
                    </div>

                    <div>
                      <p className="font-display text-lg font-medium leading-snug tracking-[-0.02em] text-white">
                        {activeCert?.title}
                      </p>
                      <p className="mt-2 font-sans text-[11px] tracking-[0.06em] text-white/35">
                        src/assets/certifications/{activeCert?.imageKeyword}.jpg
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {activeCert && (
                <p className="mt-3 font-sans text-xs tracking-[0.06em] text-white/45">
                  {activeCert.index} · {activeCert.title}
                </p>
              )}
            </div>
          </div>

          {/* Right: Clean horizontal-ruled editorial index matching Palmer® */}
          <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-8">
            {CERTIFICATIONS.map((cert, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={cert.id}
                  data-cert-row
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  tabIndex={0}
                  className={`group grid cursor-default grid-cols-12 items-start gap-4 py-8 outline-none transition-colors duration-300 sm:py-10 ${
                    isActive ? 'bg-white/[0.02]' : 'hover:bg-white/[0.02]'
                  }`}
                >
                  {/* Column 1: Index */}
                  <span
                    className={`col-span-2 font-sans text-xs font-medium tracking-[0.08em] tabular-nums transition-colors sm:col-span-1 sm:text-[13px] ${
                      isActive ? 'text-white' : 'text-white/45'
                    }`}
                  >
                    {cert.index}
                  </span>

                  {/* Column 2: Title */}
                  <h3
                    className={`col-span-10 font-display text-lg leading-[1.2] font-medium tracking-[-0.02em] transition-all duration-300 sm:col-span-5 sm:text-[1.25rem] ${
                      isActive
                        ? 'translate-x-1 text-white'
                        : 'text-white/80 group-hover:translate-x-1 group-hover:text-white'
                    }`}
                  >
                    {cert.title}
                  </h3>

                  {/* Column 3: Scope / description */}
                  <p className="col-span-10 col-start-3 font-sans text-sm leading-relaxed text-white/55 sm:col-span-6 sm:col-start-auto">
                    {cert.description}
                    {cert.credentialUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="ml-2 inline-flex items-center gap-0.5 text-white underline-offset-4 hover:underline"
                      >
                        Verify ↗
                      </a>
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
