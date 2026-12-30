import { useEffect, useRef, useState } from 'react';
import { SITE_META } from '../data/siteContent';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className = '' }: BrandMarkProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="18"
        viewBox="0 0 36 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M9 5L3 11L9 17"
          stroke={inverted ? '#0a0d0a' : '#f4f1e8'}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M27 5L33 11L27 17"
          stroke={inverted ? '#0a0d0a' : '#f4f1e8'}
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 16.5C18 16.5 11.8 12.6 11.8 8.7C11.8 6.8 13.3 5.4 15.1 5.4C16.3 5.4 17.4 6.1 18 7.1C18.6 6.1 19.7 5.4 20.9 5.4C22.7 5.4 24.2 6.8 24.2 8.7C24.2 12.6 18 16.5 18 16.5Z"
          stroke={inverted ? '#15120c' : '#c8ff2e'}
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className={`text-[15px] font-semibold tracking-[-0.02em] ${
          inverted ? 'text-ink-dark' : 'text-ivory'
        }`}
      >
        {SITE_META.brandName}
      </span>
    </span>
  );
}

interface SectionEyebrowProps {
  label: string;
  tone?: 'dark' | 'light' | 'gold';
  inverted?: boolean;
  align?: 'left' | 'center';
}

export function SectionEyebrow({
  label,
  tone,
  inverted = false,
  align = 'left',
}: SectionEyebrowProps) {
  const effectiveTone = tone ?? (inverted ? 'dark' : 'dark');
  const [binaryTrail, setBinaryTrail] = useState('010110');
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;

    let timer: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          let frame = 0;
          timer = window.setInterval(() => {
            frame += 1;
            if (frame >= 5) {
              const seed = label.split('').reduce((acc, ch, i) => acc + ch.charCodeAt(0) * (i + 1), 0);
              setBinaryTrail(
                Array.from({ length: 6 }, (_, i) => ((seed >> i) & 1 ? '1' : '0')).join(''),
              );
              if (timer) window.clearInterval(timer);
              return;
            }
            setBinaryTrail(
              Array.from({ length: 6 }, (_, i) => ((frame + i) % 2 === 0 ? '0' : '1')).join(''),
            );
          }, 55);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (timer) window.clearInterval(timer);
    };
  }, [label]);

  const textClass =
    effectiveTone === 'light'
      ? 'text-ink-dark'
      : effectiveTone === 'gold'
        ? 'text-gold'
        : 'text-lime';
  const diamondClass =
    effectiveTone === 'light'
      ? 'bg-ink-dark'
      : effectiveTone === 'gold'
        ? 'bg-gold'
        : 'bg-lime';
  const trailClass =
    effectiveTone === 'light' ? 'text-ink-dark/45' : 'text-ivory/40';

  return (
    <p
      ref={ref}
      className={`inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] ${
        align === 'center' ? 'justify-center' : ''
      } ${textClass}`}
    >
      <span
        aria-hidden="true"
        className={`inline-block h-[6px] w-[6px] rotate-45 shrink-0 ${diamondClass}`}
      />
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={`hidden sm:inline text-[10px] tracking-[0.18em] tabular-nums ${trailClass}`}
      >
        {binaryTrail}
      </span>
    </p>
  );
}

interface RotatingStampProps {
  text: string;
  onClick?: () => void;
  tone?: 'dark' | 'light';
}

export function RotatingStamp({
  text,
  onClick,
  tone = 'light',
}: RotatingStampProps) {
  const pathId = `cwp-ethiopia-stamp-${tone}`;
  const isLight = tone === 'light';
  const content = (
    <svg
      viewBox="0 0 120 120"
      className={`h-24 w-24 md:h-28 md:w-28 ${
        isLight ? 'text-ink-dark' : 'text-ivory'
      }`}
      role="img"
      aria-label="Free coding, led by students"
    >
      <defs>
        <path
          id={pathId}
          d="M 60, 60 m -43, 0 a 43,43 0 1,1 86,0 a 43,43 0 1,1 -86,0"
        />
      </defs>
      <g className="stamp-spin">
        <text
          fill="currentColor"
          className="font-mono text-[10px] font-medium uppercase tracking-[0.14em]"
        >
          <textPath
            href={`#${pathId}`}
            startOffset="0%"
            textLength="264"
            lengthAdjust="spacing"
          >
            {text.trim()}
          </textPath>
        </text>
      </g>
      <rect
        x="55"
        y="55"
        width="10"
        height="10"
        transform="rotate(45 60 60)"
        fill={isLight ? '#0a0d0a' : '#c8ff2e'}
      />
    </svg>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        data-cursor="SCROLL"
        className="group cursor-pointer rounded-full p-1 transition-transform duration-200 hover:scale-105"
        aria-label="Scroll to workshops overview"
      >
        {content}
      </button>
    );
  }

  return <div className="select-none">{content}</div>;
}
