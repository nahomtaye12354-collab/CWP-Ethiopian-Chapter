import { ArrowUpRight, Globe, Mail } from 'lucide-react';
import { SITE_META } from '../data/siteContent';
import { SectionEyebrow } from '../components/BrandMark';
import { WorkshopInquiryForm } from '../components/WorkshopInquiryForm';
import { MaskedReveal } from '../components/MaskedHeadline';
import type { InquiryIntent } from '../utils/inquiry';

interface ContactPageProps {
  initialIntent?: InquiryIntent;
}

export function ContactPage({ initialIntent = 'host' }: ContactPageProps) {
  return (
    <div className="band-obsidian bg-diagonal-weave py-14 md:py-22 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left column: clear contact details + global email disclaimer */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-5">
              <SectionEyebrow label="Contact / Host" tone="gold" />
              <h1 className="font-editorial text-[clamp(2.8rem,5.5vw,4.6rem)] leading-[0.98] text-ivory text-balance">
                <MaskedReveal immediate>
                  Bring a workshop to your{' '}
                  <em className="font-editorial-italic text-lime">community</em>
                </MaskedReveal>
              </h1>
              <p className="text-[16.5px] leading-relaxed text-ash">
                Reach out to request a free beginner coding workshop, ask about
                starting a local chapter in Ethiopia, or connect with the global
                CodeWithPurpose community.
              </p>
            </div>

            <div className="divide-y divide-ivory/15 border-y border-ivory/15">
              <div className="py-5 space-y-1.5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">
                  Global Organization Email
                </p>
                <a
                  href={`mailto:${SITE_META.globalEmail}`}
                  data-cursor="EMAIL"
                  className="inline-flex items-center gap-2 font-editorial text-[24px] text-ivory hover:text-lime transition-colors"
                >
                  <Mail className="h-5 w-5 text-lime shrink-0" aria-hidden="true" />
                  <span>{SITE_META.globalEmail}</span>
                </a>
                <p className="text-[13px] leading-relaxed text-ash">
                  {SITE_META.globalEmailDisclaimer}
                </p>
              </div>

              <div className="py-5 space-y-1.5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">
                  Global Student Community
                </p>
                <a
                  href={SITE_META.links.discord}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="JOIN"
                  className="inline-flex items-center gap-1.5 text-[16px] font-medium text-ivory hover:text-lime transition-colors"
                >
                  <span>Join the official Discord server</span>
                  <ArrowUpRight className="h-4 w-4 text-lime" aria-hidden="true" />
                </a>
              </div>

              <div className="py-5 space-y-2.5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">
                  Global &amp; Reference Websites
                </p>
                <div className="flex flex-col gap-2 text-[15px]">
                  <a
                    href={SITE_META.links.globalSite}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-2 text-ivory hover:text-lime transition-colors"
                  >
                    <Globe className="h-4 w-4 text-lime shrink-0" aria-hidden="true" />
                    <span>www.codewithpurpose.org</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                  <a
                    href={SITE_META.links.indiaReference}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="OPEN"
                    className="inline-flex items-center gap-2 text-ivory hover:text-gold transition-colors"
                  >
                    <Globe className="h-4 w-4 text-gold shrink-0" aria-hidden="true" />
                    <span>india.codewithpurpose.org (reference chapter)</span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: inquiry form */}
          <div className="lg:col-span-7">
            <WorkshopInquiryForm defaultIntent={initialIntent} />
          </div>
        </div>
      </div>
    </div>
  );
}
