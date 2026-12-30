import assert from 'node:assert/strict';
import test from 'node:test';
import { resolveCursorState } from './cursor.ts';

test('resolveCursorState prioritizes explicit data-cursor attributes', () => {
  assert.deepEqual(resolveCursorState({ dataCursor: 'view', tagName: 'button' }), {
    variant: 'media',
    label: 'VIEW',
  });
  assert.deepEqual(resolveCursorState({ dataCursor: 'drag', tagName: 'div' }), {
    variant: 'drag',
    label: 'DRAG',
  });
  assert.deepEqual(resolveCursorState({ dataCursor: 'join', tagName: 'a' }), {
    variant: 'interactive',
    label: 'JOIN',
  });
});

test('resolveCursorState maps semantic tags and image cards accurately', () => {
  assert.deepEqual(
    resolveCursorState({ tagName: 'button', hasImageChild: true }),
    { variant: 'media', label: 'VIEW' },
  );
  assert.deepEqual(
    resolveCursorState({ tagName: 'a', isExternalLink: true }),
    { variant: 'interactive', label: 'GO' },
  );
  assert.deepEqual(
    resolveCursorState({ tagName: 'input' }),
    { variant: 'text', label: '' },
  );
  assert.deepEqual(
    resolveCursorState({ tagName: 'div' }),
    { variant: 'default', label: '' },
  );
});
