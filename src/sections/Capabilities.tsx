import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';
import { portfolio } from '../data/portfolio';

export default function Capabilities() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-cap-card]', {
        y: 34,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="capabilities"
      ref={sectionRef}
      className="section-padding border-t border-border-subtle"
    >
      <div className="container-page">
        <div className="mb-14 max-w-2xl">
          <p className="font-grotesk text-xs tracking-[0.18em] text-accent-soft uppercase">
            Technical & Leadership Skills
          </p>
          <h2 className="mt-3 font-display text-[clamp(2rem,4.2vw,3.4rem)] leading-[1.06] font-medium tracking-[-0.025em] text-ink">
            From CAD assemblies to real-time autonomous stacks.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {portfolio.capabilities.map((cap) => (
            <div
              key={cap.index}
              data-cap-card
              className="glass-panel flex flex-col justify-between rounded-[var(--radius-card)] p-8 transition-colors hover:border-border-strong"
            >
              <div>
                <span className="font-grotesk text-xs tracking-[0.16em] text-ink-muted">
                  {cap.index}
                </span>
                <h3 className="mt-6 font-display text-2xl font-medium tracking-tight text-ink">
                  {cap.title}
                </h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-ink-secondary">
                  {cap.description}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-x-3 gap-y-2 border-t border-border-subtle pt-6">
                {cap.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-grotesk text-[11px] tracking-[0.08em] text-ink-muted uppercase"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Leadership & Activities */}
        <div className="mt-20">
          <p className="mb-8 font-grotesk text-xs tracking-[0.18em] text-accent-soft uppercase">
            Leadership & Activities
          </p>
          <div className="grid gap-6 md:grid-cols-2">
            {portfolio.leadership.map((item) => (
              <div
                key={item.organization}
                data-cap-card
                className="rounded-[var(--radius-card)] border border-border-subtle bg-surface-elevated/40 p-7"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-grotesk text-[11px] tracking-[0.14em] text-accent-soft uppercase">
                    {item.type}
                  </span>
                  <span className="font-grotesk text-xs text-ink-muted">
                    {item.period}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-xl font-medium text-ink">
                  {item.organization}
                </h3>
                <p className="mt-1 font-grotesk text-xs tracking-[0.08em] text-ink-secondary uppercase">
                  {item.role}
                </p>
                <p className="mt-4 font-sans text-sm leading-relaxed text-ink-secondary">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
