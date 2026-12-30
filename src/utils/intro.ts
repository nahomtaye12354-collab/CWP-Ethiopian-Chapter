export const INTRO_STORAGE_KEY = 'cwp_ethiopia_intro_seen_v1';

export const INTRO_DURATION_MS = 9400;

export interface IntroDecisionInput {
  prefersReducedMotion: boolean;
  search: string;
  alreadySeenInSession: boolean;
}

export function shouldPlayIntro({
  prefersReducedMotion,
  search,
  alreadySeenInSession,
}: IntroDecisionInput): boolean {
  if (prefersReducedMotion) return false;

  const params = new URLSearchParams(search);
  if (params.get('skipIntro') === '1' || params.get('autostart') === '1') {
    return false;
  }
  if (params.get('intro') === '1') {
    return true;
  }

  return !alreadySeenInSession;
}

/** Smooth cubic ease-in-out clamped between 0 and 1 */
export function easeInOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** Smooth cubic ease-out clamped between 0 and 1 */
export function easeOutCubic(t: number): number {
  const x = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - x, 3);
}

/** Linear interpolation */
export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/** Computes normalized 0..1 progress of a sub-phase within the intro timeline */
export function phaseProgress(elapsedMs: number, startMs: number, endMs: number): number {
  if (endMs <= startMs) return elapsedMs >= endMs ? 1 : 0;
  return Math.max(0, Math.min(1, (elapsedMs - startMs) / (endMs - startMs)));
}
