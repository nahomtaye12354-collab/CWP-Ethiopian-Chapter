import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/siteContent';

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  activeIndex: number;
  onClose: () => void;
  onStep: (delta: number) => void;
}

export function PhotoLightbox({
  photos,
  activeIndex,
  onClose,
  onStep,
}: PhotoLightboxProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex >= 0 && activeIndex < photos.length;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onStep(1);
      if (e.key === 'ArrowLeft') onStep(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose, onStep]);

  return (
    <AnimatePresence>
      {activePhoto && (
        <motion.div
          key="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Photo viewer: ${activePhoto.caption}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/92 p-4 md:p-8"
          onClick={onClose}
        >
          <motion.div
            key="lightbox-panel"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-5xl rounded-2xl border border-ivory/15 bg-charcoal text-ivory overflow-hidden photo-card-shadow"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-ivory/12 px-5 py-3.5 md:px-6">
              <div className="flex items-center gap-3 min-w-0">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-lime tabular-nums shrink-0">
                  {String(activeIndex + 1).padStart(2, '0')} /{' '}
                  {String(photos.length).padStart(2, '0')}
                </span>
                <span className="text-[13px] text-gold truncate uppercase font-mono tracking-[0.1em]">
                  {activePhoto.category}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                data-cursor="CLOSE"
                onClick={onClose}
                aria-label="Close photo viewer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 text-ivory hover:border-lime hover:text-lime cursor-pointer transition-colors active:scale-95"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative bg-obsidian flex items-center justify-center max-h-[68vh] min-h-[280px] overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activePhoto.id}
                  src={activePhoto.src}
                  alt={activePhoto.alt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.015 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="max-h-[68vh] w-auto max-w-full object-contain"
                />
              </AnimatePresence>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    data-cursor="PREV"
                    onClick={() => onStep(-1)}
                    aria-label="Previous photo"
                    className="absolute left-3 md:left-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-obsidian/90 text-ivory hover:border-lime hover:text-lime cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 shadow-lg"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    data-cursor="NEXT"
                    onClick={() => onStep(1)}
                    aria-label="Next photo"
                    className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 bg-obsidian/90 text-ivory hover:border-lime hover:text-lime cursor-pointer transition-transform duration-200 hover:scale-105 active:scale-95 shadow-lg"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 md:px-6 md:py-5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-t border-ivory/12">
              <p className="font-editorial text-[22px] leading-snug text-ivory">
                {activePhoto.caption}
              </p>
              <p className="text-[12.5px] text-ash sm:text-right max-w-md">
                {activePhoto.note}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
