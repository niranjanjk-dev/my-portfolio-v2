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
  const [slideIndex, setSlideIndex] = useState(0);

  // Supports single OR multiple images per certificate (e.g. fusion-360-01.webp, fusion-360-02.webp)
  const imagesMap = useMemo(() => {
    const entries = Object.entries(certImageModules);
    const map: Record<string, string[]> = {};
    for (const cert of CERTIFICATIONS) {
      map[cert.id] = entries
        .filter(([path]) =>
          path.toLowerCase().includes(cert.imageKeyword.toLowerCase())
        )
        .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
        .map(([, mod]) => mod.default);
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

  const handleSelectCert = (idx: number) => {
    if (idx !== activeIndex) {
      setActiveIndex(idx);
      setSlideIndex(0);
    }
  };

  const activeCert = CERTIFICATIONS[activeIndex];
  const activeImages = activeCert ? (imagesMap[activeCert.id] ?? []) : [];
  const totalSlides = activeImages.length;
  const currentImage =
    totalSlides > 0 ? activeImages[slideIndex % totalSlides] : undefined;

  const goPrev = () => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const goNext = () => {
    if (totalSlides <= 1) return;
    setSlideIndex((prev) => (prev + 1) % totalSlides);
  };

  return (
    <section
      id="certifications"
      ref={sectionRef}
      className="relative border-t border-white/15 bg-black py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        {/* Heading with auto-calculated count */}
        <div className="mb-10 flex items-baseline justify-between gap-4 sm:mb-16">
          <h2 className="font-['Inter_Tight',sans-serif] text-[clamp(1.95rem,9vw,5rem)] leading-[0.94] font-bold tracking-[-0.045em] text-white">
            Certifications
          </h2>
          <span className="shrink-0 font-sans text-sm font-medium tracking-[0.14em] text-white/50 tabular-nums">
            ({CERTIFICATIONS.length})
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Desktop Left: Sticky certificate preview (mobile shows inline inside active row) */}
          <div className="hidden lg:col-span-4 lg:block">
            <div className="lg:sticky lg:top-28">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[14px] border border-white/14 bg-[#0d0d0d]">
                {currentImage ? (
                  <img
                    key={`${activeCert.id}-${slideIndex}`}
                    src={currentImage}
                    alt={`${activeCert.title} — ${slideIndex + 1}`}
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
                <div className="mt-3 flex items-center justify-between gap-3">
                  <p className="truncate font-sans text-xs tracking-[0.06em] text-white/45">
                    {activeCert.index} · {activeCert.title}
                  </p>

                  {totalSlides > 1 && (
                    <div className="flex shrink-0 items-center gap-2">
                      <span className="font-sans text-[11px] text-white/45 tabular-nums">
                        {String((slideIndex % totalSlides) + 1).padStart(2, '0')}{' '}
                        / {String(totalSlides).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={goPrev}
                        aria-label="Previous certificate in bundle"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black text-xs text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        ←
                      </button>
                      <button
                        type="button"
                        onClick={goNext}
                        aria-label="Next certificate in bundle"
                        className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-black text-xs text-white transition-colors hover:border-white hover:bg-white hover:text-black"
                      >
                        →
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Right: Clean horizontal-ruled editorial index matching Palmer® */}
          <div className="divide-y divide-white/15 border-y border-white/15 lg:col-span-8">
            {CERTIFICATIONS.map((cert, idx) => {
              const isActive = idx === activeIndex;
              const rowImages = imagesMap[cert.id] ?? [];
              const certCount = rowImages.length;
              const rowCurrentImg =
                isActive && certCount > 0
                  ? rowImages[slideIndex % certCount]
                  : rowImages[0];

              return (
                <div
                  key={cert.id}
                  data-cert-row
                  onMouseEnter={() => handleSelectCert(idx)}
                  onClick={() => handleSelectCert(idx)}
                  onFocus={() => handleSelectCert(idx)}
                  tabIndex={0}
                  className={`group grid cursor-pointer grid-cols-12 items-start gap-3 py-6 outline-none transition-colors duration-300 sm:gap-4 sm:py-8 lg:py-10 ${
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

                  {/* Column 2: Title (+ subtle count badge if bundle has multiple images) */}
                  <h3
                    className={`col-span-10 font-display text-[clamp(0.95rem,4vw,1.25rem)] leading-[1.2] font-medium tracking-[-0.02em] transition-all duration-300 sm:col-span-5 ${
                      isActive
                        ? 'translate-x-1 text-white'
                        : 'text-white/80 group-hover:translate-x-1 group-hover:text-white'
                    }`}
                  >
                    {cert.title}
                    {certCount > 1 && (
                      <span className="ml-2 inline-block align-middle font-sans text-[11px] font-medium tracking-[0.06em] text-white/45 tabular-nums">
                        ({certCount})
                      </span>
                    )}
                  </h3>

                  {/* Column 3: Scope / description */}
                  <p className="col-span-10 col-start-3 font-sans text-[clamp(0.8rem,3.3vw,0.875rem)] leading-relaxed text-white/55 sm:col-span-6 sm:col-start-auto">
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

                  {/* Mobile-only inline preview right under the active tapped row */}
                  {isActive && rowCurrentImg && (
                    <div className="col-span-10 col-start-3 mt-3 lg:hidden">
                      <div className="relative aspect-[4/3] max-h-[clamp(190px,52vw,320px)] w-full overflow-hidden rounded-[12px] border border-white/14 bg-[#0d0d0d]">
                        <img
                          src={rowCurrentImg}
                          alt={`${cert.title} — preview`}
                          className="h-full w-full object-contain p-2.5"
                        />
                      </div>
                      {certCount > 1 && (
                        <div className="mt-2.5 flex items-center justify-between gap-3">
                          <span className="font-sans text-[11px] text-white/50 tabular-nums">
                            {String((slideIndex % certCount) + 1).padStart(
                              2,
                              '0'
                            )}{' '}
                            / {String(certCount).padStart(2, '0')}
                          </span>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                goPrev();
                              }}
                              aria-label="Previous certificate in bundle"
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black text-xs text-white active:scale-95"
                            >
                              ←
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                goNext();
                              }}
                              aria-label="Next certificate in bundle"
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black text-xs text-white active:scale-95"
                            >
                              →
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
