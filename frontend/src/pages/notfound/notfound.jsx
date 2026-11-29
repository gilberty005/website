import React, { useEffect, useRef, useState } from "react";
import './notfound.css';
import { Link } from 'react-router-dom';

/* ------------------------------------------------------------------ */
/* Puck breakout: the page is cluttered with sticky notes — clear it   */
/* with a hockey stick and a puck. Hand-drawn on canvas, no sprites.   */
/* ------------------------------------------------------------------ */

const W = 900;
const H = 560;
const COLS = 6;
const ROWS = 4;
const BRICK_W = 120;
const BRICK_H = 34;
const BRICK_GAP = 14;
const GRID_X = (W - (COLS * BRICK_W + (COLS - 1) * BRICK_GAP)) / 2;
const GRID_Y = 86;
const PADDLE_W = 120;
const PADDLE_Y = H - 46;
const PUCK_R = 8;
const LIVES = 3;

function BreakoutGame() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const c = canvas.getContext('2d');
        canvas.width = W;
        canvas.height = H;

        /* theme colors, re-read when the lights flip */
        let col = {};
        const readColors = () => {
            const s = getComputedStyle(document.documentElement);
            const v = (name) => s.getPropertyValue(name).trim();
            col = {
                ink: v('--nb-ink'), red: v('--nb-red'), blue: v('--nb-blue'),
                green: v('--nb-green'), pink: v('--nb-pink'), hl: v('--nb-hl'),
                card: v('--nb-card'), muted: v('--nb-muted'), desc: v('--nb-desc'),
            };
        };
        readColors();
        const mo = new MutationObserver(readColors);
        mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

        /* fixed per-segment jitter so the wobble doesn't shimmer */
        const jit = Array.from({ length: 256 }, () => (Math.random() - 0.5) * 3);
        let jc = 0;
        const wobblyLine = (x1, y1, x2, y2) => {
            const segs = Math.max(2, Math.floor(Math.hypot(x2 - x1, y2 - y1) / 30));
            c.beginPath();
            c.moveTo(x1, y1);
            for (let i = 1; i <= segs; i++) {
                const t = i / segs;
                const j = i === segs ? 0 : jit[(jc + i) % 256];
                c.lineTo(x1 + (x2 - x1) * t + j, y1 + (y2 - y1) * t + jit[(jc + i + 7) % 256]);
            }
            c.stroke();
            jc = (jc + segs) % 256;
        };
        const wobblyRect = (x, y, w, h) => {
            wobblyLine(x, y, x + w, y);
            wobblyLine(x + w, y, x + w, y + h);
            wobblyLine(x + w, y + h, x, y + h);
            wobblyLine(x, y + h, x, y);
        };

        let best = 0;
        try { best = parseInt(localStorage.getItem('breakout-best'), 10) || 0; } catch (e) { /* fine */ }

        const brickStyle = (row) => [
            { tint: () => col.red, label: '!' },
            { tint: () => col.blue, label: 'idea' },
            { tint: () => col.green, label: 'todo' },
            { tint: () => col.pink, label: 'later' },
        ][row % 4];

        const freshBricks = () =>
            Array.from({ length: ROWS * COLS }, (_, i) => {
                const row = Math.floor(i / COLS);
                const colI = i % COLS;
                return {
                    x: GRID_X + colI * (BRICK_W + BRICK_GAP),
                    y: GRID_Y + row * (BRICK_H + BRICK_GAP),
                    alive: true,
                    points: (ROWS - row) * 10,
                    tilt: ((i * 7) % 5 - 2) * 0.01,
                    style: brickStyle(row),
                };
            });

        const freshState = () => ({
            paddleX: W / 2,
            puck: { x: W / 2, y: PADDLE_Y - 16, vx: 0, vy: 0, served: false },
            bricks: freshBricks(),
            score: 0,
            lives: LIVES,
            speed: 6,
            over: null, // 'win' | 'lose'
        });
        let st = freshState();
        const keys = { left: false, right: false };

        const toCanvasX = (e) => {
            const r = canvas.getBoundingClientRect();
            return (e.clientX - r.left) * (W / r.width);
        };

        const serve = () => {
            if (st.over) { st = freshState(); return; }
            if (st.puck.served) return;
            const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.7;
            st.puck.vx = Math.cos(a) * st.speed;
            st.puck.vy = Math.sin(a) * st.speed;
            st.puck.served = true;
        };

        const onMove = (e) => { st.paddleX = toCanvasX(e); };
        const onDown = (e) => { st.paddleX = toCanvasX(e); serve(); };
        const onKeyDown = (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = true;
            if (e.key === 'ArrowRight' || e.key === 'd') keys.right = true;
            if (e.key === ' ' || e.key === 'w' || e.key === 'ArrowUp') { e.preventDefault(); serve(); }
        };
        const onKeyUp = (e) => {
            if (e.key === 'ArrowLeft' || e.key === 'a') keys.left = false;
            if (e.key === 'ArrowRight' || e.key === 'd') keys.right = false;
        };

        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerdown', onDown);
        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        const loseLife = () => {
            st.lives -= 1;
            if (st.lives <= 0) {
                st.over = 'lose';
                finishGame();
            } else {
                st.puck = { x: st.paddleX, y: PADDLE_Y - 16, vx: 0, vy: 0, served: false };
            }
        };

        const finishGame = () => {
            if (st.score > best) {
                best = st.score;
                try { localStorage.setItem('breakout-best', String(best)); } catch (e) { /* fine */ }
            }
        };

        const step = () => {
            if (keys.left) st.paddleX -= 9;
            if (keys.right) st.paddleX += 9;
            st.paddleX = Math.min(W - PADDLE_W / 2, Math.max(PADDLE_W / 2, st.paddleX));

            const p = st.puck;
            if (!p.served) {
                p.x = st.paddleX;
                p.y = PADDLE_Y - 16;
                return;
            }

            p.x += p.vx;
            p.y += p.vy;

            if (p.x < PUCK_R) { p.x = PUCK_R; p.vx = Math.abs(p.vx); }
            if (p.x > W - PUCK_R) { p.x = W - PUCK_R; p.vx = -Math.abs(p.vx); }
            if (p.y < PUCK_R + 2) { p.y = PUCK_R + 2; p.vy = Math.abs(p.vy); }
            if (p.y > H + PUCK_R * 2) { loseLife(); return; }

            /* paddle */
            if (p.vy > 0 && p.y + PUCK_R >= PADDLE_Y && p.y + PUCK_R <= PADDLE_Y + 16 &&
                Math.abs(p.x - st.paddleX) <= PADDLE_W / 2 + PUCK_R) {
                const off = (p.x - st.paddleX) / (PADDLE_W / 2);  // -1 … 1
                const angle = off * (Math.PI / 3);                 // up to 60°
                p.vx = Math.sin(angle) * st.speed;
                p.vy = -Math.cos(angle) * st.speed;
                p.y = PADDLE_Y - PUCK_R - 1;
            }

            /* bricks */
            for (const b of st.bricks) {
                if (!b.alive) continue;
                if (p.x + PUCK_R < b.x || p.x - PUCK_R > b.x + BRICK_W ||
                    p.y + PUCK_R < b.y || p.y - PUCK_R > b.y + BRICK_H) continue;
                b.alive = false;
                st.score += b.points;
                st.speed = Math.min(9.5, st.speed + 0.12);

                /* bounce off the shallower side */
                const dx = Math.min(p.x + PUCK_R - b.x, b.x + BRICK_W - (p.x - PUCK_R));
                const dy = Math.min(p.y + PUCK_R - b.y, b.y + BRICK_H - (p.y - PUCK_R));
                if (dx < dy) p.vx = -p.vx; else p.vy = -p.vy;

                const mag = Math.hypot(p.vx, p.vy);
                p.vx = (p.vx / mag) * st.speed;
                p.vy = (p.vy / mag) * st.speed;
                break;
            }

            if (st.bricks.every((b) => !b.alive)) {
                st.over = 'win';
                finishGame();
            }
        };

        /* drawing ------------------------------------------------------ */
        const script = (size) => `${size}px Caveat, cursive`;

        const drawBricks = () => {
            for (const b of st.bricks) {
                if (!b.alive) continue;
                c.save();
                c.translate(b.x + BRICK_W / 2, b.y + BRICK_H / 2);
                c.rotate(b.tilt);
                c.fillStyle = b.style.tint();
                c.globalAlpha = 0.22;
                c.fillRect(-BRICK_W / 2, -BRICK_H / 2, BRICK_W, BRICK_H);
                c.globalAlpha = 1;
                c.strokeStyle = col.ink;
                c.lineWidth = 2;
                wobblyRect(-BRICK_W / 2, -BRICK_H / 2, BRICK_W, BRICK_H);
                c.fillStyle = col.desc;
                c.font = script(19);
                c.textAlign = 'center';
                c.fillText(b.style.label, 0, 6);
                c.restore();
            }
        };

        const drawPaddle = () => {
            const x = st.paddleX;
            c.strokeStyle = col.ink;
            c.lineWidth = 4;
            wobblyLine(x - PADDLE_W / 2, PADDLE_Y + 6, x + PADDLE_W / 2, PADDLE_Y + 4);    // blade
            c.lineWidth = 3;
            wobblyLine(x + PADDLE_W / 2 - 6, PADDLE_Y + 4, x + PADDLE_W / 2 + 46, H + 10); // shaft
            c.strokeStyle = col.red;
            c.lineWidth = 2;
            wobblyLine(x - PADDLE_W / 2 + 8, PADDLE_Y + 12, x + PADDLE_W / 2 - 8, PADDLE_Y + 11); // tape
        };

        const drawPuck = () => {
            c.fillStyle = col.ink;
            c.beginPath();
            c.ellipse(st.puck.x, st.puck.y, PUCK_R + 1, PUCK_R - 2, 0, 0, Math.PI * 2);
            c.fill();
        };

        const drawLives = () => {
            for (let i = 0; i < st.lives; i++) {
                c.fillStyle = col.ink;
                c.beginPath();
                c.ellipse(W - 30 - i * 26, 62, 8, 5, 0, 0, Math.PI * 2);
                c.fill();
            }
        };

        const drawHud = () => {
            c.fillStyle = col.desc;
            c.font = script(26);
            c.textAlign = 'left';
            c.fillText(`score ${st.score}`, 26, 42);
            c.textAlign = 'right';
            c.fillText(`best ${best}`, W - 26, 42);
            drawLives();

            if (!st.puck.served && !st.over) {
                c.fillStyle = col.muted;
                c.font = script(24);
                c.textAlign = 'center';
                c.fillText('click (or press space) to drop the puck', W / 2, H - 76);
            }

            if (st.over) {
                c.textAlign = 'center';
                c.fillStyle = col.ink;
                c.font = script(50);
                c.fillText(st.over === 'win' ? 'page cleared!' : 'out of pucks.', W / 2, H / 2 - 20);
                c.fillStyle = col.muted;
                c.font = script(28);
                c.fillText(
                    st.over === 'win'
                        ? '(the zamboni nods approvingly.)'
                        : "(they're under the couch. they always are.)",
                    W / 2, H / 2 + 20
                );
                c.fillStyle = col.red;
                c.fillText('(click to run it back)', W / 2, H / 2 + 66);
            }
        };

        let raf;
        const loop = () => {
            raf = window.requestAnimationFrame(loop);
            if (!st.over) step();
            c.fillStyle = col.card;
            c.fillRect(0, 0, W, H);
            drawBricks();
            drawPaddle();
            if (!st.over) drawPuck();
            drawHud();
        };
        loop();

        return () => {
            window.cancelAnimationFrame(raf);
            canvas.removeEventListener('pointermove', onMove);
            canvas.removeEventListener('pointerdown', onDown);
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
            mo.disconnect();
        };
    }, []);

    return (
        <div className="nf-canvas hand">
            <canvas ref={canvasRef}></canvas>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* The ripped page that insists there is no game behind it.            */
/* ------------------------------------------------------------------ */

const NOTES = [
    "nothing under there.",
    "no, really — the page is just gone. 404.",
    "you're still pulling? there's NOTHING to reveal.",
    "careful!! you'll tear the binding.",
    "there is no game here. who told you there was a game?",
    "fine. ONE more pull and you'll regret it. probably.",
];

const REVEAL_AT = NOTES.length + 1; // the seventh pull does it

export function Notfound() {
    const [phase, setPhase] = useState('page'); // page → tearing → game
    const [attempts, setAttempts] = useState(0);
    const [note, setNote] = useState(null);
    const [pull, setPull] = useState(0);
    const [dragging, setDragging] = useState(false);
    const startY = useRef(null);

    const onPointerDown = (e) => {
        if (phase !== 'page') return;
        e.currentTarget.setPointerCapture(e.pointerId);
        startY.current = e.clientY;
        setDragging(true);
    };

    const onPointerMove = (e) => {
        if (!dragging || startY.current === null) return;
        const delta = Math.max(0, e.clientY - startY.current);
        // rubber band: the page resists, capping out around 110px
        setPull(110 * (1 - Math.exp(-delta / 150)));
    };

    const onPointerUp = () => {
        if (!dragging) return;
        setDragging(false);
        startY.current = null;
        setPull(0);

        const n = attempts + 1;
        setAttempts(n);

        if (n >= REVEAL_AT) {
            setNote("...okay. okay! there WAS a game. happy?");
            setPhase('tearing');
            setTimeout(() => setPhase('game'), 950);
        } else {
            setNote(NOTES[Math.min(n - 1, NOTES.length - 1)]);
        }
    };

    if (phase === 'game') {
        return (
            <div className="nf nf--game">
                <h1 className="script">...okay. there WAS a game. the next page is a mess — clear it.</h1>
                <p className="nf-controls script">mouse or ←/→ to skate · click or space to drop the puck · don't lose it</p>
                <BreakoutGame />
                <Link to="/" className="nb-btn hand2 nf-home">tape the page back → home</Link>
            </div>
        );
    }

    return (
        <div className="nf">
            <div className="nf-scene">
                <div className="nf-binding" aria-hidden="true"></div>

                <div
                    className={`nf-page ${phase === 'tearing' ? 'nf-page--torn' : ''} ${dragging ? 'nf-page--held' : ''}`}
                    style={phase === 'page' ? { transform: `translateY(${pull}px) rotate(${pull / 55}deg)` } : undefined}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={onPointerUp}
                >
                    <span className="nf-404 script">404</span>
                    <p className="nf-line">this page has been ripped out of the notebook.</p>
                    <p className="nf-line nf-line--muted">whatever was here, it's gone now. sorry.</p>
                    <span className="nf-hint script">
                        {attempts === 0
                            ? "(hm. the page feels loose. try pulling it down?)"
                            : `(pull attempt no. ${attempts + 1})`}
                    </span>
                    <Link to="/" className="nb-btn hand nf-home" onPointerDown={(e) => e.stopPropagation()}>
                        go back home
                    </Link>
                </div>

                {note && (
                    <div key={attempts} className="nf-note nb-scrapnote script" role="status">
                        {note}
                    </div>
                )}
            </div>
        </div>
    );
}
