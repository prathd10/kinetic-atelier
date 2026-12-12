import React, { useEffect, useRef, useState } from 'react';

interface IntroLoaderProps {
  onComplete: () => void;
}

const LINES = ['KINETIC', 'ATELIER'];
const FONT_SIZE = 100; // SVG user units
const LINE_HEIGHT = 0.98;

// Timeline (ms)
const OUTLINE_FADE = 700; // fade for the outline at the end
const FILL_START = 600; // water starts rising
const FILL_DURATION = 5200; // slow fill, bottom → top
const HOLD = 900; // outline fades in, rest on the filled name
const FADE_OUT = 1000; // panel fades to reveal the page

// Water surface (SVG user units)
const WAVE_AMP = 9; // main swell height at the start (calms as it fills)
const SLOSH = 0.05; // max side-to-side tilt of the surface (slope)
const OVERSHOOT = 40; // how far above the letters the surface ends, so they fill completely
const STEP = 6; // horizontal resolution of the surface path

type Box = { x: number; y: number; width: number; height: number };

const easeInOutSine = (t: number) => -(Math.cos(Math.PI * t) - 1) / 2;

// Uneven rise: a smooth ease with gentle surges layered on, still monotonic and 0 → 1.
const fillCurve = (t: number) => {
  const base = easeInOutSine(t);
  const surge = 0.035 * Math.sin(t * Math.PI * 5) * Math.sin(t * Math.PI);
  return Math.min(1, Math.max(0, base + surge));
};

/**
 * Builds a closed water body whose top edge is the sum of two travelling sine waves
 * plus a sloshing tilt, so the surface is never flat or evenly level.
 */
const waterPath = (
  box: Box,
  surfaceY: number,
  timeS: number,
  amp: number,
  layer: 'front' | 'back',
) => {
  const startX = box.x - 20;
  const endX = box.x + box.width + 20;
  const centreX = box.x + box.width / 2;
  const bottom = box.y + box.height + 200;

  const dir = layer === 'front' ? 1 : -1;
  const phase = layer === 'front' ? 0 : 1.7;
  const tilt = SLOSH * Math.sin(timeS * 0.9 + phase) * (amp / WAVE_AMP + 0.25);

  let d = '';
  for (let x = startX; x <= endX + STEP; x += STEP) {
    const y =
      surfaceY +
      amp * Math.sin(x * 0.028 + dir * timeS * 2.1 + phase) +
      amp * 0.55 * Math.sin(x * 0.061 - dir * timeS * 3.3 + phase * 2) +
      amp * 0.25 * Math.sin(x * 0.11 + timeS * 4.7) +
      tilt * (x - centreX);
    d += `${d ? ' L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return `${d} L ${endX + STEP} ${bottom} L ${startX} ${bottom} Z`;
};

export const IntroLoader: React.FC<IntroLoaderProps> = ({ onComplete }) => {
  const textGroupRef = useRef<SVGGElement>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [frame, setFrame] = useState({ level: 0, time: 0 }); // level: 0 empty → 1 full
  const [exiting, setExiting] = useState(false);
  const [outlineOn, setOutlineOn] = useState(false);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Measure the wordmark once the display font is ready, so the outline and water line up.
  useEffect(() => {
    let cancelled = false;
    const measure = () => {
      if (cancelled || !textGroupRef.current) return;
      const b = textGroupRef.current.getBBox();
      setBox({ x: b.x, y: b.y, width: b.width, height: b.height });
    };
    const fallback = setTimeout(measure, 1200);
    document.fonts.ready.then(() => {
      clearTimeout(fallback);
      measure();
    });
    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, []);

  // Run the timeline once measured.
  useEffect(() => {
    if (!box) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const s = reduceMotion ? 0.25 : 1;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    let raf = 0;
    const t0 = performance.now();
    const fillStart = t0 + FILL_START * s;
    const tick = (now: number) => {
      const t = Math.min(1, Math.max(0, (now - fillStart) / (FILL_DURATION * s)));
      setFrame({ level: fillCurve(t), time: reduceMotion ? 0 : (now - t0) / 1000 });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const exitAt = (FILL_START + FILL_DURATION + HOLD) * s;
    const timers = [
      setTimeout(() => setOutlineOn(true), (FILL_START + FILL_DURATION) * s),
      setTimeout(() => setExiting(true), exitAt),
      setTimeout(() => onCompleteRef.current(), exitAt + FADE_OUT * s),
    ];

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.body.style.overflow = prevOverflow;
    };
  }, [box]);

  const pad = 8;
  const viewBox = box
    ? `${box.x - pad} ${box.y - pad} ${box.width + pad * 2} ${box.height + pad * 2}`
    : `-400 -100 800 220`;

  const { level, time } = frame;
  // Waves are livelier while filling and calm down as the letters fill up.
  const amp = WAVE_AMP * (1 - 0.55 * level);
  // Surface travels from below the letters to comfortably above them.
  const surfaceY = box
    ? box.y + box.height + OVERSHOOT - level * (box.height + OVERSHOOT * 2)
    : 0;

  const frontPath = box ? waterPath(box, surfaceY, time, amp, 'front') : '';

  const textProps = {
    x: 0,
    textAnchor: 'middle' as const,
    fontFamily: 'Syne, sans-serif',
    fontWeight: 800,
    fontSize: FONT_SIZE,
    letterSpacing: '-0.01em',
  };

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[60] bg-[#0A0A0A] flex items-center justify-center px-6 select-none transition-opacity ease-[cubic-bezier(0.65,0,0.35,1)] ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
      style={{ transitionDuration: `${FADE_OUT}ms` }}
    >
      <svg
        viewBox={viewBox}
        className="w-[min(86vw,1000px)] h-auto overflow-visible transition-opacity ease-out"
        style={{ opacity: box ? 1 : 0, transitionDuration: `${OUTLINE_FADE}ms` }}
      >
        <defs>
          <clipPath id="intro-letters">
            {LINES.map((line, i) => (
              <text key={line} y={i * FONT_SIZE * LINE_HEIGHT} {...textProps}>
                {line}
              </text>
            ))}
          </clipPath>
        </defs>

        {/* Water, clipped to the letter shapes: a translucent back swell + solid front */}
        {box && (
          <g clipPath="url(#intro-letters)">
            <path
              d={waterPath(box, surfaceY - 6, time, amp * 1.2, 'back')}
              fill="rgba(250,250,250,0.35)"
            />
            <path d={frontPath} fill="#FAFAFA" />
          </g>
        )}

        {/* Outline: hidden while filling, fades in once the letters are full */}
        <g
          ref={textGroupRef}
          fill="none"
          stroke="rgba(250,250,250,0.9)"
          strokeWidth={1.25}
          className="transition-opacity ease-out"
          style={{ opacity: outlineOn ? 1 : 0, transitionDuration: `${OUTLINE_FADE}ms` }}
        >
          {LINES.map((line, i) => (
            <text
              key={line}
              y={i * FONT_SIZE * LINE_HEIGHT}
              {...textProps}
              vectorEffect="non-scaling-stroke"
            >
              {line}
            </text>
          ))}
        </g>
      </svg>
    </div>
  );
};
