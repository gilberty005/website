import React, { useEffect, useRef, useState } from "react";
import './notfound.css';
import { Link } from 'react-router-dom';

/* ------------------------------------------------------------------ */
/* Draw your stick: sketch a hockey stick anywhere, handle to blade.   */
/* It swings at the puck and fires it the way the stick points. The    */
/* net moves every round and the goalie actually blocks things now.    */
/* ------------------------------------------------------------------ */

const W = 900;
const H = 560;
const BOARD_Y = 70;         // top boards; the net is an opening in them
const NET_W = 130;
const PUCK_R = 9;
const TOTAL_PUCKS = 5;

/* goalie as a vertical capsule so the puck can't phase through him */
const GOALIE_TOP = BOARD_Y + 8;
const GOALIE_BOT = BOARD_Y + 52;
const GOALIE_R = 20;

const GOAL_LINES = ["top shelf!!", "bar down!!", "five-hole. filthy.", "GOAL!!", "clean as a whistle.", "the net never saw it coming."];
const SAVE_LINES = ["ROBBED. what a glove.", "stoned at the doorstep.", "the pads said no.", "denied. the goalie's insufferable now."];
const SAVE_WIDE_LINE = "it wasn't going in anyways...";
const MISS_LINES = ["...and it dies in the neutral zone.", "the puck has given up. relatable.", "friction 1, you 0."];
const NEAR_POST_LINES = ["INCHES. the post is still vibrating.", "off the frame?! robbed by geometry."];
const NEAR_LINES = ["so close the net felt the breeze.", "a coat of paint away."];
const FAR_LINES = ["that was geographically ambitious.", "the net is over THERE.", "bold choice of direction."];
const missLineFor = (d) => {
    if (d < 26) return pick(NEAR_POST_LINES);
    if (d < 85) return pick(NEAR_LINES);
    if (d < 220) return pick(MISS_LINES);
    return pick(FAR_LINES);
};
const WHIFF_LINES = ["a majestic swing. the puck is untouched.", "you missed the entire puck.", "the air is devastated."];
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

const verdict = (goals) => {
    if (goals >= 5) return ["flawless. someone call the scouts.", "(and maybe a physicist.)"];
    if (goals >= 3) return ["sniper tendencies detected.", "(the goalie wants a word.)"];
    if (goals >= 1) {
        const missed = TOTAL_PUCKS - goals;
        return ["a goal is a goal is a goal.", `(the other ${missed === 1 ? 'one' : missed === 2 ? 'two' : missed === 3 ? 'three' : 'four'} ${missed === 1 ? 'was a warmup' : 'were warmups'}.)`];
    }
    return ["the net kept moving.", "(that's my story for the benchmarks too.)"];
};

function DrawShotGame({ onGameOver, onRestart, restartRef }) {
    const canvasRef = useRef(null);
    const cbRef = useRef({});
    cbRef.current = { onGameOver, onRestart };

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
            puckY: H - 180 + Math.random() * 100,
        });

        const freshState = () => {
            const r = newRound();
            return {
                netX: r.netX,
                goalieT: Math.random() * 10,
                puck: { x: r.puckX, y: r.puckY, vx: 0, vy: 0, moving: false },
                stroke: [],
                drawing: false,
                stick: null,      // the drawn stick mid-swing
                ghost: null,      // the stick fading out after the hit
                ghostAlpha: 0,
                shots: 0,
                goals: 0,
                result: null,
                resultAt: 0,
                hint: null,
                hintAt: 0,
                over: false,
                settleAt: 0,
            };
        };
        let st = freshState();
        if (restartRef) {
            restartRef.current = () => {
                st = freshState();
                if (cbRef.current.onRestart) cbRef.current.onRestart();
            };
        }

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
                if (cbRef.current.onGameOver) cbRef.current.onGameOver({ goals: st.goals, id: Date.now() });
            } else {
                st.settleAt = performance.now();
            }
        };

        const showHint = (text) => {
            st.hint = text;
            st.hintAt = performance.now();
        };

        /* the drawn stroke becomes a stick that swings at the puck ------ */
        const resolveStroke = () => {
            const pts = st.stroke;
            st.stroke = [];
            if (pts.length < 4) return;

            const first = pts[0];
            const last = pts[pts.length - 1];
            const span = Math.hypot(last.x - first.x, last.y - first.y);
            if (span < 36) {
                showHint("that's a toothpick, not a stick. bigger.");
                st.ghost = { tpts: pts };
                st.ghostAlpha = 0.8;
                return;
            }

            const dirX = (last.x - first.x) / span;
            const dirY = (last.y - first.y) / span;

            let pathLen = 0;
            for (let i = 1; i < pts.length; i++) {
                pathLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
            }
            const power = Math.min(19, Math.max(8, span * 0.05 + pathLen * 0.02));

            /* swing: translate the stick so its blade meets the puck, and
               wind up in whichever rotation moves the blade AWAY from the
               puck first, so the downswing sweeps forward into it */
            const ux = st.puck.x - last.x;
            const uy = st.puck.y - last.y;
            const rx = last.x - first.x;
            const ry = last.y - first.y;
            const rot = (-ry * ux + rx * uy) >= 0 ? 1 : -1;

            /* the stick can only lunge so far: draw it too far away and
               the swing is an air ball */
            const dist = Math.hypot(ux, uy) || 1;
            const reach = span * 1.1 + 60;
            const frac = Math.min(1, reach / dist);

            st.stick = {
                pts,
                t: 0,
                cur: null,
                rot,
                tx: (ux - dirX * (PUCK_R + 1)) * frac,
                ty: (uy - dirY * (PUCK_R + 1)) * frac,
                dirX, dirY, power,
            };
        };

        /*
         * Swing model: a real backswing (~63 deg), then an accelerating
         * downswing that sweeps the blade THROUGH the puck's position at
         * peak angular speed and follows through past it. The translation
         * finishes exactly when the stick returns to its drawn angle, so
         * contact happens mid-arc with the blade genuinely moving.
         */
        const THETA_MAX = 1.1;    // backswing, rad
        const THETA_F = 0.6;      // follow-through, rad
        const K_C = Math.sqrt(THETA_MAX / (THETA_MAX + THETA_F));

        const stickPose = (s, t) => {
            let theta;
            let e;
            if (t < 0.4) {
                const k = t / 0.4;
                theta = -THETA_MAX * k * (2 - k);                     // ease into the top of the backswing
                e = 0;
            } else {
                const k = (t - 0.4) / 0.6;
                theta = -THETA_MAX + (THETA_MAX + THETA_F) * k * k;   // accelerating downswing
                e = Math.min(1, (k / K_C) * (k / K_C));               // arrive at the puck as theta crosses 0
            }
            theta *= s.rot || 1;                                      // wind away from the puck, swing into it
            const h = s.pts[0];
            const cos = Math.cos(theta);
            const sin = Math.sin(theta);
            const ox = s.tx * e;
            const oy = s.ty * e;
            return s.pts.map((p) => {
                const dx = p.x - h.x;
                const dy = p.y - h.y;
                return { x: h.x + dx * cos - dy * sin + ox, y: h.y + dx * sin + dy * cos + oy };
            });
        };

        /* distance from point q to segment ab (for swept-contact checks) */
        const segDist = (q, a, b) => {
            const abx = b.x - a.x;
            const aby = b.y - a.y;
            const len2 = abx * abx + aby * aby;
            const t = len2 ? Math.min(1, Math.max(0, ((q.x - a.x) * abx + (q.y - a.y) * aby) / len2)) : 0;
            return Math.hypot(q.x - (a.x + abx * t), q.y - (a.y + aby * t));
        };

        const onDown = (e) => {
            if (st.over) {
                st = freshState();
                if (cbRef.current.onRestart) cbRef.current.onRestart();
                return;
            }
            if (st.puck.moving || st.stick || st.settleAt) return;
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
            const patrol = (NET_W / 2) * 0.8;
            return st.netX + NET_W / 2 + Math.sin(st.goalieT) * patrol;
        };

        /* distance from point to the goalie's spine segment */
        const goalieDist = (x, y) => {
            const gx = goalieX();
            const cy = Math.min(GOALIE_BOT, Math.max(GOALIE_TOP, y));
            return { d: Math.hypot(x - gx, y - cy), gx, cy };
        };

        const step = () => {
            st.goalieT += 0.035 + st.goals * 0.012;   // scores make it jumpy

            if (st.settleAt && performance.now() - st.settleAt > 900) nextRound();

            /* stick swing: real contact detection against the swept stick */
            if (st.stick) {
                const s = st.stick;
                const prev = s.cur || stickPose(s, s.t);
                s.t += 0.035;
                const t = Math.min(1, s.t);
                const cur = stickPose(s, t);
                s.cur = cur;

                let hitI = -1;
                if (t >= 0.42) {   // only the downswing can hit; backswings don't score
                    /* check the path each stick point swept this frame */
                    let bestD = Infinity;
                    for (let i = 0; i < cur.length; i++) {
                        const d = segDist(st.puck, prev[Math.min(i, prev.length - 1)], cur[i]);
                        if (d < bestD) { bestD = d; hitI = i; }
                    }
                    if (bestD > PUCK_R + 5) hitI = -1;   // contact is earned, not given
                }

                if (hitI < 0 && t >= 1) {
                    /* full swing, no puck: a whiff */
                    showHint(pick(WHIFF_LINES));
                    st.swingOut = { s, alpha: 1 };
                    st.stick = null;
                } else if (hitI >= 0) {
                    /* the puck flies the way the striking point was moving,
                       as hard as the blade was actually traveling */
                    const a = prev[Math.min(hitI, prev.length - 1)];
                    const b = cur[hitI];
                    let vx = b.x - a.x;
                    let vy = b.y - a.y;
                    let m = Math.hypot(vx, vy);
                    if (m < 1.5) { vx = s.dirX; vy = s.dirY; m = 1; }
                    const shot = Math.min(24, Math.max(8, m * 0.9 + s.power * 0.4));
                    st.puck.vx = (vx / m) * shot;
                    st.puck.vy = (vy / m) * shot;
                    st.puck.moving = true;
                    st.minMouthDist = Infinity;
                    st.swingOut = { s, alpha: 1 };   // follow through, don't freeze
                    st.stick = null;
                }
            }

            /* follow-through: the stick keeps swinging past contact as it fades */
            if (st.swingOut) {
                const so = st.swingOut;
                so.s.t = Math.min(1, so.s.t + 0.035);
                so.alpha -= so.s.t >= 1 ? 0.06 : 0.025;
                if (so.alpha <= 0) st.swingOut = null;
            }

            const p = st.puck;
            if (!p.moving) return;

            /* substep so a fast puck can't tunnel through goalie or boards */
            const speed = Math.hypot(p.vx, p.vy);
            const n = Math.max(1, Math.ceil(speed / 4));
            for (let i = 0; i < n && p.moving; i++) {
                const vxBefore = p.vx;
                const vyBefore = p.vy;
                const xBefore = p.x;
                const yBefore = p.y;

                /* how close is this run getting to the mouth of the net? */
                {
                    const mx1 = st.netX + 6;
                    const mx2 = st.netX + NET_W - 6;
                    const cx = Math.max(mx1, Math.min(mx2, p.x));
                    const d = Math.hypot(p.x - cx, p.y - BOARD_Y);
                    if (d < (st.minMouthDist || Infinity)) st.minMouthDist = d;
                }
                p.x += p.vx / n;
                p.y += p.vy / n;

                /* the goalie is solid */
                const g = goalieDist(p.x, p.y);
                if (g.d < PUCK_R + GOALIE_R) {
                    const nx = (p.x - g.gx) / (g.d || 1);
                    const ny = (p.y - g.cy) / (g.d || 1);
                    const dot = p.vx * nx + p.vy * ny;
                    p.vx = (p.vx - 2 * dot * nx) * 0.55;
                    p.vy = (p.vy - 2 * dot * ny) * 0.55;
                    p.x = g.gx + nx * (PUCK_R + GOALIE_R + 1);
                    p.y = g.cy + ny * (PUCK_R + GOALIE_R + 1);
                    /* was it even on target? project the pre-save trajectory */
                    let onTarget = false;
                    let offBy = Infinity;
                    if (vyBefore < 0) {
                        const t = (BOARD_Y - yBefore) / vyBefore;
                        if (t > 0) {
                            const xAtLine = xBefore + vxBefore * t;
                            const mx1 = st.netX + 6;
                            const mx2 = st.netX + NET_W - 6;
                            onTarget = xAtLine > mx1 && xAtLine < mx2;
                            offBy = onTarget ? 0 : Math.min(Math.abs(xAtLine - mx1), Math.abs(xAtLine - mx2));
                        }
                    }
                    endShot(
                        onTarget ? pick(SAVE_LINES)
                        : offBy < 35 ? "okay, that one ALMOST counted. still no."
                        : SAVE_WIDE_LINE,
                        false
                    );
                    break;
                }

                /* top boards, with the net opening cut into them */
                if (p.y < BOARD_Y + PUCK_R && p.vy < 0) {
                    const inMouth = p.x > st.netX + 6 && p.x < st.netX + NET_W - 6;
                    if (inMouth) {
                        endShot(GOAL_LINES[Math.floor(Math.random() * GOAL_LINES.length)], true);
                        break;
                    }
                    p.y = BOARD_Y + PUCK_R;
                    p.vy = Math.abs(p.vy) * 0.9;
                }

                /* side + bottom boards */
                if (p.x < PUCK_R + 4) { p.x = PUCK_R + 4; p.vx = Math.abs(p.vx) * 0.9; }
                if (p.x > W - PUCK_R - 4) { p.x = W - PUCK_R - 4; p.vx = -Math.abs(p.vx) * 0.9; }
                if (p.y > H - PUCK_R - 4) { p.y = H - PUCK_R - 4; p.vy = -Math.abs(p.vy) * 0.9; }
            }

            if (!p.moving) return;
            p.vx *= 0.992;                             // ice
            p.vy *= 0.992;
            if (Math.hypot(p.vx, p.vy) < 0.35) {
                endShot(missLineFor(st.minMouthDist == null ? Infinity : st.minMouthDist), false);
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
            const T = GOALIE_TOP;

            /* masked helmet */
            c.strokeStyle = col.ink;
            c.lineWidth = 2.2;
            c.beginPath(); c.arc(gx, T + 5, 7.5, 0, Math.PI * 2); c.stroke();
            c.lineWidth = 1.2;
            wobblyLine(gx - 4, T + 3, gx + 4, T + 3);                                // mask bars
            wobblyLine(gx - 5, T + 7, gx + 5, T + 7);
            wobblyLine(gx, T, gx, T + 10);

            /* bulky chest and shoulders */
            c.lineWidth = 2.2;
            c.beginPath();
            c.moveTo(gx - 15, T + 16);
            c.quadraticCurveTo(gx - 17, T + 12, gx - 9, T + 12);
            c.lineTo(gx + 9, T + 12);
            c.quadraticCurveTo(gx + 17, T + 12, gx + 15, T + 16);
            c.lineTo(gx + 11, T + 31);
            c.lineTo(gx - 11, T + 31);
            c.closePath();
            c.stroke();
            c.lineWidth = 1;
            c.globalAlpha = 0.5;
            wobblyLine(gx - 11, T + 20, gx + 11, T + 20);                            // chest seam
            c.globalAlpha = 1;

            /* catching glove (their left, our left) */
            c.lineWidth = 2;
            c.beginPath(); c.arc(gx - 19, T + 21, 5.5, 0, Math.PI * 2); c.stroke();
            c.beginPath(); c.arc(gx - 19, T + 21, 2.5, -0.6, 2.2); c.stroke();       // pocket

            /* blocker + stick */
            c.beginPath();
            c.rect(gx + 15, T + 17, 7, 9);
            c.stroke();
            wobblyLine(gx + 19, T + 26, gx + 24, T + 48);                            // stick shaft
            c.lineWidth = 3.5;
            wobblyLine(gx + 24, T + 48, gx + 31, T + 50);                            // blade

            /* big leg pads, slightly splayed */
            c.strokeStyle = col.red;
            c.lineWidth = 2.2;
            for (const s of [-1, 1]) {
                const px = gx + s * 8;
                c.beginPath();
                c.moveTo(px - 4.5, T + 31);
                c.lineTo(px - 5.5 + s * 1.5, T + 48);
                c.quadraticCurveTo(px + s * 1.5, T + 52, px + 5.5 + s * 1.5, T + 48);
                c.lineTo(px + 4.5, T + 31);
                c.closePath();
                c.stroke();
                c.lineWidth = 1;
                c.globalAlpha = 0.55;
                wobblyLine(px - 4.5, T + 37, px + 5, T + 37);                        // pad segments
                wobblyLine(px - 5, T + 43, px + 5.5, T + 43);
                c.globalAlpha = 1;
                c.lineWidth = 2.2;
            }

            /* skates */
            c.strokeStyle = col.ink;
            c.lineWidth = 2;
            wobblyLine(gx - 14, T + 53, gx - 4, T + 53);
            wobblyLine(gx + 4, T + 53, gx + 14, T + 53);
        };

        const drawStick = (pts, ox, oy, alpha) => {
            if (!pts || pts.length < 2) return;
            c.globalAlpha = alpha;
            c.strokeStyle = col.blue;
            c.lineWidth = 3.5;
            c.lineJoin = 'round';
            c.lineCap = 'round';
            c.beginPath();
            c.moveTo(pts[0].x + ox, pts[0].y + oy);
            for (let i = 1; i < pts.length; i++) c.lineTo(pts[i].x + ox, pts[i].y + oy);
            c.stroke();
            /* a little blade angle at the end makes it a stick */
            const a = pts[pts.length - 1];
            const b = pts[Math.max(0, pts.length - 6)];
            const ang = Math.atan2(a.y - b.y, a.x - b.x);
            c.beginPath();
            c.moveTo(a.x + ox, a.y + oy);
            c.lineTo(a.x + ox + Math.cos(ang + 0.9) * 17, a.y + oy + Math.sin(ang + 0.9) * 17);
            c.stroke();
            /* tape on the handle */
            const h2 = pts[Math.min(pts.length - 1, 5)];
            c.strokeStyle = col.red;
            c.lineWidth = 5;
            c.beginPath();
            c.moveTo(pts[0].x + ox, pts[0].y + oy);
            c.lineTo(h2.x + ox, h2.y + oy);
            c.stroke();
            c.globalAlpha = 1;
        };

        const drawStrokeLayer = () => {
            if (st.drawing) drawStick(st.stroke, 0, 0, 0.9);
            if (st.stick) drawStick(st.stick.cur || st.stick.pts, 0, 0, 1);
            if (st.swingOut) {
                drawStick(stickPose(st.swingOut.s, st.swingOut.s.t), 0, 0, Math.max(0, st.swingOut.alpha));
            }
            if (st.ghost && st.ghostAlpha > 0) {
                drawStick(st.ghost.tpts, 0, 0, st.ghostAlpha);
                st.ghostAlpha -= 0.04;
            }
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

            if (!st.puck.moving && !st.over && !st.drawing && !st.stick && !st.settleAt && st.shots === 0 && st.ghostAlpha <= 0) {
                c.fillStyle = col.muted;
                c.font = script(24);
                c.textAlign = 'center';
                c.fillText('draw a hockey stick, handle to blade. it shoots the way it points.', W / 2, H - 36);
            }

            if (st.hint && now - st.hintAt < 1500) {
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
            drawStrokeLayer();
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="nf-canvas hand">
            <canvas ref={canvasRef}></canvas>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* The board of honor: top runs, scribbled into this browser.          */
/* ------------------------------------------------------------------ */

const MAX_SCORES = 20;

const loadScores = () => {
    try {
        const raw = JSON.parse(localStorage.getItem('shootout-scores'));
        return Array.isArray(raw) ? raw : [];
    } catch (e) {
        return [];
    }
};

const SCORES_API = process.env.NODE_ENV === 'development' ? null : '/api/scores';

function ScoreBoard({ lastRun, onRestart }) {
    const [scores, setScores] = useState(loadScores);
    const [isGlobal, setIsGlobal] = useState(false);
    const [name, setName] = useState('');
    const [savedId, setSavedId] = useState(null);

    useEffect(() => {
        if (!SCORES_API) return;
        fetch(SCORES_API)
            .then((r) => (r.ok ? r.json() : Promise.reject(r)))
            .then((d) => {
                if (Array.isArray(d.scores)) {
                    setScores(d.scores);
                    setIsGlobal(true);
                }
            })
            .catch(() => { /* cloud napping: the local list stands in */ });
    }, []);

    const qualifies =
        lastRun &&
        savedId !== lastRun.id &&
        (scores.length < MAX_SCORES || lastRun.goals > scores[scores.length - 1].goals);

    const saveLocal = (entry) => {
        const next = [...scores, entry]
            .sort((a, b) => b.goals - a.goals)
            .slice(0, MAX_SCORES);
        setScores(next);
        try { localStorage.setItem('shootout-scores', JSON.stringify(next)); } catch (err) { /* fine */ }
    };

    const sign = (e) => {
        e.preventDefault();
        if (!lastRun) return;
        const entry = { name: (name.trim() || 'anon').slice(0, 14), goals: lastRun.goals };
        setSavedId(lastRun.id);
        setName('');
        if (SCORES_API && isGlobal) {
            fetch(SCORES_API, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(entry),
            })
                .then((r) => (r.ok ? r.json() : Promise.reject(r)))
                .then((d) => { if (Array.isArray(d.scores)) setScores(d.scores); })
                .catch(() => saveLocal(entry));
        } else {
            saveLocal(entry);
        }
    };

    return (
        <div className="nf-board hand2 tilt1">
            <h2 className="script">top shelf club{isGlobal ? '' : ' (this notebook only)'}</h2>
            <span className="nf-board__run script">
                your run: {lastRun.goals}/5 — {verdict(lastRun.goals)[0]}
            </span>
            {scores.length === 0 ? (
                <p className="nf-board__empty script">no names yet. five pucks, immortality.</p>
            ) : (
                <ol className="nf-board__list">
                    {scores.map((sc, i) => (
                        <li key={`${sc.name}-${i}`}>
                            <span className="script nf-board__name">{i + 1}. {sc.name}</span>
                            <span className="script nf-board__goals">{sc.goals}/5</span>
                        </li>
                    ))}
                </ol>
            )}
            {qualifies && (
                <form className="nf-board__entry" onSubmit={sign}>
                    <span className="script nf-board__prompt">{lastRun.goals}/5 makes the board — sign it:</span>
                    <input
                        type="text"
                        value={name}
                        maxLength={14}
                        placeholder="your name"
                        onChange={(e) => setName(e.target.value)}
                        aria-label="Your name for the scoreboard"
                    />
                    <button type="submit" className="hand script">sign</button>
                </form>
            )}
            {lastRun && savedId === lastRun.id && (
                <span className="nf-board__done script">immortalized.</span>
            )}
            <button type="button" className="nf-board__again hand script" onClick={onRestart}>
                run it back →
            </button>
        </div>
    );
}

/* ------------------------------------------------------------------ */
/* The ripped page that insists there is no game behind it.            */
/* Three acts: pull the page, break the word, crack the lock.          */
/* ------------------------------------------------------------------ */

const PULL_NOTES = [
    "nothing under there.",
    "really. the page is just gone. 404.",
    "stop pulling. you'll tear the binding and then we'll BOTH be sorry.",
];
const PULLS_TO_TEAR = 4;

const WORD = 'NOTHING'.split('');

const WRONG_CODE_NOTES = [
    "nope. (it's also not your birthday.)",
    "wrong. I'm honestly relieved.",
    "not it. maybe the answer was somewhere on this page all along. who knows.",
];

export function Notfound() {
    // page → tearing → nothing → lock → game
    const [phase, setPhase] = useState('page');
    const [attempts, setAttempts] = useState(0);
    const [note, setNote] = useState(null);
    const [noteKey, setNoteKey] = useState(0);
    const [pull, setPull] = useState(0);
    const [dragging, setDragging] = useState(false);
    const [fallen, setFallen] = useState([]);
    const [combo, setCombo] = useState('');
    const [comboShake, setComboShake] = useState(false);
    const [wrongCount, setWrongCount] = useState(0);
    const [lastRun, setLastRun] = useState(null);
    const gameRestart = useRef(null);
    const startY = useRef(null);

    const say = (text) => {
        setNote(text);
        setNoteKey((k) => k + 1);
    };

    /* act one: the pull ------------------------------------------------ */
    const onPointerDown = (e) => {
        if (phase !== 'page') return;
        e.currentTarget.setPointerCapture(e.pointerId);
        startY.current = e.clientY;
        setDragging(true);
    };

    const onPointerMove = (e) => {
        if (!dragging || startY.current === null) return;
        const delta = Math.max(0, e.clientY - startY.current);
        setPull(110 * (1 - Math.exp(-delta / 150)));
    };

    const onPointerUp = () => {
        if (!dragging) return;
        setDragging(false);
        startY.current = null;
        setPull(0);

        const n = attempts + 1;
        setAttempts(n);

        if (n >= PULLS_TO_TEAR) {
            say("THERE. see? nothing. and I'm taping the binding, so that's the LAST page you pull.");
            setPhase('tearing');
            setTimeout(() => setPhase('nothing'), 950);
        } else {
            say(PULL_NOTES[Math.min(n - 1, PULL_NOTES.length - 1)]);
        }
    };

    /* act two: the word ------------------------------------------------ */
    const dropLetter = (i) => {
        if (phase !== 'nothing' || fallen.includes(i)) return;
        const next = [...fallen, i];
        setFallen(next);
        if (next.length === 1) say("hey. HEY. stop poking my words.");
        else if (next.length === 3) say("do you know how long it took to typeset that?");
        else if (next.length === WORD.length) {
            say("...fine, the word's gone. there's still no ga— wait. was that always back there?");
            setTimeout(() => setPhase('lock'), 1400);
        }
    };

    /* act three: the lock ---------------------------------------------- */
    const pressDigit = (d) => {
        if (phase !== 'lock' || combo.length >= 3) return;
        const next = combo + d;
        setCombo(next);
        if (next.length === 3) {
            if (next === '404') {
                say("WHO PUTS THE ANSWER IN THE QUESTION?! ...ugh. fine. FINE.");
                setTimeout(() => setPhase('game'), 1200);
            } else {
                setComboShake(true);
                say(WRONG_CODE_NOTES[Math.min(wrongCount, WRONG_CODE_NOTES.length - 1)]);
                setWrongCount((w) => w + 1);
                setTimeout(() => {
                    setCombo('');
                    setComboShake(false);
                }, 650);
            }
        }
    };

    if (phase === 'game') {
        return (
            <div className="nf nf--game">
                <h1 className="script">...okay. there WAS a game. shootout practice, pen edition.</h1>
                <p className="nf-controls script">draw a hockey stick (handle → blade)</p>
                <div className="nf-gamewrap">
                    <DrawShotGame onGameOver={setLastRun} onRestart={() => setLastRun(null)} restartRef={gameRestart} />
                    {lastRun && (
                        <ScoreBoard
                            lastRun={lastRun}
                            onRestart={() => gameRestart.current && gameRestart.current()}
                        />
                    )}
                </div>
                <Link to="/" className="nb-btn hand2 nf-home">tape the page back → home</Link>
            </div>
        );
    }

    return (
        <div className="nf">
            <div className="nf-scene">
                <div
                    className={`nf-binding ${phase === 'nothing' || phase === 'lock' ? 'nf-binding--reinforced' : ''}`}
                    aria-hidden="true"
                ></div>

                {(phase === 'page' || phase === 'tearing') && (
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
                )}

                {phase === 'nothing' && (
                    <div className="nf-page nf-page--static">
                        <h2 className="nf-nothing script">
                            there is{' '}
                            <span className="nf-word">
                                {WORD.map((ch, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        className={`nf-letter script ${fallen.includes(i) ? 'nf-letter--fall' : ''}`}
                                        onClick={() => dropLetter(i)}
                                        aria-label={`letter ${ch}`}
                                    >
                                        {ch}
                                    </button>
                                ))}
                            </span>{' '}
                            here.
                        </h2>
                        <p className="nf-line nf-line--muted">told you. a certified, inspected absence of game.</p>
                        <span className="nf-hint script">(...although the letters do look a bit loose.)</span>
                        <Link to="/" className="nb-btn hand nf-home">go back home</Link>
                    </div>
                )}

                {phase === 'lock' && (
                    <div className="nf-page nf-page--static">
                        <p className="nf-line">a little hatch. behind the word. of course.</p>
                        <div className={`nf-combo script ${comboShake ? 'nf-combo--shake' : ''}`}>
                            {[0, 1, 2].map((i) => (
                                <span key={i} className="nf-combo__slot hand2">{combo[i] || '·'}</span>
                            ))}
                        </div>
                        <div className="nf-keypad">
                            {['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'].map((d, i) => (
                                <button
                                    key={d}
                                    type="button"
                                    className={`nf-key script ${i % 2 ? 'hand2' : 'hand'}`}
                                    onClick={() => pressDigit(d)}
                                >
                                    {d}
                                </button>
                            ))}
                        </div>
                        <aside className="nf-combohint nb-scrapnote script tilt2">
                            whatever you do, do NOT enter 4-0-4. there is DEFINITELY no game behind 4-0-4.
                        </aside>
                    </div>
                )}

                {note && (
                    <div key={noteKey} className="nf-note nb-scrapnote script" role="status">
                        {note}
                    </div>
                )}
            </div>
        </div>
    );
}
