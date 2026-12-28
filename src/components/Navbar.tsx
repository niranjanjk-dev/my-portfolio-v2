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

function smoothScrollToSection(targetId: string) {
  const scrollNow = () => {
    const lenis = window.__lenis;

    if (targetId === 'top') {
      if (lenis) {
        lenis.start();
        lenis.resize();
        lenis.scrollTo(0, {
          duration: 1.4,
          force: true,
          easing: (t) => 1 - Math.pow(1 - t, 4),
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(targetId);
    if (!el) return;

    if (lenis) {
      lenis.start();
      lenis.resize();
      lenis.scrollTo(el, {
        duration: 1.5,
        force: true,
        easing: (t) => 1 - Math.pow(1 - t, 4),
      });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // If currently on a subpage (#/gallery or #/work/:id), return home first then scroll
  if (window.location.hash.startsWith('#/')) {
    window.location.hash = '';
    window.setTimeout(scrollNow, 220);
    return;
  }

  scrollNow();
}

export function Navbar() {
  const headerRef = useRef<HTMLElement>(null);
  const [revealReady, setRevealReady] = useState(() =>
    Boolean(window.__preloaderRevealStarted || window.__preloaderComplete)
  );
  const [visible, setVisible] = useState(true);
  const [activeId, setActiveId] = useState('top');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  // Track which section is currently in view for active pill state
  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveId('top');
        return;
      }
      const probe = window.scrollY + window.innerHeight * 0.35;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= probe) {
          setActiveId(ids[i]);
          return;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Auto-hide navbar when scrolled down; reveal on pointer near top (desktop) or scroll-up (touch/mobile)
  useEffect(() => {
    if (!revealReady) return;

    let pointerNearTop = false;
    let hoveringBar = false;
    let lastScrollY = window.scrollY;
    let scrollingUp = false;

    const updateVisibility = () => {
      const nearPageTop = window.scrollY < 80;
      const isTouch = window.matchMedia('(hover: none)').matches;
      setVisible(
        mobileMenuOpen ||
          nearPageTop ||
          pointerNearTop ||
          hoveringBar ||
          (isTouch && scrollingUp)
      );
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      if (Math.abs(currentY - lastScrollY) > 6) {
        scrollingUp = currentY < lastScrollY;
        lastScrollY = currentY;
      }
      updateVisibility();
    };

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
  }, [revealReady, mobileMenuOpen]);

  // Close mobile menu on Escape or resize to desktop
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenuOpen]);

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

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const id = href.slice(1);
    setActiveId(id);
    setMobileMenuOpen(false);
    smoothScrollToSection(id);
  };

  return (
    <header
      ref={headerRef}
      onFocus={() => setVisible(true)}
      className={`fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-black/90 backdrop-blur-md will-change-transform ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div className="mx-auto grid h-[clamp(62px,15vw,82px)] w-full max-w-[1440px] grid-cols-[1fr_auto] items-center gap-2 px-3.5 sm:gap-4 sm:px-8 lg:grid-cols-[1fr_auto_1fr]">
        {/* Left: Brand mark */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, '#top')}
          className="justify-self-start whitespace-nowrap font-grotesk text-[clamp(0.95rem,4.2vw,1.35rem)] font-semibold tracking-[-0.02em] text-white transition-opacity hover:opacity-80"
        >
          Niranjan JK
        </a>

        {/* Center: Touchable tactile pill navigation with smooth scroll (desktop) */}
        <nav
          aria-label="Primary"
          className="hidden justify-self-center lg:flex lg:items-center lg:gap-1"
        >
          {navLinks.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeId === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`cursor-pointer rounded-full border bg-black px-3.5 py-1.5 font-sans text-[13px] font-medium tracking-[0.01em] transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'border-white/35 text-white'
                    : 'border-transparent text-white/65 hover:border-white/25 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: View CV + Mobile Menu Toggle */}
        <div className="flex shrink-0 items-center justify-self-end gap-1.5 sm:gap-2">
          <a
            href="/cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 whitespace-nowrap rounded-full border border-white/25 px-[clamp(0.65rem,2.8vw,1.25rem)] py-[clamp(0.32rem,1.4vw,0.5rem)] font-sans text-[clamp(0.68rem,2.9vw,0.875rem)] font-medium tracking-[0.02em] text-white transition-colors hover:border-white hover:bg-white hover:text-black active:scale-95 sm:gap-2"
          >
            View CV
            <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-white/25 bg-black px-[clamp(0.65rem,2.8vw,1rem)] py-[clamp(0.32rem,1.4vw,0.5rem)] font-sans text-[clamp(0.68rem,2.9vw,0.8125rem)] font-medium tracking-[0.02em] text-white transition-colors hover:border-white active:scale-95 lg:hidden"
          >
            {mobileMenuOpen ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet dropdown quick-links drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-white/15 bg-black/95 px-4 py-4 backdrop-blur-md sm:px-8 lg:hidden"
        >
          <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-2 sm:grid-cols-3">
            {navLinks.map((link) => {
              const id = link.href.slice(1);
              const isActive = activeId === id;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`flex items-center justify-between rounded-full border bg-black px-4 py-2.5 font-sans text-[13px] font-medium transition-all active:scale-95 ${
                    isActive
                      ? 'border-white/45 text-white'
                      : 'border-white/12 text-white/70 hover:border-white/30 hover:text-white'
                  }`}
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true" className="text-[11px] text-white/40">
                    ↓
                  </span>
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
