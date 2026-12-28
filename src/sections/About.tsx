import { useEffect, useMemo, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { portfolio } from '../data/portfolio';

// Automatically picks up your portrait photo from src/assets/about/
const aboutPhotoModules = import.meta.glob<{ default: string }>(
  '../assets/about/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}',
  { eager: true }
);

const aboutTickerItems = [
  'KPRIET · 9.36 CGPA',
  'IIT Bombay · 2nd Place',
  'Bosch Global · Top 22 / 156',
  'Osmania University',
  'IEEE RAS Designer',
  "MI QUINIX'27",
  'Autonomous Systems',
];

const credentialRowTop = [
  { label: 'IIT Bombay', sub: '2nd Place' },
  { label: 'Bosch', sub: 'Top 22 / 156' },
  { label: 'Osmania', sub: 'Research Intern' },
];

const credentialRowBottom = [
  { label: 'KPRIET', sub: '9.36 CGPA' },
  { label: 'IEEE RAS', sub: 'Designer' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  const portraitSrc = useMemo(() => {
    const entries = Object.entries(aboutPhotoModules).sort(([a], [b]) =>
      a.localeCompare(b, undefined, { numeric: true })
    );
    return entries[0]?.[1]?.default ?? '';
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px)',
        isMobile: '(max-width: 1023px)',
      },
      (context) => {
        const { isDesktop } = context.conditions as {
          isDesktop: boolean;
          isMobile: boolean;
        };

        // Reusable helper: smooth ease-in-out vertical parallax depth
        const parallax = (selector: string, distance: number, lag = 1.25) => {
          gsap.fromTo(
            selector,
            { y: distance },
            {
              y: -distance,
              ease: 'power1.inOut',
              scrollTrigger: {
                trigger: section,
                start: 'top bottom',
                end: 'bottom top',
                scrub: lag,
              },
            }
          );
        };

        // Stronger parallax on side-by-side desktop; gentle on stacked mobile to avoid overlap
        if (isDesktop) {
          parallax('[data-about-headline]', 150, 1.15);
          parallax('[data-about-mid]', 100, 1.3);
          parallax('[data-about-photo]', 50, 1.45);
        } else {
          parallax('[data-about-headline]', 24, 1.15);
          parallax('[data-about-mid]', 16, 1.3);
          parallax('[data-about-photo]', 14, 1.45);
        }

        // Subtle inner-frame vertical drift (constant scale, no zoom animation)
        gsap.fromTo(
          '[data-about-photo-inner]',
          { yPercent: -3 },
          {
            yPercent: 3,
            ease: 'sine.inOut',
            scrollTrigger: {
              trigger: section,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.4,
            },
          }
        );

        gsap.from('[data-about-tile]', {
          y: 30,
          scale: 0.92,
          opacity: 0,
          duration: 0.95,
          stagger: 0.09,
          ease: 'expo.out',
          scrollTrigger: {
            trigger: '[data-about-tiles]',
            start: 'top 86%',
            once: true,
          },
        });
      },
      sectionRef
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-white/15 bg-black py-16 sm:py-24 lg:py-32"
    >
      {/* Container spans top + marquee + bottom so layout never overlaps */}
      <div className="relative mx-auto w-full max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:grid-rows-[auto_auto_1fr]">
          {/* Left: Larger portrait container (pure y parallax, no zoom) */}
          <div
            data-about-photo
            className="relative z-20 px-5 pb-10 will-change-transform sm:px-8 lg:col-span-6 lg:row-span-3 lg:pb-0"
          >
            <div className="relative h-[clamp(280px,82vw,520px)] w-full overflow-hidden rounded-2xl bg-[#151515] lg:h-[740px]">
              {portraitSrc ? (
                <img
                  data-about-photo-inner
                  src={portraitSrc}
                  alt={portfolio.brand.name}
                  className="absolute inset-x-0 -top-[6%] h-[112%] w-full object-cover object-top will-change-transform"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-3xl font-medium tracking-[-0.03em] text-white/30">
                    {portfolio.brand.monogram}
                  </span>
                  <p className="mt-3 font-sans text-xs tracking-[0.08em] text-white/30 uppercase">
                    Drop photo in src/assets/about/
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right Top: Headline (fast layer) + About paragraph & CONTACT pill (mid layer) */}
          <div className="relative z-20 px-4 pb-8 sm:px-8 sm:pb-10 lg:col-span-6 lg:pt-8 lg:pb-10">
            <h2
              data-about-headline
              className="max-w-xl font-display text-[clamp(1.3rem,4.8vw,2.55rem)] leading-[1.12] font-medium tracking-[-0.03em] text-white will-change-transform"
            >
              Mechatronics engineer building autonomous systems, smart robots,
              and real-world control from scratch.
            </h2>

            <div data-about-mid className="mt-5 sm:mt-6 will-change-transform">
              <p className="max-w-lg font-sans text-[clamp(0.84rem,3.5vw,0.95rem)] leading-relaxed text-white/65">
                Undergraduate in Mechatronics at KPRIET (9.36 CGPA). Led Team
                Alpha to 2nd Place at IIT Bombay Techfest 2026, represented our
                team in the Top 22 globally at Bosch Future Mobility Challenge
                (Romania), and researched closed-loop tremor rehabilitation at
                Osmania University.
              </p>

              <a
                href="#contact"
                className="mt-7 inline-flex items-center justify-center rounded-full border border-white/80 px-7 py-2.5 font-sans text-xs font-semibold tracking-[0.08em] text-white uppercase transition-colors hover:bg-white hover:text-black"
              >
                Contact
              </a>
            </div>
          </div>

          {/* Middle row: Slim full-width white marquee strip (self-start prevents grid stretching) */}
          <div
            aria-hidden="true"
            className="relative z-10 self-start overflow-hidden bg-white py-2 text-black lg:col-span-6 lg:-ml-[100vw] lg:-mr-[100vw] lg:pl-[100vw] lg:pr-[100vw]"
          >
            <div className="animate-hero-marquee flex w-max items-center">
              {[0, 1].map((dup) => (
                <div
                  key={dup}
                  className="flex shrink-0 items-center gap-16 pr-16 sm:gap-24 sm:pr-24"
                >
                  {aboutTickerItems.map((item) => (
                    <span
                      key={`${dup}-${item}`}
                      className="font-grotesk text-[clamp(0.75rem,3.2vw,0.9375rem)] font-semibold tracking-[-0.01em] whitespace-nowrap"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Right Bottom: Exact 5-column checkerboard credential grid with sharp kissing corners */}
          <div
            data-about-tiles
            className="relative z-20 px-5 pt-10 sm:px-8 lg:col-span-6 lg:pt-12"
          >
            <div className="mx-auto grid max-w-[600px] grid-cols-5 gap-0 lg:mx-0">
              {/* Row 1: cols 1, 3, 5 */}
              <div
                data-about-tile
                className="col-start-1 row-start-1 flex aspect-square flex-col items-center justify-center rounded-xl rounded-br-none border border-white/10 bg-black p-1 text-center transition-colors hover:border-white/30 sm:px-2"
              >
                <span className="font-display text-[clamp(0.58rem,2.4vw,1rem)] leading-tight font-bold tracking-[-0.02em] text-white">
                  {credentialRowTop[0].label}
                </span>
              </div>

              <div
                data-about-tile
                className="col-start-3 row-start-1 flex aspect-square flex-col items-center justify-center rounded-xl rounded-b-none border border-white/10 bg-black p-1 text-center transition-colors hover:border-white/30 sm:px-2"
              >
                <span className="font-display text-[clamp(0.58rem,2.4vw,1rem)] leading-tight font-bold tracking-[-0.02em] text-white">
                  {credentialRowTop[1].label}
                </span>
              </div>

              <div
                data-about-tile
                className="col-start-5 row-start-1 flex aspect-square flex-col items-center justify-center rounded-xl rounded-bl-none border border-white/10 bg-black p-1 text-center transition-colors hover:border-white/30 sm:px-2"
              >
                <span className="font-display text-[clamp(0.58rem,2.4vw,1rem)] leading-tight font-bold tracking-[-0.02em] text-white">
                  {credentialRowTop[2].label}
                </span>
              </div>

              {/* Row 2: cols 2, 4 */}
              <div
                data-about-tile
                className="col-start-2 row-start-2 flex aspect-square flex-col items-center justify-center rounded-xl rounded-t-none border border-white/10 bg-black p-1 text-center transition-colors hover:border-white/30 sm:px-2"
              >
                <span className="font-display text-[clamp(0.58rem,2.4vw,1rem)] leading-tight font-bold tracking-[-0.02em] text-white">
                  {credentialRowBottom[0].label}
                </span>
              </div>

              <div
                data-about-tile
                className="col-start-4 row-start-2 flex aspect-square flex-col items-center justify-center rounded-xl rounded-t-none border border-white/10 bg-black p-1 text-center transition-colors hover:border-white/30 sm:px-2"
              >
                <span className="font-display text-[clamp(0.58rem,2.4vw,1rem)] leading-tight font-bold tracking-[-0.02em] text-white">
                  {credentialRowBottom[1].label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
