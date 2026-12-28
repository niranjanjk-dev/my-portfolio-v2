import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

export function SignatureBand() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Subtle scrubbed horizontal glide on the giant wordmark
      gsap.fromTo(
        '[data-signature-word]',
        { xPercent: -2.5, opacity: 0.9 },
        {
          xPercent: 2.5,
          opacity: 1,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.25,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Discipline"
      className="relative overflow-hidden border-t border-white/15 bg-black"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16">
        <div className="text-center">
          <p
            data-signature-word
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
            className="inline-flex select-none items-start justify-center text-[clamp(2.35rem,14.5vw,16.5rem)] leading-[0.88] font-bold tracking-[-0.06em] whitespace-nowrap text-white will-change-transform"
          >
            <span>Robotics</span>
            <sup
              style={{ fontFamily: "'Inter Tight', sans-serif" }}
              className="ml-2 mt-[0.2em] text-[0.16em] leading-none font-bold tracking-[0.04em] text-white uppercase sm:ml-3"
            >
              My Love
            </sup>
          </p>
        </div>
      </div>
    </section>
  );
}
