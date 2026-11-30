import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './margingames.css';

/*
 * Some of the margin scribbles are games someone clearly started during a
 * boring lecture. Click one and it unfolds into a scrap you can actually
 * play on — you against the notebook's resident pencil, which is not a
 * gracious opponent and never will be.
 */
const MUTED = 'var(--nb-muted)';
const INK = 'var(--nb-ink)';
const RED = 'var(--nb-red)';
const BLUE = 'var(--nb-blue)';

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

/* ———————————————————————— the margin sketches ———————————————————————— */

export const TicTacToeSketch = () => (
  <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
    <path d="M19 4 C 18 18, 18 34, 17 48 M35 5 C 35 19, 34 33, 34 47 M4 19 C 19 18, 34 18, 48 17 M5 35 C 19 35, 33 34, 47 34" stroke={MUTED} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="10" cy="10" r="5" stroke={MUTED} strokeWidth="1.5" fill="none" />
    <path d="M22 22 L30 30 M30 22 L22 30" stroke={MUTED} strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="42" cy="26" r="5" stroke={MUTED} strokeWidth="1.5" fill="none" />
  </svg>
);

export const RpsSketch = () => (
  <svg width="74" height="40" viewBox="0 0 74 40" aria-hidden="true">
    <path d="M6 26 C 5 19, 11 14, 18 15 C 24 16, 27 21, 25 27 C 23 32, 15 33, 10 31 C 7 30, 6 28, 6 26 Z" stroke={MUTED} strokeWidth="1.5" fill="none" />
    <path d="M33 12 C 38 11, 43 11, 47 12 C 48 19, 48 26, 47 32 C 42 33, 37 33, 33 32 C 32 25, 32 18, 33 12 Z M36 18 H44 M36 23 H43" stroke={MUTED} strokeWidth="1.4" fill="none" strokeLinejoin="round" />
    <path d="M56 12 C 62 19, 67 26, 71 32 M71 13 C 67 19, 62 26, 57 32" stroke={MUTED} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="56" cy="34" r="3" stroke={MUTED} strokeWidth="1.3" fill="none" />
    <circle cx="71" cy="34" r="3" stroke={MUTED} strokeWidth="1.3" fill="none" />
  </svg>
);

export const TossSketch = () => (
  <svg width="70" height="48" viewBox="0 0 70 48" aria-hidden="true">
    <path d="M12 16 C 10 10, 16 6, 21 8 C 25 5, 30 8, 29 13 C 33 15, 31 21, 26 22 C 23 26, 16 24, 15 20 C 11 20, 10 18, 12 16 Z" stroke={MUTED} strokeWidth="1.4" fill="none" strokeLinejoin="round" />
    <path d="M16 12 L24 18 M25 10 L18 19" stroke={MUTED} strokeWidth="1" fill="none" opacity="0.7" />
    <path d="M32 12 C 42 6, 52 10, 56 22" stroke={MUTED} strokeWidth="1.3" fill="none" strokeDasharray="3 4" strokeLinecap="round" />
    <path d="M50 28 L66 28 M52 28 L54 45 L62 45 L64 28 M55 32 L56 42 M60 32 L59 42" stroke={MUTED} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const QuickMathSketch = () => (
  <svg width="66" height="44" viewBox="0 0 66 44" aria-hidden="true">
    <text x="4" y="20" fontFamily="Caveat, cursive" fontSize="17" fill={MUTED}>47 × 8 = ?</text>
    <path d="M6 28 C 20 26, 40 26, 60 28" stroke={MUTED} strokeWidth="1.3" fill="none" strokeLinecap="round" />
    {/* a stopwatch, mid-panic */}
    <circle cx="50" cy="37" r="5.5" stroke={MUTED} strokeWidth="1.3" fill="none" />
    <path d="M50 37 L50 33.5 M50 37 L53 38 M49 30.5 L51 30.5" stroke={MUTED} strokeWidth="1.2" fill="none" strokeLinecap="round" />
  </svg>
);

export const CorrSketch = () => (
  <svg width="56" height="46" viewBox="0 0 56 46" aria-hidden="true">
    <path d="M8 5 L7 40 L50 41" stroke={MUTED} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    {[[14, 33], [19, 28], [24, 31], [29, 21], [35, 17], [40, 20], [45, 11]].map(([x, y], i) => (
      <circle key={i} cx={x} cy={y} r="1.6" fill={MUTED} />
    ))}
    <text x="40" y="38" fontFamily="Caveat, cursive" fontSize="14" fill={MUTED}>r?</text>
  </svg>
);

/* ———————————————————— tic-tac-toe, vs. the pencil ———————————————————— */

const LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

const winnerOf = (b) => {
  for (const line of LINES) {
    const [a, c, d] = line;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { mark: b[a], line };
  }
  return null;
};

const pencilMove = (b) => {
  const empty = b.map((v, i) => (v ? null : i)).filter((v) => v !== null);
  for (const i of empty) { const t = [...b]; t[i] = 'o'; if (winnerOf(t)) return i; }
  for (const i of empty) { const t = [...b]; t[i] = 'x'; if (winnerOf(t)) return i; }
  if (!b[4]) return 4;
  const corners = [0, 2, 6, 8].filter((i) => !b[i]);
  if (corners.length) return corners[Math.floor(Math.random() * corners.length)];
  return empty[Math.floor(Math.random() * empty.length)];
};

const CELL = [44, 120, 196];
const cellCenter = (i) => [CELL[i % 3], CELL[Math.floor(i / 3)]];

const xPath = (cx, cy) =>
  `M${cx - 17} ${cy - 17} C ${cx - 7} ${cy - 6}, ${cx + 6} ${cy + 7}, ${cx + 16} ${cy + 17} ` +
  `M${cx + 17} ${cy - 16} C ${cx + 7} ${cy - 6}, ${cx - 6} ${cy + 7}, ${cx - 16} ${cy + 17}`;

const oPath = (cx, cy) =>
  `M${cx - 19} ${cy} C ${cx - 18} ${cy - 13}, ${cx - 9} ${cy - 20}, ${cx + 2} ${cy - 19} ` +
  `C ${cx + 13} ${cy - 18}, ${cx + 19} ${cy - 9}, ${cx + 18} ${cy + 2} ` +
  `C ${cx + 17} ${cy + 12}, ${cx + 9} ${cy + 19}, ${cx - 2} ${cy + 18} ` +
  `C ${cx - 12} ${cy + 17}, ${cx - 19} ${cy + 10}, ${cx - 19} ${cy} Z`;

const TTT_LOSE = [
  'you lost. to a PENCIL.',
  'the pencil wins. it practices.',
  'swept by stationery. write that down.',
];
const TTT_WIN = [
  'you won?! the pencil demands an inquiry.',
  'a win. savor it — the pencil holds grudges.',
];
const TTT_DRAW = [
  'a draw. the bare minimum.',
  'a tie. gripping stuff.',
];

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [thinking, setThinking] = useState(false);
  const timer = useRef(null);
  const endMsg = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const win = winnerOf(board);
  const full = board.every(Boolean);
  const over = !!win || full;

  if (over && !endMsg.current) {
    endMsg.current = win
      ? (win.mark === 'x' ? pick(TTT_WIN) : pick(TTT_LOSE))
      : pick(TTT_DRAW);
  }

  const play = (i) => {
    if (board[i] || thinking || over) return;
    const next = [...board];
    next[i] = 'x';
    setBoard(next);
    if (winnerOf(next) || next.every(Boolean)) return;
    setThinking(true);
    timer.current = setTimeout(() => {
      setBoard((b) => {
        const t = [...b];
        t[pencilMove(t)] = 'o';
        return t;
      });
      setThinking(false);
    }, 420);
  };

  const reset = () => {
    clearTimeout(timer.current);
    endMsg.current = null;
    setBoard(Array(9).fill(null));
    setThinking(false);
  };

  const status = over
    ? endMsg.current
    : thinking ? 'the pencil is thinking…' : 'your go — you’re the red ✗';

  let strike = null;
  if (win) {
    const [sx, sy] = cellCenter(win.line[0]);
    const [ex, ey] = cellCenter(win.line[2]);
    strike = `M${sx} ${sy} C ${(sx + ex) / 2 + 6} ${(sy + ey) / 2 - 6}, ${(sx + ex) / 2 - 4} ${(sy + ey) / 2 + 5}, ${ex} ${ey}`;
  }

  return (
    <div className="nb-ttt">
      <svg viewBox="0 0 240 240" className="nb-ttt__board">
        <path
          d="M84 10 C 83 84, 83 160, 82 230 M158 12 C 158 86, 157 158, 157 228 M10 84 C 84 83, 160 83, 230 82 M12 158 C 86 158, 158 157, 228 157"
          stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.8"
        />
        {board.map((mark, i) => {
          const [cx, cy] = cellCenter(i);
          return (
            <g key={i}>
              {mark === 'x' && <path d={xPath(cx, cy)} stroke={RED} strokeWidth="3" fill="none" strokeLinecap="round" />}
              {mark === 'o' && <path d={oPath(cx, cy)} stroke={BLUE} strokeWidth="2.6" fill="none" />}
              {!mark && !over && (
                <rect
                  x={cx - 34} y={cy - 34} width="68" height="68" fill="transparent"
                  style={{ cursor: thinking ? 'wait' : 'pointer' }}
                  onClick={() => play(i)}
                />
              )}
            </g>
          );
        })}
        {strike && <path d={strike} stroke={RED} strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.8" />}
      </svg>
      <p className="nb-ttt__status script" aria-live="polite">{status}</p>
      {over && (
        <button type="button" className="nb-margingame__again script" onClick={reset}>
          → rematch
        </button>
      )}
    </div>
  );
};

/* ———————————————————— rock, paper, scissors, pencil ———————————————————— */

const THROWS = ['rock', 'paper', 'scissors'];
const BEATS = { rock: 'scissors', paper: 'rock', scissors: 'paper' };

const ThrowIcon = ({ kind, color }) => (
  <svg viewBox="0 0 48 48" width="44" height="44" aria-hidden="true">
    {kind === 'rock' && (
      <path d="M10 30 C 8 21, 16 14, 25 15 C 33 16, 39 22, 36 30 C 33 37, 22 39, 15 36 C 11 34, 10 32, 10 30 Z" stroke={color} strokeWidth="2.2" fill="none" />
    )}
    {kind === 'paper' && (
      <path d="M14 8 C 21 7, 28 7, 34 8 C 35 18, 35 29, 34 40 C 27 41, 20 41, 14 40 C 13 29, 13 18, 14 8 Z M19 17 H30 M19 24 H29 M19 31 H27" stroke={color} strokeWidth="2" fill="none" strokeLinejoin="round" />
    )}
    {kind === 'scissors' && (
      <>
        <path d="M14 8 C 22 18, 30 28, 37 38 M36 9 C 29 19, 21 29, 14 38" stroke={color} strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <circle cx="12" cy="41" r="4" stroke={color} strokeWidth="1.8" fill="none" />
        <circle cx="39" cy="41" r="4" stroke={color} strokeWidth="1.8" fill="none" />
      </>
    )}
  </svg>
);

const Rps = () => {
  const [round, setRound] = useState(null);
  const [score, setScore] = useState({ you: 0, pencil: 0 });

  const throwIt = (you) => {
    const pencil = THROWS[Math.floor(Math.random() * 3)];
    const result = you === pencil ? 'tie' : BEATS[you] === pencil ? 'you' : 'pencil';
    const verdict = result === 'tie'
      ? pick([`both threw ${you}. awkward.`, `${you} on ${you}. inspired. by each other.`])
      : result === 'you'
        ? pick([`${you} beats ${pencil}. even a broken clock…`, `${you} takes it. the pencil blames the lighting.`])
        : pick([`${pencil} crushes ${you}. you're PREDICTABLE.`, `${pencil} over ${you}. it read you like a margin note.`]);
    setRound({ you, pencil, result, verdict });
    if (result !== 'tie') setScore((s) => ({ ...s, [result]: s[result] + 1 }));
  };

  return (
    <div className="nb-rps">
      <div className="nb-rps__hands">
        {THROWS.map((t) => (
          <button
            key={t} type="button" className="nb-rps__pick"
            onClick={() => throwIt(t)} aria-label={`throw ${t}`}
          >
            <ThrowIcon kind={t} color={round && round.you === t ? 'var(--nb-red)' : 'var(--nb-ink)'} />
            <span className="script">{t}</span>
          </button>
        ))}
      </div>
      <p className="nb-rps__verdict script" aria-live="polite">
        {round ? round.verdict : 'pick your weapon'}
      </p>
      <p className="nb-rps__score script">
        you {score.you} · {score.pencil} pencil
      </p>
    </div>
  );
};

/* ———————————————— quick maths: the zetamac of the margins ———————————————— */

const MATH_SECONDS = 20;

const makeProblem = () => {
  const kind = Math.floor(Math.random() * 4);
  let a; let b;
  if (kind === 0) {
    a = 2 + Math.floor(Math.random() * 98); b = 2 + Math.floor(Math.random() * 98);
    return { q: `${a} + ${b}`, ans: a + b };
  }
  if (kind === 1) {
    a = 2 + Math.floor(Math.random() * 98); b = 2 + Math.floor(Math.random() * 98);
    if (b > a) [a, b] = [b, a];
    return { q: `${a} − ${b}`, ans: a - b };
  }
  if (kind === 2) {
    a = 2 + Math.floor(Math.random() * 11); b = 2 + Math.floor(Math.random() * 98);
    return { q: `${a} × ${b}`, ans: a * b };
  }
  b = 2 + Math.floor(Math.random() * 11); const c = 2 + Math.floor(Math.random() * 98);
  return { q: `${b * c} ÷ ${b}`, ans: c };
};

const mathSnark = (score) => {
  if (score < 3) return pick(['a sundial is faster.', 'the pencil did these in INK. you had a keyboard.']);
  if (score < 8) return pick(['mid. aggressively mid.', 'I’ve seen quicker long division from a glacier.']);
  if (score < 14) return pick(['almost impressive. almost.', 'fine. partial credit for the species.']);
  return pick(['ok, quant. the pencil concedes — today.', 'unsettling. do you even blink?']);
};

const QuickMath = () => {
  const [phase, setPhase] = useState('idle');
  const [left, setLeft] = useState(MATH_SECONDS);
  const [score, setScore] = useState(0);
  const [prob, setProb] = useState(makeProblem);
  const [val, setVal] = useState('');
  const endMsg = useRef('');

  useEffect(() => {
    if (phase !== 'run') return undefined;
    const t = setInterval(() => {
      setLeft((s) => {
        if (s <= 1) { clearInterval(t); setPhase('done'); return 0; }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [phase]);

  if (phase === 'done' && !endMsg.current) endMsg.current = mathSnark(score);

  const start = () => {
    endMsg.current = '';
    setScore(0);
    setLeft(MATH_SECONDS);
    setProb(makeProblem());
    setVal('');
    setPhase('run');
  };

  const onType = (e) => {
    const v = e.target.value;
    setVal(v);
    if (v.trim() !== '' && Number(v) === prob.ans) {
      setScore((s) => s + 1);
      setProb(makeProblem());
      setVal('');
    }
  };

  return (
    <div className="nb-qmath">
      {phase === 'idle' && (
        <>
          <p className="nb-qmath__pitch script">
            {MATH_SECONDS} seconds of arithmetic. answers submit themselves.
            the pencil will be judging your pace. openly.
          </p>
          <button type="button" className="nb-margingame__again script" onClick={start}>→ start the clock</button>
        </>
      )}
      {phase === 'run' && (
        <>
          <div className="nb-qmath__meta script">
            <span>{left}s</span>
            <span>solved: {score}</span>
          </div>
          <p className="nb-qmath__q">{prob.q} =</p>
          {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
          <input
            className="nb-qmath__in"
            value={val}
            onChange={onType}
            inputMode="numeric"
            autoFocus
            aria-label="your answer"
          />
          <p className="nb-qmath__nag script">
            {score === 0 && left < MATH_SECONDS - 6 ? 'any century now.' : ' '}
          </p>
        </>
      )}
      {phase === 'done' && (
        <>
          <p className="nb-qmath__final script">{score} in {MATH_SECONDS} seconds.</p>
          <p className="nb-qmath__verdict script">{endMsg.current}</p>
          <button type="button" className="nb-margingame__again script" onClick={start}>→ run it back</button>
        </>
      )}
    </div>
  );
};

/* ———————————————— guess the correlation, by squint ———————————————— */

const gauss = () => {
  let u = 0; let v = 0;
  while (u === 0) u = Math.random();
  while (v === 0) v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
};

const makeScatter = () => {
  const target = Math.random() * 1.9 - 0.95;
  const xs = []; const ys = [];
  for (let i = 0; i < 42; i++) {
    const x = gauss();
    xs.push(x);
    ys.push(target * x + Math.sqrt(1 - target * target) * gauss());
  }
  const mean = (a) => a.reduce((s, v) => s + v, 0) / a.length;
  const mx = mean(xs); const my = mean(ys);
  let sxy = 0; let sxx = 0; let syy = 0;
  for (let i = 0; i < xs.length; i++) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
    syy += (ys[i] - my) ** 2;
  }
  const r = sxy / Math.sqrt(sxx * syy);
  const px = (v) => 20 + ((Math.max(-2.7, Math.min(2.7, v)) + 2.7) / 5.4) * 180;
  const py = (v) => 160 - ((Math.max(-2.7, Math.min(2.7, v)) + 2.7) / 5.4) * 140;
  return { pts: xs.map((x, i) => [px(x), py(ys[i])]), r };
};

const corrSnark = (err, guess, r) => {
  if (Math.sign(guess) !== Math.sign(r) && Math.abs(r) > 0.15) {
    return pick(['that is not even the right SIGN.', 'wrong direction entirely. inspiring, really.']);
  }
  if (err < 0.05) return pick(['suspiciously good. did you compute it?', 'fine. that was genuinely sharp. ugh.']);
  if (err < 0.15) return pick(['acceptable eyeballing.', 'close enough for a margin.']);
  if (err < 0.3) return pick(['squint HARDER.', 'your eyes owe the data an apology.']);
  return pick(['do you know what correlation IS?', 'the scatter is embarrassed for you.']);
};

const CorrGuess = () => {
  const [data, setData] = useState(makeScatter);
  const [guess, setGuess] = useState(0);
  const [result, setResult] = useState(null);
  const [rounds, setRounds] = useState(0);
  const [hits, setHits] = useState(0);

  const lock = () => {
    if (result) return;
    const err = Math.abs(guess - data.r);
    setResult({ err, verdict: corrSnark(err, guess, data.r) });
    setRounds((n) => n + 1);
    if (err < 0.15) setHits((n) => n + 1);
  };

  const next = () => {
    setData(makeScatter());
    setGuess(0);
    setResult(null);
  };

  return (
    <div className="nb-corr">
      <svg viewBox="0 0 220 180" className="nb-corr__plot">
        <path d="M18 8 L17 162 L206 163" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
        {data.pts.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="2.6" fill={BLUE} opacity="0.8" />
        ))}
      </svg>
      <div className="nb-corr__dial">
        <input
          type="range" min="-1" max="1" step="0.01"
          value={guess}
          onChange={(e) => setGuess(Number(e.target.value))}
          disabled={!!result}
          aria-label="your guess for the correlation"
        />
        <span className="script nb-corr__val">r ≈ {guess.toFixed(2)}</span>
      </div>
      {!result ? (
        <button type="button" className="nb-margingame__again script" onClick={lock}>→ lock it in</button>
      ) : (
        <>
          <p className="nb-corr__truth script">
            it was r = {data.r.toFixed(2)} — you missed by {result.err.toFixed(2)}
          </p>
          <p className="nb-corr__verdict script">{result.verdict}</p>
          <button type="button" className="nb-margingame__again script" onClick={next}>→ next scatter</button>
        </>
      )}
      <p className="nb-corr__score script">decent guesses: {hits}/{rounds}</p>
    </div>
  );
};

/* ———————————————— the rage toss: the page is ruined, the bin waits ———————————————— */

const GRUMBLE = [
  'that was a PERFECTLY good page.',
  'you ruined the notebook AND you missed.',
  'the bin is RIGHT. THERE.',
  'my margins. my beautiful margins.',
  'I am NOT redrawing all those doodles.',
  'somewhere, a librarian just flinched.',
  'air-balled. by a whole desk.',
];

const TOSS_IN = [
  '…in. are you HAPPY? that page is gone forever.',
  'swish. a tidy end to your vandalism.',
  'in. the bin forgives you. I do not.',
];

const BALL = 60;

const Toss = ({ onClose }) => {
  const [pos, setPos] = useState(() => ({
    x: window.innerWidth / 2 - BALL / 2,
    y: window.innerHeight * 0.42,
  }));
  const [rot, setRot] = useState(0);
  const [msg, setMsg] = useState('oh, WONDERFUL. you crumpled the ENTIRE page.');
  const [scored, setScored] = useState(false);
  const [sunk, setSunk] = useState(false);
  const [clang, setClang] = useState(false);
  const [throws, setThrows] = useState(0);

  const drag = useRef(null);
  const anim = useRef(null);
  const timers = useRef([]);
  const canX = useRef(0.6 + Math.random() * 0.26);

  useEffect(() => {
    document.body.classList.add('nb-crumpled');
    document.body.classList.remove('nb-uncrumpling');
    return () => {
      document.body.classList.remove('nb-crumpled');
      document.body.classList.add('nb-uncrumpling');
      setTimeout(() => document.body.classList.remove('nb-uncrumpling'), 700);
    };
  }, []);

  useEffect(() => () => {
    cancelAnimationFrame(anim.current);
    timers.current.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const can = {
    cx: window.innerWidth * canX.current,
    rimY: window.innerHeight - 150,
    rimHalf: 44,
    floorY: window.innerHeight - 46,
  };

  const grab = (e) => {
    if (scored) return;
    cancelAnimationFrame(anim.current);
    const px = e.clientX; const py = e.clientY;
    drag.current = { dx: px - pos.x, dy: py - pos.y, samples: [{ x: px, y: py, t: performance.now() }] };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const move = (e) => {
    if (!drag.current) return;
    const px = e.clientX; const py = e.clientY;
    const s = drag.current.samples;
    s.push({ x: px, y: py, t: performance.now() });
    if (s.length > 6) s.shift();
    setPos({ x: px - drag.current.dx, y: py - drag.current.dy });
  };

  const release = () => {
    if (!drag.current) return;
    const s = drag.current.samples;
    drag.current = null;
    if (s.length < 2) return;
    const a = s[0]; const b = s[s.length - 1];
    const dt = Math.max(b.t - a.t, 16);
    let vx = ((b.x - a.x) / dt) * 17;
    let vy = ((b.y - a.y) / dt) * 17;
    vx = Math.max(-46, Math.min(46, vx));
    vy = Math.max(-54, Math.min(40, vy));
    if (Math.abs(vx) < 1.5 && Math.abs(vy) < 1.5) return;
    setThrows((t) => t + 1);

    let { x, y } = { x: pos.x, y: pos.y };
    let missedThisThrow = false;
    const step = () => {
      vy += 1.15;
      vx *= 0.995;
      x += vx;
      y += vy;
      setRot((r) => r + vx * 1.6);
      const bx = x + BALL / 2;
      const by = y + BALL / 2;
      if (vy > 0 && Math.abs(bx - can.cx) < can.rimHalf - 10 && by > can.rimY && by < can.rimY + 40) {
        setScored(true);
        setMsg(pick(TOSS_IN));
        setPos({ x: can.cx - BALL / 2, y: can.rimY - 10 });
        /* let it settle into the bin */
        timers.current.push(setTimeout(() => {
          setSunk(true);
          setPos({ x: can.cx - BALL / 2, y: can.rimY + 30 });
        }, 120));
        return;
      }
      if (Math.abs(bx - can.cx) < can.rimHalf + 14 && Math.abs(by - can.rimY) < 14 && vy > 0) {
        vx *= -0.45;
        vy *= -0.4;
        setClang(true);
        timers.current.push(setTimeout(() => setClang(false), 320));
      }
      if (x < 6 || x > window.innerWidth - BALL - 6) vx *= -0.6;
      x = Math.max(6, Math.min(window.innerWidth - BALL - 6, x));
      if (by > can.floorY) {
        y = can.floorY - BALL / 2;
        vy *= -0.42;
        vx *= 0.65;
        if (!missedThisThrow) {
          missedThisThrow = true;
          setMsg(pick(GRUMBLE));
        }
        if (Math.abs(vy) < 2.2) {
          setPos({ x, y });
          return;
        }
      }
      setPos({ x, y });
      anim.current = requestAnimationFrame(step);
    };
    anim.current = requestAnimationFrame(step);
  };

  return createPortal(
    <div className="nb-toss" role="dialog" aria-label="throw the crumpled page into the bin">
      <p className="nb-toss__rant script" aria-live="assertive">{msg}</p>
      <span className="nb-toss__hint script">
        {scored
          ? `${throws} throw${throws === 1 ? '' : 's'}. the page deserved better.`
          : throws === 0 ? 'grab the ball, flick it at the bin' : `throws: ${throws}`}
      </span>
      <button type="button" className="nb-toss__close script" onClick={onClose}>
        {scored ? '× smooth out a fresh page' : '× no wait, smooth it back out'}
      </button>

      <svg
        className={`nb-toss__can${clang ? ' nb-toss__can--clang' : ''}`}
        style={{ left: can.cx - 55, top: can.rimY - 12 }}
        width="110" height="128" viewBox="0 0 110 128" aria-hidden="true"
      >
        <path d="M12 14 C 40 10, 70 10, 98 14" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M18 16 L30 118 C 46 122, 64 122, 80 118 L 92 16" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M38 30 L42 104 M55 32 L55 106 M72 30 L68 104" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
        <ellipse cx="55" cy="15" rx="37" ry="7" stroke={INK} strokeWidth="2" fill="none" opacity="0.6" />
      </svg>

      <button
        type="button"
        className={`nb-toss__ball${scored ? ' nb-toss__ball--in' : ''}${sunk ? ' nb-toss__ball--sunk' : ''}`}
        style={{ left: pos.x, top: pos.y }}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        aria-label="the crumpled page"
      >
        <svg width={BALL} height={BALL} viewBox="0 0 60 60" style={{ transform: `rotate(${Math.round(rot)}deg)` }}>
          <path
            d="M14 22 C 10 13, 19 6, 28 8 C 34 3, 44 7, 44 15 C 52 17, 54 27, 48 32 C 51 40, 43 48, 35 45 C 29 52, 17 49, 15 41 C 7 39, 6 28, 14 22 Z"
            style={{ stroke: 'var(--nb-ink)', fill: 'var(--nb-paper)' }} strokeWidth="2.4" strokeLinejoin="round"
          />
          <path d="M20 18 L34 28 M38 14 L26 30 M18 34 L33 38 M40 36 L30 22" style={{ stroke: 'var(--nb-ink)' }} strokeWidth="1.2" fill="none" opacity="0.5" />
        </svg>
      </button>

      {/* the front lip of the bin, so a made shot sinks INTO it */}
      {scored && (
        <svg
          className="nb-toss__canfront"
          style={{ left: can.cx - 55, top: can.rimY - 12 }}
          width="110" height="128" viewBox="0 0 110 128" aria-hidden="true"
        >
          <path d="M18 16 L30 118 C 46 122, 64 122, 80 118 L 92 16 C 70 22, 40 22, 18 16 Z"
            style={{ fill: 'var(--nb-paper)' }} opacity="0.92" />
          <path d="M18 16 L30 118 C 46 122, 64 122, 80 118 L 92 16" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M38 30 L42 104 M55 32 L55 106 M72 30 L68 104" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
          <path d="M18 16 C 40 22, 70 22, 92 16" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        </svg>
      )}

      {scored && (
        <button type="button" className="nb-toss__again script" onClick={onClose}>
          → back to the notebook (what's left of it)
        </button>
      )}
    </div>,
    document.body
  );
};

/* ———————————————— the scrap of paper each game unfolds onto ———————————————— */

const GAME_META = {
  ttt: { title: 'margin tic-tac-toe', sub: 'vs. the resident pencil', C: TicTacToe },
  rps: { title: 'rock, paper, pencil', sub: 'the pencil never telegraphs', C: Rps },
  math: { title: 'quick maths', sub: 'the margin speedrun', C: QuickMath },
  corr: { title: 'guess the correlation', sub: 'statistics, by squinting', C: CorrGuess },
};

export const MarginGame = ({ game, onClose }) => {
  useEffect(() => {
    if (!game) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game, onClose]);

  if (!game) return null;

  if (game === 'toss') return <Toss onClose={onClose} />;

  const meta = GAME_META[game];
  if (!meta) return null;
  const Game = meta.C;

  return (
    <div className="nb-margingame__backdrop" onClick={onClose} role="presentation">
      <div
        className="nb-margingame"
        role="dialog"
        aria-label={meta.title}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="nb-margingame__close script" onClick={onClose}>
          × fold it away
        </button>
        <h3 className="script">{meta.title}</h3>
        <span className="nb-margingame__sub script">{meta.sub}</span>
        <Game />
      </div>
    </div>
  );
};
