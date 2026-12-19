import React from 'react';

// Hand-drawn SVG doodles. Strokes use theme variables so they flip with night mode.
const INK = 'var(--nb-ink)';
const RED = 'var(--nb-red)';
const BLUE = 'var(--nb-blue)';
const MUTED = 'var(--nb-muted)';
const GREEN = 'var(--nb-green)';

const ResearchIcon = ({ children }) => (
  <svg viewBox="0 0 112 92" aria-hidden="true" stroke={INK} strokeWidth="2.1"
    fill="none" strokeLinecap="round" strokeLinejoin="round">
    {children}
  </svg>
);

export const BasketDoodle = () => (
  <ResearchIcon>
    <g transform="rotate(-4 53 50)">
      <path d="M19 47 Q54 49 94 46 L86 76 Q50 80 27 77 Z" fill={BLUE} fillOpacity=".09" />
      <path d="M18 40 Q56 42 95 39 L96 46 Q56 48 17 47 Z" />
      <path d="M34 55 L37 69 M48 55 L49 69 M62 55 L61 69 M77 54 L75 68" stroke={BLUE} />
      <path d="M33 43 L54 14 M80 43 L59 14" strokeWidth="4" />
      <circle cx="33" cy="43" r="2.4" fill={RED} stroke={RED} />
      <circle cx="80" cy="43" r="2.4" fill={RED} stroke={RED} />
    </g>
    <path d="M79 8 Q102 6 101 19 Q101 32 85 30 L78 35 L79 30 Q68 28 69 19 Q69 10 79 8Z" fill="var(--nb-card)" stroke={RED} />
    <path d="M80 17 C80 10 92 13 86 19 L84 21 M84 25 h.2" stroke={RED} />
  </ResearchIcon>
);

export const HockeyDoodle = () => (
  <ResearchIcon>
    <path d="M17 11 L23 9 Q40 42 53 61 L83 64 Q87 71 82 76 L53 73 Q48 73 44 66 Z" fill="var(--nb-card)" />
    <path d="M95 12 L89 9 Q70 46 56 63 L27 65 Q23 71 28 78 L56 76 Q63 76 67 69 Z" fill="var(--nb-card)" />
    <path d="M20 18 L26 15 M24 24 L29 21 M91 19 L85 16 M87 26 L81 23 M34 65 L35 77 M40 65 L41 76 M74 64 L73 74" stroke={BLUE} />
    <g stroke={RED} transform="rotate(-8 56 43)">
      <path d="M46 42 V48 C47 55 66 54 67 48 V42" />
      <ellipse cx="56.5" cy="42" rx="10.5" ry="4.5" fill={RED} fillOpacity=".18" />
      <path d="M56 29 V22 M49 31 L45 26 M63 31 L67 25" />
    </g>
  </ResearchIcon>
);

export const SeqDoodle = () => (
  <ResearchIcon>
    <g transform="rotate(-7 40 39)">
      <path d="M18 13 Q38 11 61 13 L59 66 Q38 68 17 66Z" fill="var(--nb-card)" />
      <path d="M26 24 H47 M26 31 H51 M26 38 H40" stroke={MUTED} />
      <path d="M26 48 L35 57 M35 48 L26 57" stroke={RED} strokeWidth="3" />
    </g>
    <g transform="rotate(6 73 55)">
      <path d="M50 29 Q72 28 94 30 L95 82 Q76 81 51 83Z" fill="var(--nb-card)" />
      <path d="M59 41 H82 M59 48 H78 M59 55 H86" stroke={BLUE} />
      <path d="M60 66 L66 72 L78 61" stroke={GREEN} strokeWidth="3" />
    </g>
    <path d="M66 10 Q84 5 88 21 L81 17 M88 21 L93 14" stroke={RED} />
  </ResearchIcon>
);

export const BrowserDoodle = () => (
  <ResearchIcon>
    <g transform="rotate(-3 56 44)">
      <path d="M10 16 Q53 14 101 16 L102 73 Q59 75 10 74Z M10 29 Q53 28 101 29" />
      <path d="M18 22 h.2 M25 22 h.2 M32 22 h.2" stroke={RED} strokeWidth="3.6" />
      <path d="M28 44 L54 43 L55 64 L27 65Z M35 47 Q35 32 41 35 Q47 35 47 47" stroke={BLUE} fill={BLUE} fillOpacity=".08" />
      <path d="M65 42 H90 M65 49 H83 M65 57 H75" stroke={MUTED} />
    </g>
    <path d="M76 55 L84 82 L89 74 L96 84 L101 80 L93 70 L103 68Z" fill="var(--nb-card)" stroke={RED} />
  </ResearchIcon>
);
