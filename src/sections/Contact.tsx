import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';
import { portfolio } from '../data/portfolio';

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [shareMenuOpen, setShareMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const siteUrl =
    typeof window !== 'undefined' ? window.location.origin : 'https://niranjanjk.dev';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(siteUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const handleShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `${portfolio.brand.name} — Portfolio`,
          text: `${portfolio.brand.name} · Mechatronics & Robotics`,
          url: siteUrl,
        });
        return;
      } catch (err) {
        if (err instanceof Error && err.name === 'AbortError') return;
      }
    }
    setShareMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-contact-reveal]', {
        y: 32,
        opacity: 0,
        duration: 1.0,
        stagger: 0.08,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="border-t border-white/15 bg-black pt-16 pb-10 sm:pt-24 sm:pb-12 lg:pt-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Left: Humble, approachable message + direct links */}
          <div className="lg:col-span-7">
            <p
              data-contact-reveal
              className="font-sans text-[11px] font-medium tracking-[0.16em] text-white/45 uppercase"
            >
              {portfolio.contact.eyebrow}
            </p>

            <h2
              data-contact-reveal
              className="mt-4 font-['Inter_Tight',sans-serif] text-[clamp(1.85rem,7.8vw,4.8rem)] leading-[0.98] font-bold tracking-[-0.045em] text-white"
            >
              {portfolio.contact.headline} {portfolio.contact.headlineAccent}.
            </h2>

            <p
              data-contact-reveal
              className="mt-5 max-w-xl font-sans text-[clamp(0.875rem,3.6vw,1rem)] leading-relaxed text-white/65 sm:mt-6"
            >
              {portfolio.contact.subcopy}
            </p>

            {/* Clean horizontal contact details */}
            <div
              data-contact-reveal
              className="mt-10 divide-y divide-white/12 border-y border-white/12 font-sans text-sm"
            >
              <a
                href={`mailto:${portfolio.brand.email}`}
                className="flex items-center justify-between gap-4 py-4 text-white/85 transition-colors hover:text-white"
              >
                <span className="text-[11px] tracking-[0.12em] text-white/45 uppercase">
                  Email
                </span>
                <span className="truncate">{portfolio.brand.email}</span>
              </a>

              <a
                href="tel:+916380177122"
                className="flex items-center justify-between gap-4 py-4 text-white/85 transition-colors hover:text-white"
              >
                <span className="text-[11px] tracking-[0.12em] text-white/45 uppercase">
                  Phone
                </span>
                <span>{portfolio.brand.phone}</span>
              </a>

              <div className="flex items-center justify-between gap-4 py-4">
                <span className="shrink-0 text-[11px] tracking-[0.12em] text-white/45 uppercase">
                  Socials
                </span>
                <div className="flex flex-wrap items-center justify-end gap-4 sm:gap-5">
                  {portfolio.contact.socials
                    .filter((s) => s.label !== 'Call')
                    .map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white/75 transition-colors hover:text-white"
                      >
                        {social.label} ↗
                      </a>
                    ))}
                </div>
              </div>

              <div className="py-4">
                <div className="flex items-center justify-between gap-4">
                  <span className="shrink-0 text-[11px] tracking-[0.12em] text-white/45 uppercase">
                    Share
                  </span>
                  <div className="flex flex-wrap items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={handleCopyLink}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-3.5 py-1 font-sans text-xs font-medium text-white/80 transition-colors hover:border-white hover:text-white active:scale-95"
                    >
                      {copied ? 'Copied ✓' : 'Copy Link'}
                    </button>
                    <button
                      type="button"
                      onClick={handleShare}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 px-3.5 py-1 font-sans text-xs font-medium text-white transition-colors hover:border-white hover:bg-white hover:text-black active:scale-95"
                    >
                      Share Portfolio ↗
                    </button>
                  </div>
                </div>

                {shareMenuOpen && (
                  <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(
                        `${portfolio.brand.name} — Portfolio: ${siteUrl}`
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/15 px-3 py-1 font-sans text-[11px] text-white/80 transition-colors hover:border-white hover:text-white"
                    >
                      WhatsApp ↗
                    </a>
                    <a
                      href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                        siteUrl
                      )}`}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/15 px-3 py-1 font-sans text-[11px] text-white/80 transition-colors hover:border-white hover:text-white"
                    >
                      LinkedIn ↗
                    </a>
                    <a
                      href={`mailto:?subject=${encodeURIComponent(
                        `${portfolio.brand.name} — Portfolio`
                      )}&body=${encodeURIComponent(
                        `Check out my portfolio: ${siteUrl}`
                      )}`}
                      className="rounded-full border border-white/15 px-3 py-1 font-sans text-[11px] text-white/80 transition-colors hover:border-white hover:text-white"
                    >
                      Email ↗
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Compact polite Cal.com card opening Cal.com booking page */}
          <div data-contact-reveal className="lg:col-span-5">
            <div className="rounded-[14px] border border-white/14 bg-[#0d0d0d] p-[clamp(1.25rem,5vw,2.25rem)]">
              <div className="flex items-center justify-between gap-3">
                <span className="font-sans text-[11px] font-medium tracking-[0.14em] text-white/45 uppercase">
                  Cal.com
                </span>
                <span className="font-sans text-[11px] text-white/45">
                  15 min · Casual chat
                </span>
              </div>

              <h3 className="mt-5 font-display text-[clamp(1.25rem,5vw,1.5rem)] font-medium tracking-[-0.025em] text-white">
                Want to have a quick chat?
              </h3>

              <p className="mt-3 font-sans text-sm leading-relaxed text-white/60">
                If it&apos;s easier than email, feel free to pick a time that
                suits you. Always happy to listen, learn from your perspective,
                or talk about projects and internships.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={`${portfolio.contact.calUrl}?theme=dark`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 font-sans text-sm font-semibold text-black transition-transform duration-200 hover:scale-[1.02]"
                >
                  Schedule on Cal.com
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  href={`mailto:${portfolio.brand.email}`}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-6 py-3 font-sans text-xs font-medium tracking-[0.06em] text-white/80 uppercase transition-colors hover:border-white/60 hover:text-white"
                >
                  Or email me directly
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/15 pt-8 font-sans text-xs tracking-[0.08em] text-white/45 uppercase sm:mt-20 sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} {portfolio.brand.name}
          </span>
          <span>{portfolio.brand.location}</span>
        </footer>
      </div>
    </section>
  );
}
