import { easeInOutCubic, lerp } from './intro';

export interface Point2D {
  x: number;
  y: number;
}

export interface CoverRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Exact normalized [u, v] coordinates traced from the sunrise skyline of
 * adwa_sunrise_fog_1798642234820.jpg (left edge -> grand peaks -> sun crest -> plateau).
 */
export const ADWA_SUN_UV: Point2D = { x: 0.722, y: 0.305 };

export const ADWA_RIDGE_UV: ReadonlyArray<Point2D> = [
  { x: 0.0, y: 0.495 },
  { x: 0.047, y: 0.492 },
  { x: 0.07, y: 0.49 },
  { x: 0.093, y: 0.473 },
  { x: 0.116, y: 0.454 },
  { x: 0.14, y: 0.427 },
  { x: 0.163, y: 0.404 },
  { x: 0.186, y: 0.391 },
  { x: 0.209, y: 0.336 },
  { x: 0.233, y: 0.328 },
  { x: 0.256, y: 0.365 },
  { x: 0.279, y: 0.302 },
  { x: 0.302, y: 0.257 },
  { x: 0.326, y: 0.257 },
  { x: 0.349, y: 0.309 },
  { x: 0.372, y: 0.315 },
  { x: 0.395, y: 0.367 },
  { x: 0.419, y: 0.371 },
  { x: 0.442, y: 0.327 },
  { x: 0.465, y: 0.336 },
  { x: 0.488, y: 0.365 },
  { x: 0.512, y: 0.388 },
  { x: 0.535, y: 0.372 },
  { x: 0.558, y: 0.339 },
  { x: 0.581, y: 0.322 },
  { x: 0.605, y: 0.318 },
  { x: 0.628, y: 0.328 },
  { x: 0.651, y: 0.272 },
  { x: 0.674, y: 0.253 },
  { x: 0.698, y: 0.278 },
  { x: 0.722, y: 0.305 },
  { x: 0.744, y: 0.314 },
  { x: 0.767, y: 0.32 },
  { x: 0.791, y: 0.322 },
  { x: 0.814, y: 0.316 },
  { x: 0.837, y: 0.314 },
  { x: 0.86, y: 0.289 },
  { x: 0.884, y: 0.298 },
  { x: 0.907, y: 0.307 },
  { x: 0.93, y: 0.318 },
  { x: 0.953, y: 0.322 },
  { x: 0.977, y: 0.341 },
  { x: 1.0, y: 0.32 },
];

export const LINE_SAMPLE_COUNT = 128;

/**
 * Matches CSS object-fit: cover + center transform with optional camera scale & pan offset.
 */
export function buildCoverRect(
  viewW: number,
  viewH: number,
  imgW: number,
  imgH: number,
  scale = 1,
  panX = 0,
  panY = 0,
): CoverRect {
  const imgAspect = imgW / Math.max(imgH, 1);
  const viewAspect = viewW / Math.max(viewH, 1);

  let baseW = viewW;
  let baseH = viewH;
  if (viewAspect > imgAspect) {
    baseW = viewW;
    baseH = viewW / imgAspect;
  } else {
    baseH = viewH;
    baseW = viewH * imgAspect;
  }

  const w = baseW * scale;
  const h = baseH * scale;
  const x = (viewW - w) * 0.5 + panX;
  const y = (viewH - h) * 0.5 + panY;

  return { x, y, w, h };
}

/**
 * Resamples an arbitrary polyline evenly by arc length into `count` vertices.
 */
export function resamplePolyline(points: ReadonlyArray<Point2D>, count: number): Point2D[] {
  if (points.length === 0 || count <= 0) return [];
  if (points.length === 1 || count === 1) return [{ x: points[0].x, y: points[0].y }];

  const cum: number[] = [0];
  let total = 0;
  for (let i = 1; i < points.length; i++) {
    const dx = points[i].x - points[i - 1].x;
    const dy = points[i].y - points[i - 1].y;
    total += Math.hypot(dx, dy);
    cum.push(total);
  }

  if (total === 0) {
    return Array.from({ length: count }, () => ({ x: points[0].x, y: points[0].y }));
  }

  const out: Point2D[] = [];
  let seg = 0;
  for (let i = 0; i < count; i++) {
    const target = (i / (count - 1)) * total;
    while (seg < cum.length - 2 && cum[seg + 1] < target) {
      seg += 1;
    }
    const segLen = cum[seg + 1] - cum[seg];
    const localT = segLen > 0 ? (target - cum[seg]) / segLen : 0;
    out.push({
      x: lerp(points[seg].x, points[seg + 1].x, localT),
      y: lerp(points[seg].y, points[seg + 1].y, localT),
    });
  }
  return out;
}

/**
 * Projects the Adwa sunrise mountain contour onto viewport coordinates.
 */
export function sampleAdwaContour(rect: CoverRect, count = LINE_SAMPLE_COUNT): Point2D[] {
  const mapped = ADWA_RIDGE_UV.map((p) => ({
    x: rect.x + p.x * rect.w,
    y: rect.y + p.y * rect.h,
  }));
  return resamplePolyline(mapped, count);
}

/**
 * Returns the continuous vertex index closest to the sunrise crest so the line
 * naturally ignites from the rising sun and unfolds outward in both directions.
 */
export function getSunOriginIndex(count = LINE_SAMPLE_COUNT): number {
  return Math.round(0.715 * (count - 1));
}

/**
 * ACT II: Traditional Ethiopian manuscript hareg ornament (continuous unbroken ribbon).
 * Smoothly curves from flanking calligraphic waves into a refined central braided
 * diamond medallion inspired by Ge'ez manuscript border illumination.
 */
export function sampleLegacyHareg(
  cx: number,
  cy: number,
  w: number,
  unit: number,
  count = LINE_SAMPLE_COUNT,
): Point2D[] {
  const raw: Point2D[] = [];
  const halfW = Math.max(w * 0.45, unit * 0.46);
  const segs = 200;

  for (let i = 0; i <= segs; i++) {
    const u = i / segs; // 0 -> 1 left to right
    const s = u * 2 - 1; // -1 -> 1
    const absS = Math.abs(s);
    const x = cx + s * halfW;

    // Smooth undulating braided hareg ribbon that rises gracefully into the central diamond crown
    const wave = Math.cos(s * Math.PI * 3.5) * unit * 0.044 * (1 - absS * 0.22);
    const crownEnv = Math.exp(-Math.pow(absS / 0.34, 2.2));
    const diamondCrown =
      Math.max(0, 1 - absS / 0.28) * unit * 0.165;
    const secondary = Math.sin(s * Math.PI * 7) * unit * 0.011 * (1 - absS * 0.55);

    const y = cy - Math.max(crownEnv * unit * 0.14, diamondCrown) + wave * (1 - crownEnv * 0.72) + secondary;
    raw.push({ x, y });
  }

  return resamplePolyline(raw, count);
}

/**
 * Complementary lower braid strand emerging organically from the main hareg ribbon
 * to form a complete symmetrical Ethiopian diamond medallion with zero bisecting bar.
 */
export function sampleLegacyMirror(
  cx: number,
  cy: number,
  w: number,
  unit: number,
  count = LINE_SAMPLE_COUNT,
): Point2D[] {
  const upper = sampleLegacyHareg(cx, cy, w, unit, count);
  return upper.map((p) => ({
    x: p.x,
    y: cy + (cy - p.y),
  }));
}

/**
 * ACT III: Same unbroken line straightens organically into crisp architectural
 * digital pathways (0°/45°/90° chamfered bus traces spanning the viewport).
 */
export function sampleCircuitPath(
  cx: number,
  cy: number,
  w: number,
  unit: number,
  count = LINE_SAMPLE_COUNT,
): Point2D[] {
  const half = Math.max(w * 0.48, unit * 0.52);
  const d = unit * 0.175;
  const pts: Point2D[] = [
    { x: cx - half, y: cy + unit * 0.11 },
    { x: cx - unit * 0.38, y: cy + unit * 0.11 },
    { x: cx - unit * 0.3, y: cy + unit * 0.03 },
    { x: cx - unit * 0.24, y: cy + unit * 0.03 },
    { x: cx - d, y: cy },
    { x: cx, y: cy - d },
    { x: cx + d, y: cy },
    { x: cx, y: cy + d * 0.88 },
    { x: cx - d * 0.62, y: cy + d * 0.26 },
    { x: cx, y: cy - d * 0.42 },
    { x: cx + d * 0.62, y: cy + d * 0.2 },
    { x: cx + d * 1.05, y: cy },
    { x: cx + unit * 0.24, y: cy - unit * 0.03 },
    { x: cx + unit * 0.3, y: cy - unit * 0.03 },
    { x: cx + unit * 0.38, y: cy - unit * 0.11 },
    { x: cx + half, y: cy - unit * 0.11 },
  ];
  return resamplePolyline(pts, count);
}

/**
 * ACT IV: The continuous line gathers into one unified octagonal/diamond structure
 * echoing the homepage's live 3D ObsidianOrbitalScene centerpiece.
 */
export function sampleFutureStructure(
  cx: number,
  cy: number,
  unit: number,
  count = LINE_SAMPLE_COUNT,
): Point2D[] {
  const pts: Point2D[] = [];
  const r = unit * 0.275;
  const sides = 8;
  for (let i = 0; i <= sides; i++) {
    const a = (i / sides) * Math.PI * 2 - Math.PI / 2 + Math.PI / 8;
    pts.push({ x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r });
  }
  return resamplePolyline(pts, count);
}

/**
 * Wave-staggered interpolation between two matched polylines so transitions ripple
 * fluidly outward from the center like a single living strand of gold.
 */
export function interpolatePolylines(
  from: ReadonlyArray<Point2D>,
  to: ReadonlyArray<Point2D>,
  progress: number,
  stagger = 0.26,
): Point2D[] {
  const len = Math.min(from.length, to.length);
  const out: Point2D[] = new Array(len);
  const p = Math.max(0, Math.min(1, progress));

  for (let i = 0; i < len; i++) {
    const u = len > 1 ? Math.abs((i / (len - 1)) * 2 - 1) : 0; // 0 center -> 1 edges
    const localRaw = (p - u * stagger) / (1 - stagger);
    const localEased = easeInOutCubic(localRaw);
    out[i] = {
      x: lerp(from[i].x, to[i].x, localEased),
      y: lerp(from[i].y, to[i].y, localEased),
    };
  }
  return out;
}

export interface NetworkBranch {
  id: number;
  anchorIndex: number; // attaches straight to a vertex along the main golden line!
  angleRad: number;
  lengthFactor: number;
  bendDir: 1 | -1;
  bendFrac: number;
  useGreen: boolean;
  delayFrac: number;
  node3D: { x: number; y: number; z: number };
}

/**
 * Deterministic secondary pathways sprouting directly from the main golden thread
 * during Act III and converging into a unified 3D constellation in Act IV.
 */
export function buildNetworkBranches(count = 20): NetworkBranch[] {
  const list: NetworkBranch[] = [];
  for (let i = 0; i < count; i++) {
    const s1 = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
    const s2 = Math.sin(i * 78.233 + 19.31) * 43758.5453;
    const r1 = s1 - Math.floor(s1);
    const r2 = s2 - Math.floor(s2);

    const anchorFrac = 0.12 + (i / (count - 1)) * 0.76;
    const anchorIndex = Math.round(anchorFrac * (LINE_SAMPLE_COUNT - 1));
    const upper = i % 2 === 0;
    const baseAngle = upper
      ? -Math.PI * (0.18 + r1 * 0.64)
      : Math.PI * (0.18 + r1 * 0.64);

    // 3D destination coordinate lying on a subtle double-ring diamond sculpture
    const ringA = (i / count) * Math.PI * 2;
    const layer = i % 3;
    const rad = layer === 0 ? 1.0 : layer === 1 ? 0.62 : 1.38;
    const tilt = layer === 1 ? Math.sin(ringA * 2) * 0.48 : Math.cos(ringA) * 0.25;

    list.push({
      id: i,
      anchorIndex,
      angleRad: baseAngle,
      lengthFactor: 0.16 + r2 * 0.26,
      bendDir: i % 2 === 0 ? 1 : -1,
      bendFrac: 0.42 + r1 * 0.26,
      useGreen: i % 3 === 0,
      delayFrac: (i % 7) * 0.055,
      node3D: {
        x: Math.cos(ringA) * rad,
        y: Math.sin(ringA) * rad * 0.82,
        z: tilt + (r2 - 0.5) * 0.45,
      },
    });
  }
  return list;
}
