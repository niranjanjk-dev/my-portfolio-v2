import { useEffect, useRef, useState } from 'react';
import { gsap } from '../../lib/gsap';
import { PRELOADER_CONFIG } from './constants';
import { SplitText } from './SplitText';

interface PreloaderProps {
  targetId?: string;
  text?: string;
}

declare global {
  interface Window {
    __preloaderComplete?: boolean;
    __preloaderRevealStarted?: boolean;
  }
}

export function Preloader({
  targetId = PRELOADER_CONFIG.targetId,
  text = PRELOADER_CONFIG.text,
}: PreloaderProps) {
  const [mounted, setMounted] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const charsRef = useRef<Array<HTMLSpanElement | null>>([]);

  useEffect(() => {
    const main = document.getElementById(targetId);
    const chars = charsRef.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );

    if (!main || chars.length === 0) return;

    const { durations, easing } = PRELOADER_CONFIG;
    window.__preloaderComplete = false;
    window.__preloaderRevealStarted = false;

    // Always start the preloader reveal cleanly at the top (Hero)
    if (window.location.hash && !window.location.hash.startsWith('#/')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);
    document.body.style.overflow = 'hidden';

    const proxy = { inset: 47.5 };
    let lettersTop = 0;

    const ctx = gsap.context(() => {
      gsap.set(chars, {
        opacity: 0,
        scale: 0.9,
        y: window.innerHeight,
        transformOrigin: 'bottom center',
      });

      gsap.set(main, {
        clipPath: 'inset(47.5%)',
        opacity: 0,
        height: '100vh',
        overflow: 'hidden',
      });

      const tl = gsap.timeline({
        onComplete: () => {
          document.body.style.overflow = '';
          gsap.set(main, { clearProps: 'height,overflow,clipPath,opacity' });
          window.__preloaderComplete = true;
          window.dispatchEvent(new Event('preloaderComplete'));
          setMounted(false);
        },
      });

      // 1. Letters slide up from below the viewport
      tl.to(chars, {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: durations.slideIn,
        ease: easing.slideIn,
        stagger: durations.stagger,
      })
        // 2. Subtle breathe
        .to(chars, {
          scale: 1.02,
          duration: durations.breathe,
          ease: easing.breathe,
        })
        // 3. Split letters across viewport + fade overlay + reveal clipped center
        .addLabel('split')
        .to(
          chars,
          {
            x: (i: number, target: HTMLElement, targets: HTMLElement[]) => {
              const marginX = window.innerWidth < 768 ? 24 : 80;
              const rect = target.getBoundingClientRect();
              if (i === 0) return marginX - rect.left;
              if (i === targets.length - 1) {
                return window.innerWidth - marginX - rect.width - rect.left;
              }
              return window.innerWidth / 2 - rect.width / 2 - rect.left;
            },
            y: 0,
            scale: 0.45,
            duration: durations.split,
            ease: easing.split,
          },
          'split'
        )
        .to(
          bgRef.current,
          { opacity: 0, duration: durations.bgFade, ease: easing.fade },
          'split'
        )
        .to(
          main,
          {
            opacity: 1,
            duration: durations.contentFade,
            ease: easing.contentFade,
          },
          'split'
        )
        // 4. Expand clip-path window and physically push letters downward
        .addLabel('reveal', `split+=${durations.revealDelay}`)
        .to(
          proxy,
          {
            inset: 0,
            duration: durations.reveal,
            ease: easing.reveal,
            onStart: () => {
              lettersTop = Math.min(
                ...chars.map((c) => c.getBoundingClientRect().top)
              );
              if (!window.__preloaderRevealStarted) {
                window.__preloaderRevealStarted = true;
                window.dispatchEvent(new Event('preloaderReveal'));
              }
            },
            onUpdate: () => {
              gsap.set(main, { clipPath: `inset(${proxy.inset}%)` });
              const bottomEdge = window.innerHeight * (1 - proxy.inset / 100);
              if (bottomEdge > lettersTop && lettersTop > 0) {
                gsap.set(chars, { y: bottomEdge - lettersTop });
              }
            },
          },
          'reveal'
        )
        // 5. Fade out preloader wrapper
        .to(containerRef.current, {
          opacity: 0,
          duration: durations.exitFade,
          ease: easing.fade,
        });
    }, containerRef);

    return () => {
      ctx.revert();
      document.body.style.overflow = '';
    };
  }, [targetId, text]);

  if (!mounted) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999]"
    >
      <div
        ref={bgRef}
        className="pointer-events-auto absolute inset-0 bg-[#050507]"
      />
      <div className="absolute right-6 bottom-6 md:right-12 md:bottom-8">
        <SplitText
          ref={charsRef}
          text={text}
          className="font-display text-[clamp(6.5rem,24vw,26rem)] leading-[0.88] font-bold tracking-[0.06em] text-ink uppercase"
        />
      </div>
    </div>
  );
}
