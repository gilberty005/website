import React, { useEffect, useRef, useState } from "react";
import './notfound.css';
import { Link } from 'react-router-dom';

/* ------------------------------------------------------------------ */
/* Draw your shot: sketch a stroke through the puck and it fires along */
/* your line. The net moves every round and the goalie patrols it.     */
/* Hand-drawn on canvas with theme colors — no sprites.                */
/* ------------------------------------------------------------------ */

const W = 900;
const H = 560;
const BOARD_Y = 70;         // top boards; the net is an opening in them
const NET_W = 130;
const PUCK_R = 9;
const TOTAL_PUCKS = 5;

const GOAL_LINES = ["top shelf!!", "bar down!!", "five-hole. filthy.", "GOAL!!"];

const verdict = (goals) => {
    if (goals >= 5) return ["flawless. someone call the scouts.", "(and maybe a physicist.)"];
    if (goals >= 3) return ["sniper tendencies detected.", "(the goalie wants a word.)"];
    if (goals >= 1) return ["a goal is a goal is a goal.", "(the other four were warmups.)"];
    return ["the net kept moving.", "(that's my story for the benchmarks too.)"];
};

function DrawShotGame() {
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

        let best = 0;
        try { best = parseInt(localStorage.getItem('drawshot-best'), 10) || 0; } catch (e) { /* fine */ }

        const newRound = () => ({
            netX: 80 + Math.random() * (W - 160 - NET_W),
            puckX: 120 + Math.random() * (W - 240),
            puckY: H - 170 + Math.random() * 90,
        });

        const freshState = () => {
            const r = newRound();
            return {
                netX: r.netX,
                goalieT: Math.random() * 10,
                puck: { x: r.puckX, y: r.puckY, vx: 0, vy: 0, moving: false },
                stroke: [],
                drawing: false,
                strokeFade: 0,
                shots: 0,
                goals: 0,
                result: null,
                resultAt: 0,
                hint: null,
                hintAt: 0,
                over: false,
                settleAt: 0,  // when set, round ends shortly after
            };
        };
        let st = freshState();

        const toCanvas = (e) => {
            const r = canvas.getBoundingClientRect();
            return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
        };

        const nextRound = () => {
            const r = newRound();
            st.netX = r.netX;
            st.puck = { x: r.puckX, y: r.puckY, vx: 0, vy: 0, moving: false };
            st.settleAt = 0;
        };

        const endShot = (text, scored) => {
            if (scored) st.goals += 1;
            st.shots += 1;
            st.result = text;
            st.resultAt = performance.now();
            st.puck.moving = false;
            if (st.shots >= TOTAL_PUCKS) {
                st.over = true;
                if (st.goals > best) {
                    best = st.goals;
                    try { localStorage.setItem('drawshot-best', String(best)); } catch (e) { /* fine */ }
                }
            } else {
                st.settleAt = performance.now();
            }
        };

        /* stroke → shot ------------------------------------------------ */
        const resolveStroke = () => {
            const pts = st.stroke;
            st.strokeFade = 1;
            if (pts.length < 4) return;

            let nearI = 0;
            let nearD = Infinity;
            pts.forEach((p, i) => {
                const d = Math.hypot(p.x - st.puck.x, p.y - st.puck.y);
                if (d < nearD) { nearD = d; nearI = i; }
            });

            if (nearD > 38) {
                st.hint = "lovely line. the puck is unmoved.";
                st.hintAt = performance.now();
                return;
            }

            /* follow-through: direction from contact point onward */
            const from = pts[nearI];
            const to = pts[Math.min(pts.length - 1, nearI + 8)] === from
                ? pts[pts.length - 1]
                : pts[Math.min(pts.length - 1, nearI + 8)];
            let dx = to.x - from.x;
            let dy = to.y - from.y;
            if (Math.hypot(dx, dy) < 6) {        // stroke ended on the puck
                dx = pts[pts.length - 1].x - pts[0].x;
                dy = pts[pts.length - 1].y - pts[0].y;
            }
            const mag = Math.hypot(dx, dy) || 1;

            let len = 0;
            for (let i = 1; i < pts.length; i++) {
                len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
            }
            const speed = Math.min(21, Math.max(7, len * 0.07));

            st.puck.vx = (dx / mag) * speed;
            st.puck.vy = (dy / mag) * speed;
            st.puck.moving = true;
        };

        const onDown = (e) => {
            if (st.over) { st = freshState(); return; }
            if (st.puck.moving || st.settleAt) return;
            canvas.setPointerCapture(e.pointerId);
            st.drawing = true;
            st.stroke = [toCanvas(e)];
        };
        const onMove = (e) => {
            if (!st.drawing) return;
            const p = toCanvas(e);
            const last = st.stroke[st.stroke.length - 1];
            if (Math.hypot(p.x - last.x, p.y - last.y) > 3) st.stroke.push(p);
            if (st.stroke.length > 300) st.stroke.shift();
        };
        const onUp = () => {
            if (!st.drawing) return;
            st.drawing = false;
            resolveStroke();
        };

        canvas.addEventListener('pointerdown', onDown);
        canvas.addEventListener('pointermove', onMove);
        canvas.addEventListener('pointerup', onUp);
        canvas.addEventListener('pointercancel', onUp);

        /* physics ------------------------------------------------------ */
        const goalieX = () => {
            const patrol = (NET_W / 2) * 0.82;
            return st.netX + NET_W / 2 + Math.sin(st.goalieT) * patrol;
        };

        const step = () => {
            st.goalieT += 0.035 + st.goals * 0.012;   // scores make it jumpy

            if (st.settleAt && performance.now() - st.settleAt > 900) nextRound();

            const p = st.puck;
            if (!p.moving) return;

            p.x += p.vx;
            p.y += p.vy;
            p.vx *= 0.992;                             // ice
            p.vy *= 0.992;

            /* side + bottom boards */
            if (p.x < PUCK_R + 4) { p.x = PUCK_R + 4; p.vx = Math.abs(p.vx) * 0.9; }
            if (p.x > W - PUCK_R - 4) { p.x = W - PUCK_R - 4; p.vx = -Math.abs(p.vx) * 0.9; }
            if (p.y > H - PUCK_R - 4) { p.y = H - PUCK_R - 4; p.vy = -Math.abs(p.vy) * 0.9; }

            /* top boards, with the net opening cut into them */
            if (p.y < BOARD_Y + PUCK_R && p.vy < 0) {
                const inMouth = p.x > st.netX + 6 && p.x < st.netX + NET_W - 6;
                if (inMouth) {
                    const gx = goalieX();
                    if (Math.abs(p.x - gx) < 27) {
                        /* save: kicked back out */
                        p.vy = Math.abs(p.vy) * 0.65;
                        p.vx += (p.x - gx) * 0.25;
                        endShot("ROBBED. what a glove.", false);
                    } else {
                        endShot(GOAL_LINES[Math.floor(Math.random() * GOAL_LINES.length)], true);
                    }
                } else {
                    p.y = BOARD_Y + PUCK_R;
                    p.vy = Math.abs(p.vy) * 0.9;
                }
            }

            if (Math.hypot(p.vx, p.vy) < 0.35) {
                endShot("...and it dies in the neutral zone.", false);
            }
        };

        /* drawing ------------------------------------------------------ */
        const script = (size) => `${size}px Caveat, cursive`;

        const drawRink = () => {
            c.strokeStyle = col.ink;
            c.lineWidth = 3;
            wobblyLine(4, BOARD_Y, st.netX, BOARD_Y);
            wobblyLine(st.netX + NET_W, BOARD_Y, W - 4, BOARD_Y);
            c.lineWidth = 2;
            c.globalAlpha = 0.35;
            c.strokeStyle = col.blue;
            wobblyLine(30, H - 230, W - 30, H - 230);
            c.beginPath();
            c.arc(W / 2, H - 230, 52, 0, Math.PI * 2);
            c.stroke();
            c.globalAlpha = 1;
        };

        const drawNet = () => {
            const x = st.netX;
            c.strokeStyle = col.red;
            c.lineWidth = 3;
            wobblyLine(x, BOARD_Y - 2, x + NET_W, BOARD_Y - 2);          // goal line
            c.strokeStyle = col.ink;
            wobblyLine(x, BOARD_Y, x, BOARD_Y - 34);                     // posts
            wobblyLine(x + NET_W, BOARD_Y, x + NET_W, BOARD_Y - 34);
            wobblyLine(x, BOARD_Y - 34, x + NET_W, BOARD_Y - 34);        // crossbar
            c.lineWidth = 1;
            c.globalAlpha = 0.3;
            for (let i = 1; i < 6; i++) wobblyLine(x + (NET_W / 6) * i, BOARD_Y - 34, x + (NET_W / 6) * i, BOARD_Y);
            wobblyLine(x, BOARD_Y - 17, x + NET_W, BOARD_Y - 17);
            c.globalAlpha = 1;
        };

        const drawGoalie = () => {
            const gx = goalieX();
            const gy = BOARD_Y + 30;
            c.strokeStyle = col.ink;
            c.lineWidth = 2.5;
            c.beginPath(); c.arc(gx, gy - 16, 9, 0, Math.PI * 2); c.stroke();  // head
            wobblyLine(gx, gy - 7, gx, gy + 16);                                // body
            wobblyLine(gx, gy - 2, gx - 16, gy + 10);                           // arms
            wobblyLine(gx, gy - 2, gx + 16, gy + 10);
            c.strokeStyle = col.red;
            c.lineWidth = 4.5;
            wobblyLine(gx - 9, gy + 16, gx - 9, gy + 34);                       // pads
            wobblyLine(gx + 9, gy + 16, gx + 9, gy + 34);
        };

        const drawStroke = () => {
            const pts = st.stroke;
            if (pts.length < 2) return;
            const alpha = st.drawing ? 0.9 : Math.max(0, st.strokeFade);
            if (alpha <= 0) return;
            c.globalAlpha = alpha;
            c.strokeStyle = col.blue;
            c.lineWidth = 3;
            c.lineJoin = 'round';
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(pts[0].x, pts[0].y);
            for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x, pts[i].y);
            c.stroke();
            /* a little blade at the end makes it a stick */
            const a = pts[pts.length - 1];
            const b = pts[Math.max(0, pts.length - 6)];
            const ang = Math.atan2(a.y - b.y, a.x - b.x);
            c.beginPath();
            c.moveTo(a.x, a.y);
            c.lineTo(a.x + Math.cos(ang + 0.9) * 16, a.y + Math.sin(ang + 0.9) * 16);
            c.stroke();
            c.globalAlpha = 1;
            if (!st.drawing) st.strokeFade -= 0.02;
        };

        const drawPuck = () => {
            c.fillStyle = col.ink;
            c.beginPath();
            c.ellipse(st.puck.x, st.puck.y, PUCK_R + 1, PUCK_R - 2, 0, 0, Math.PI * 2);
            c.fill();
        };

        const drawHud = () => {
            c.fillStyle = col.desc;
            c.font = script(26);
            c.textAlign = 'left';
            c.fillText(`puck ${Math.min(st.shots + 1, TOTAL_PUCKS)}/${TOTAL_PUCKS}`, 26, 44);
            c.textAlign = 'right';
            c.fillText(`goals ${st.goals} · best ${best}`, W - 26, 44);

            const now = performance.now();

            if (!st.puck.moving && !st.over && !st.drawing && !st.settleAt && st.shots === 0 && st.strokeFade <= 0) {
                c.fillStyle = col.muted;
                c.font = script(24);
                c.textAlign = 'center';
                c.fillText('draw a stroke through the puck to shoot it', W / 2, H - 36);
            }

            if (st.hint && now - st.hintAt < 1400) {
                c.fillStyle = col.muted;
                c.font = script(26);
                c.textAlign = 'center';
                c.fillText(st.hint, W / 2, H - 36);
            }

            if (st.result && now - st.resultAt < 1100 && !st.over) {
                const scored = GOAL_LINES.includes(st.result);
                c.save();
                c.translate(W / 2, H / 2);
                c.rotate(-0.05);
                c.fillStyle = scored ? col.red : col.blue;
                c.font = script(scored ? 58 : 34);
                c.textAlign = 'center';
                c.fillText(st.result, 0, 0);
                c.restore();
            }

            if (st.over) {
                const [big, small] = verdict(st.goals);
                c.textAlign = 'center';
                c.fillStyle = col.ink;
                c.font = script(46);
                c.fillText(`${st.goals} / ${TOTAL_PUCKS}`, W / 2, H / 2 - 48);
                c.font = script(36);
                c.fillText(big, W / 2, H / 2);
                c.fillStyle = col.muted;
                c.font = script(27);
                c.fillText(small, W / 2, H / 2 + 38);
                c.fillStyle = col.red;
                c.fillText('(click to run it back)', W / 2, H / 2 + 88);
            }
        };

        let raf;
        const loop = () => {
            raf = window.requestAnimationFrame(loop);
            step();
            c.fillStyle = col.card;
            c.fillRect(0, 0, W, H);
            drawRink();
            drawNet();
            drawGoalie();
            drawStroke();
            if (!st.over) drawPuck();
            drawHud();
        };
        loop();

        return () => {
            window.cancelAnimationFrame(raf);
            canvas.removeEventListener('pointerdown', onDown);
            canvas.removeEventListener('pointermove', onMove);
            canvas.removeEventListener('pointerup', onUp);
            canvas.removeEventListener('pointercancel', onUp);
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
                <h1 className="script">...okay. there WAS a game. shootout practice, pen edition.</h1>
                <p className="nf-controls script">draw a stroke through the puck to shoot · the net keeps moving · the goalie has opinions</p>
                <DrawShotGame />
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
