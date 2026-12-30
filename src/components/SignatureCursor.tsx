import { useEffect, useRef, useState } from 'react';
import { resolveCursorState, type CursorTargetState } from '../utils/cursor';

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const TRAIL_COUNT = 7;

export function SignatureCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [targetState, setTargetState] = useState<CursorTargetState>({
    variant: 'default',
    label: '',
  });
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const coreRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<Array<HTMLDivElement | null>>([]);
  const pointerRef = useRef({ x: -120, y: -120 });
  const visibleRef = useRef(false);
  const rippleIdRef = useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    document.body.classList.add('custom-cursor-active');

    let rafId = 0;
    let coreX = -120;
    let coreY = -120;
    let ringX = -120;
    let ringY = -120;
    const trail = Array.from({ length: TRAIL_COUNT }, () => ({ x: -120, y: -120 }));
    let lastLabelKey = 'default:';

    const updateTargetFromNode = (el: EventTarget | null) => {
      if (!(el instanceof Element)) return;
      const interactive = el.closest(
        '[data-cursor], a, button, [role="button"], [role="tab"], input, textarea, select',
      );
      if (!interactive) {
        if (lastLabelKey !== 'default:') {
          lastLabelKey = 'default:';
          setTargetState({ variant: 'default', label: '' });
        }
        return;
      }

      const dataCursor = interactive.getAttribute('data-cursor');
      const tagName = interactive.tagName;
      const role = interactive.getAttribute('role');
      const hasImageChild = Boolean(interactive.querySelector('img'));
      const href = interactive.getAttribute('href') ?? '';
      const isExternalLink = /^https?:\/\//i.test(href);

      const next = resolveCursorState({
        dataCursor,
        tagName,
        role,
        hasImageChild,
        isExternalLink,
      });
      const nextKey = `${next.variant}:${next.label}`;
      if (nextKey !== lastLabelKey) {
        lastLabelKey = nextKey;
        setTargetState(next);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current.x = e.clientX;
      pointerRef.current.y = e.clientY;
      if (!visibleRef.current) {
        visibleRef.current = true;
        coreX = e.clientX;
        coreY = e.clientY;
        ringX = e.clientX;
        ringY = e.clientY;
        for (let i = 0; i < TRAIL_COUNT; i++) {
          trail[i].x = e.clientX;
          trail[i].y = e.clientY;
        }
        setVisible(true);
      }
      updateTargetFromNode(e.target);
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      setPressed(true);
      rippleIdRef.current += 1;
      const id = rippleIdRef.current;
      const rx = e.clientX;
      const ry = e.clientY;
      setRipples((prev) => [...prev.slice(-3), { id, x: rx, y: ry }]);
      window.setTimeout(() => {
        setRipples((prev) => prev.filter((item) => item.id !== id));
      }, 540);
    };

    const onPointerUp = () => setPressed(false);
    const onMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
    };

    const tick = () => {
      const tx = pointerRef.current.x;
      const ty = pointerRef.current.y;

      coreX += (tx - coreX) * 0.42;
      coreY += (ty - coreY) * 0.42;
      ringX += (tx - ringX) * 0.16;
      ringY += (ty - ringY) * 0.16;

      if (coreRef.current) {
        coreRef.current.style.transform = `translate3d(${coreX.toFixed(1)}px, ${coreY.toFixed(1)}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px, 0)`;
      }

      // Smooth flowing ribbon trail of luminous nodes
      let prevX = coreX;
      let prevY = coreY;
      for (let i = 0; i < TRAIL_COUNT; i++) {
        const follow = 0.34 - i * 0.025;
        trail[i].x += (prevX - trail[i].x) * follow;
        trail[i].y += (prevY - trail[i].y) * follow;
        const node = trailRefs.current[i];
        if (node) {
          node.style.transform = `translate3d(${trail[i].x.toFixed(1)}px, ${trail[i].y.toFixed(1)}px, 0)`;
        }
        prevX = trail[i].x;
        prevY = trail[i].y;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onScrollOrNav = () => {
      if (!visibleRef.current) return;
      const under = document.elementFromPoint(
        pointerRef.current.x,
        pointerRef.current.y,
      );
      updateTargetFromNode(under);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });
    window.addEventListener('scroll', onScrollOrNav, { passive: true });
    window.addEventListener('hashchange', onScrollOrNav);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('scroll', onScrollOrNav);
      window.removeEventListener('hashchange', onScrollOrNav);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.body.classList.remove('custom-cursor-active');
    };
  }, []);

  if (!enabled) return null;

  const isExpanded =
    targetState.variant === 'interactive' ||
    targetState.variant === 'media' ||
    targetState.variant === 'drag';
  const isMedia = targetState.variant === 'media';
  const isText = targetState.variant === 'text';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[120] overflow-hidden"
      style={{ opacity: visible ? 1 : 0, transition: 'opacity 180ms ease' }}
    >
      {/* Subtle luminous trailing nodes */}
      {Array.from({ length: TRAIL_COUNT }, (_, i) => {
        const size = Math.max(2.5, 5.5 - i * 0.45);
        const alpha = (0.34 - i * 0.042).toFixed(3);
        const isGold = i % 2 === 1;
        return (
          <div
            key={i}
            ref={(el) => {
              trailRefs.current[i] = el;
            }}
            className="pointer-events-none fixed top-0 left-0 will-change-transform"
          >
            <div
              className="-translate-x-1/2 -translate-y-1/2 rotate-45"
              style={{
                width: `${size}px`,
                height: `${size}px`,
                backgroundColor: isGold
                  ? `rgba(226, 182, 89, ${alpha})`
                  : `rgba(200, 255, 46, ${alpha})`,
                boxShadow: isGold
                  ? '0 0 8px rgba(226, 182, 89, 0.35)'
                  : '0 0 8px rgba(200, 255, 46, 0.35)',
              }}
            />
          </div>
        );
      })}

      {/* Outer orbital ring with rotating ticks, gold satellite & contextual label */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        <div
          className="relative flex items-center justify-center rounded-full transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{
            width: isMedia ? 78 : isExpanded ? 58 : isText ? 26 : 38,
            height: isMedia ? 78 : isExpanded ? 58 : isText ? 26 : 38,
            transform: `translate(-50%, -50%) scale(${pressed ? 0.84 : 1})`,
            backgroundColor: isMedia
              ? 'rgba(8, 10, 8, 0.72)'
              : isExpanded
                ? 'rgba(200, 255, 46, 0.14)'
                : 'transparent',
            border: isText
              ? '1px solid rgba(226, 182, 89, 0.45)'
              : isMedia
                ? '1.5px solid rgba(200, 255, 46, 0.92)'
                : isExpanded
                  ? '1.25px solid rgba(200, 255, 46, 0.85)'
                  : '1px solid rgba(226, 182, 89, 0.55)',
            boxShadow: isExpanded
              ? '0 0 26px rgba(200, 255, 46, 0.25)'
              : '0 0 12px rgba(226, 182, 89, 0.16)',
          }}
        >
          {/* Dashed rotating orbital ring ticks */}
          {!isText && (
            <svg
              viewBox="0 0 64 64"
              className="orbit-spin absolute inset-[-5px] h-[calc(100%+10px)] w-[calc(100%+10px)]"
            >
              <circle
                cx="32"
                cy="32"
                r="29"
                fill="none"
                stroke={isExpanded ? 'rgba(200,255,46,0.45)' : 'rgba(226,182,89,0.38)'}
                strokeWidth="0.75"
                strokeDasharray="4 8"
              />
              {/* Orbiting burnished gold satellite node */}
              <circle cx="32" cy="3" r="2.2" fill="#c8ff2e" />
              <circle cx="32" cy="61" r="1.6" fill="#e2b659" />
            </svg>
          )}

          {/* Contextual micro label inside morphed ring */}
          {isExpanded && targetState.label && (
            <span
              className={`font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] select-none transition-opacity duration-150 ${
                isMedia ? 'text-lime' : 'text-lime'
              }`}
            >
              {targetState.label}
            </span>
          )}
        </div>
      </div>

      {/* Glowing central geometric diamond */}
      <div
        ref={coreRef}
        className="pointer-events-none fixed top-0 left-0 will-change-transform"
      >
        <div
          className="transition-all duration-150 ease-out"
          style={{
            width: isText ? 2 : isExpanded ? 0 : 9,
            height: isText ? 20 : isExpanded ? 0 : 9,
            transform: `translate(-50%, -50%) rotate(${isText ? 0 : 45}deg) scale(${pressed ? 1.45 : 1})`,
            opacity: isExpanded ? 0 : 1,
            backgroundColor: isText ? '#e2b659' : '#c8ff2e',
            boxShadow: isText
              ? '0 0 10px rgba(226, 182, 89, 0.7)'
              : '0 0 14px rgba(200, 255, 46, 0.9), 0 0 4px #ffffff',
            borderRadius: isText ? 2 : 1,
          }}
        />
      </div>

      {/* Expanding shockwave click ripples */}
      {ripples.map((r) => (
        <div
          key={r.id}
          className="cursor-ripple pointer-events-none fixed h-10 w-10 rounded-full border border-lime/90"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            boxShadow: '0 0 18px rgba(200, 255, 46, 0.45)',
          }}
        />
      ))}
    </div>
  );
}
