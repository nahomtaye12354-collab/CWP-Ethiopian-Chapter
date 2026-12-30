import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  INTRO_DURATION_MS,
  easeInOutCubic,
  easeOutCubic,
  lerp,
  phaseProgress,
} from '../utils/intro';
import {
  ADWA_SUN_UV,
  LINE_SAMPLE_COUNT,
  buildCoverRect,
  buildNetworkBranches,
  getSunOriginIndex,
  interpolatePolylines,
  sampleAdwaContour,
  sampleCircuitPath,
  sampleFutureStructure,
  sampleLegacyHareg,
  sampleLegacyMirror,
  type Point2D,
} from '../utils/introGeometry';

import adwaSunriseImg from '../assets/images/adwa_sunrise_fog_1798642234820.jpg';

interface CinematicIntroProps {
  onComplete: () => void;
}

const ADWA_IMAGE = adwaSunriseImg;
const ADWA_NATURAL_W = 1376;
const ADWA_NATURAL_H = 768;

/**
 * Purely visual 9.4s continuous single-thread narrative:
 *   "A legacy that continues to evolve"
 *
 * One unbroken luminous golden line connects every moment:
 *   1. THE ORIGIN         (0.0s - 2.4s): Monumental sunrise illuminates the Adwa ridges.
 *   2. THE LEGACY         (1.2s - 4.6s): Golden line traces the exact mountain ridge, then
 *                                        lifts & weaves into Ethiopian manuscript ornamentation.
 *   3. THE TRANSFORMATION (4.2s - 6.6s): That same line uncoils into digital pathways as
 *                                        branching nodes light up with gold & luminous green.
 *   4. THE FUTURE         (6.1s - 8.2s): Individual nodes converge in 3D space into one
 *                                        unified geometric diamond structure mirroring the hero.
 *   5. THE REVEAL         (7.8s - 9.4s): Camera glides forward through the aperture seamlessly
 *                                        into the live homepage.
 *
 * Strictly ZERO text, captions, titles, or narration inside the animation.
 */
export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const adwaImgRef = useRef<HTMLImageElement>(null);
  const fogARef = useRef<HTMLDivElement>(null);
  const fogBRef = useRef<HTMLDivElement>(null);
  const sunGlowRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const finishedRef = useRef(false);
  const [exiting, setExiting] = useState(false);

  const triggerComplete = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setExiting(true);
    window.setTimeout(onComplete, 520);
  };

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        triggerComplete();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d') ?? null;

    const resizeCanvas = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Precompute deterministic branching network anchored directly to the main golden line
    const branches = buildNetworkBranches(24);
    const sunOriginIdx = getSunOriginIndex(LINE_SAMPLE_COUNT);

    // Quiet atmospheric motes (warm gold -> restrained luminous green in later acts)
    const motes = Array.from({ length: 42 }, (_, i) => {
      const s1 = Math.sin(i * 91.7 + 12.3) * 43758.5453;
      const s2 = Math.sin(i * 47.1 + 78.9) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      return {
        x: r1,
        y: r2,
        r: 0.9 + (i % 3) * 0.55,
        phase: r2 * Math.PI * 2,
        speed: 0.000016 + r1 * 0.000022,
        greenTint: i % 4 === 0,
      };
    });

    const strokeSmoothPath = (
      points: ReadonlyArray<Point2D>,
      startIdx: number,
      endIdx: number,
    ) => {
      if (!ctx || endIdx <= startIdx) return;
      ctx.beginPath();
      ctx.moveTo(points[startIdx].x, points[startIdx].y);
      for (let i = startIdx + 1; i <= endIdx; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.stroke();
    };

    /** Draws a luminous multi-pass golden-to-green filament without expensive shadowBlur */
    const drawFilament = (
      points: ReadonlyArray<Point2D>,
      startIdx: number,
      endIdx: number,
      alpha: number,
      greenMix: number,
      thicknessScale = 1,
    ) => {
      if (!ctx || alpha <= 0.005 || endIdx <= startIdx) return;

      const gr = Math.round(lerp(226, 178, greenMix));
      const gg = Math.round(lerp(182, 240, greenMix));
      const gb = Math.round(lerp(89, 86, greenMix));

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Wide soft atmospheric bloom pass
      ctx.strokeStyle = `rgba(${gr}, ${gg}, ${gb}, ${(0.16 * alpha).toFixed(3)})`;
      ctx.lineWidth = 14 * thicknessScale;
      strokeSmoothPath(points, startIdx, endIdx);

      // Warm golden aura pass
      ctx.strokeStyle = `rgba(232, 192, 102, ${(0.36 * alpha).toFixed(3)})`;
      ctx.lineWidth = 5.2 * thicknessScale;
      strokeSmoothPath(points, startIdx, endIdx);

      // Crisp incandescent core filament
      ctx.strokeStyle = `rgba(255, 241, 196, ${(0.96 * alpha).toFixed(3)})`;
      ctx.lineWidth = 1.9 * thicknessScale;
      strokeSmoothPath(points, startIdx, endIdx);
    };

    const setOpacityAndVis = (el: HTMLElement | null, opacity: number) => {
      if (!el) return;
      if (opacity <= 0.002) {
        if (el.style.visibility !== 'hidden') {
          el.style.opacity = '0';
          el.style.visibility = 'hidden';
        }
        return;
      }
      if (el.style.visibility !== 'visible') {
        el.style.visibility = 'visible';
      }
      el.style.opacity = opacity.toFixed(4);
    };

    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      if (finishedRef.current) return;
      const elapsed = Math.min(INTRO_DURATION_MS, now - startTime);
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const unit = Math.min(w, h);

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${(elapsed / INTRO_DURATION_MS).toFixed(4)})`;
      }

      // Compute exact object-fit: cover rect so the mountain ridge line locks onto the photo
      const imgEl = adwaImgRef.current;
      const imgW = imgEl?.naturalWidth || ADWA_NATURAL_W;
      const imgH = imgEl?.naturalHeight || ADWA_NATURAL_H;
      const camPush = easeInOutCubic(phaseProgress(elapsed, 0, 4200));
      const adwaScale = 1.0 + camPush * 0.055;
      const adwaPanX = lerp(w * 0.008, -w * 0.012, camPush);
      const adwaPanY = lerp(0, h * 0.012, camPush);
      const cover = buildCoverRect(w, h, imgW, imgH, adwaScale, adwaPanX, adwaPanY);

      // Position Adwa image using exact cover coordinates
      const adwaFadeIn = easeInOutCubic(phaseProgress(elapsed, 0, 1250));
      const adwaFadeOut = 1 - easeInOutCubic(phaseProgress(elapsed, 2450, 4350));
      const adwaOp = adwaFadeIn * adwaFadeOut;
      if (imgEl) {
        imgEl.style.width = `${cover.w.toFixed(1)}px`;
        imgEl.style.height = `${cover.h.toFixed(1)}px`;
        imgEl.style.transform = `translate3d(${cover.x.toFixed(1)}px, ${cover.y.toFixed(1)}px, 0)`;
        setOpacityAndVis(imgEl, adwaOp);
      }

      // Valley fog layers gently drifting across Adwa
      const fogOp =
        easeInOutCubic(phaseProgress(elapsed, 150, 1300)) *
        (1 - easeInOutCubic(phaseProgress(elapsed, 2350, 4000)));
      if (fogARef.current) {
        fogARef.current.style.transform = `translate3d(${(camPush * 10 - 5).toFixed(2)}%, 0, 0)`;
        setOpacityAndVis(fogARef.current, fogOp * 0.52);
      }
      if (fogBRef.current) {
        fogBRef.current.style.transform = `translate3d(${(-camPush * 8 + 4).toFixed(2)}%, 0, 0)`;
        setOpacityAndVis(fogBRef.current, fogOp * 0.36);
      }

      // Sun crest bloom positioned directly at Adwa's real sunrise notch
      const sunScreenX = cover.x + ADWA_SUN_UV.x * cover.w;
      const sunScreenY = cover.y + ADWA_SUN_UV.y * cover.h;
      const sunIn = easeInOutCubic(phaseProgress(elapsed, 250, 1650));
      const sunOut = 1 - easeInOutCubic(phaseProgress(elapsed, 2400, 4100));
      if (sunGlowRef.current) {
        const sunPulse = 0.92 + Math.sin(elapsed * 0.0022) * 0.06;
        sunGlowRef.current.style.left = `${sunScreenX.toFixed(1)}px`;
        sunGlowRef.current.style.top = `${sunScreenY.toFixed(1)}px`;
        sunGlowRef.current.style.transform = `translate(-50%, -50%) scale(${(sunPulse * (0.85 + camPush * 0.35)).toFixed(3)})`;
        setOpacityAndVis(sunGlowRef.current, sunIn * sunOut * 0.88);
      }

      // ACT V: Smooth obsidian aperture reveal into the live homepage
      const revealP = easeInOutCubic(phaseProgress(elapsed, 7850, 9350));
      if (backdropRef.current) {
        backdropRef.current.style.opacity = (1 - revealP).toFixed(4);
      }

      if (!ctx) {
        if (elapsed >= INTRO_DURATION_MS) {
          triggerComplete();
          return;
        }
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, w, h);

      // Compute the 4 continuous geometry states of the single golden line
      const adwaPts = sampleAdwaContour(cover, LINE_SAMPLE_COUNT);
      const legacyPts = sampleLegacyHareg(cx, cy, w, unit, LINE_SAMPLE_COUNT);
      const circuitPts = sampleCircuitPath(cx, cy, w, unit, LINE_SAMPLE_COUNT);
      const futurePts = sampleFutureStructure(cx, cy, unit, LINE_SAMPLE_COUNT);

      // Morph weights across the single unbroken narrative:
      const mAdwaToLegacy = phaseProgress(elapsed, 2550, 4450);
      const mLegacyToCircuit = phaseProgress(elapsed, 4350, 5750);
      const mCircuitToFuture = phaseProgress(elapsed, 6000, 7450);

      let activeLine: Point2D[];
      if (mCircuitToFuture > 0) {
        activeLine = interpolatePolylines(circuitPts, futurePts, mCircuitToFuture, 0.22);
      } else if (mLegacyToCircuit > 0) {
        activeLine = interpolatePolylines(legacyPts, circuitPts, mLegacyToCircuit, 0.24);
      } else {
        activeLine = interpolatePolylines(adwaPts, legacyPts, mAdwaToLegacy, 0.26);
      }

      // ACT V forward camera zoom right through the center diamond aperture
      const camFly = easeInOutCubic(phaseProgress(elapsed, 7600, 9380));
      const worldScale = 1 + camFly * camFly * 3.8;
      const zoomLineComp = 1 / Math.pow(worldScale, 0.72);
      const lineFadeOut = 1 - easeInOutCubic(phaseProgress(elapsed, 8350, 9220));
      const haloFade = 1 - easeInOutCubic(phaseProgress(elapsed, 7800, 8800));

      // Gradual luminous-green accent introduced respectfully only from Act III onward
      const greenMix = easeInOutCubic(phaseProgress(elapsed, 4700, 7100)) * 0.55;

      // Subtle atmospheric earth/gold warmth during Act II manuscript moment
      const legacyGlowAlpha =
        easeInOutCubic(phaseProgress(elapsed, 2850, 3950)) *
        (1 - easeInOutCubic(phaseProgress(elapsed, 5200, 6600)));
      if (legacyGlowAlpha > 0.005) {
        const warmBg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.48);
        warmBg.addColorStop(0, `rgba(182, 134, 58, ${(0.2 * legacyGlowAlpha).toFixed(3)})`);
        warmBg.addColorStop(0.55, `rgba(54, 42, 22, ${(0.14 * legacyGlowAlpha).toFixed(3)})`);
        warmBg.addColorStop(1, 'rgba(8, 10, 8, 0)');
        ctx.fillStyle = warmBg;
        ctx.fillRect(0, 0, w, h);
      }

      // Subtle luminous green/gold depth aura behind the unified Act IV structure
      const futureGlowAlpha =
        easeInOutCubic(phaseProgress(elapsed, 5800, 7350)) *
        (1 - easeInOutCubic(phaseProgress(elapsed, 8350, 9300)));
      if (futureGlowAlpha > 0.005) {
        const futBg = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(w, h) * 0.52);
        futBg.addColorStop(0, `rgba(226, 182, 89, ${(0.22 * futureGlowAlpha).toFixed(3)})`);
        futBg.addColorStop(0.45, `rgba(148, 212, 72, ${(0.11 * futureGlowAlpha).toFixed(3)})`);
        futBg.addColorStop(1, 'rgba(8, 10, 8, 0)');
        ctx.fillStyle = futBg;
        ctx.fillRect(0, 0, w, h);
      }

      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(worldScale, worldScale);
      ctx.translate(-cx, -cy);

      // Gentle drifting ambient motes carrying across the story
      const moteAlpha =
        easeInOutCubic(phaseProgress(elapsed, 1300, 2900)) *
        (1 - easeInOutCubic(phaseProgress(elapsed, 8350, 9200)));
      if (moteAlpha > 0.01) {
        for (let i = 0; i < motes.length; i++) {
          const m = motes[i];
          const py = (((m.y - elapsed * m.speed) % 1) + 1) % 1;
          const px = m.x + Math.sin(elapsed * 0.00055 + m.phase) * 0.012;
          const twinkle = 0.4 + 0.6 * Math.sin(elapsed * 0.002 + m.phase);
          const useGreen = m.greenTint && greenMix > 0.12;
          ctx.fillStyle = useGreen
            ? `rgba(196, 250, 74, ${(twinkle * 0.52 * moteAlpha).toFixed(3)})`
            : `rgba(242, 208, 132, ${(twinkle * 0.55 * moteAlpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px * w, py * h, m.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ACT II symmetrical sister braid completing the Ethiopian manuscript hareg medallion
      const echoAlpha =
        easeInOutCubic(phaseProgress(elapsed, 2900, 4000)) *
        (1 - easeInOutCubic(phaseProgress(elapsed, 4650, 5550))) *
        lineFadeOut;
      if (echoAlpha > 0.005) {
        const mirrorPts = sampleLegacyMirror(cx, cy, w, unit, LINE_SAMPLE_COUNT);
        drawFilament(mirrorPts, 0, LINE_SAMPLE_COUNT - 1, echoAlpha * 0.88, 0, 0.85);

        ctx.save();
        ctx.strokeStyle = `rgba(226, 182, 89, ${(0.3 * echoAlpha).toFixed(3)})`;
        ctx.lineWidth = 1.0;

        // Delicate upper & lower offset manuscript ruling borders with diamond knots
        for (const offsetY of [-unit * 0.235, unit * 0.235]) {
          ctx.beginPath();
          ctx.moveTo(cx - unit * 0.36, cy + offsetY);
          ctx.lineTo(cx + unit * 0.36, cy + offsetY);
          ctx.stroke();

          for (const dx of [-unit * 0.24, 0, unit * 0.24]) {
            const ks = dx === 0 ? unit * 0.018 : unit * 0.01;
            ctx.beginPath();
            ctx.moveTo(cx + dx, cy + offsetY - ks);
            ctx.lineTo(cx + dx + ks, cy + offsetY);
            ctx.lineTo(cx + dx, cy + offsetY + ks);
            ctx.lineTo(cx + dx - ks, cy + offsetY);
            ctx.closePath();
            ctx.stroke();
          }
        }

        // Nested inner diamond motif recalling classic Ge'ez ornamental illumination
        for (const innerR of [unit * 0.092, unit * 0.044]) {
          ctx.strokeStyle = `rgba(245, 218, 152, ${(0.48 * echoAlpha).toFixed(3)})`;
          ctx.lineWidth = innerR > unit * 0.06 ? 1.25 : 0.95;
          ctx.beginPath();
          ctx.moveTo(cx, cy - innerR);
          ctx.lineTo(cx + innerR, cy);
          ctx.lineTo(cx, cy + innerR);
          ctx.lineTo(cx - innerR, cy);
          ctx.closePath();
          ctx.stroke();
        }

        // Central warm dawn bead
        ctx.fillStyle = `rgba(255, 238, 182, ${(0.88 * echoAlpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(cx, cy, 3.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // ACT III -> IV: Branching digital pathways sprouting DIRECTLY from the main line's vertices,
      // then converging gracefully in 3D space into one cohesive structure!
      const branchGrowGlobal = phaseProgress(elapsed, 4550, 6250);
      const converge3D = easeInOutCubic(phaseProgress(elapsed, 6050, 7650));
      const networkAlpha =
        easeInOutCubic(phaseProgress(elapsed, 4450, 5200)) * lineFadeOut;

      if (networkAlpha > 0.005) {
        const rotY = (elapsed - 5900) * 0.00052;
        const rotX = 0.24 + Math.sin((elapsed - 5900) * 0.0004) * 0.12;
        const cosY = Math.cos(rotY);
        const sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX);
        const sinX = Math.sin(rotX);
        const projScale = unit * 0.285;

        const projectedNodes: Array<{ x: number; y: number; depth: number; green: boolean }> = [];

        for (let i = 0; i < branches.length; i++) {
          const b = branches[i];
          const localGrow = easeOutCubic(
            Math.max(0, Math.min(1, (branchGrowGlobal - b.delayFrac) / (1 - b.delayFrac))),
          );
          if (localGrow <= 0.01) continue;

          const anchor = activeLine[b.anchorIndex];
          const len = unit * b.lengthFactor * localGrow;
          const midX = anchor.x + Math.cos(b.angleRad) * (len * b.bendFrac);
          const midY = anchor.y + Math.sin(b.angleRad) * (len * b.bendFrac);
          // Architectural 45°/90° turn for the circuit branch
          const endX2D = midX + Math.cos(b.angleRad + b.bendDir * 0.42) * (len * (1 - b.bendFrac));
          const endY2D = midY + Math.sin(b.angleRad + b.bendDir * 0.42) * (len * (1 - b.bendFrac));

          // 3D rotated destination point on the unified geometric structure
          const rx1 = b.node3D.x * cosY - b.node3D.z * sinY;
          const rz1 = b.node3D.x * sinY + b.node3D.z * cosY;
          const ry2 = b.node3D.y * cosX - rz1 * sinX;
          const rz2 = b.node3D.y * sinX + rz1 * cosX;
          const persp = 3.2 / (3.2 + rz2);
          const destX = cx + rx1 * projScale * persp;
          const destY = cy + ry2 * projScale * persp;

          const nodeX = lerp(endX2D, destX, converge3D);
          const nodeY = lerp(endY2D, destY, converge3D);

          // Draw branch trace smoothly tethered to its vertex on the golden line
          const branchAlpha = networkAlpha * (1 - converge3D * 0.62) * localGrow;
          if (branchAlpha > 0.01) {
            ctx.beginPath();
            ctx.moveTo(anchor.x, anchor.y);
            ctx.lineTo(lerp(midX, (anchor.x + nodeX) * 0.5, converge3D), lerp(midY, (anchor.y + nodeY) * 0.5, converge3D));
            ctx.lineTo(nodeX, nodeY);
            ctx.strokeStyle = b.useGreen
              ? `rgba(190, 248, 76, ${(0.56 * branchAlpha).toFixed(3)})`
              : `rgba(226, 182, 89, ${(0.58 * branchAlpha).toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }

          projectedNodes.push({
            x: nodeX,
            y: nodeY,
            depth: rz2,
            green: b.useGreen,
          });
        }

        // Draw delicate interconnected chords joining the community nodes as they converge
        const chordAlpha = easeInOutCubic(phaseProgress(elapsed, 5400, 7100)) * networkAlpha;
        if (chordAlpha > 0.01 && projectedNodes.length > 1) {
          const maxDist = unit * (0.26 + converge3D * 0.14);
          for (let i = 0; i < projectedNodes.length; i++) {
            for (let j = i + 1; j < projectedNodes.length; j++) {
              const a = projectedNodes[i];
              const b = projectedNodes[j];
              const dist = Math.hypot(a.x - b.x, a.y - b.y);
              if (dist < maxDist) {
                const strength = (1 - dist / maxDist) * chordAlpha * 0.42;
                ctx.strokeStyle =
                  a.green || b.green
                    ? `rgba(192, 248, 76, ${strength.toFixed(3)})`
                    : `rgba(226, 182, 89, ${strength.toFixed(3)})`;
                ctx.lineWidth = 0.85 * zoomLineComp;
                ctx.beginPath();
                ctx.moveTo(a.x, a.y);
                ctx.lineTo(b.x, b.y);
                ctx.stroke();
              }
            }
          }
        }

        // Draw the glowing nodes themselves
        for (let i = 0; i < projectedNodes.length; i++) {
          const n = projectedNodes[i];
          const nScale = lerp(1.0, 0.92 + (1 - n.depth) * 0.25, converge3D) * zoomLineComp;
          const haloR = (6.2 + (i % 3) * 1.4) * nScale;
          ctx.fillStyle = n.green
            ? `rgba(198, 255, 58, ${(0.22 * networkAlpha * haloFade).toFixed(3)})`
            : `rgba(232, 192, 102, ${(0.22 * networkAlpha * haloFade).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, haloR, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = n.green
            ? `rgba(204, 255, 78, ${(0.95 * networkAlpha).toFixed(3)})`
            : `rgba(252, 232, 174, ${(0.95 * networkAlpha).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 2.2 * nScale, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // ACT IV subtle inner nested diamond wireframe mirroring ObsidianOrbitalScene
      const coreDiamondAlpha =
        easeInOutCubic(phaseProgress(elapsed, 6450, 7700)) * lineFadeOut;
      if (coreDiamondAlpha > 0.005) {
        const spin = (elapsed - 6400) * 0.0006;
        ctx.save();
        ctx.translate(cx, cy);

        // Outer subtle horizon contour lines echoing Adwa's twin peaks in the future space
        ctx.save();
        ctx.translate(-cx, -cy);
        for (let r = 0; r < 5; r++) {
          const yOff = h * 0.64 + r * unit * 0.048;
          ctx.beginPath();
          for (let s = 0; s <= 40; s++) {
            const u = s / 40;
            const px = u * w;
            const twin =
              Math.exp(-Math.pow((u - 0.28) / 0.1, 2)) * 0.72 +
              Math.exp(-Math.pow((u - 0.68) / 0.12, 2)) * 0.92;
            const py = yOff - twin * unit * (0.095 - r * 0.012);
            if (s === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
          }
          ctx.strokeStyle =
            r % 2 === 0
              ? `rgba(226, 182, 89, ${(0.22 * coreDiamondAlpha * (1 - r * 0.14)).toFixed(3)})`
              : `rgba(182, 240, 74, ${(0.15 * coreDiamondAlpha * (1 - r * 0.14)).toFixed(3)})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();
        }
        ctx.restore();

        // Inner rotating diamond wireframe echoing the homepage's 3D hero core
        const ir = unit * 0.155;
        ctx.rotate(spin);
        ctx.strokeStyle = `rgba(200, 255, 46, ${(0.68 * coreDiamondAlpha).toFixed(3)})`;
        ctx.lineWidth = 1.4 * zoomLineComp;
        ctx.beginPath();
        ctx.moveTo(0, -ir);
        ctx.lineTo(ir, 0);
        ctx.lineTo(0, ir);
        ctx.lineTo(-ir, 0);
        ctx.closePath();
        ctx.stroke();

        ctx.rotate(-spin * 2);
        const ir2 = unit * 0.088;
        ctx.strokeStyle = `rgba(242, 206, 128, ${(0.76 * coreDiamondAlpha).toFixed(3)})`;
        ctx.lineWidth = 1.2 * zoomLineComp;
        ctx.beginPath();
        ctx.moveTo(0, -ir2);
        ctx.lineTo(ir2, 0);
        ctx.lineTo(0, ir2);
        ctx.lineTo(-ir2, 0);
        ctx.closePath();
        ctx.stroke();

        ctx.restore();
      }

      // === THE HERO VISUAL THREAD: Single continuous luminous golden line ===
      // Ignites at the real sunrise notch at t=0.85s and unfolds smoothly in both directions
      const traceProgress = easeInOutCubic(phaseProgress(elapsed, 880, 2750));
      const lineAppear = easeInOutCubic(phaseProgress(elapsed, 780, 1200));

      if (lineAppear > 0.005) {
        const leftSpan = Math.round(sunOriginIdx * traceProgress);
        const rightSpan = Math.round((LINE_SAMPLE_COUNT - 1 - sunOriginIdx) * traceProgress);
        const startIdx = Math.max(0, sunOriginIdx - leftSpan);
        const endIdx = Math.min(LINE_SAMPLE_COUNT - 1, sunOriginIdx + rightSpan);

        const mainAlpha = lineAppear * lineFadeOut;
        const thicknessScale = lerp(1.0, 0.72, camFly) * zoomLineComp;
        drawFilament(activeLine, startIdx, endIdx, mainAlpha, greenMix, thicknessScale);

        // First dawn spark at the sunrise notch as the line awakens (Act I -> Act II)
        const sparkAlpha =
          easeInOutCubic(phaseProgress(elapsed, 750, 1200)) *
          (1 - easeInOutCubic(phaseProgress(elapsed, 2400, 3200)));
        if (sparkAlpha > 0.01) {
          const sp = activeLine[sunOriginIdx];
          const sg = ctx.createRadialGradient(sp.x, sp.y, 1, sp.x, sp.y, 26);
          sg.addColorStop(0, `rgba(255, 246, 208, ${(0.95 * sparkAlpha).toFixed(3)})`);
          sg.addColorStop(0.35, `rgba(226, 182, 89, ${(0.55 * sparkAlpha).toFixed(3)})`);
          sg.addColorStop(1, 'rgba(226, 182, 89, 0)');
          ctx.fillStyle = sg;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, 26, 0, Math.PI * 2);
          ctx.fill();
        }

        // Subtle luminous drawing tips while tracing the mountain ridge
        if (traceProgress > 0.02 && traceProgress < 0.99) {
          for (const tipIdx of [startIdx, endIdx]) {
            const tp = activeLine[tipIdx];
            ctx.fillStyle = `rgba(255, 246, 208, ${(0.95 * mainAlpha).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(tp.x, tp.y, 3.0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      ctx.restore();

      if (elapsed >= INTRO_DURATION_MS) {
        triggerComplete();
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  return (
    <motion.div
      role="presentation"
      aria-label="Opening visual sequence"
      initial={{ opacity: 1 }}
      animate={exiting ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[100] overflow-hidden"
    >
      {/* Obsidian-charcoal deep backdrop that fades out cleanly during Act V reveal */}
      <div
        ref={backdropRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, #151912 0%, #0a0d09 58%, #060806 100%)',
        }}
      >
        {/* ACT I: Monumental Adwa sunrise photograph (positioned with exact object-fit: cover math) */}
        <img
          ref={adwaImgRef}
          src={ADWA_IMAGE}
          alt=""
          loading="eager"
          className="pointer-events-none absolute left-0 top-0 max-w-none opacity-0 will-change-transform"
          style={{ visibility: 'hidden' }}
        />

        {/* Quiet drifting valley mist veils */}
        <div
          ref={fogARef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[12%] bottom-[8%] h-[46%] opacity-0 will-change-transform"
          style={{
            visibility: 'hidden',
            background:
              'radial-gradient(ellipse 65% 55% at 38% 60%, rgba(236, 222, 194, 0.28) 0%, rgba(18, 20, 16, 0.04) 68%, transparent 100%)',
          }}
        />
        <div
          ref={fogBRef}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-[12%] bottom-[16%] h-[36%] opacity-0 will-change-transform"
          style={{
            visibility: 'hidden',
            background:
              'radial-gradient(ellipse 58% 48% at 70% 55%, rgba(242, 202, 128, 0.22) 0%, transparent 72%)',
          }}
        />

        {/* Warm dawn glow anchored directly to Adwa's real sun crest */}
        <div
          ref={sunGlowRef}
          aria-hidden="true"
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full opacity-0 will-change-transform"
          style={{
            visibility: 'hidden',
            background:
              'radial-gradient(circle, rgba(255, 220, 146, 0.48) 0%, rgba(212, 154, 62, 0.16) 44%, transparent 74%)',
          }}
        />

        {/* Soft dark vignette framing the horizon respectfully */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 50% 42%, rgba(8, 10, 8, 0.08) 25%, rgba(8, 10, 8, 0.68) 100%)',
          }}
        />
      </div>

      {/* Single continuous luminous golden line canvas (Acts I -> V) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Minimal hairline gold-to-green progress rule */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#f4f1e8]/12"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: 'scaleX(0)',
            background: 'linear-gradient(90deg, #e2b659 0%, #c8ff2e 100%)',
          }}
        />
      </div>

      {/* Unobtrusive Skip control (sole text element allowed) */}
      <button
        type="button"
        onClick={triggerComplete}
        aria-label="Skip intro"
        data-cursor="SKIP"
        className="absolute bottom-6 right-6 z-10 rounded-full border border-[#f4f1e8]/28 bg-[#080a08]/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4f1e8]/85 transition-colors duration-200 hover:border-[#c8ff2e]/80 hover:text-[#c8ff2e] cursor-pointer"
      >
        Skip
      </button>
    </motion.div>
  );
}
