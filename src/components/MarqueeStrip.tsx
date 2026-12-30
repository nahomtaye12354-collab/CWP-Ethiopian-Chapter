import type { GalleryPhoto } from '../data/siteContent';

interface TextMarqueeProps {
  phrase: string;
  tone?: 'obsidian' | 'lime' | 'gold' | 'pine';
  slow?: boolean;
}

export function TextMarquee({
  phrase,
  tone = 'lime',
  slow = false,
}: TextMarqueeProps) {
  const items = Array.from({ length: 6 }, (_, i) => i);

  const toneClasses =
    tone === 'lime'
      ? 'band-lime border-y border-obsidian/15'
      : tone === 'gold'
        ? 'bg-charcoal text-gold border-y border-gold/25'
        : 'band-pine border-y border-ivory/12 text-ivory/90';

  return (
    <div
      className={`marquee-wrapper relative overflow-hidden py-5 md:py-6 select-none ${toneClasses}`}
      aria-label={phrase}
    >
      <div className={slow ? 'marquee-track-slow' : 'marquee-track'}>
        {items.map((idx) => (
          <span
            key={`a-${idx}`}
            aria-hidden={idx > 0}
            className="font-editorial-italic whitespace-nowrap pr-8 text-[clamp(2rem,4.5vw,3.65rem)] leading-none tracking-[-0.02em]"
          >
            {phrase}
          </span>
        ))}
        {items.map((idx) => (
          <span
            key={`b-${idx}`}
            aria-hidden="true"
            className="font-editorial-italic whitespace-nowrap pr-8 text-[clamp(2rem,4.5vw,3.65rem)] leading-none tracking-[-0.02em]"
          >
            {phrase}
          </span>
        ))}
      </div>
    </div>
  );
}

interface PhotoFilmstripProps {
  photos: GalleryPhoto[];
  eyebrow: string;
  subtitle: string;
  onSelectPhoto: (photo: GalleryPhoto) => void;
}

export function PhotoFilmstrip({
  photos,
  eyebrow,
  subtitle,
  onSelectPhoto,
}: PhotoFilmstripProps) {
  const loopPhotos = [...photos, ...photos];

  return (
    <section
      aria-label={eyebrow}
      className="relative py-12 md:py-16 bg-charcoal border-y border-rule overflow-hidden"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 mb-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <p className="inline-flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-gold">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rotate-45 bg-gold" />
          <span>{eyebrow}</span>
        </p>
        <p className="text-[13px] text-ash max-w-md sm:text-right">
          {subtitle}
        </p>
      </div>

      <div className="marquee-wrapper w-full overflow-hidden">
        <div className="marquee-track-photos gap-5 md:gap-6 px-3">
          {loopPhotos.map((photo, index) => {
            const isDuplicate = index >= photos.length;
            if (isDuplicate) {
              return (
                <div
                  key={`${photo.id}-${index}`}
                  className="shrink-0 overflow-hidden rounded-[6px] border border-ivory/10 bg-obsidian photo-card-shadow"
                  aria-hidden="true"
                >
                  <div className="h-[220px] w-[300px] md:h-[252px] md:w-[344px] overflow-hidden bg-obsidian-soft">
                    <img
                      src={photo.src}
                      alt=""
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center opacity-90"
                    />
                  </div>
                </div>
              );
            }
            return (
              <div key={`${photo.id}-${index}`} className="shrink-0">
                <button
                  type="button"
                  data-cursor="OPEN"
                  onClick={() => onSelectPhoto(photo)}
                  className="group relative block overflow-hidden rounded-[6px] border border-ivory/12 bg-obsidian photo-card-shadow cursor-pointer text-left transition-all duration-300 ease-out hover:-translate-y-1.5 hover:border-lime/55"
                  aria-label={`View photo: ${photo.caption}`}
                >
                  <div className="relative h-[220px] w-[300px] md:h-[252px] md:w-[344px] overflow-hidden bg-obsidian-soft">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/55 via-transparent to-lime/15 opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                    />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
