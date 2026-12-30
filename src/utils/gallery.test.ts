import test from 'node:test';
import assert from 'node:assert/strict';
import type { GalleryPhoto } from '../data/siteContent';
import { filterPhotosByCategory, stepLightboxIndex } from './gallery';

const samplePhotos: GalleryPhoto[] = [
  {
    id: '1',
    src: '/a.jpg',
    alt: 'Workshop photo',
    caption: 'Workshop',
    note: 'Community scene',
    category: 'workshops',
    aspect: 'landscape',
  },
  {
    id: '2',
    src: '/b.jpg',
    alt: 'Hardware photo',
    caption: 'Hardware',
    note: 'Community scene',
    category: 'hardware',
    aspect: 'landscape',
  },
  {
    id: '3',
    src: '/c.jpg',
    alt: 'Collaboration photo',
    caption: 'Collab',
    note: 'Community scene',
    category: 'collaboration',
    aspect: 'landscape',
  },
];

test('filterPhotosByCategory returns all photos for all and subsets for categories', () => {
  assert.equal(filterPhotosByCategory(samplePhotos, 'all').length, 3);
  assert.deepEqual(
    filterPhotosByCategory(samplePhotos, 'hardware').map((p) => p.id),
    ['2'],
  );
  assert.equal(filterPhotosByCategory(samplePhotos, 'community').length, 0);
});

test('stepLightboxIndex wraps forward and backward safely', () => {
  assert.equal(stepLightboxIndex(2, 1, 3), 0);
  assert.equal(stepLightboxIndex(0, -1, 3), 2);
  assert.equal(stepLightboxIndex(1, 1, 3), 2);
  assert.equal(stepLightboxIndex(0, 1, 0), -1);
});
