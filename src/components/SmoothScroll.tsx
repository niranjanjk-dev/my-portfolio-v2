import { useEffect, type ReactNode } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from '../lib/gsap';

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

interface SmoothScrollProps {
  children: ReactNode;
}

export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.35,
      easing: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      autoResize: true,
    });

    window.__lenis = lenis;

    const onPreloaderComplete = () => {
      lenis.start();
      lenis.resize();
      ScrollTrigger.refresh();
    };

    if (window.__preloaderComplete) {
      lenis.start();
      lenis.resize();
    } else {
      lenis.stop();
      window.addEventListener('preloaderComplete', onPreloaderComplete, {
        once: true,
      });
    }

    // Keep Lenis dimensions & ScrollTrigger fresh as lazy sections mount
    const ro = new ResizeObserver(() => {
      lenis.resize();
    });
    ro.observe(document.body);

    // Keep ScrollTrigger in sync with Lenis scroll updates
    lenis.on('scroll', ScrollTrigger.update);

    // Drive Lenis from GSAP's unified ticker
    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      ro.disconnect();
      window.removeEventListener('preloaderComplete', onPreloaderComplete);
      gsap.ticker.remove(onTick);
      if (window.__lenis === lenis) delete window.__lenis;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
