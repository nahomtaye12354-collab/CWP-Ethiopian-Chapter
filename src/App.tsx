import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import {
  GALLERY_PHOTOS,
  type GalleryPhoto,
  type PageRoute,
} from './data/siteContent';
import { stepLightboxIndex } from './utils/gallery';
import { INTRO_STORAGE_KEY, shouldPlayIntro } from './utils/intro';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { PhotoLightbox } from './components/PhotoLightbox';
import { CinematicIntro } from './components/CinematicIntro';
import { SignatureCursor } from './components/SignatureCursor';
import { HomePage } from './pages/HomePage';
import { ChaptersPage } from './pages/ChaptersPage';
import { EventsPage } from './pages/EventsPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';

const VALID_ROUTES = new Set<PageRoute>([
  'home',
  'chapters',
  'events',
  'contact',
  'about',
]);

function parseHashRoute(hash: string): { route: PageRoute; section?: string } {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { route: 'home' };

  const [pathPart, sectionPart] = cleaned.split('#');
  const basePath = pathPart.split('?')[0].toLowerCase() as PageRoute;
  if (VALID_ROUTES.has(basePath)) {
    return { route: basePath, section: sectionPart };
  }
  return { route: 'home' };
}

function getInitialIntroState(): boolean {
  if (typeof window === 'undefined') return false;
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;
  let alreadySeenInSession = false;
  try {
    alreadySeenInSession = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === '1';
  } catch {
    alreadySeenInSession = false;
  }
  return shouldPlayIntro({
    prefersReducedMotion,
    search: window.location.search,
    alreadySeenInSession,
  });
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash).route : 'home',
  );
  const [showIntro, setShowIntro] = useState<boolean>(getInitialIntroState);
  const [introKey, setIntroKey] = useState<number>(0);
  const [lightboxPhotos, setLightboxPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);
  const [lightboxIndex, setLightboxIndex] = useState<number>(-1);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setRoute('home');
    if (window.location.hash && window.location.hash !== '#/') {
      window.history.pushState(null, '', '#/');
    }
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  }, []);

  const navigate = useCallback((nextRoute: PageRoute, section?: string) => {
    setRoute(nextRoute);
    const nextHash =
      nextRoute === 'home'
        ? section
          ? `#/${section}`
          : '#/'
        : `#/${nextRoute}${section ? `#${section}` : ''}`;

    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }

    if (section) {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          const target = document.getElementById(section);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        }, 120);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const syncFromHash = () => {
      const parsed = parseHashRoute(window.location.hash);
      setRoute(parsed.route);
      if (parsed.section) {
        window.setTimeout(() => {
          const target = document.getElementById(parsed.section!);
          target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 80);
      }
    };
    window.addEventListener('popstate', syncFromHash);
    window.addEventListener('hashchange', syncFromHash);
    return () => {
      window.removeEventListener('popstate', syncFromHash);
      window.removeEventListener('hashchange', syncFromHash);
    };
  }, []);

  useEffect(() => {
    const titleMap: Record<PageRoute, string> = {
      home: 'CodeWithPurpose Ethiopia — Free Coding Workshops',
      chapters: 'Chapters — CodeWithPurpose Ethiopia',
      events: 'Events & Photos — CodeWithPurpose Ethiopia',
      contact: 'Contact & Host a Workshop — CodeWithPurpose Ethiopia',
      about: 'About — CodeWithPurpose Ethiopia',
    };
    document.title = titleMap[route];
  }, [route]);

  const handleOpenLightbox = useCallback(
    (photo: GalleryPhoto, list: GalleryPhoto[]) => {
      const idx = list.findIndex((item) => item.id === photo.id);
      setLightboxPhotos(list);
      setLightboxIndex(idx >= 0 ? idx : 0);
    },
    [],
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(-1);
  }, []);

  const handleStepLightbox = useCallback(
    (delta: number) => {
      setLightboxIndex((prev) =>
        stepLightboxIndex(prev, delta, lightboxPhotos.length),
      );
    },
    [lightboxPhotos.length],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-screen flex flex-col bg-obsidian text-ivory ${
          showIntro ? 'intro-active' : ''
        }`}
      >
        {!showIntro && <SignatureCursor />}

        {showIntro && (
          <CinematicIntro key={introKey} onComplete={handleIntroComplete} />
        )}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-lime focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-obsidian"
        >
          Skip to main content
        </a>

        <Header currentRoute={route} onNavigate={navigate} />

        <main id="main-content" className="relative z-10 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={route}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
            >
              {route === 'home' && (
                <HomePage
                  onNavigate={navigate}
                  onOpenLightbox={handleOpenLightbox}
                  introActive={showIntro}
                />
              )}
              {route === 'chapters' && <ChaptersPage onNavigate={navigate} />}
              {route === 'events' && (
                <EventsPage
                  onNavigate={navigate}
                  onOpenLightbox={handleOpenLightbox}
                />
              )}
              {route === 'contact' && <ContactPage initialIntent="host" />}
              {route === 'about' && <AboutPage onNavigate={navigate} />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={navigate} onReplayIntro={handleReplayIntro} />

        <PhotoLightbox
          photos={lightboxPhotos}
          activeIndex={lightboxIndex}
          onClose={handleCloseLightbox}
          onStep={handleStepLightbox}
        />
      </div>
    </MotionConfig>
  );
}
