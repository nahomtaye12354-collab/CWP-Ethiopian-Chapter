import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_LINKS, SITE_META, type PageRoute } from '../data/siteContent';
import { BrandMark } from './BrandMark';
import { MagneticButton } from './MagneticButton';

interface HeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function Header({ currentRoute, onNavigate }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-300 ${
        scrolled
          ? 'bg-[#080a08]/95 border-b border-ivory/14 shadow-[0_14px_38px_-22px_rgba(0,0,0,0.85)]'
          : 'bg-[#080a08]/85 border-b border-ivory/8'
      }`}
    >
      {/* Spring-smoothed gold-to-lime reading progress rule */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 right-0 z-50 h-[2px] origin-left"
        style={{
          scaleX: smoothProgress,
          background: 'linear-gradient(90deg, #e2b659 0%, #c8ff2e 100%)',
        }}
      />

      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
        {/* Zone 1: Single-line brand mark */}
        <a
          href="#/"
          data-cursor="HOME"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('home');
          }}
          aria-label="CodeWithPurpose Ethiopia home"
          className="rounded-sm whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-80"
        >
          <BrandMark />
        </a>

        {/* Zone 2: Minimal uppercase editorial navigation links */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-7 xl:gap-9"
        >
          {NAV_LINKS.map((item) =>
            item.external ? (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GO"
                className="group relative py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-ivory/75 hover:text-lime transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-lime transition-transform duration-200 ease-out group-hover:scale-x-100"
                />
              </a>
            ) : (
              <a
                key={item.label}
                href={`#/${item.route}`}
                data-cursor="OPEN"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(item.route);
                }}
                aria-current={currentRoute === item.route ? 'page' : undefined}
                className={`group relative py-1 font-mono text-[11px] font-medium uppercase tracking-[0.14em] transition-colors whitespace-nowrap shrink-0 ${
                  currentRoute === item.route
                    ? 'text-lime'
                    : 'text-ivory/75 hover:text-lime'
                }`}
              >
                {item.label}
                {currentRoute === item.route ? (
                  <motion.span
                    layoutId="nav-active-underline"
                    aria-hidden="true"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-lime"
                  />
                ) : (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left scale-x-0 bg-lime/80 transition-transform duration-200 ease-out group-hover:scale-x-100"
                  />
                )}
              </a>
            ),
          )}
        </nav>

        {/* Zone 3: Magnetic electric-lime CTA + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:inline-flex">
            <MagneticButton strength={0.18}>
              <a
                href={SITE_META.links.donate}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="GIVE"
                className="inline-flex items-center justify-center rounded-full bg-lime px-5 py-2.5 text-[13.5px] font-semibold text-obsidian hover:bg-lime-hover transition-colors shadow-[0_8px_24px_-10px_rgba(200,255,46,0.65)] whitespace-nowrap shrink-0"
              >
                Donate Now
              </a>
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory lg:hidden cursor-pointer hover:border-lime hover:text-lime transition-colors active:scale-95"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Smooth animated obsidian mobile navigation drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile primary"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden overflow-hidden border-t border-ivory/12 bg-obsidian"
          >
            <div className="px-6 pb-7 pt-4">
              <ul className="flex flex-col divide-y divide-ivory/10">
                {NAV_LINKS.map((item, idx) => (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.28,
                      delay: idx * 0.04,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {item.external ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex min-h-[48px] items-center justify-between py-2 font-mono text-[13px] font-medium uppercase tracking-[0.12em] text-ivory hover:text-lime"
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true" className="text-gold">
                          ↗
                        </span>
                      </a>
                    ) : (
                      <a
                        href={`#/${item.route}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(item.route);
                          setMobileOpen(false);
                        }}
                        aria-current={currentRoute === item.route ? 'page' : undefined}
                        className={`flex min-h-[48px] items-center justify-between py-2 font-mono text-[13px] font-medium uppercase tracking-[0.12em] ${
                          currentRoute === item.route
                            ? 'text-lime'
                            : 'text-ivory hover:text-lime'
                        }`}
                      >
                        <span>{item.label}</span>
                        <span aria-hidden="true" className="text-gold">
                          →
                        </span>
                      </a>
                    )}
                  </motion.li>
                ))}
              </ul>
              <a
                href={SITE_META.links.donate}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 flex min-h-[48px] w-full items-center justify-center rounded-full bg-lime px-6 py-3 text-[15px] font-semibold text-obsidian hover:bg-lime-hover transition-colors"
              >
                Donate Now
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
