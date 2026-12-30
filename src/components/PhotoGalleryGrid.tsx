import { useState } from 'react';
import {
  PHOTO_CATEGORIES,
  type GalleryPhoto,
  type PhotoCategory,
} from '../data/siteContent';
import { filterPhotosByCategory } from '../utils/gallery';

interface PhotoGalleryGridProps {
  photos: GalleryPhoto[];
  onSelectPhoto: (photo: GalleryPhoto, list: GalleryPhoto[]) => void;
  showFilters?: boolean;
  asymmetric?: boolean;
}

export function PhotoGalleryGrid({
  photos,
  onSelectPhoto,
  showFilters = false,
  asymmetric = false,
}: PhotoGalleryGridProps) {
  const [category, setCategory] = useState<PhotoCategory>('all');
  const filtered = filterPhotosByCategory(photos, category);

  return (
    <div className="space-y-8">
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter photos by theme"
          className="flex flex-wrap items-center gap-2"
        >
          {PHOTO_CATEGORIES.map((item) => {
            const active = category === item.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                data-cursor="OPEN"
                onClick={() => setCategory(item.id)}
                className={`rounded-full px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-lime text-obsidian border border-lime font-semibold'
                    : 'bg-obsidian/60 text-ash border border-ivory/20 hover:text-ivory hover:border-gold/60'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-ivory/25 bg-obsidian/50 p-10 text-center">
          <p className="text-[15px] text-ash">
            No scenes match this filter yet.
          </p>
        </div>
      ) : asymmetric ? (
        <ul className="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6">
          {filtered.map((photo, idx) => {
            const spanClass =
              idx === 0
                ? 'md:col-span-7 md:aspect-[16/10]'
                : idx === 1
                  ? 'md:col-span-5 md:aspect-[4/3]'
                  : idx === 2
                    ? 'md:col-span-4 md:aspect-[4/4]'
                    : idx === 3
                      ? 'md:col-span-4 md:aspect-[4/3]'
                      : idx === 4
                        ? 'md:col-span-4 md:aspect-[4/4]'
                        : 'md:col-span-6 md:aspect-[16/10]';

            return (
              <li
                key={photo.id}
                className={`${
                  idx === 0
                    ? 'md:col-span-7'
                    : idx === 1
                      ? 'md:col-span-5'
                      : idx >= 2 && idx <= 4
                        ? 'md:col-span-4'
                        : 'md:col-span-6'
                }`}
              >
                <button
                  type="button"
                  data-cursor="VIEW"
                  onClick={() => onSelectPhoto(photo, filtered)}
                  className="group block w-full text-left cursor-pointer"
                  aria-label={`Open photo: ${photo.caption}`}
                >
                  <div
                    className={`relative w-full aspect-[4/3] ${
                      spanClass.split(' ').slice(1).join(' ')
                    } overflow-hidden rounded-[8px] border border-ivory/12 bg-obsidian p-1.5 transition-all duration-500 ease-out group-hover:border-lime/60 group-hover:shadow-[0_26px_54px_-22px_rgba(0,0,0,0.85)]`}
                  >
                    <div className="relative h-full w-full overflow-hidden rounded-[5px] bg-obsidian-soft">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/45 via-transparent to-lime/15 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                      />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <span className="text-[14.5px] font-medium text-ivory group-hover:text-lime transition-colors">
                      {photo.caption}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold/85 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')} · {photo.category}
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      ) : (
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {filtered.map((photo, idx) => (
            <li key={photo.id}>
              <button
                type="button"
                data-cursor="VIEW"
                onClick={() => onSelectPhoto(photo, filtered)}
                className="group block w-full text-left cursor-pointer"
                aria-label={`Open photo: ${photo.caption}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[8px] border border-ivory/12 bg-obsidian p-1.5 transition-all duration-400 group-hover:border-lime/55">
                  <div className="relative h-full w-full overflow-hidden rounded-[5px] bg-obsidian-soft">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.045]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-obsidian/40 via-transparent to-gold/15 opacity-0 transition-opacity duration-400 group-hover:opacity-100"
                    />
                  </div>
                </div>
                <div className="mt-3 space-y-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[15px] font-medium text-ivory group-hover:text-lime transition-colors">
                      {photo.caption}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold/85 tabular-nums shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-ash leading-snug">
                    {photo.category} · Community learning scene
                  </p>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
