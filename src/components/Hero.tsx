import { useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { portfolio } from '../data/portfolio';

// Automatically discovers every image placed in src/assets/hero/
const heroImageModules = import.meta.glob<{ default: string }>(
  '../assets/hero/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP,AVIF,GIF}',
  { eager: true }
);

const UPPERCASE_WORDS: Record<string, string> = {
  naac: 'NAAC',
  nirf: 'NIRF',
  iit: 'IIT',
  ros: 'ROS',
  iot: 'IoT',
  ai: 'AI',
  rl: 'RL',
  cad: 'CAD',
  pcb: 'PCB',
  tens: 'TENS',
  ieee: 'IEEE',
  ras: 'RAS',
  kpriet: 'KPRIET',
};

/**
 * Extracts a clean display caption from a filename:
 * - "01-autonomous-vehicle-v1.webp" -> "Autonomous Vehicle V1"
 * - "04-osmania-university-naac-a-plus-nirf-top-30.webp" -> "Osmania University NAAC A+ NIRF Top 30"
 * - "01.jpeg" -> "" (numeric-only name hides caption)
 */
function extractCaption(filePath: string): string {
  const fileName = filePath.split('/').pop() ?? '';
  const baseName = fileName.replace(/\.[^.]+$/, '');
  const withoutPrefix = baseName.replace(/^\d+[\s_-]*/, '');

  if (!withoutPrefix.trim()) return '';

  const normalized = withoutPrefix
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\ba plus\b/gi, 'A+');

  return normalized
    .split(' ')
    .map((word) => {
      if (word === 'A+') return 'A+';
      const lower = word.toLowerCase();
      if (UPPERCASE_WORDS[lower]) return UPPERCASE_WORDS[lower];
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(' ');
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const heroImages = useMemo(
    () =>
      Object.entries(heroImageModules)
        .sort(([pathA], [pathB]) =>
          pathA.localeCompare(pathB, undefined, { numeric: true })
        )
        .map(([path, mod]) => ({
          path,
          src: mod.default,
          caption: extractCaption(path),
        })),
    []
  );

  // Cycle smoothly through discovered hero images
  useEffect(() => {
    if (heroImages.length <= 1) return;
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % heroImages.length);
    }, 3800);
    return () => window.clearInterval(id);
  }, [heroImages.length]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    let onComplete: (() => void) | null = null;

    const ctx = gsap.context(() => {
      const lineTargets = section.querySelectorAll('[data-hero-line]');
      const cardTarget = section.querySelector('[data-hero-card]');
      const marqueeTarget = section.querySelector('[data-hero-marquee]');

      const playEntrance = () => {
        gsap.to(lineTargets, {
          yPercent: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.14,
          ease: 'power4.out',
        });

        if (cardTarget) {
          gsap.to(cardTarget, {
            x: 0,
            opacity: 1,
            duration: 1.8,
            ease: 'power4.out',
            clearProps: 'transform',
          });
        }

        if (marqueeTarget) {
          gsap.to(marqueeTarget, {
            xPercent: 0,
            duration: 2.2,
            ease: 'power3.out',
            clearProps: 'transform',
          });
        }
      };

      if (window.__preloaderRevealStarted || window.__preloaderComplete) {
        gsap.set(lineTargets, { yPercent: 0, opacity: 1 });
        if (cardTarget) gsap.set(cardTarget, { x: 0, opacity: 1 });
        if (marqueeTarget) gsap.set(marqueeTarget, { xPercent: 0 });
      } else {
        gsap.set(lineTargets, { yPercent: 115, opacity: 0 });
        if (cardTarget) gsap.set(cardTarget, { x: 160, opacity: 0 });
        if (marqueeTarget) gsap.set(marqueeTarget, { xPercent: 100 });
        onComplete = playEntrance;
        window.addEventListener('preloaderReveal', onComplete, {
          once: true,
        });
      }
    }, sectionRef);

    return () => {
      if (onComplete) {
        window.removeEventListener('preloaderReveal', onComplete);
      }
      ctx.revert();
    };
  }, []);

  const isVideo =
    portfolio.hero.mediaUrl.endsWith('.mp4') ||
    portfolio.hero.mediaUrl.endsWith('.webm');

  const headlineLines = [
    'I build intelligent machines.',
    'From ideas to autonomy.',
  ];

  const activeImage = heroImages[activeIndex];
  const counterLabel =
    heroImages.length > 0
      ? `${String(activeIndex + 1).padStart(2, '0')} / ${String(
          heroImages.length
        ).padStart(2, '0')}`
      : '';

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-black pt-[clamp(62px,15vw,82px)]"
    >
      {/* Main split hero area */}
      <div className="relative flex flex-1 items-center">
        <div className="relative z-20 mx-auto grid w-full max-w-[1440px] items-center gap-7 px-4 pt-10 pb-[clamp(5.5rem,18vw,7rem)] sm:gap-10 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:pt-6 lg:pb-24">
          {/* Left: Clean Swiss neo-grotesque headline */}
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(1.85rem,7.8vw,4.15rem)] leading-[1.06] font-medium tracking-[-0.035em] text-white">
              {headlineLines.map((line) => (
                <span key={line} className="block overflow-hidden pb-[0.06em]">
                  <span
                    data-hero-line
                    className="block will-change-transform"
                  >
                    {line}
                  </span>
                </span>
              ))}
            </h1>
          </div>

          {/* Right: Editorial monochrome #151515 media card with auto-extracted caption */}
          <div className="relative z-20 w-full max-w-[min(100%,440px)] justify-self-center lg:col-span-5 lg:w-[440px] lg:translate-y-12 lg:justify-self-end">
            <div
              data-hero-card
              className="group relative h-[clamp(230px,62vw,440px)] w-full overflow-hidden rounded-2xl bg-[#151515] will-change-transform lg:h-[460px]"
            >
              {heroImages.length > 0 ? (
                <>
                  {heroImages.map((img, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <img
                        key={img.path}
                        src={img.src}
                        alt={
                          img.caption ||
                          `${portfolio.brand.name} — showcase ${idx + 1}`
                        }
                        className={`absolute inset-0 h-full w-full object-cover grayscale contrast-[1.18] brightness-[0.86] transition-[opacity,transform,filter] duration-[1100ms] ease-out group-hover:grayscale-[25%] group-hover:brightness-[0.94] ${
                          isActive
                            ? 'scale-[1.03] opacity-100'
                            : 'scale-100 opacity-0'
                        }`}
                      />
                    );
                  })}

                  {/* Soft editorial bottom scrim for razor-sharp white caption */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/85 via-black/35 to-transparent"
                  />

                  {/* Subtle film vignette to unify harsh daylight photos */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,rgba(0,0,0,0.45)_100%)]"
                  />

                  {/* Minimal caption extracted from filename + slide counter */}
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 pb-4">
                    <p className="truncate font-sans text-[12px] font-medium tracking-[0.06em] text-white/90 uppercase">
                      {activeImage?.caption}
                    </p>
                    <span className="shrink-0 font-sans text-[11px] font-medium tracking-[0.14em] text-white/60 tabular-nums">
                      {counterLabel}
                    </span>
                  </div>
                </>
              ) : (
                portfolio.hero.mediaUrl &&
                (isVideo ? (
                  <video
                    src={portfolio.hero.mediaUrl}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="h-full w-full object-cover grayscale contrast-[1.15] brightness-[0.9]"
                  />
                ) : (
                  <img
                    src={portfolio.hero.mediaUrl}
                    alt={portfolio.brand.name}
                    className="h-full w-full object-cover grayscale contrast-[1.15] brightness-[0.9]"
                  />
                ))
              )}
            </div>
          </div>
        </div>

        {/* Full-width crisp white marquee ticker strip rolling in from right to left */}
        <div
          data-hero-marquee
          aria-hidden="true"
          className="absolute inset-x-0 bottom-[clamp(1.5rem,6vh,4.5rem)] z-10 overflow-hidden bg-white py-[clamp(0.4rem,1.5vw,0.625rem)] text-black will-change-transform lg:bottom-[13%]"
        >
          <div className="animate-hero-marquee flex w-max items-center">
            {[0, 1].map((dup) => (
              <div
                key={dup}
                className="flex shrink-0 items-center gap-12 pr-12 sm:gap-24 sm:pr-24"
              >
                {portfolio.hero.tickerItems.map((item) => (
                  <span
                    key={`${dup}-${item}`}
                    className="font-grotesk text-[clamp(0.78rem,3.4vw,1.0625rem)] font-semibold tracking-[-0.01em] whitespace-nowrap"
                  >
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
