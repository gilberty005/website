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
  <svg width="120" height="90" viewBox="0 0 120 90" aria-hidden="true">
    {/* two blobs drawn in one shaky pass each */}
    <path d="M10 44 C 9 32, 20 25, 32 25 C 45 25, 54 32, 53 44 C 52 55, 43 62, 31 62 C 19 62, 11 55, 10 44 Z" style={{ stroke: INK }} strokeWidth="2.2" fill="none" transform="rotate(-2 31 44)" />
    <path d="M67 44 C 66 32, 77 25, 89 25 C 102 25, 111 32, 110 44 C 109 55, 100 62, 88 62 C 76 62, 68 55, 67 44 Z" style={{ stroke: INK }} strokeWidth="2.2" fill="none" transform="rotate(2 88 44)" />
    <text x="31" y="49" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: INK }}>agent</text>
    <text x="88" y="49" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: INK }}>world</text>
    <path d="M46 24 C 54 12, 68 12, 75 22" style={{ stroke: RED }} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M70 15 L76 22 L68 25" style={{ stroke: RED }} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M74 64 C 66 76, 52 76, 45 66" style={{ stroke: RED }} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <path d="M50 73 L44 66 L52 63" style={{ stroke: RED }} strokeWidth="2.2" fill="none" strokeLinecap="round" />
    <text x="60" y="88" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: MUTED }}>live it, learn it</text>
  </svg>
);

export const HockeyDoodle = () => (
  <svg width="110" height="92" viewBox="0 0 110 92" aria-hidden="true">
    {/* two sticks squaring off over one puck */}
    <path d="M18 10 C 24 32, 31 50, 42 63 C 46 68, 52 71, 58 71" style={{ stroke: INK }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M90 12 C 85 33, 80 51, 69 63 C 65 68, 60 71, 54 71" style={{ stroke: INK }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M48 79 C 52 77, 60 77, 64 79 C 64 82, 60 84, 56 84 C 52 84, 48 82, 48 79 Z" style={{ stroke: RED }} strokeWidth="2.2" fill="none" strokeLinejoin="round" />
    {/* what's the other one planning? */}
    <text x="97" y="42" fontFamily="Caveat, cursive" fontSize="21" style={{ fill: RED }}>?</text>
    <text x="54" y="16" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: MUTED }}>read the rival</text>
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

export const CrossingDoodle = () => (
  <svg width="150" height="92" viewBox="0 0 150 92" aria-hidden="true">
    {/* car */}
    <path d="M12 58 C 12 48, 18 44, 28 44 L 44 44 C 52 44, 56 48, 57 56 L 57 62 L 12 62 Z"
      style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinejoin="round" />
    <circle cx="23" cy="63" r="5" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <circle cx="46" cy="63" r="5" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    {/* danger zone */}
    <path d="M 60 52 C 75 44, 90 44, 104 52 M 60 62 C 76 56, 90 56, 103 61"
      style={{ stroke: RED }} strokeWidth="1.8" fill="none" strokeDasharray="4 4" strokeLinecap="round" />
    <text x="70" y="40" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: RED }}>danger!</text>
    {/* pedestrian with phone */}
    <circle cx="118" cy="38" r="7" style={{ stroke: INK }} strokeWidth="2" fill="none" />
    <path d="M118 45 L118 64 M118 50 L108 58 M118 50 L127 56 M118 64 L110 80 M118 64 L126 80"
      style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
    {/* uwb pings */}
    <path d="M131 44 C 134 41, 134 37, 131 34 M136 47 C 141 42, 141 36, 136 31"
      style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {/* crosswalk */}
    <path d="M70 84 H84 M92 84 H106 M114 84 H128" style={{ stroke: MUTED }} strokeWidth="4" strokeLinecap="round" opacity="0.6" />
  </svg>
);

export const PokeballDoodle = () => (
  <svg width="96" height="96" viewBox="0 0 96 96" aria-hidden="true">
    <path d="M48 8 C 72 8, 88 24, 88 48 C 88 72, 72 88, 48 88 C 24 88, 8 72, 8 48 C 8 25, 25 8, 48 8 Z"
      style={{ stroke: INK }} strokeWidth="2.6" fill="none" />
    <path d="M9 46 C 32 43, 62 43, 87 46" style={{ stroke: RED }} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <path d="M9 52 C 32 55, 62 55, 87 52" style={{ stroke: RED }} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    <circle cx="48" cy="49" r="9" style={{ stroke: INK }} strokeWidth="2.4" fill="var(--nb-scrap)" />
    <circle cx="48" cy="49" r="3.4" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
    <path d="M70 16 L74 10 M78 24 L84 20" style={{ stroke: MUTED }} strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const EnvelopeDoodle = () => (
  <svg width="74" height="50" viewBox="0 0 74 50" aria-hidden="true">
    <path d="M6 8 C 25 6, 50 6, 68 8 C 70 20, 70 32, 68 43 C 48 45, 26 45, 6 43 C 4 31, 4 19, 6 8 Z"
      style={{ stroke: INK, fill: 'var(--nb-scrap)' }} strokeWidth="2.2" strokeLinejoin="round" />
    <path d="M7 9 L37 28 L67 9" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinejoin="round" />
    <path d="M50 18 C 54 14, 60 14, 62 18" style={{ stroke: RED }} strokeWidth="1.6" fill="none" strokeLinecap="round" />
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
  <svg width="128" height="84" viewBox="0 0 128 84" aria-hidden="true">
    {/* three tries, each box a little crooked */}
    <path d="M8 26 C 18 24, 30 24, 38 26 C 40 36, 40 46, 38 56 C 28 58, 17 58, 8 56 C 6 46, 6 35, 8 26 Z" style={{ stroke: INK }} strokeWidth="2.2" fill="none" strokeLinejoin="round" transform="rotate(-2 23 41)" />
    <path d="M48 26 C 58 24, 70 24, 78 26 C 80 36, 80 46, 78 56 C 68 58, 57 58, 48 56 C 46 46, 46 35, 48 26 Z" style={{ stroke: INK }} strokeWidth="2.2" fill="none" strokeLinejoin="round" transform="rotate(1.5 63 41)" />
    <path d="M88 26 C 98 24, 110 24, 118 26 C 120 36, 120 46, 118 56 C 108 58, 97 58, 88 56 C 86 46, 86 35, 88 26 Z" style={{ stroke: INK }} strokeWidth="2.2" fill="none" strokeLinejoin="round" transform="rotate(-1 103 41)" />
    {/* x, x, then finally */}
    <path d="M15 33 C 19 38, 25 44, 30 49 M30 34 C 25 39, 20 44, 16 49" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M55 33 C 59 38, 65 44, 70 49 M70 34 C 65 39, 60 44, 56 49" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M94 42 C 98 46, 100 48, 102 51 C 106 44, 110 36, 115 31" style={{ stroke: GREEN }} strokeWidth="2.6" fill="none" strokeLinecap="round" />
    {/* the feedback threading them together */}
    <path d="M14 64 C 36 74, 90 74, 112 62" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="4 4" />
    <path d="M106 60 L113 62 L108 68" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <text x="64" y="14" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>third time's the charm?</text>
  </svg>
);

export const BrowserDoodle = () => (
  <svg width="116" height="90" viewBox="0 0 116 90" aria-hidden="true">
    {/* a browser, drawn in one shaky pass */}
    <path d="M10 14 C 40 11, 78 11, 106 14 C 108 34, 108 56, 106 74 C 76 77, 40 77, 10 74 C 8 54, 8 34, 10 14 Z" style={{ stroke: INK }} strokeWidth="2.2" fill="none" strokeLinejoin="round" />
    <path d="M10 26 C 42 24, 76 24, 106 26" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
    <circle cx="18" cy="20" r="2.2" style={{ fill: RED }} />
    <circle cx="27" cy="20" r="2.2" style={{ stroke: INK, fill: 'none' }} strokeWidth="1.4" />
    {/* the jacket it keeps hovering over */}
    <path d="M22 38 C 32 36, 42 36, 50 38 C 51 46, 51 54, 50 62 C 41 64, 31 64, 22 62 C 21 54, 21 46, 22 38 Z" style={{ stroke: BLUE }} strokeWidth="2" fill="none" transform="rotate(-1.5 36 50)" />
    <path d="M58 50 L66 66 L69 59 L77 62 Z" style={{ stroke: INK }} strokeWidth="1.8" fill="none" strokeLinejoin="round" />
    {/* the agent takes the hint */}
    <path d="M90 42 C 87 38, 82 39, 82 44 C 82 48, 87 51, 90 54 C 93 51, 98 48, 98 44 C 98 39, 93 38, 90 42 Z" style={{ stroke: RED }} strokeWidth="2" fill="none" />
    <text x="90" y="70" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: MUTED }}>noted!</text>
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

/* social icons, scribbled: stroke follows currentColor so hovers work */
export const InstaDoodle = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path d="M8 3.5 C 13 3, 18 3, 19 3.5 C 22 4, 23 6, 22.5 9 C 23 13, 22.7 17, 22.5 18.5 C 22 21.5, 20 23, 17.5 22.5 C 13 23, 9 22.8, 7.5 22.5 C 4.8 22, 3.4 20.4, 3.5 17.5 C 3.2 13, 3.3 9, 3.5 8 C 3.8 5, 5.5 3.8, 8 3.5 Z"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M13 8.6 C 16 8.4, 17.6 10.4, 17.4 13 C 17.3 15.6, 15.4 17.4, 13 17.4 C 10.5 17.4, 8.7 15.6, 8.6 13.2 C 8.5 10.5, 10.3 8.8, 13 8.6 Z"
      stroke="currentColor" strokeWidth="2" fill="none" />
    <circle cx="19" cy="7.2" r="1.5" fill="currentColor" />
  </svg>
);

export const GithubDoodle = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path d="M7 6.5 C 5.5 3.5, 6.5 2.6, 9.2 4.4 C 11.6 3.6, 14.4 3.6, 16.8 4.4 C 19.5 2.6, 20.5 3.5, 19 6.5 C 20.3 8.3, 20.6 10.6, 19.8 12.8 C 18.8 15.5, 16.4 16.6, 13 16.6 C 9.6 16.6, 7.2 15.5, 6.2 12.8 C 5.4 10.6, 5.7 8.3, 7 6.5 Z"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
    <path d="M10 16.8 C 9.4 18.6, 9.4 20.4, 10 22.5 M16 16.8 C 16.6 18.6, 16.6 20.4, 16 22.5 M10 20.5 C 7.5 21.6, 5.8 20.9, 4.5 18.6"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    <circle cx="10.5" cy="9.8" r="1" fill="currentColor" />
    <circle cx="15.5" cy="9.8" r="1" fill="currentColor" />
  </svg>
);

export const LinkedinDoodle = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path d="M8 3.6 C 12.5 3.2, 17.5 3.3, 18.5 3.6 C 21.4 4, 22.8 5.8, 22.4 8.6 C 22.7 12.6, 22.6 16.6, 22.4 18 C 22 21, 20.2 22.8, 17.6 22.4 C 13.4 22.7, 9.2 22.6, 7.8 22.4 C 5, 22, 3.5 20.3, 3.6 17.6 C 3.3 13.4, 3.4 9.2, 3.6 8.2 C 3.9 5.3, 5.4 3.9, 8 3.6 Z"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M8.2 11.2 L8.3 18 M8.2 8 L8.25 8.4"
      stroke="currentColor" strokeWidth="2.4" fill="none" strokeLinecap="round" />
    <path d="M12.2 11.4 L12.3 18 M12.3 13.6 C 13 11.5, 16.4 10.6, 17.3 13 C 17.7 14.2, 17.6 16.4, 17.5 18"
      stroke="currentColor" strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </svg>
);

export const ScholarDoodle = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path d="M13 4.5 L23.5 9.6 L13 14.6 L2.5 9.6 Z"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
    <path d="M7 12 C 6.8 15, 6.9 16.8, 7.2 18 C 9 20.6, 17 20.6, 18.8 18 C 19.1 16.8, 19.2 15, 19 12"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M23.5 9.6 C 23.3 12.4, 23.3 14.4, 23.5 16.4"
      stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <circle cx="23.5" cy="18.2" r="1.4" fill="currentColor" />
  </svg>
);

export const SpotifyDoodle = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" aria-hidden="true">
    <path d="M13 3.6 C 19 3.3, 22.7 7, 22.4 13 C 22.2 18.8, 18.8 22.6, 13 22.4 C 7.2 22.2, 3.5 18.6, 3.6 12.8 C 3.7 7.2, 7.4 3.8, 13 3.6 Z"
      stroke="currentColor" strokeWidth="2" fill="none" />
    <path d="M8 10.2 C 12 9, 16 9.4, 19 11.2 M8.4 13.8 C 11.8 12.8, 15 13.2, 17.6 14.7 M8.8 17 C 11.6 16.2, 14 16.5, 16.2 17.7"
      stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

export const ArrowDoodle = () => (
  <svg width="120" height="46" viewBox="0 0 120 46" aria-hidden="true">
    <path d="M110 6 C 70 2, 30 10, 12 34" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M20 26 L11 36 L24 38" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

/* sentences funneling into one big idea, then marching on */
export const LcmDoodle = () => (
  <svg width="128" height="86" viewBox="0 0 128 86" aria-hidden="true">
    {/* three scribbled sentences */}
    <path d="M8 20 C 18 18, 32 18, 42 20 M8 27 C 16 25, 26 25, 33 27" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M8 42 C 18 40, 32 40, 44 42 M8 49 C 15 47, 23 47, 30 49" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M8 64 C 18 62, 30 62, 40 64 M8 71 C 16 69, 26 69, 36 71" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {/* gathered into one thought */}
    <path d="M48 22 C 58 30, 62 38, 64 44 M50 46 C 56 46, 60 45, 63 45 M48 68 C 58 60, 62 52, 64 47" style={{ stroke: BLUE }} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeDasharray="3 4" />
    {/* one solid idea */}
    <path d="M70 45 C 70 38, 77 33, 84 33 C 92 33, 98 39, 98 46 C 98 53, 91 58, 84 58 C 77 58, 70 53, 70 45 Z" style={{ stroke: RED, fill: RED }} strokeWidth="2" fillOpacity="0.15" />
    {/* carried forward */}
    <path d="M102 45 C 108 45, 113 45, 118 45 M113 40 L119 45 L113 50" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <text x="66" y="13" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>ideas, not tokens</text>
  </svg>
);

/* an agent lapping its loop, jotting down the lesson this time */
export const MemoryDoodle = () => (
  <svg width="130" height="94" viewBox="0 0 130 94" aria-hidden="true">
    {/* the lap */}
    <path d="M22 44 C 20 26, 38 14, 60 14 C 84 14, 102 26, 100 44 C 98 62, 82 74, 60 74 C 38 74, 24 62, 22 44 Z" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeDasharray="5 6" transform="rotate(-2 61 44)" />
    <path d="M95 24 L103 28 L95 34" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    {/* the notebook in the middle */}
    <path d="M42 30 C 54 28, 68 28, 80 30 C 81 39, 81 49, 80 58 C 68 60, 54 60, 42 58 C 41 49, 41 39, 42 30 Z" style={{ stroke: INK, fill: 'var(--nb-scrap)' }} strokeWidth="2.2" strokeLinejoin="round" transform="rotate(1.5 61 44)" />
    <path d="M49 38 C 56 37, 66 37, 73 38 M49 45 C 55 44, 63 44, 70 45" style={{ stroke: INK }} strokeWidth="1.6" fill="none" strokeLinecap="round" opacity="0.55" />
    <path d="M49 52 C 55 51, 62 51, 68 52" style={{ stroke: RED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <text x="64" y="92" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: MUTED }}>every lap writes a line</text>
  </svg>
);

/* the degree, and the breaks that make it survivable */
export const PaddlePeakDoodle = () => (
  <svg width="140" height="92" viewBox="0 0 140 92" aria-hidden="true">
    {/* the mountain, one wavering stroke, flag on top */}
    <path d="M58 80 C 70 58, 82 40, 94 26 C 104 40, 116 60, 128 80" style={{ stroke: INK }} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M86 38 C 90 42, 96 42, 100 37" style={{ stroke: INK }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <path d="M94 26 C 94 21, 94 17, 94 13 M94 13 C 100 14, 104 16, 106 18 C 102 20, 98 21, 94 22" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    {/* paddle leaning at the base, pickleball beside it */}
    <path d="M22 36 C 15 42, 13 52, 19 59 C 25 66, 36 65, 42 58 C 47 51, 45 41, 38 35 C 33 31, 27 31, 22 36 Z" style={{ stroke: RED }} strokeWidth="2.2" fill="none" />
    <path d="M38 62 C 42 68, 45 74, 48 80" style={{ stroke: INK }} strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M54 70 C 58 66, 64 67, 66 72 C 68 77, 64 81, 59 80 C 55 79, 52 75, 54 70 Z" style={{ stroke: BLUE }} strokeWidth="2" fill="none" />
    <circle cx="58" cy="73" r="1.1" style={{ fill: BLUE }} />
    <circle cx="62" cy="75" r="1.1" style={{ fill: BLUE }} />
    {/* ground */}
    <path d="M12 80 C 50 78, 94 78, 132 80" style={{ stroke: MUTED }} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeDasharray="1 6" />
    <text x="16" y="18" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>breathe</text>
  </svg>
);

/* an open book under the cover's hanging lantern */
export const BookDoodle = () => (
  <svg width="160" height="96" viewBox="0 0 160 96" aria-hidden="true">
    {/* lantern on its cord, borrowed from the cover art */}
    <line x1="128" y1="2" x2="128" y2="18" style={{ stroke: RED }} strokeWidth="1.8" />
    <path d="M121 18 L135 18 L133 34 L123 34 Z" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinejoin="round" />
    <path d="M124 21 C 127 24, 129 28, 127 31" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinecap="round" />
    <path d="M110 40 C 118 44, 138 44, 146 40" style={{ stroke: MUTED }} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeDasharray="1 5" />
    {/* open book */}
    <path d="M14 46 C 30 38, 48 38, 58 46 C 68 38, 86 38, 102 46 L 102 82 C 86 74, 68 74, 58 82 C 48 74, 30 74, 14 82 Z"
      style={{ stroke: INK }} strokeWidth="2.2" fill="none" strokeLinejoin="round" />
    <line x1="58" y1="46" x2="58" y2="82" style={{ stroke: INK }} strokeWidth="2" strokeLinecap="round" />
    {/* lines of story */}
    <path d="M22 50 C 30 48, 40 48, 50 50 M22 56 C 30 54, 40 54, 50 56 M22 62 C 30 60, 38 60, 46 62 M22 68 C 28 66, 36 66, 44 68"
      style={{ stroke: MUTED }} strokeWidth="1.7" fill="none" strokeLinecap="round" />
    <path d="M66 50 C 74 48, 84 48, 94 50 M66 56 C 74 54, 84 54, 94 56 M66 62 C 74 60, 84 60, 92 62"
      style={{ stroke: MUTED }} strokeWidth="1.7" fill="none" strokeLinecap="round" />
    {/* bookmark ribbon */}
    <path d="M86 44 C 87 56, 86 70, 88 86 L 92 80 L 96 85 C 95 70, 94 56, 94 45" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeLinejoin="round" />
    <text x="106" y="70" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: MUTED }}>ch. 1–6</text>
  </svg>
);
