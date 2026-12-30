import test from 'node:test';
import assert from 'node:assert/strict';
import { easeInOutCubic, phaseProgress, shouldPlayIntro } from './intro';
import {
  LINE_SAMPLE_COUNT,
  buildCoverRect,
  buildNetworkBranches,
  getSunOriginIndex,
  interpolatePolylines,
  sampleAdwaContour,
  sampleCircuitPath,
  sampleFutureStructure,
  sampleLegacyHareg,
} from './introGeometry';

test('shouldPlayIntro honors reduced motion and skip flags', () => {
  assert.equal(
    shouldPlayIntro({
      prefersReducedMotion: true,
      search: '',
      alreadySeenInSession: false,
    }),
    false,
  );
  assert.equal(
    shouldPlayIntro({
      prefersReducedMotion: false,
      search: '?skipIntro=1',
      alreadySeenInSession: false,
    }),
    false,
  );
  assert.equal(
    shouldPlayIntro({
      prefersReducedMotion: false,
      search: '?autostart=1',
      alreadySeenInSession: false,
    }),
    false,
  );
});

test('shouldPlayIntro plays on first visit and allows explicit ?intro=1 replay', () => {
  assert.equal(
    shouldPlayIntro({
      prefersReducedMotion: false,
      search: '',
      alreadySeenInSession: false,
    }),
    true,
  );
  assert.equal(
    shouldPlayIntro({
      prefersReducedMotion: false,
      search: '',
      alreadySeenInSession: true,
    }),
    false,
  );
  assert.equal(
    shouldPlayIntro({
      prefersReducedMotion: false,
      search: '?intro=1',
      alreadySeenInSession: true,
    }),
    true,
  );
});

test('phaseProgress and easeInOutCubic stay bounded and monotonic', () => {
  assert.equal(phaseProgress(500, 1000, 3000), 0);
  assert.equal(phaseProgress(2000, 1000, 3000), 0.5);
  assert.equal(phaseProgress(4000, 1000, 3000), 1);
  assert.equal(easeInOutCubic(-1), 0);
  assert.equal(easeInOutCubic(0.5), 0.5);
  assert.equal(easeInOutCubic(2), 1);
  assert.ok(easeInOutCubic(0.25) < 0.25);
  assert.ok(easeInOutCubic(0.75) > 0.75);
});

test('buildCoverRect fills viewport preserving aspect ratio', () => {
  const rect = buildCoverRect(1440, 900, 1376, 768, 1);
  assert.ok(rect.w >= 1440);
  assert.ok(rect.h >= 900);
  assert.ok(rect.x <= 0);
  assert.ok(rect.y <= 0);

  const tall = buildCoverRect(390, 844, 1376, 768, 1);
  assert.ok(tall.w >= 390);
  assert.ok(tall.h >= 844);
  assert.ok(tall.x < 0);
});

test('all continuous narrative morph targets share identical vertex count and endpoints match lerp', () => {
  const rect = buildCoverRect(1440, 900, 1376, 768, 1);
  const adwa = sampleAdwaContour(rect);
  const legacy = sampleLegacyHareg(720, 450, 1440, 900);
  const circuit = sampleCircuitPath(720, 450, 1440, 900);
  const future = sampleFutureStructure(720, 450, 900);

  assert.equal(adwa.length, LINE_SAMPLE_COUNT);
  assert.equal(legacy.length, LINE_SAMPLE_COUNT);
  assert.equal(circuit.length, LINE_SAMPLE_COUNT);
  assert.equal(future.length, LINE_SAMPLE_COUNT);

  const sunIdx = getSunOriginIndex();
  assert.ok(sunIdx > 0 && sunIdx < LINE_SAMPLE_COUNT);

  const startMorph = interpolatePolylines(adwa, legacy, 0);
  const endMorph = interpolatePolylines(adwa, legacy, 1);
  assert.ok(Math.abs(startMorph[0].x - adwa[0].x) < 0.001);
  assert.ok(Math.abs(endMorph[0].x - legacy[0].x) < 0.001);
  assert.ok(Math.abs(endMorph[64].y - legacy[64].y) < 0.001);
});

test('buildNetworkBranches attaches strictly to valid main-line vertex indices', () => {
  const branches = buildNetworkBranches(20);
  assert.equal(branches.length, 20);
  for (const b of branches) {
    assert.ok(b.anchorIndex >= 0 && b.anchorIndex < LINE_SAMPLE_COUNT);
    assert.ok(b.lengthFactor > 0);
  }
});
