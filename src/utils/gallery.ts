import type { GalleryPhoto, PhotoCategory } from '../data/siteContent';

export function filterPhotosByCategory(
  photos: GalleryPhoto[],
  category: PhotoCategory,
): GalleryPhoto[] {
  if (category === 'all') {
    return photos;
  }
  return photos.filter((photo) => photo.category === category);
}

export function stepLightboxIndex(currentIndex: number, delta: number, total: number): number {
  if (total <= 0) return -1;
  if (currentIndex < 0) return 0;
  return ((currentIndex + delta) % total + total) % total;
}
