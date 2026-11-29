import React from 'react';

// Hand-drawn SVG doodles. Strokes use theme variables so they flip with night mode.
const INK = 'var(--nb-ink)';
const RED = 'var(--nb-red)';
const BLUE = 'var(--nb-blue)';
const MUTED = 'var(--nb-muted)';
const GREEN = 'var(--nb-green)';

export const Squiggle = ({ width = 250 }) => (
  <svg width={width} height="14" viewBox="0 0 250 14" aria-hidden="true">
    <path
      d="M3 9 C 25 3, 45 13, 68 8 S 110 2, 132 9 S 175 13, 198 6 S 232 4, 247 9"
      style={{ stroke: RED }} strokeWidth="2.5" fill="none" strokeLinecap="round"
    />
  </svg>
);

export const CheckMark = () => (
  <svg width="14" height="12" viewBox="0 0 14 12" aria-hidden="true">
    <path d="M1.5 6 L5 10 L12.5 1.5" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </svg>
);

export const DnaDoodle = () => (
  <svg width="110" height="90" viewBox="0 0 110 90" aria-hidden="true">
    <path d="M20 6 C 50 22, 60 32, 30 46 C 2 60, 50 74, 34 86" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M58 6 C 28 22, 20 32, 48 46 C 78 60, 28 74, 46 86" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <line x1="30" y1="14" x2="48" y2="14" style={{ stroke: BLUE }} strokeWidth="2" strokeLinecap="round" />
    <line x1="34" y1="28" x2="46" y2="28" style={{ stroke: BLUE }} strokeWidth="2" strokeLinecap="round" />
    <line x1="26" y1="56" x2="44" y2="58" style={{ stroke: BLUE }} strokeWidth="2" strokeLinecap="round" />
    <line x1="32" y1="72" x2="44" y2="72" style={{ stroke: BLUE }} strokeWidth="2" strokeLinecap="round" />
    <text x="72" y="50" fontFamily="Caveat, cursive" fontSize="19" style={{ fill: MUTED }}>dna!</text>
  </svg>
);

export const LoopDoodle = () => (
  <svg width="120" height="86" viewBox="0 0 120 86" aria-hidden="true">
    <ellipse cx="30" cy="43" rx="22" ry="16" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <ellipse cx="90" cy="43" rx="22" ry="16" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <path d="M50 30 C 60 18, 72 18, 70 28" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M66 20 L71 28 L62 29" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M70 58 C 60 70, 48 70, 50 58" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M54 66 L49 57 L58 57" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <text x="30" y="47" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>agent</text>
    <text x="90" y="47" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>world</text>
    <text x="60" y="12" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>try</text>
    <text x="60" y="84" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>learn</text>
  </svg>
);

export const HockeyDoodle = () => (
  <svg width="100" height="90" viewBox="0 0 100 90" aria-hidden="true">
    <path d="M22 8 C 26 40, 30 58, 44 70 L 70 78 C 78 80, 80 72, 73 69 L 50 62" style={{ stroke: INK }} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <circle cx="84" cy="62" r="5" style={{ stroke: RED }} strokeWidth="2" fill="none" />
    <path d="M60 24 C 70 18, 78 22, 76 32" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeDasharray="3 4" />
    <text x="58" y="14" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>?</text>
  </svg>
);

export const OwlDoodle = () => (
  <svg width="40" height="44" viewBox="0 0 40 44" aria-hidden="true">
    <path d="M8 14 C 4 34, 10 41, 20 41 C 30 41, 36 34, 32 14 C 30 6, 26 4, 20 4 C 14 4, 10 6, 8 14 Z" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M9 7 L13 12 M31 7 L27 12" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="14.5" cy="18" r="4.5" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
    <circle cx="25.5" cy="18" r="4.5" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
    <circle cx="14.5" cy="18" r="1.4" style={{ fill: INK }} />
    <circle cx="25.5" cy="18" r="1.4" style={{ fill: INK }} />
    <path d="M18 24 L20 27 L22 24" style={{ stroke: RED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M12 32 C 16 35, 24 35, 28 32" style={{ stroke: INK }} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeDasharray="3 3" />
  </svg>
);

export const MoonIcon = () => (
  <svg width="17" height="17" viewBox="0 0 17 17" aria-hidden="true">
    <path d="M13.5 10.5 A6 6 0 1 1 7 2.2 A5 5 0 0 0 13.5 10.5 Z" style={{ stroke: INK }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

export const SunIcon = () => (
  <svg width="17" height="17" viewBox="0 0 17 17" aria-hidden="true">
    <circle cx="8.5" cy="8.5" r="3.4" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
    <path
      d="M8.5 1.2 V3 M8.5 14 V15.8 M1.2 8.5 H3 M14 8.5 H15.8 M3.4 3.4 L4.6 4.6 M12.4 12.4 L13.6 13.6 M13.6 3.4 L12.4 4.6 M4.6 12.4 L3.4 13.6"
      style={{ stroke: INK }} strokeWidth="1.6" strokeLinecap="round"
    />
  </svg>
);

export const SeqDoodle = () => (
  <svg width="128" height="78" viewBox="0 0 128 78" aria-hidden="true">
    <rect x="6" y="22" width="28" height="28" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <rect x="50" y="22" width="28" height="28" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <rect x="94" y="22" width="28" height="28" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <path d="M14 30 L26 42 M26 30 L14 42" style={{ stroke: RED }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M58 30 L70 42 M70 30 L58 42" style={{ stroke: RED }} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M100 37 L105 43 L116 28" style={{ stroke: GREEN }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M36 32 C 40 28, 44 28, 48 32" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M44 28 L48 32 L43 34" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M80 32 C 84 28, 88 28, 92 32" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M88 28 L92 32 L87 34" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <text x="64" y="70" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>k tries, feedback between</text>
  </svg>
);

export const BrowserDoodle = () => (
  <svg width="116" height="88" viewBox="0 0 116 88" aria-hidden="true">
    <rect x="6" y="8" width="96" height="68" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <path d="M6 24 H102" style={{ stroke: INK }} strokeWidth="2" />
    <circle cx="16" cy="16" r="2.4" style={{ fill: RED }} />
    <circle cx="25" cy="16" r="2.4" style={{ stroke: INK, fill: 'none' }} strokeWidth="1.6" />
    <circle cx="34" cy="16" r="2.4" style={{ stroke: INK, fill: 'none' }} strokeWidth="1.6" />
    <rect x="16" y="34" width="34" height="22" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" rx="3" />
    <path d="M58 38 H92 M58 46 H88 M58 54 H84" style={{ stroke: MUTED }} strokeWidth="1.8" strokeLinecap="round" />
    <path d="M70 60 L78 76 L81 68 L89 71 Z" style={{ stroke: INK }} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
    <text x="12" y="70" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>click!</text>
  </svg>
);

export const PlaneDoodle = () => (
  <svg width="120" height="70" viewBox="0 0 120 70" aria-hidden="true">
    <path d="M12 58 C 34 50, 58 40, 74 30" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeDasharray="4 5" strokeLinecap="round" />
    <path d="M78 28 L110 12 L92 36 L86 32 Z" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinejoin="round" />
    <path d="M110 12 L88 26 L86 32" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinejoin="round" />
  </svg>
);

export const StampDoodle = () => (
  <svg width="56" height="66" viewBox="0 0 56 66" aria-hidden="true">
    <rect x="4" y="4" width="48" height="58" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeDasharray="5 4" />
    <path d="M14 46 C 18 30, 26 20, 42 16" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="20" cy="26" r="4" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" />
    <text x="28" y="56" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>2 cents</text>
  </svg>
);

export const ArrowDoodle = () => (
  <svg width="120" height="46" viewBox="0 0 120 46" aria-hidden="true">
    <path d="M110 6 C 70 2, 30 10, 12 34" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M20 26 L11 36 L24 38" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);
