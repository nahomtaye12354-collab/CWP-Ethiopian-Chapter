import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import {
  CHAPTERS_CONTENT,
  COURSES,
  GALLERY_PHOTOS,
  HERO_CONTENT,
  HERO_FLOATING_PHOTOS,
  HOST_CONTENT,
  LEARN_CONTENT,
  PHOTOS_CONTENT,
  SITE_META,
  WHY_CONTENT,
  type GalleryPhoto,
  type PageRoute,
} from '../data/siteContent';
import { RotatingStamp, SectionEyebrow } from '../components/BrandMark';
import { PhotoFilmstrip, TextMarquee } from '../components/MarqueeStrip';
import { PhotoGalleryGrid } from '../components/PhotoGalleryGrid';
import { WorkshopInquiryForm } from '../components/WorkshopInquiryForm';
import { MagneticButton } from '../components/MagneticButton';
import { Reveal } from '../components/Reveal';
import { MaskedReveal } from '../components/MaskedHeadline';
import { MouseTiltCard } from '../components/MouseTiltCard';
import { ObsidianOrbitalScene } from '../components/ObsidianOrbitalScene';

interface HomePageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenLightbox: (photo: GalleryPhoto, list: GalleryPhoto[]) => void;
  introActive?: boolean;
}

const EASE_STUDIO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function HomePage({
  onNavigate,
  onOpenLightbox,
  introActive = false,
}: HomePageProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const heroRef = useRef<HTMLElement>(null);
  const whyRef = useRef<HTMLElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroSmooth = useSpring(heroScroll, { stiffness: 120, damping: 24, mass: 0.3 });

  const { scrollYProgress: whyScroll } = useScroll({
    target: whyRef,
    offset: ['start end', 'end start'],
  });
  const stampScrollRotate = useTransform(whyScroll, [0, 1], [-28, 42]);

  const leftParallax0 = useTransform(heroSmooth, [0, 1], [0, -54]);
  const leftParallax1 = useTransform(heroSmooth, [0, 1], [0, 44]);
  const leftParallax2 = useTransform(heroSmooth, [0, 1], [0, -68]);
  const rightParallax0 = useTransform(heroSmooth, [0, 1], [0, 38]);
  const rightParallax1 = useTransform(heroSmooth, [0, 1], [0, -58]);
  const rightParallax2 = useTransform(heroSmooth, [0, 1], [0, 48]);
  const heroCopyY = useTransform(heroSmooth, [0, 1], [0, 36]);
  const heroCopyOpacity = useTransform(heroSmooth, [0, 0.85], [1, 0.3]);

  const leftParallaxes = [leftParallax0, leftParallax1, leftParallax2];
  const rightParallaxes = [rightParallax0, rightParallax1, rightParallax2];

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % HERO_CONTENT.cycleWords.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, []);

  const currentWord = HERO_CONTENT.cycleWords[wordIndex];
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const heroDelayBase = introActive ? 0.18 : 0;

  return (
    <div className="relative overflow-x-clip">
      {/* Subtle vertical telemetry-free editorial ribbon on wide desktops */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden 2xl:flex fixed right-3 top-24 bottom-8 z-20 w-6 overflow-hidden opacity-35 select-none mix-blend-difference"
      >
        <div className="vertical-ribbon-track gap-12 items-center">
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className="font-mono text-[10px] uppercase tracking-[0.24em] text-ivory whitespace-nowrap"
              style={{ writingMode: 'vertical-rl' }}
            >
              CodeWithPurpose Ethiopia · Free &amp; student-led
            </span>
          ))}
        </div>
      </div>

      {/* 01 / WORKSHOPS — Obsidian WebGL Hero */}
      <section
        ref={heroRef}
        id="workshops"
        className="band-obsidian relative pt-8 pb-12 md:pt-12 md:pb-14 lg:min-h-[calc(100svh-68px)] flex flex-col justify-center overflow-hidden"
      >
        {/* Ambient WebGL sculptural centerpiece */}
        {!introActive && (
          <ObsidianOrbitalScene className="absolute inset-0 z-0 opacity-90" />
        )}

        {/* Atmospheric studio radial vignette ensuring crisp text legibility (no backdrop-blur over WebGL) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            background:
              'radial-gradient(ellipse 58% 54% at 50% 48%, rgba(8, 10, 8, 0.72) 0%, rgba(8, 10, 8, 0.28) 54%, rgba(8, 10, 8, 0.78) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 z-[1]"
          style={{
            background: 'linear-gradient(to top, #080a08 0%, transparent 100%)',
          }}
        />

        {/* Delicate floating geometric diamond accents */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] hidden lg:block">
          <span
            className="absolute left-[18%] top-[14%] h-2 w-2 rotate-45 border border-gold/50"
          />
          <span
            className="absolute right-[19%] top-[16%] h-1.5 w-1.5 rotate-45 bg-lime/70"
          />
          <span
            className="absolute left-[22%] bottom-[16%] h-1.5 w-1.5 rotate-45 bg-gold/60"
          />
          <span
            className="absolute right-[21%] bottom-[18%] h-2.5 w-2.5 rotate-45 border border-lime/40"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 md:px-10">
          {/* Left & Right floating tilted photography columns with scroll parallax & 3D mouse tilt */}
          <div className="hidden lg:block pointer-events-none">
            {HERO_FLOATING_PHOTOS.left.map((photo, idx) => {
              const positions = [
                'left-5 top-0 w-[142px] xl:w-[162px]',
                'left-2 xl:left-4 top-[35%] w-[156px] xl:w-[184px]',
                'left-14 xl:left-20 bottom-[-4px] w-[116px] xl:w-[132px]',
              ];
              const animClass = idx % 2 === 0 ? 'hero-card-a' : 'hero-card-b';
              return (
                <motion.div
                  key={photo.id}
                  style={{ y: leftParallaxes[idx] }}
                  initial={{ opacity: 0, scale: 0.9, y: 22 }}
                  animate={
                    introActive
                      ? { opacity: 0, scale: 0.9, y: 22 }
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: heroDelayBase + 0.16 + idx * 0.09,
                    ease: EASE_STUDIO,
                  }}
                  className={`pointer-events-auto absolute ${positions[idx]}`}
                >
                  <MouseTiltCard maxTilt={8}>
                    <button
                      type="button"
                      data-cursor="VIEW"
                      onClick={() => onOpenLightbox(photo, GALLERY_PHOTOS)}
                      aria-label={`Inspect photo: ${photo.caption}`}
                      style={{ '--tilt': `${photo.heroTilt ?? -3}deg` } as React.CSSProperties}
                      className={`group relative block w-full ${animClass} overflow-hidden rounded-[6px] border border-ivory/15 bg-charcoal p-1 photo-card-shadow cursor-pointer transition-colors duration-300 hover:border-lime/60`}
                    >
                      <div
                        className={`relative ${
                          photo.aspect === 'portrait'
                            ? 'aspect-[3/4] w-full'
                            : 'aspect-[4/3] w-full'
                        } overflow-hidden rounded-[4px] bg-obsidian`}
                      >
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/45 via-transparent to-lime/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                      </div>
                    </button>
                  </MouseTiltCard>
                </motion.div>
              );
            })}

            {HERO_FLOATING_PHOTOS.right.map((photo, idx) => {
              const positions = [
                'right-5 top-2 w-[172px] xl:w-[202px]',
                'right-8 xl:right-12 top-[37%] w-[142px] xl:w-[166px]',
                'right-16 xl:right-24 bottom-[-4px] w-[146px] xl:w-[164px]',
              ];
              const animClass = idx % 2 === 0 ? 'hero-card-b' : 'hero-card-a';
              return (
                <motion.div
                  key={photo.id}
                  style={{ y: rightParallaxes[idx] }}
                  initial={{ opacity: 0, scale: 0.9, y: 22 }}
                  animate={
                    introActive
                      ? { opacity: 0, scale: 0.9, y: 22 }
                      : { opacity: 1, scale: 1, y: 0 }
                  }
                  transition={{
                    duration: 0.85,
                    delay: heroDelayBase + 0.2 + idx * 0.09,
                    ease: EASE_STUDIO,
                  }}
                  className={`pointer-events-auto absolute ${positions[idx]}`}
                >
                  <MouseTiltCard maxTilt={8}>
                    <button
                      type="button"
                      data-cursor="VIEW"
                      onClick={() => onOpenLightbox(photo, GALLERY_PHOTOS)}
                      aria-label={`Inspect photo: ${photo.caption}`}
                      style={{ '--tilt': `${photo.heroTilt ?? 3}deg` } as React.CSSProperties}
                      className={`group relative block w-full ${animClass} overflow-hidden rounded-[6px] border border-ivory/15 bg-charcoal p-1 photo-card-shadow cursor-pointer transition-colors duration-300 hover:border-gold/65`}
                    >
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[4px] bg-obsidian">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.08]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/45 via-transparent to-gold/18 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                        />
                      </div>
                    </button>
                  </MouseTiltCard>
                </motion.div>
              );
            })}
          </div>

          {/* Center editorial hero stack */}
          <motion.div
            style={{ y: heroCopyY, opacity: heroCopyOpacity }}
            className="relative z-10 mx-auto flex max-w-[1040px] flex-col items-center text-center py-2 md:py-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={introActive ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: heroDelayBase + 0.06, ease: EASE_STUDIO }}
            >
              <SectionEyebrow label={HERO_CONTENT.eyebrow} tone="gold" align="center" />
            </motion.div>

            <h1 className="mt-5 md:mt-6 uppercase font-editorial text-ivory text-[clamp(2.55rem,6.1vw,6.15rem)] leading-[0.94] tracking-[-0.025em]">
              <MaskedReveal immediate wait={introActive} delay={heroDelayBase + 0.1}>
                <span className="block sm:whitespace-nowrap">
                  {HERO_CONTENT.headlineLine1}
                </span>
              </MaskedReveal>
              <MaskedReveal immediate wait={introActive} delay={heroDelayBase + 0.18}>
                <em className="block font-editorial-italic text-lime uppercase sm:whitespace-nowrap drop-shadow-[0_0_28px_rgba(200,255,46,0.22)]">
                  {HERO_CONTENT.headlineAccent}
                </em>
              </MaskedReveal>
              <MaskedReveal immediate wait={introActive} delay={heroDelayBase + 0.26}>
                <span className="block sm:whitespace-nowrap">
                  {HERO_CONTENT.headlineLine2}
                </span>
              </MaskedReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={introActive ? { opacity: 0, y: 18 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.72, delay: heroDelayBase + 0.36, ease: EASE_STUDIO }}
              className="mt-6 md:mt-7 max-w-[34rem] font-editorial-body text-[17.5px] md:text-[20px] leading-[1.48] text-ivory/80 text-balance"
            >
              {HERO_CONTENT.subheading}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={introActive ? { opacity: 0, y: 16 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: heroDelayBase + 0.44, ease: EASE_STUDIO }}
              className="mt-7 md:mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <MagneticButton>
                <button
                  type="button"
                  data-cursor="GO"
                  onClick={() => onNavigate('events')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-lime px-7 py-3.5 text-[15px] font-semibold text-obsidian border border-lime hover:bg-lime-hover transition-colors shadow-[0_12px_32px_-10px_rgba(200,255,46,0.45)] cursor-pointer whitespace-nowrap active:scale-[0.98]"
                >
                  {HERO_CONTENT.primaryCta}
                </button>
              </MagneticButton>
              <MagneticButton strength={0.16}>
                <button
                  type="button"
                  data-cursor="JOIN"
                  onClick={() => onNavigate('chapters')}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#121712]/90 px-7 py-3.5 text-[15px] font-medium text-ivory border border-ivory/25 hover:border-gold/65 hover:text-gold transition-colors cursor-pointer whitespace-nowrap active:scale-[0.98]"
                >
                  {HERO_CONTENT.secondaryCta}
                </button>
              </MagneticButton>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={introActive ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: heroDelayBase + 0.52, ease: EASE_STUDIO }}
              className="mt-6 md:mt-7 inline-flex flex-wrap items-center justify-center gap-2.5 font-editorial-body text-[18px] md:text-[21px] text-ivory/85"
            >
              <span>{HERO_CONTENT.cyclePrefix}</span>
              <span
                key={currentWord}
                className="word-cycle-enter inline-block rounded-[6px] border border-lime/35 bg-lime/12 px-3 py-0.5 font-editorial-italic text-lime"
              >
                {currentWord}
              </span>
            </motion.p>

            {/* Mobile/tablet preview photo row */}
            <div className="mt-10 grid w-full max-w-xl grid-cols-3 gap-3 lg:hidden">
              {HERO_FLOATING_PHOTOS.left
                .slice(0, 2)
                .concat(HERO_FLOATING_PHOTOS.right[0])
                .map((photo, idx) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => onOpenLightbox(photo, GALLERY_PHOTOS)}
                    aria-label={`Inspect photo: ${photo.caption}`}
                    style={{
                      transform: `rotate(${idx === 0 ? -2.5 : idx === 1 ? 2 : -1.5}deg)`,
                    }}
                    className="overflow-hidden rounded-[6px] border border-ivory/15 bg-charcoal p-0.5 photo-card-shadow cursor-pointer"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-[4px]">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>
                  </button>
                ))}
            </div>

            {/* Vertical geometric drop connector */}
            <div
              aria-hidden="true"
              className="mt-9 md:mt-12 hidden sm:flex flex-col items-center"
            >
              <span className="h-2 w-2 rotate-45 bg-gold" />
              <span className="h-12 w-px bg-gradient-to-b from-gold/80 to-transparent" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scrolling student-led workshops gallery strip (charcoal band) */}
      <PhotoFilmstrip
        photos={GALLERY_PHOTOS}
        eyebrow={HERO_CONTENT.stripEyebrow}
        subtitle={HERO_CONTENT.stripSub}
        onSelectPhoto={(photo) => onOpenLightbox(photo, GALLERY_PHOTOS)}
      />

      {/* 02 / WHY — Alabaster Light Contrast Band */}
      <section
        ref={whyRef}
        id="why"
        className="band-alabaster bg-alabaster-grid relative py-20 md:py-28 border-b border-ink-dark/10"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="relative flex flex-col items-center text-center">
            <motion.div
              style={{ rotate: stampScrollRotate }}
              className="mb-8 md:mb-0 md:absolute md:right-2 md:top-0"
            >
              <RotatingStamp
                tone="light"
                text={WHY_CONTENT.stampText}
                onClick={() => scrollToSection('host')}
              />
            </motion.div>

            <Reveal className="flex flex-col items-center">
              <SectionEyebrow label={WHY_CONTENT.eyebrow} tone="light" align="center" />

              <h2 className="mt-7 max-w-[880px] font-editorial text-[clamp(2.15rem,4.5vw,3.9rem)] leading-[1.09] tracking-[-0.025em] text-ink-dark text-balance">
                {WHY_CONTENT.statementStart}{' '}
                <em className="font-editorial-italic text-[#2c4200]">
                  {WHY_CONTENT.statementAccent}
                </em>
              </h2>

              <a
                href="#/about"
                data-cursor="OPEN"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-semibold text-ink-dark border-b-2 border-[#2c4200] pb-0.5 hover:text-[#2c4200] transition-colors"
              >
                <span>{WHY_CONTENT.linkLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </Reveal>
          </div>

          {/* 3 oversized editorial pillars separated by vertical dashed rules */}
          <Reveal delayMs={80}>
            <ul className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-3 border-y border-dashed border-ink-dark/25 md:border-y-0">
              {WHY_CONTENT.pillars.map((pillar, idx) => (
                <li
                  key={pillar.title}
                  className={`py-8 md:py-6 md:px-8 text-center flex flex-col items-center justify-center ${
                    idx < WHY_CONTENT.pillars.length - 1
                      ? 'border-b md:border-b-0 md:border-r border-dashed border-ink-dark/25'
                      : ''
                  }`}
                >
                  <p
                    className={`uppercase text-[clamp(2.75rem,4.6vw,4.65rem)] leading-[0.95] tracking-[-0.025em] ${
                      pillar.accent
                        ? 'font-editorial-italic text-[#2c4200]'
                        : 'font-editorial text-ink-dark'
                    }`}
                  >
                    {pillar.title}
                  </p>
                  <p className="mt-3 max-w-[26ch] text-[14.5px] leading-relaxed text-ink-dark-muted">
                    {pillar.description}
                  </p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 03 / HOST — Obsidian Glass Studio Band */}
      <section
        id="host"
        className="band-obsidian bg-diagonal-weave scroll-mt-20 py-20 md:py-28 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 top-1/4 h-[420px] w-[420px] rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, rgba(226, 182, 89, 0.35) 0%, transparent 70%)',
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left column: editorial intro + tilted layered photo collage */}
            <Reveal className="lg:col-span-5 space-y-7">
              <div className="space-y-5">
                <SectionEyebrow label={HOST_CONTENT.eyebrow} tone="gold" />
                <h2 className="font-editorial text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.03] text-ivory text-balance">
                  {HOST_CONTENT.headlineStart}{' '}
                  <em className="font-editorial-italic text-lime">
                    {HOST_CONTENT.headlineAccent}
                  </em>
                </h2>
                <p className="text-[16px] leading-relaxed text-ash max-w-md">
                  {HOST_CONTENT.body}
                </p>
              </div>

              <figure className="pt-2 space-y-4">
                <div className="relative grid grid-cols-12 gap-3.5 items-end">
                  <div className="col-span-8">
                    <MouseTiltCard maxTilt={6}>
                      <button
                        type="button"
                        data-cursor="VIEW"
                        onClick={() => onOpenLightbox(GALLERY_PHOTOS[0], GALLERY_PHOTOS)}
                        aria-label={`View photo: ${GALLERY_PHOTOS[0].caption}`}
                        className="group block w-full overflow-hidden rounded-[6px] border border-ivory/15 bg-charcoal p-1 photo-card-shadow cursor-pointer transition-colors hover:border-lime/55"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden rounded-[4px]">
                          <img
                            src={GALLERY_PHOTOS[0].src}
                            alt={GALLERY_PHOTOS[0].alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
                          />
                        </div>
                      </button>
                    </MouseTiltCard>
                  </div>
                  <div className="col-span-4">
                    <MouseTiltCard maxTilt={8}>
                      <button
                        type="button"
                        data-cursor="VIEW"
                        onClick={() => onOpenLightbox(GALLERY_PHOTOS[6], GALLERY_PHOTOS)}
                        aria-label={`View photo: ${GALLERY_PHOTOS[6].caption}`}
                        className="group block w-full overflow-hidden rounded-[6px] border border-gold/25 bg-charcoal p-1 photo-card-shadow cursor-pointer transition-colors hover:border-gold/70"
                        style={{ transform: 'rotate(2deg)' }}
                      >
                        <div className="aspect-square w-full overflow-hidden rounded-[4px]">
                          <img
                            src={GALLERY_PHOTOS[6].src}
                            alt={GALLERY_PHOTOS[6].alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.05]"
                          />
                        </div>
                      </button>
                    </MouseTiltCard>
                  </div>
                </div>
                <figcaption className="flex items-baseline gap-3 font-mono text-[11px] text-ash-soft">
                  <span className="text-gold font-medium tabular-nums">
                    {HOST_CONTENT.figureNumber}
                  </span>
                  <span>{HOST_CONTENT.figureCaption}</span>
                </figcaption>
              </figure>
            </Reveal>

            {/* Right column: dark glass studio workshop inquiry form */}
            <Reveal delayMs={100} className="lg:col-span-7">
              <WorkshopInquiryForm defaultIntent="host" compact />
            </Reveal>
          </div>
        </div>
      </section>

      {/* High-voltage Electric Lime horizontal marquee divider */}
      <TextMarquee
        tone="lime"
        phrase="Free coding workshops ✦ Led by students ✦ Beginners welcome ✦"
      />

      {/* 04 / PHOTOS — Charcoal Exhibition Grid Band */}
      <section
        id="photos"
        className="band-charcoal bg-tibeb-grid py-20 md:py-28 border-b border-rule"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div className="space-y-4">
              <SectionEyebrow label={PHOTOS_CONTENT.eyebrow} tone="gold" />
              <h2 className="font-editorial text-[clamp(2.35rem,4.4vw,3.9rem)] leading-[1.02] text-ivory">
                {PHOTOS_CONTENT.headlineStart}{' '}
                <em className="font-editorial-italic text-lime">
                  {PHOTOS_CONTENT.headlineAccent}
                </em>
              </h2>
            </div>

            <div className="max-w-sm space-y-3 md:text-right">
              <p className="text-[14.5px] leading-relaxed text-ash">
                {PHOTOS_CONTENT.sub}
              </p>
              <a
                href="#/events"
                data-cursor="OPEN"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('events');
                }}
                className="inline-flex items-center gap-1.5 text-[14.5px] font-medium text-lime border-b border-lime/65 pb-0.5 hover:text-lime-hover hover:border-lime-hover transition-colors"
              >
                <span>{PHOTOS_CONTENT.ctaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>

          <Reveal delayMs={80}>
            <PhotoGalleryGrid
              photos={GALLERY_PHOTOS.slice(0, 5)}
              asymmetric
              onSelectPhoto={onOpenLightbox}
            />
          </Reveal>
        </div>
      </section>

      {/* 05 / CHAPTERS — Obsidian Gold-Lit Editorial Band */}
      <section
        id="chapters"
        className="band-obsidian scroll-mt-16 py-20 md:py-28 relative overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-28 top-10 h-[440px] w-[440px] rounded-full opacity-18"
          style={{
            background: 'radial-gradient(circle, rgba(200, 255, 46, 0.25) 0%, transparent 72%)',
          }}
        />
        <div className="relative mx-auto max-w-[1280px] px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 space-y-5">
              <SectionEyebrow label={CHAPTERS_CONTENT.eyebrow} tone="dark" />
              <h2 className="font-editorial text-[clamp(2.4rem,4.4vw,3.9rem)] leading-[1.03] text-ivory text-balance">
                {CHAPTERS_CONTENT.headlineStart}{' '}
                <em className="font-editorial-italic text-gold">
                  {CHAPTERS_CONTENT.headlineAccent}
                </em>
              </h2>
              <p className="text-[16px] leading-relaxed text-ash max-w-md">
                {CHAPTERS_CONTENT.body}
              </p>
              <a
                href="#/chapters"
                data-cursor="OPEN"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('chapters');
                }}
                className="inline-flex items-center gap-2 pt-2 text-[15px] font-medium text-lime hover:text-lime-hover transition-colors"
              >
                <span>{CHAPTERS_CONTENT.ctaLabel}</span>
                <span aria-hidden="true">→</span>
              </a>
            </Reveal>

            <Reveal delayMs={100} className="lg:col-span-7">
              <ul className="divide-y divide-dashed divide-ivory/20 border-y border-dashed border-ivory/20">
                <li>
                  <a
                    href={SITE_META.links.discord}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="JOIN"
                    className="group relative flex items-center justify-between gap-5 py-6 md:py-7 px-2 -mx-2 rounded-lg hover:bg-lime/[0.06] transition-colors"
                  >
                    <div className="flex items-center gap-4 md:gap-5">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-obsidian transition-transform duration-300 group-hover:scale-105">
                        <svg
                          width="21"
                          height="21"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                        >
                          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
                        </svg>
                      </span>
                      <div>
                        <span className="block font-editorial text-[28px] md:text-[34px] leading-tight text-ivory group-hover:text-lime transition-colors">
                          Join Discord
                        </span>
                        <span className="block text-[13.5px] text-ash">
                          Official global CodeWithPurpose student community
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-xl text-ivory/60 transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-lime"
                    >
                      →
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href={`mailto:${SITE_META.globalEmail}`}
                    data-cursor="EMAIL"
                    className="group relative flex items-center justify-between gap-5 py-6 md:py-7 px-2 -mx-2 rounded-lg hover:bg-lime/[0.06] transition-colors"
                  >
                    <div className="flex items-center gap-4 md:gap-5">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold text-obsidian transition-transform duration-300 group-hover:scale-105">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block font-editorial text-[28px] md:text-[34px] leading-tight text-ivory group-hover:text-gold transition-colors">
                          Email the global team
                        </span>
                        <span className="block text-[13.5px] text-ash">
                          {SITE_META.globalEmail} · Global organization contact
                        </span>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="text-xl text-ivory/60 transition-transform duration-200 group-hover:translate-x-1.5 group-hover:text-gold"
                    >
                      →
                    </span>
                  </a>
                </li>

                <li>
                  <a
                    href={SITE_META.links.volunteer}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="GO"
                    className="group relative flex items-center justify-between gap-5 py-6 md:py-7 px-2 -mx-2 rounded-lg hover:bg-lime/[0.06] transition-colors"
                  >
                    <div className="flex items-center gap-4 md:gap-5">
                      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-lime text-obsidian font-mono text-[15px] font-bold transition-transform duration-300 group-hover:scale-105">
                        +
                      </span>
                      <div>
                        <span className="block font-editorial text-[28px] md:text-[34px] leading-tight text-ivory group-hover:text-lime transition-colors">
                          Volunteer globally
                        </span>
                        <span className="block text-[13.5px] text-ash">
                          Help teach, mentor, or coordinate chapters with CodeWithPurpose
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-ivory/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 06 / LEARN — Alabaster Light Contrast Band */}
      <section
        id="learn"
        className="band-alabaster bg-alabaster-grid py-20 md:py-28 border-t border-ink-dark/10"
      >
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <Reveal className="text-center flex flex-col items-center">
            <SectionEyebrow label={LEARN_CONTENT.eyebrow} tone="light" align="center" />

            <h2 className="mt-6 uppercase font-editorial text-[clamp(2.8rem,6.5vw,5.4rem)] leading-[0.95] tracking-[-0.025em] text-ink-dark text-balance">
              {LEARN_CONTENT.headlineStart}{' '}
              <em className="font-editorial-italic text-[#2c4200]">
                {LEARN_CONTENT.headlineAccent}
              </em>
            </h2>

            <p className="mt-6 max-w-md font-editorial-body text-[18px] leading-relaxed text-ink-dark/80">
              {LEARN_CONTENT.body}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <MagneticButton>
                <a
                  href={SITE_META.links.courses}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-lime px-7 py-3.5 text-[15px] font-semibold text-obsidian border border-obsidian/20 hover:bg-lime-hover transition-colors shadow-[0_12px_28px_-14px_rgba(10,13,10,0.45)] whitespace-nowrap"
                >
                  {LEARN_CONTENT.primaryCta}
                </a>
              </MagneticButton>
              <MagneticButton strength={0.16}>
                <a
                  href={SITE_META.links.donate}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="GIVE"
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-ink-dark/30 px-7 py-3.5 text-[15px] font-medium text-ink-dark hover:bg-ink-dark hover:text-ivory transition-colors whitespace-nowrap"
                >
                  {LEARN_CONTENT.secondaryCta}
                </a>
              </MagneticButton>
            </div>
          </Reveal>

          {/* Featured global courses list */}
          <Reveal delayMs={90}>
            <div className="mt-16 grid grid-cols-1 md:grid-cols-3 border-t border-ink-dark/18">
              {COURSES.map((course, idx) => (
                <a
                  key={course.id}
                  href={course.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className={`group flex flex-col justify-between py-8 md:px-7 border-b border-ink-dark/18 hover:bg-ink-dark/[0.04] transition-colors ${
                    idx < COURSES.length - 1 ? 'md:border-r md:border-dashed' : ''
                  }`}
                >
                  <div className="space-y-3">
                    <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-[#2c4200]">
                      0{idx + 1} · {course.providerLabel}
                    </p>
                    <h3 className="font-editorial text-[28px] leading-[1.1] text-ink-dark group-hover:text-[#2c4200] transition-colors">
                      {course.title}
                    </h3>
                    <p className="text-[14.5px] leading-relaxed text-ink-dark-muted">
                      {course.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center justify-between pt-4 border-t border-ink-dark/12">
                    <span className="text-[12.5px] text-ink-dark-muted">
                      {course.level}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#2c4200] shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
