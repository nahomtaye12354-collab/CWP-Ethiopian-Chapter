import { GALLERY_PHOTOS, type GalleryPhoto, type PageRoute } from '../data/siteContent';
import { SectionEyebrow } from '../components/BrandMark';
import { PhotoGalleryGrid } from '../components/PhotoGalleryGrid';
import { MaskedReveal } from '../components/MaskedHeadline';

interface EventsPageProps {
  onNavigate: (route: PageRoute, hash?: string) => void;
  onOpenLightbox: (photo: GalleryPhoto, list: GalleryPhoto[]) => void;
}

export function EventsPage({ onNavigate, onOpenLightbox }: EventsPageProps) {
  return (
    <div className="band-charcoal bg-diagonal-weave py-14 md:py-22 min-h-screen">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 space-y-16 md:space-y-20">
        <header className="max-w-3xl space-y-5">
          <SectionEyebrow label="Events & Photos" tone="gold" />
          <h1 className="font-editorial text-[clamp(2.8rem,6vw,5rem)] leading-[0.98] text-ivory text-balance">
            <MaskedReveal immediate>
              Workshops &amp;{' '}
              <em className="font-editorial-italic text-lime">community</em>{' '}
              scenes
            </MaskedReveal>
          </h1>
          <p className="text-[17px] md:text-[18px] leading-relaxed text-ash max-w-2xl">
            Upcoming verified CodeWithPurpose Ethiopia workshops will be listed
            here as schools and chapters confirm dates.
          </p>
        </header>

        {/* Honest empty upcoming events state */}
        <section
          aria-label="Upcoming workshops"
          className="glass-studio rounded-2xl border border-dashed border-gold/35 p-8 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-gold">
              Schedule
            </p>
            <h2 className="font-editorial text-[30px] leading-snug text-ivory">
              No scheduled Ethiopian workshops yet
            </h2>
            <p className="text-[15px] leading-relaxed text-ash">
              We do not fabricate past events, attendance counts, or dates. If
              your school, library, or university would like to host the first
              beginner coding workshop, submit an inquiry and connect with the
              global team.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              data-cursor="GO"
              onClick={() => onNavigate('contact')}
              className="rounded-full bg-lime px-6 py-3 text-[14.5px] font-semibold text-obsidian hover:bg-lime-hover transition-colors cursor-pointer whitespace-nowrap"
            >
              Request a workshop
            </button>
            <button
              type="button"
              data-cursor="JOIN"
              onClick={() => onNavigate('chapters')}
              className="rounded-full border border-ivory/25 px-6 py-3 text-[14.5px] font-medium text-ivory hover:border-gold/65 hover:text-gold transition-colors cursor-pointer whitespace-nowrap"
            >
              Start a chapter
            </button>
          </div>
        </section>

        {/* Full interactive photo gallery using all 8 attached images */}
        <section className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-ivory/15 pb-5">
            <div className="space-y-1.5">
              <SectionEyebrow label="Gallery / Community scenes" tone="dark" />
              <h2 className="font-editorial text-[36px] leading-tight text-ivory">
                Learning in{' '}
                <em className="font-editorial-italic text-lime">action</em>
              </h2>
            </div>
            <p className="text-[13.5px] text-ash max-w-sm sm:text-right">
              Click any photo to view full size and browse workshop, hardware,
              and collaboration highlights.
            </p>
          </div>

          <PhotoGalleryGrid
            photos={GALLERY_PHOTOS}
            showFilters
            onSelectPhoto={onOpenLightbox}
          />
        </section>
      </div>
    </div>
  );
}
