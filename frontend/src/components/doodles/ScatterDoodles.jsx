import React from 'react';
import { useLocation } from 'react-router-dom';

// Stray pen scratches scattered around the page margins. Fixed behind the
// content, theme-aware via stroke vars, invisible to pointers and readers.
// Each route gets its own set, like different pages of the same notebook.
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

const CurlArrow = () => (
  <svg width="70" height="54" viewBox="0 0 70 54">
    <path d="M6 46 C 24 48, 52 40, 56 16 C 57 10, 54 8, 50 12" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M60 22 L56 10 L46 17" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const Plane = () => (
  <svg width="64" height="40" viewBox="0 0 64 40">
    <path d="M4 34 C 16 28, 30 22, 40 16" stroke={INK} strokeWidth="1.5" fill="none" strokeDasharray="3 5" strokeLinecap="round" />
    <path d="M42 15 L60 5 L50 20 L46 17 Z M60 5 L47 13" stroke={INK} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
  </svg>
);

const TicTacToe = () => (
  <svg width="52" height="52" viewBox="0 0 52 52">
    <path d="M19 4 L17 48 M35 5 L34 47 M4 19 L48 17 M5 35 L47 34" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="10" cy="10" r="5" stroke={INK} strokeWidth="1.5" fill="none" />
    <path d="M22 22 L30 30 M30 22 L22 30" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="42" cy="26" r="5" stroke={INK} strokeWidth="1.5" fill="none" />
  </svg>
);

/* a different page, a different set of margin scribbles */
const LAYOUTS = {
  '/': [
    { el: <Spiral />, style: { top: '16%', left: '2.5%', transform: 'rotate(-12deg)' } },
    { el: <Star />, style: { top: '9%', right: '6%', transform: 'rotate(14deg)' } },
    { el: <Scribble />, style: { bottom: '24%', left: '2%', transform: 'rotate(-4deg)' } },
    { el: <CoffeeRing />, style: { bottom: '6%', right: '10%', transform: 'rotate(3deg)' } },
    { el: <Asterisk />, style: { top: '48%', right: '2.5%', transform: 'rotate(-10deg)' } },
  ],
  '/research': [
    { el: <Question />, style: { top: '14%', left: '2.5%', transform: 'rotate(-8deg)' } },
    { el: <Question />, style: { top: '20%', left: '5%', transform: 'rotate(11deg) scale(0.7)' } },
    { el: <CurlArrow />, style: { top: '42%', right: '2%', transform: 'rotate(8deg)' } },
    { el: <CrossHatch />, style: { bottom: '18%', left: '3%', transform: 'rotate(6deg)' } },
    { el: <Star />, style: { bottom: '8%', right: '5%', transform: 'rotate(-14deg)' } },
  ],
  '/portfolio': [
    { el: <CurlArrow />, style: { top: '18%', left: '2%', transform: 'rotate(-100deg) scaleX(-1)' } },
    { el: <Star />, style: { top: '34%', right: '3%', transform: 'rotate(10deg)' } },
    { el: <Star />, style: { top: '39%', right: '6%', transform: 'rotate(-16deg) scale(0.65)' } },
    { el: <Scribble />, style: { bottom: '12%', right: '2%', transform: 'rotate(5deg)' } },
    { el: <Spiral />, style: { bottom: '28%', left: '2.5%', transform: 'rotate(18deg) scale(0.8)' } },
  ],
  '/scratchpad': [
    { el: <TicTacToe />, style: { top: '15%', right: '2.5%', transform: 'rotate(7deg)' } },
    { el: <CrossHatch />, style: { top: '40%', left: '2%', transform: 'rotate(-9deg)' } },
    { el: <Asterisk />, style: { bottom: '30%', right: '3.5%', transform: 'rotate(12deg)' } },
    { el: <Scribble />, style: { bottom: '10%', left: '3%', transform: 'rotate(-3deg) scale(0.85)' } },
    { el: <Spiral />, style: { top: '12%', left: '4%', transform: 'rotate(24deg) scale(0.7)' } },
  ],
  '/travels': [
    { el: <Plane />, style: { top: '12%', right: '4%', transform: 'rotate(-8deg)' } },
    { el: <Star />, style: { top: '30%', left: '2.5%', transform: 'rotate(12deg) scale(0.8)' } },
    { el: <Scribble />, style: { bottom: '10%', left: '3%', transform: 'rotate(-5deg) scale(0.8)' } },
    { el: <Spiral />, style: { bottom: '22%', right: '2.5%', transform: 'rotate(16deg) scale(0.75)' } },
  ],
  '/contact': [
    { el: <Plane />, style: { top: '18%', left: '3%', transform: 'rotate(-6deg)' } },
    { el: <Plane />, style: { top: '64%', right: '3%', transform: 'rotate(10deg) scaleX(-1) scale(0.8)' } },
    { el: <Scribble />, style: { bottom: '14%', left: '2%', transform: 'rotate(4deg) scale(0.8)' } },
    { el: <Star />, style: { top: '10%', right: '7%', transform: 'rotate(-12deg)' } },
  ],
  default: [
    { el: <Question />, style: { top: '20%', left: '3%', transform: 'rotate(-10deg)' } },
    { el: <Scribble />, style: { bottom: '14%', right: '2%', transform: 'rotate(6deg)' } },
    { el: <Asterisk />, style: { top: '12%', right: '4%', transform: 'rotate(8deg)' } },
  ],
};

const ScatterDoodles = () => {
  const { pathname } = useLocation();
  const spots = LAYOUTS[pathname] || LAYOUTS.default;

  return (
    <div className="nb-scatter" aria-hidden="true">
      {spots.map((s, i) => (
        <span key={`${pathname}-${i}`} style={{ position: 'absolute', display: 'block', ...s.style }}>
          {s.el}
        </span>
      ))}
    </div>
  );
};

export default ScatterDoodles;
