import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const [revealReady, setRevealReady] = useState(
    () => Boolean(window.__preloaderRevealStarted || window.__preloaderComplete)
  );
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    let onReveal: (() => void) | null = null;

    const ctx = gsap.context(() => {
      if (window.__preloaderRevealStarted || window.__preloaderComplete) {
        gsap.set(header, { y: 0, opacity: 1 });
        setRevealReady(true);
      } else {
        gsap.set(header, { y: -100, opacity: 0 });
        onReveal = () => {
          gsap.to(header, {
            y: 0,
            opacity: 1,
            duration: 1.35,
            ease: 'power3.out',
            onComplete: () => setRevealReady(true),
          });
        };
        window.addEventListener('preloaderReveal', onReveal, { once: true });
      }
    }, headerRef);

    return () => {
      if (onReveal) window.removeEventListener('preloaderReveal', onReveal);
      ctx.revert();
    };
  }, []);

  // Auto-hide navbar when scrolled down unless pointer moves near the top edge
  useEffect(() => {
    if (!revealReady) return;

    let pointerNearTop = false;
    let hoveringBar = false;

    const updateVisibility = () => {
      const nearPageTop = window.scrollY < 80;
      setVisible(nearPageTop || pointerNearTop || hoveringBar);
    };

    const onScroll = () => updateVisibility();

    const onMouseMove = (e: MouseEvent) => {
      pointerNearTop = e.clientY <= 92;
      updateVisibility();
    };

    const header = headerRef.current;
    const onEnter = () => {
      hoveringBar = true;
      updateVisibility();
    };
    const onLeave = () => {
      hoveringBar = false;
      updateVisibility();
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    header?.addEventListener('mouseenter', onEnter);
    header?.addEventListener('mouseleave', onLeave);
    updateVisibility();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      header?.removeEventListener('mouseenter', onEnter);
      header?.removeEventListener('mouseleave', onLeave);
    };
  }, [revealReady]);

  // Animate hide / show smoothly once reveal has finished
  useEffect(() => {
    if (!revealReady || !headerRef.current) return;
    gsap.to(headerRef.current, {
      y: visible ? 0 : -100,
      opacity: visible ? 1 : 0,
      duration: 0.35,
      ease: 'power3.out',
      overwrite: 'auto',
    });
  }, [visible, revealReady]);

  return (
    <header
      ref={headerRef}
      onFocus={() => setVisible(true)}
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-black/90 backdrop-blur-md will-change-transform ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="mx-auto grid h-[82px] w-full max-w-[1440px] grid-cols-2 items-center gap-4 px-5 sm:px-8 lg:grid-cols-3">
        {/* Left: Brand mark */}
        <a
          href="#top"
          className="justify-self-start font-grotesk text-[1.35rem] font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-80"
        >
          Niranjan JK
        </a>

        {/* Center: Quick Links stacked */}
        <nav
          aria-label="Primary"
          className="hidden justify-self-center lg:block"
        >
          <p className="font-grotesk text-[14px] font-semibold leading-tight text-white">
            Quick Links
          </p>
          <div className="mt-1 flex items-center gap-1 font-sans text-[14px] leading-tight text-white/60">
            {navLinks.map((link, index) => (
              <span key={link.href} className="inline-flex items-center">
                <a
                  href={link.href}
                  className="transition-colors hover:text-white"
                >
                  {link.label}
                </a>
                {index < navLinks.length - 1 && (
                  <span aria-hidden="true" className="text-white/40">
                    ,
                  </span>
                )}
              </span>
            ))}
          </div>
        </nav>

        {/* Right: View CV button */}
        <a
          href="/cv.pdf"
          target="_blank"
          rel="noreferrer"
          className="inline-flex justify-self-end items-center gap-2 rounded-full border border-white/25 px-5 py-2 font-sans text-[13px] font-medium tracking-[0.02em] text-white transition-colors hover:border-white hover:bg-white hover:text-black sm:text-[14px]"
        >
          View CV
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}
