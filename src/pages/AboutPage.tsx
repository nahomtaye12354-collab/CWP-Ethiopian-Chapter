import { useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import {
  FAQ_ITEMS,
  GALLERY_PHOTOS,
  SITE_META,
  WHY_CONTENT,
  type PageRoute,
} from '../data/siteContent';
import { SectionEyebrow } from '../components/BrandMark';
import { MaskedReveal } from '../components/MaskedHeadline';
import { MouseTiltCard } from '../components/MouseTiltCard';

interface AboutPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  const [openFaq, setOpenFaq] = useState<string | null>(FAQ_ITEMS[0].id);

  return (
    <div className="min-h-screen">
      {/* Obsidian Intro Header */}
      <section className="band-obsidian bg-tibeb-grid py-14 md:py-22 border-b border-ivory/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10">
          <header className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-5">
              <SectionEyebrow label="About / Ethiopia" tone="gold" />
              <h1 className="font-editorial text-[clamp(2.8rem,5.8vw,4.9rem)] leading-[0.99] text-ivory text-balance">
                <MaskedReveal immediate>
                  Part of a global movement to keep coding{' '}
                  <em className="font-editorial-italic text-lime">free</em>
                </MaskedReveal>
              </h1>
              <p className="text-[17px] leading-relaxed text-ash max-w-2xl">
                CodeWithPurpose is a student-run nonprofit making tech education
                free and accessible to students everywhere. This Ethiopia chapter
                site shares the same identity, editorial spirit, and open mission
                as CodeWithPurpose India—adapted cleanly for Ethiopian students,
                schools, and curious beginners.
              </p>
            </div>
            <div className="lg:col-span-5">
              <MouseTiltCard maxTilt={5}>
                <figure className="space-y-2.5">
                  <div className="overflow-hidden rounded-[8px] border border-ivory/15 bg-charcoal p-1.5 aspect-[4/3] photo-card-shadow">
                    <img
                      src={GALLERY_PHOTOS[2].src}
                      alt={GALLERY_PHOTOS[2].alt}
                      referrerPolicy="no-referrer"
                      className="h-full w-full rounded-[5px] object-cover object-center"
                    />
                  </div>
                  <figcaption className="text-[12.5px] text-ash-soft">
                    Students collaborating around a laptop and microcontroller circuit.
                  </figcaption>
                </figure>
              </MouseTiltCard>
            </div>
          </header>
        </div>
      </section>

      {/* Alabaster Light Contrast Pillars */}
      <section className="band-alabaster bg-alabaster-grid border-b border-ink-dark/12">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 py-14 md:py-18">
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-dashed border-ink-dark/25 md:border-y-0">
            {WHY_CONTENT.pillars.map((pillar, idx) => (
              <div
                key={pillar.title}
                className={`py-8 md:py-4 md:px-8 text-center flex flex-col items-center ${
                  idx < WHY_CONTENT.pillars.length - 1
                    ? 'border-b md:border-b-0 md:border-r border-dashed border-ink-dark/25'
                    : ''
                }`}
              >
                <p
                  className={`uppercase text-[clamp(2.4rem,4vw,3.6rem)] leading-none ${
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
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Obsidian Transparency & FAQ */}
      <div className="band-obsidian py-16 md:py-22">
        <div className="mx-auto max-w-[1280px] px-6 md:px-10 space-y-20">
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-4 space-y-3">
              <SectionEyebrow label="Transparency" tone="gold" />
              <h2 className="font-editorial text-[34px] leading-tight text-ivory">
                Verified information only
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5 text-[16px] leading-relaxed text-ash max-w-2xl">
              <p>
                We believe trust starts with honesty. Because CodeWithPurpose
                Ethiopia is establishing its local footprint, this site does not
                list invented chapter counts, fabricated student metrics, fake
                local email addresses, or unconfirmed team biographies.
              </p>
              <p>
                All courses, volunteering, donations, Discord invitations, and
                general email inquiries link directly to the verified global
                CodeWithPurpose organization (
                <a
                  href={SITE_META.links.globalSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lime underline underline-offset-4 hover:text-lime-hover"
                >
                  codewithpurpose.org
                </a>
                ). Design and structure follow our sister chapter at{' '}
                <a
                  href={SITE_META.links.indiaReference}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold underline underline-offset-4 hover:text-ivory"
                >
                  india.codewithpurpose.org
                </a>
                .
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={SITE_META.links.globalSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="OPEN"
                  className="inline-flex items-center gap-1.5 rounded-full bg-lime px-6 py-3 text-[14.5px] font-semibold text-obsidian hover:bg-lime-hover transition-colors"
                >
                  <span>Visit Global Site</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  data-cursor="GO"
                  onClick={() => onNavigate('contact')}
                  className="rounded-full border border-ivory/25 px-6 py-3 text-[14.5px] font-medium text-ivory hover:border-gold/65 hover:text-gold transition-colors cursor-pointer"
                >
                  Contact Us
                </button>
              </div>
            </div>
          </section>

          {/* Interactive FAQ accordion */}
          <section id="faq" className="scroll-mt-24 space-y-8 pt-10 border-t border-ivory/15">
            <div className="space-y-3">
              <SectionEyebrow label="FAQ" tone="dark" />
              <h2 className="font-editorial text-[38px] md:text-[46px] leading-[1.04] text-ivory">
                Frequently asked{' '}
                <em className="font-editorial-italic text-lime">questions</em>
              </h2>
            </div>

            <div className="divide-y divide-ivory/15 border-y border-ivory/15 max-w-4xl">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaq === item.id;
                return (
                  <div key={item.id}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      data-cursor="OPEN"
                      onClick={() => setOpenFaq(isOpen ? null : item.id)}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left cursor-pointer group"
                    >
                      <span className="font-editorial text-[22px] md:text-[25px] leading-snug text-ivory group-hover:text-lime transition-colors">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-lime transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-6 pr-10 text-[15.5px] leading-relaxed text-ash max-w-3xl">
                        {item.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
