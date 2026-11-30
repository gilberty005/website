import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import './margingames.css';

/*
 * Some of the margin scribbles are games someone clearly started during a
 * boring lecture. Click one and it unfolds into a scrap you can actually
 * play on — you in red pencil, the notebook's own pencil answering.
 */
const MUTED = 'var(--nb-muted)';
const INK = 'var(--nb-ink)';
const RED = 'var(--nb-red)';
const BLUE = 'var(--nb-blue)';

/* — the small sketches that sit in the margins — */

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
    {/* rock */}
    <path d="M6 26 C 5 19, 11 14, 18 15 C 24 16, 27 21, 25 27 C 23 32, 15 33, 10 31 C 7 30, 6 28, 6 26 Z" stroke={MUTED} strokeWidth="1.5" fill="none" />
    {/* paper */}
    <path d="M33 12 C 38 11, 43 11, 47 12 C 48 19, 48 26, 47 32 C 42 33, 37 33, 33 32 C 32 25, 32 18, 33 12 Z M36 18 H44 M36 23 H43" stroke={MUTED} strokeWidth="1.4" fill="none" strokeLinejoin="round" />
    {/* scissors */}
    <path d="M56 12 C 62 19, 67 26, 71 32 M71 13 C 67 19, 62 26, 57 32" stroke={MUTED} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    <circle cx="56" cy="34" r="3" stroke={MUTED} strokeWidth="1.3" fill="none" />
    <circle cx="71" cy="34" r="3" stroke={MUTED} strokeWidth="1.3" fill="none" />
  </svg>
);

/* — tic-tac-toe, against the resident pencil — */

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

const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [thinking, setThinking] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const win = winnerOf(board);
  const full = board.every(Boolean);
  const over = !!win || full;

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
    setBoard(Array(9).fill(null));
    setThinking(false);
  };

  const status = win
    ? win.mark === 'x' ? 'you won?! unprecedented.' : 'the pencil wins. it practices.'
    : full ? 'a draw. honor intact.'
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

/* — rock, paper, scissors, pencil — */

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
    setRound({ you, pencil, result });
    if (result !== 'tie') setScore((s) => ({ ...s, [result]: s[result] + 1 }));
  };

  const verdict = !round
    ? 'pick your weapon'
    : round.result === 'tie' ? `both threw ${round.you}. awkward.`
    : round.result === 'you' ? `${round.you} beats ${round.pencil} — point you!`
    : `${round.pencil} beats ${round.you} — the pencil scores.`;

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
      <p className="nb-rps__verdict script" aria-live="polite">{verdict}</p>
      <p className="nb-rps__score script">
        you {score.you} · {score.pencil} pencil
      </p>
    </div>
  );
};

export const TossSketch = () => (
  <svg width="70" height="48" viewBox="0 0 70 48" aria-hidden="true">
    {/* a crumpled ball, mid-flight */}
    <path d="M12 16 C 10 10, 16 6, 21 8 C 25 5, 30 8, 29 13 C 33 15, 31 21, 26 22 C 23 26, 16 24, 15 20 C 11 20, 10 18, 12 16 Z" stroke={MUTED} strokeWidth="1.4" fill="none" strokeLinejoin="round" />
    <path d="M16 12 L24 18 M25 10 L18 19" stroke={MUTED} strokeWidth="1" fill="none" opacity="0.7" />
    {/* the arc of hope */}
    <path d="M32 12 C 42 6, 52 10, 56 22" stroke={MUTED} strokeWidth="1.3" fill="none" strokeDasharray="3 4" strokeLinecap="round" />
    {/* the bin */}
    <path d="M50 28 L66 28 M52 28 L54 45 L62 45 L64 28 M55 32 L56 42 M60 32 L59 42" stroke={MUTED} strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* — the rage toss: the page is ruined, the bin is waiting — */

const GRUMBLE = [
  'that was a PERFECTLY good page.',
  'you ruined the notebook AND you missed.',
  'the bin is RIGHT. THERE.',
  'my margins. my beautiful margins.',
  'I am NOT redrawing all those doodles.',
  'somewhere, a librarian just flinched.',
];

const BALL = 60; // the crumpled page, diameter-ish

const Toss = ({ onClose }) => {
  const [pos, setPos] = useState(() => ({
    x: window.innerWidth / 2 - BALL / 2,
    y: window.innerHeight * 0.42,
  }));
  const [msg, setMsg] = useState('oh, WONDERFUL. you crumpled the ENTIRE page.');
  const [scored, setScored] = useState(false);
  const [throws, setThrows] = useState(0);

  const drag = useRef(null); // { dx, dy, samples: [{x,y,t}] }
  const anim = useRef(null);
  const missCount = useRef(0);

  /* crumple the real page on the way in, smooth it back out on the way gone */
  useEffect(() => {
    document.body.classList.add('nb-crumpled');
    document.body.classList.remove('nb-uncrumpling');
    return () => {
      document.body.classList.remove('nb-crumpled');
      document.body.classList.add('nb-uncrumpling');
      setTimeout(() => document.body.classList.remove('nb-uncrumpling'), 650);
    };
  }, []);

  useEffect(() => () => cancelAnimationFrame(anim.current), []);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  /* the bin's geometry, pinned to the lower right of the desk */
  const can = {
    cx: window.innerWidth * 0.8,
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
    vy = Math.max(-52, Math.min(40, vy));
    if (Math.abs(vx) < 1.5 && Math.abs(vy) < 1.5) return; // a nudge, not a throw
    setThrows((t) => t + 1);
    setMsg('fine. TOSS it. see if I care.');

    let { x, y } = { x: pos.x, y: pos.y };
    let missedThisThrow = false;
    const step = () => {
      vy += 1.15;
      x += vx;
      y += vy;
      const bx = x + BALL / 2;
      const by = y + BALL / 2;
      /* through the rim, going down → in */
      if (vy > 0 && Math.abs(bx - can.cx) < can.rimHalf - 10 && by > can.rimY && by < can.rimY + 40) {
        setScored(true);
        setPos({ x: can.cx - BALL / 2, y: can.rimY - 6 });
        setMsg('…in. are you HAPPY? that page is gone forever.');
        return;
      }
      /* clang off the rim */
      if (Math.abs(bx - can.cx) < can.rimHalf + 14 && Math.abs(by - can.rimY) < 14 && vy > 0) {
        vx *= -0.45;
        vy *= -0.4;
      }
      /* walls */
      if (x < 6 || x > window.innerWidth - BALL - 6) vx *= -0.6;
      x = Math.max(6, Math.min(window.innerWidth - BALL - 6, x));
      /* the floor */
      if (by > can.floorY) {
        y = can.floorY - BALL / 2;
        vy *= -0.42;
        vx *= 0.65;
        if (!missedThisThrow) {
          missedThisThrow = true;
          setMsg(GRUMBLE[missCount.current % GRUMBLE.length]);
          missCount.current += 1;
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
        {scored ? `${throws} throw${throws === 1 ? '' : 's'}. the page deserved better.` : 'grab the ball, flick it at the bin'}
      </span>
      <button type="button" className="nb-toss__close script" onClick={onClose}>
        {scored ? '× smooth out a fresh page' : '× no wait, smooth it back out'}
      </button>

      {/* the bin */}
      <svg
        className="nb-toss__can"
        style={{ left: can.cx - 55, top: can.rimY - 12 }}
        width="110" height="128" viewBox="0 0 110 128" aria-hidden="true"
      >
        <path d="M12 14 C 40 10, 70 10, 98 14" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
        <path d="M18 16 L30 118 C 46 122, 64 122, 80 118 L 92 16" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M38 30 L42 104 M55 32 L55 106 M72 30 L68 104" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
        <ellipse cx="55" cy="15" rx="37" ry="7" stroke={INK} strokeWidth="2" fill="none" opacity="0.6" />
      </svg>

      {/* the page, crumpled into a ball — grab and fling */}
      <button
        type="button"
        className={`nb-toss__ball${scored ? ' nb-toss__ball--in' : ''}`}
        style={{ left: pos.x, top: pos.y }}
        onPointerDown={grab}
        onPointerMove={move}
        onPointerUp={release}
        onPointerCancel={release}
        aria-label="the crumpled page"
      >
        <svg width={BALL} height={BALL} viewBox="0 0 60 60">
          <path
            d="M14 22 C 10 13, 19 6, 28 8 C 34 3, 44 7, 44 15 C 52 17, 54 27, 48 32 C 51 40, 43 48, 35 45 C 29 52, 17 49, 15 41 C 7 39, 6 28, 14 22 Z"
            style={{ stroke: 'var(--nb-ink)', fill: 'var(--nb-paper)' }} strokeWidth="2.4" strokeLinejoin="round"
          />
          <path d="M20 18 L34 28 M38 14 L26 30 M18 34 L33 38 M40 36 L30 22" style={{ stroke: 'var(--nb-ink)' }} strokeWidth="1.2" fill="none" opacity="0.5" />
        </svg>
      </button>

      {scored && (
        <button type="button" className="nb-toss__again script" onClick={onClose}>
          → back to the notebook (what's left of it)
        </button>
      )}
    </div>,
    document.body
  );
};

/* — the scrap of paper the game unfolds onto — */

export const MarginGame = ({ game, onClose }) => {
  useEffect(() => {
    if (!game) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game, onClose]);

  if (!game) return null;

  if (game === 'toss') return <Toss onClose={onClose} />;

  return (
    <div className="nb-margingame__backdrop" onClick={onClose} role="presentation">
      <div
        className="nb-margingame"
        role="dialog"
        aria-label={game === 'ttt' ? 'margin tic-tac-toe' : 'rock paper scissors against the pencil'}
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="nb-margingame__close script" onClick={onClose}>
          × fold it away
        </button>
        <h3 className="script">
          {game === 'ttt' ? 'margin tic-tac-toe' : 'rock, paper, pencil'}
        </h3>
        <span className="nb-margingame__sub script">
          {game === 'ttt' ? 'vs. the resident pencil' : 'the pencil never telegraphs'}
        </span>
        {game === 'ttt' ? <TicTacToe /> : <Rps />}
      </div>
    </div>
  );
};
