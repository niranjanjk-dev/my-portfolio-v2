import { useEffect, useMemo, useRef } from 'react';
import { gsap } from '../lib/gsap';

// Auto-discover small thumbnail images from src/assets/experience/
const experienceImageModules = import.meta.glob<{ default: string }>(
  '../assets/experience/*.{webp,jpg,jpeg,png,avif,JPG,JPEG,PNG,WEBP}',
  { eager: true }
);

interface ExperienceCardData {
  index: string;
  keyword: string;
  quote: string;
  name: string;
  role: string;
  mark: string;
  positionClass: string;
  travel: number;
  tilt: number;
  scrubLag: number;
}

/** Ordered newest → oldest, balanced text length so every identical-size card feels complete */
const EXPERIENCE_CARDS: ExperienceCardData[] = [
  {
    index: '01',
    keyword: 'iit-bombay',
    quote:
      'Led Team Alpha — a 5-member cross-functional squad — to 2nd Place nationally at IIT Bombay Techfest 2026. Directed mechanical fabrication, embedded integration, and on-track autonomous navigation testing from the ground up.',
    name: 'IIT Bombay Techfest',
    role: 'Team Lead · Dec 2026',
    mark: '2ND',
    positionClass: 'mr-auto',
    travel: 140,
    tilt: -1.1,
    scrubLag: 0.45,
  },
  {
    index: '02',
    keyword: 'mi-quinix',
    quote:
      'Active Technical Team Member inside the Mechatronics Department Club at KPRIET. Contributing hands-on engineering effort, prototyping support, and peer collaboration across workshops, technical initiatives, and department robotics builds.',
    name: "MI QUINIX'27",
    role: 'Technical Team · Aug 2026 – Present',
    mark: 'CLUB',
    positionClass: 'ml-auto mt-10 md:-mt-32',
    travel: 175,
    tilt: 1.2,
    scrubLag: 0.55,
  },
  {
    index: '03',
    keyword: 'osmania',
    quote:
      'Completed a research internship on "Predictive Closed Loop TENS for Functional Tremor Rehabilitation Using Wearable Sensor Fusion." Applied feedback control and multi-sensor data fusion toward real human rehabilitation impact.',
    name: 'Osmania University',
    role: 'Research Intern · Jun – Jul 2026',
    mark: 'A+',
    positionClass: 'mx-auto mt-14 md:mt-18',
    travel: 155,
    tilt: 0.9,
    scrubLag: 0.5,
  },
  {
    index: '04',
    keyword: 'bosch',
    quote:
      'Selected Top 22 out of 156 international teams globally and traveled to Romania for the pre-finals. Engineered the Raspberry Pi, C++ and Python stack for lane detection, obstacle avoidance, and sign recognition.',
    name: 'Bosch FMC · Romania',
    role: 'System Integration · May 2026',
    mark: 'TOP 22',
    positionClass: 'ml-auto mt-14 md:mt-16',
    travel: 190,
    tilt: -1.0,
    scrubLag: 0.6,
  },
  {
    index: '05',
    keyword: 'ieee-ras',
    quote:
      'Serving as Designer for the IEEE Robotics and Automation Society student branch chapter at KPRIET. Creating cohesive visual systems, promotional assets, and technical event branding for robotics workshops and competitions.',
    name: 'IEEE RAS · KPRIET',
    role: 'Designer · Feb 2026 – Present',
    mark: 'IEEE',
    positionClass: 'mr-auto mt-10 md:-mt-28',
    travel: 145,
    tilt: -1.0,
    scrubLag: 0.48,
  },
];

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null);

  const thumbMap = useMemo(() => {
    const entries = Object.entries(experienceImageModules);
    const map: Record<string, string> = {};
    for (const card of EXPERIENCE_CARDS) {
      const match = entries.find(([path]) =>
        path.toLowerCase().includes(card.keyword)
      );
      if (match) map[card.index] = match[1].default;
    }
    return map;
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('[data-exp-card]');

      // Dynamic ease-in-out motion per card
      cards.forEach((card, idx) => {
        const cfg = EXPERIENCE_CARDS[idx];

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: cfg.scrubLag,
          },
        });

        tl.fromTo(
          card,
          {
            y: cfg.travel,
            scale: 0.93,
            rotation: cfg.tilt,
            opacity: 0.7,
          },
          {
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            ease: 'power2.out',
            duration: 0.45,
          }
        ).to(card, {
          y: -cfg.travel * 0.75,
          scale: 0.96,
          rotation: -cfg.tilt * 0.4,
          opacity: 0.85,
          ease: 'power2.inOut',
          duration: 0.55,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative border-t border-white/15 bg-black"
    >
      {/* Sticky pinned backdrop: completely stationary while cards scroll past, then moves together at the end */}
      <div className="sticky top-0 z-10 flex h-screen flex-col items-center justify-center overflow-hidden px-4">
        <h2
          aria-hidden="true"
          className="select-none font-['Inter_Tight',sans-serif] text-[clamp(3.8rem,15.5vw,14rem)] leading-[0.88] font-bold tracking-[-0.06em] whitespace-nowrap text-white"
        >
          Experience
        </h2>

        <a
          href="#contact"
          className="mt-10 inline-flex items-center justify-center rounded-full border border-white/80 bg-black/70 px-7 py-2.5 font-sans text-xs font-semibold tracking-[0.08em] text-white uppercase backdrop-blur-sm transition-colors hover:bg-white hover:text-black"
        >
          Get in Touch
        </a>
      </div>

      {/* Organic scattered identical-size square cards gliding over the pinned headline */}
      <div className="pointer-events-none relative z-20 mx-auto -mt-[46vh] w-full max-w-[1280px] px-5 pb-[12vh] sm:px-8">
        {EXPERIENCE_CARDS.map((card) => {
          const thumbSrc = thumbMap[card.index];
          return (
            <article
              key={card.index}
              data-exp-card
              className={`pointer-events-auto flex h-[325px] w-full max-w-[340px] flex-col justify-between rounded-[14px] border border-white/14 bg-black p-6 transition-colors duration-300 hover:border-white/30 will-change-transform ${card.positionClass}`}
            >
              {/* Balanced crisp statement */}
              <p className="font-sans text-[1.08rem] leading-[1.32] font-medium tracking-[-0.02em] text-white/95 sm:text-[1.12rem]">
                {card.quote}
              </p>

              {/* Divider snug right below text ending */}
              <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/12 pt-4">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md border border-white/10 bg-[#141414]">
                    {thumbSrc ? (
                      <img
                        src={thumbSrc}
                        alt={card.name}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-sans text-xs font-semibold tracking-[0.06em] text-white tabular-nums">
                        {card.index}
                      </div>
                    )}
                  </div>
                  <div>
                    <p className="font-sans text-[15px] leading-tight font-medium tracking-[-0.01em] text-white">
                      {card.name}
                    </p>
                    <p className="mt-1 font-sans text-[12px] leading-tight text-white/50">
                      {card.role}
                    </p>
                  </div>
                </div>

                <span
                  style={{ fontFamily: "'Archivo', sans-serif" }}
                  className="shrink-0 text-sm font-extrabold tracking-[-0.02em] text-white"
                >
                  {card.mark}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
