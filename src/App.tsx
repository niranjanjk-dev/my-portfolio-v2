import { lazy, Suspense, useEffect, useState } from 'react';
import { GrainOverlay } from './components/GrainOverlay';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Preloader } from './components/preloader/Preloader';
import { SmoothScroll } from './components/SmoothScroll';
import { SignatureBand } from './sections/SignatureBand';
import { portfolio } from './data/portfolio';

// Lazy code-split below-the-fold sections & subpages
const About = lazy(() => import('./sections/About'));
const Work = lazy(() => import('./sections/Work'));
const TechMap = lazy(() => import('./sections/TechMap'));
const Skills = lazy(() => import('./sections/Skills'));
const Certifications = lazy(() => import('./sections/Certifications'));
const Contact = lazy(() => import('./sections/Contact'));
const ProjectBlog = lazy(() => import('./pages/ProjectBlog'));
const GalleryPage = lazy(() => import('./pages/GalleryPage'));

type RouteState =
  | { view: 'home' }
  | { view: 'gallery' }
  | { view: 'project'; id: string };

function getRouteFromHash(): RouteState {
  const hash = window.location.hash;
  if (hash === '#/gallery') return { view: 'gallery' };
  const match = hash.match(/^#\/work\/([a-z0-9-]+)$/i);
  if (match) return { view: 'project', id: match[1] };
  return { view: 'home' };
}

function SectionFallback() {
  return (
    <div
      aria-hidden="true"
      className="mx-auto w-full max-w-[1440px] px-5 py-24 sm:px-8"
    >
      <div className="h-px w-full bg-white/10" />
    </div>
  );
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() => getRouteFromHash());

  useEffect(() => {
    const onHashChange = () => setRoute(getRouteFromHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleBack = () => {
    if (window.history.length > 1) {
      window.history.back();
      return;
    }
    window.location.hash = '';
    setRoute({ view: 'home' });
    requestAnimationFrame(() => {
      document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <>
      <GrainOverlay />
      <Preloader targetId="main-content" text={portfolio.brand.monogram} />
      <div id="main-content" className="bg-black">
        <SmoothScroll>
          <div className="min-h-screen bg-black text-white">
            <Navbar />
            <main>
              {route.view === 'project' ? (
                <Suspense fallback={<SectionFallback />}>
                  <ProjectBlog projectId={route.id} onBack={handleBack} />
                </Suspense>
              ) : route.view === 'gallery' ? (
                <Suspense fallback={<SectionFallback />}>
                  <GalleryPage onBack={handleBack} />
                </Suspense>
              ) : (
                <>
                  <Hero />
                  <SignatureBand />
                  <Suspense fallback={<SectionFallback />}>
                    <About />
                    <Work />
                    <TechMap />
                    <Skills />
                    <Certifications />
                    <Contact />
                  </Suspense>
                </>
              )}
            </main>
          </div>
        </SmoothScroll>
      </div>
    </>
  );
}

export default App;
