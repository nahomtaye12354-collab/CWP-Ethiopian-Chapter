import { ArrowUpRight, Mail } from 'lucide-react';
import { CHAPTERS_CONTENT, SITE_META, type PageRoute } from '../data/siteContent';
import { SectionEyebrow } from '../components/BrandMark';
import { WorkshopInquiryForm } from '../components/WorkshopInquiryForm';
import { MaskedReveal } from '../components/MaskedHeadline';

interface ChaptersPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
}

const START_STEPS = [
  {
    index: '01',
    title: 'Gather a small group',
    body: 'Find two or three curious classmates, a teacher sponsor, or a club at your school or university willing to try a first coding session.',
  },
  {
    index: '02',
    title: 'Connect with the global team',
    body: 'Send your city and school through the form below or join the official CodeWithPurpose Discord to coordinate resources and curriculum.',
  },
  {
    index: '03',
    title: 'Host your first free session',
    body: 'Use free beginner guides like Python for Beginners or Vibecoding 101 so everyone leaves having built something real.',
  },
];

export function ChaptersPage({ onNavigate }: ChaptersPageProps) {
  return (
    <div className="band-obsidian bg-tibeb-grid py-14 md:py-22 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 space-y-16 md:space-y-20">
        {/* Header */}
        <header className="max-w-3xl space-y-5">
          <SectionEyebrow label="Chapters / Ethiopia" tone="gold" />
          <h1 className="font-editorial text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] text-ivory text-balance">
            <MaskedReveal immediate>
              Find or start a local{' '}
              <em className="font-editorial-italic text-lime">chapter</em>
            </MaskedReveal>
          </h1>
          <p className="text-[17px] md:text-[18px] leading-relaxed text-ash max-w-2xl">
            {CHAPTERS_CONTENT.body}
          </p>
        </header>

        {/* Honest verified chapters status */}
        <section
          aria-label="Verified chapters status"
          className="glass-studio rounded-2xl border border-dashed border-gold/35 p-7 md:p-9 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              Current directory
            </p>
            <h2 className="font-editorial text-[28px] leading-snug text-ivory">
              Be the first verified chapter in Ethiopia
            </h2>
            <p className="text-[15px] leading-relaxed text-ash">
              {CHAPTERS_CONTENT.emptyStateNotice}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <a
              href={SITE_META.links.discord}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="JOIN"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 text-[14.5px] font-semibold text-obsidian hover:bg-lime-hover transition-colors whitespace-nowrap"
            >
              <span>Join global Discord</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE_META.links.volunteer}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="GO"
              className="inline-flex items-center gap-2 rounded-full border border-ivory/25 px-6 py-3 text-[14.5px] font-medium text-ivory hover:border-gold/65 hover:text-gold transition-colors whitespace-nowrap"
            >
              <span>Volunteer</span>
            </a>
          </div>
        </section>

        {/* 3 steps */}
        <section className="grid grid-cols-1 md:grid-cols-3 border-y border-ivory/15">
          {START_STEPS.map((step, idx) => (
            <div
              key={step.index}
              className={`py-8 md:px-7 space-y-3 ${
                idx < START_STEPS.length - 1
                  ? 'border-b md:border-b-0 md:border-r border-dashed border-ivory/20'
                  : ''
              }`}
            >
              <p className="font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-lime tabular-nums">
                Step {step.index}
              </p>
              <h3 className="font-editorial text-[28px] leading-tight text-ivory">
                {step.title}
              </h3>
              <p className="text-[15px] leading-relaxed text-ash">
                {step.body}
              </p>
            </div>
          ))}
        </section>

        {/* Embedded chapter form */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-5">
            <SectionEyebrow label="Start a chapter" tone="dark" />
            <h2 className="font-editorial text-[38px] md:text-[44px] leading-[1.05] text-ivory">
              Tell us about your{' '}
              <em className="font-editorial-italic text-gold">school</em>
            </h2>
            <p className="text-[15.5px] leading-relaxed text-ash">
              Whether you are in Addis Ababa, Bahir Dar, Hawassa, Mekelle, Adama,
              or any town in Ethiopia, we can help you draft your introduction to
              the global CodeWithPurpose team.
            </p>
            <div className="pt-3 border-t border-ivory/15 space-y-2 text-[14px] text-ash">
              <p className="flex items-center gap-2 text-ivory font-medium">
                <Mail className="h-4 w-4 text-lime" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_META.globalEmail}`}
                  data-cursor="EMAIL"
                  className="hover:text-lime underline underline-offset-4"
                >
                  {SITE_META.globalEmail}
                </a>
              </p>
              <p className="text-[13px]">{SITE_META.globalEmailDisclaimer}</p>
              <button
                type="button"
                data-cursor="OPEN"
                onClick={() => onNavigate('about', 'faq')}
                className="pt-2 text-[14px] font-medium text-lime underline underline-offset-4 hover:text-lime-hover cursor-pointer"
              >
                Read chapter FAQ →
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <WorkshopInquiryForm defaultIntent="chapter" />
          </div>
        </section>
      </div>
    </div>
  );
}
