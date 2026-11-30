import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  TicTacToeSketch, RpsSketch, TossSketch, QuickMathSketch, CorrSketch, PokerSketch, MarginGame,
} from './MarginGames';

/*
 * Stray pen scratches in the page margins: part idle scribbles, part the
 * things a researcher actually doodles (loss curves, scatter plots, tiny
 * networks, equations). A fresh random handful is dealt on every reload
 * and every page turn; each route keeps one signature mark. All fixed
 * behind the content, theme-aware, invisible to pointers and readers.
 */
const INK = 'var(--nb-muted)';
const RING = 'var(--nb-ring)';
const BLUE = 'var(--nb-blue)';
const RED = 'var(--nb-red)';

/* --- idle scribbles ------------------------------------------------- */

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

/* --- the data-centric ones ------------------------------------------ */

const LossCurve = () => (
  <svg width="78" height="60" viewBox="0 0 78 60">
    <path d="M8 6 L7 52 L72 53" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M12 12 C 22 34, 30 40, 40 44 C 52 48, 62 48, 70 47"
      stroke={BLUE} strokeWidth="1.8" fill="none" strokeLinecap="round" />
    <text x="46" y="38" fontFamily="Caveat, cursive" fontSize="13" fill={INK}>loss ↓</text>
  </svg>
);

const ScatterTrend = () => (
  <svg width="74" height="60" viewBox="0 0 74 60">
    <path d="M8 6 L7 52 L68 53" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    {[[16, 44], [23, 38], [30, 41], [36, 30], [44, 26], [51, 29], [58, 18], [63, 14]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="2" fill={INK} />
    ))}
    <path d="M12 48 C 30 40, 48 28, 66 12" stroke={RED} strokeWidth="1.5" fill="none" strokeDasharray="4 4" />
  </svg>
);

const BarSketch = () => (
  <svg width="64" height="58" viewBox="0 0 64 58">
    <path d="M6 52 L60 53" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    <path d="M11 52 L12 36 L20 35 L21 52 M26 52 L26 22 L34 23 L35 52 M40 53 L40 42 L48 41 L48 52 M52 52 L53 14 L60 15 L60 53"
      stroke={INK} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
    <path d="M52 52 L53 14 L60 15 L60 53" stroke={BLUE} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
  </svg>
);

const TinyNet = () => (
  <svg width="66" height="56" viewBox="0 0 66 56">
    {[[10, 12], [10, 28], [10, 44]].map(([x, y], i) => (
      <circle key={`a${i}`} cx={x} cy={y} r="4.5" stroke={INK} strokeWidth="1.5" fill="none" />
    ))}
    {[[36, 20], [36, 38]].map(([x, y], i) => (
      <circle key={`b${i}`} cx={x} cy={y} r="4.5" stroke={INK} strokeWidth="1.5" fill="none" />
    ))}
    <circle cx="58" cy="29" r="4.5" stroke={RED} strokeWidth="1.5" fill="none" />
    <path d="M15 12 L31 19 M15 12 L31 36 M15 28 L31 21 M15 28 L31 37 M15 44 L31 22 M15 44 L31 39 M41 21 L53 27 M41 37 L53 31"
      stroke={INK} strokeWidth="1" fill="none" opacity="0.7" />
  </svg>
);

const AttnMatrix = () => (
  <svg width="54" height="54" viewBox="0 0 54 54">
    <path d="M8 8 L47 7 L48 47 L7 46 Z M21 7 L21 46 M34 8 L34 47 M8 21 L47 20 M7 33 L48 34"
      stroke={INK} strokeWidth="1.4" fill="none" strokeLinejoin="round" />
    <path d="M10 18 L19 10 M13 19 L19 14" stroke={BLUE} strokeWidth="1.2" fill="none" />
    <path d="M23 31 L32 23 M26 32 L32 27 M23 27 L28 22" stroke={BLUE} strokeWidth="1.2" fill="none" />
    <path d="M36 44 L46 36 M39 45 L46 40" stroke={BLUE} strokeWidth="1.2" fill="none" />
  </svg>
);

const BoxPlot = () => (
  <svg width="70" height="34" viewBox="0 0 70 34">
    <path d="M6 17 L20 16 M20 10 L20 23 M50 17 L64 18 M64 11 L64 24"
      stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <path d="M20 8 L50 7 L51 26 L21 27 Z M36 8 L35 26" stroke={INK} strokeWidth="1.6" fill="none" strokeLinejoin="round" />
  </svg>
);

const EqEpsilon = () => (
  <svg width="70" height="30" viewBox="0 0 70 30">
    <text x="4" y="22" fontFamily="Caveat, cursive" fontSize="20" fill={INK}>ε = 0.05?</text>
  </svg>
);

const EqArgmax = () => (
  <svg width="90" height="30" viewBox="0 0 90 30">
    <text x="4" y="22" fontFamily="Caveat, cursive" fontSize="19" fill={INK}>argmax p(a|s)</text>
  </svg>
);

const EqSum = () => (
  <svg width="74" height="36" viewBox="0 0 74 36">
    <text x="4" y="27" fontFamily="Caveat, cursive" fontSize="23" fill={INK}>Σ r·γᵗ</text>
  </svg>
);

/* -------------------------------------------------------------------- */

const POOL = [
  Spiral, Asterisk, Star, Scribble, CrossHatch, Question, CurlArrow,
  LossCurve, ScatterTrend, BarSketch, TinyNet, AttnMatrix, BoxPlot,
  EqEpsilon, EqArgmax, EqSum, CoffeeRing,
];

/* each page keeps one signature mark; the rest is dealt at random */
const FLAVOR = {
  '/': LossCurve,
  '/research': Question,
  '/portfolio': CurlArrow,
  '/scratchpad': Spiral,
  '/travels': Plane,
  '/contact': Plane,
};

/* the games hiding among the scribbles — click one and it unfolds */
const GAMES = [
  { id: 'ttt', D: TicTacToeSketch, label: 'play tic-tac-toe in the margin' },
  { id: 'rps', D: RpsSketch, label: 'play rock paper scissors against the pencil' },
  { id: 'toss', D: TossSketch, label: 'crumple the page and toss it at the bin' },
  { id: 'math', D: QuickMathSketch, label: 'play the margin arithmetic speedrun' },
  { id: 'corr', D: CorrSketch, label: 'play guess the correlation' },
  { id: 'poker', D: PokerSketch, label: "play one hand of hold'em against the pencil" },
];

/* like any other margin scribble, a game only sometimes got doodled here */
const dealGames = () =>
  GAMES.filter(() => Math.random() < 0.38).map((g, i) => ({
    ...g,
    key: `${g.id}-${Math.random().toString(36).slice(2, 7)}`,
    style: {
      top: `${(10 + Math.random() * 74).toFixed(1)}%`,
      [i % 2 === 0 ? 'left' : 'right']: `${(0.8 + Math.random() * 3.4).toFixed(1)}%`,
      transform: `rotate(${(Math.random() * 30 - 15).toFixed(0)}deg)`,
      '--mg-op': (0.2 + Math.random() * 0.08).toFixed(2),
    },
  }));

const dealDoodles = (pathname) => {
  const count = 6 + Math.floor(Math.random() * 4);   // 6–9
  const picks = [];
  const flavor = FLAVOR[pathname];
  if (flavor) picks.push(flavor);

  const shuffled = [...POOL].sort(() => Math.random() - 0.5);
  for (const D of shuffled) {
    if (picks.length >= count) break;
    if (!picks.includes(D)) picks.push(D);
  }

  /* chaotic placement: random spots in the edge bands, rejection-sampled
     just enough that doodles don't pile directly on top of each other */
  const placed = [];
  return picks.map((D, i) => {
    let left = Math.random() < 0.5;
    let top = 3 + Math.random() * 90;
    let edge = 0.5 + Math.random() * 4;
    for (let tries = 0; tries < 24; tries++) {
      const candLeft = Math.random() < 0.5;
      const candTop = 3 + Math.random() * 90;
      const candEdge = Math.random() < 0.8
        ? 0.5 + Math.random() * 4        // hugging the edge
        : 4 + Math.random() * 5;         // occasionally drifting inward
      left = candLeft;
      top = candTop;
      edge = candEdge;
      if (!placed.some((p) => p.left === candLeft && Math.abs(p.top - candTop) < 8)) break;
    }
    placed.push({ left, top });
    return {
      D,
      key: `${i}-${Math.random().toString(36).slice(2, 7)}`,
      style: {
        position: 'absolute',
        display: 'block',
        top: `${top.toFixed(1)}%`,
        [left ? 'left' : 'right']: `${edge.toFixed(1)}%`,
        transform: `rotate(${(Math.random() * 60 - 30).toFixed(0)}deg) scale(${(0.55 + Math.random() * 0.7).toFixed(2)})`,
        opacity: (0.11 + Math.random() * 0.1).toFixed(2),
      },
    };
  });
};

const ScatterDoodles = () => {
  const { pathname } = useLocation();
  const spots = useMemo(() => dealDoodles(pathname), [pathname]);
  const games = useMemo(() => dealGames(), [pathname]); // eslint-disable-line react-hooks/exhaustive-deps
  const [game, setGame] = useState(null);

  return (
    <>
      <div className="nb-scatter" aria-hidden="true">
        {spots.map((s) => (
          <span key={s.key} style={s.style}>
            <s.D />
          </span>
        ))}
      </div>
      <div className="nb-scatter nb-scatter--games">
        {games.map((g) => (
          <button
            key={g.key}
            type="button"
            className="nb-scatter__game"
            style={g.style}
            onClick={() => setGame(g.id)}
            aria-label={g.label}
            title="psst — this one plays"
          >
            <g.D />
          </button>
        ))}
      </div>
      <MarginGame game={game} onClose={() => setGame(null)} />
    </>
  );
};

export default ScatterDoodles;
