import React from 'react';

// Stray pen scratches scattered around the page margins. Fixed behind the
// content, theme-aware via stroke vars, invisible to pointers and readers.
const INK = 'var(--nb-muted)';
const RING = 'var(--nb-ring)';

const Spiral = () => (
  <svg width="54" height="54" viewBox="0 0 54 54">
    <path d="M27 27 C 27 22, 33 22, 33 27 C 33 34, 22 34, 22 26 C 22 17, 36 17, 37 27 C 38 39, 19 40, 17 27 C 15 13, 39 12, 42 26"
      stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

const Asterisk = () => (
  <svg width="34" height="34" viewBox="0 0 34 34">
    <path d="M17 4 L17 30 M6 10 L28 24 M28 10 L6 24" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

const Star = () => (
  <svg width="30" height="30" viewBox="0 0 30 30">
    <path d="M15 3 L18 11 L27 12 L20 18 L22 27 L15 22 L8 27 L10 18 L3 12 L12 11 Z"
      stroke={INK} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
  </svg>
);

const Scribble = () => (
  <svg width="110" height="26" viewBox="0 0 110 26">
    <path d="M4 14 C 14 4, 20 24, 30 13 S 48 4, 56 15 S 76 23, 84 11 S 100 6, 106 14"
      stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
  </svg>
);

const CrossHatch = () => (
  <svg width="44" height="36" viewBox="0 0 44 36">
    <path d="M6 30 L18 6 M14 31 L26 7 M22 32 L34 8 M30 31 L42 9" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
  </svg>
);

const CoffeeRing = () => (
  <svg width="96" height="96" viewBox="0 0 96 96">
    <path d="M48 10 C 72 10, 87 25, 86 48 C 85 72, 69 87, 47 86 C 24 85, 10 70, 11 47 C 12 25, 26 11, 48 10 Z"
      stroke={RING} strokeWidth="5" fill="none" opacity="0.9" />
    <path d="M48 18 C 66 18, 79 30, 78 48 C 77 66, 64 79, 47 78 C 30 77, 18 65, 19 47"
      stroke={RING} strokeWidth="2" fill="none" opacity="0.7" />
  </svg>
);

const Question = () => (
  <svg width="26" height="38" viewBox="0 0 26 38">
    <path d="M5 10 C 5 2, 21 2, 20 11 C 20 18, 13 17, 13 25" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="13" cy="33" r="1.8" fill={INK} />
  </svg>
);

const spots = [
  { el: <Spiral />, style: { top: '16%', left: '2.5%', transform: 'rotate(-12deg)' } },
  { el: <Scribble />, style: { top: '38%', right: '1.5%', transform: 'rotate(8deg)' } },
  { el: <Star />, style: { top: '9%', right: '6%', transform: 'rotate(14deg)' } },
  { el: <CrossHatch />, style: { bottom: '26%', left: '3%', transform: 'rotate(6deg)' } },
  { el: <Question />, style: { top: '58%', left: '1.8%', transform: 'rotate(-7deg)' } },
  { el: <Asterisk />, style: { bottom: '12%', right: '4%', transform: 'rotate(-10deg)' } },
  { el: <CoffeeRing />, style: { bottom: '5%', right: '12%', transform: 'rotate(3deg)' } },
  { el: <Scribble />, style: { bottom: '7%', left: '14%', transform: 'rotate(-4deg) scale(0.8)' } },
];

const ScatterDoodles = () => (
  <div className="nb-scatter" aria-hidden="true">
    {spots.map((s, i) => (
      <span key={i} style={{ position: 'absolute', display: 'block', ...s.style }}>
        {s.el}
      </span>
    ))}
  </div>
);

export default ScatterDoodles;
