import React, { useEffect, useRef, useState } from "react";
import './notfound.css';
import { Link } from 'react-router-dom';
import { floorCollisions, platformCollisions } from './data/collisions.js';
import { Player } from "./classes/player.js";
import { Sprite } from "./classes/sprite.js";
import idle from '../../assets/Idle.png';
import run from '../../assets/run.png';
import jump from '../../assets/Jump.png';
import fall from '../../assets/Fall.png';
import fallleft from '../../assets/FallLeft.png';
import idleleft from '../../assets/IdleLeft.png';
import jumpleft from '../../assets/JumpLeft.png';
import runleft from '../../assets/RunLeft.png';

/* ------------------------------------------------------------------ */
/* The platformer, unchanged in behavior, mounted only once revealed.  */
/* ------------------------------------------------------------------ */

function PlatformerGame() {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const c = canvas.getContext('2d');

        canvas.width = 1024;
        canvas.height = 576;
        const gravity = 0.1;
        const scaledCanvas = {
            width: canvas.width / 4,
            height: canvas.height / 4
        };

        class CollisionBlock {
            constructor({ position, height = 16 }) {
                this.position = position;
                this.width = 16;
                this.height = height;
            }

            draw() {
                c.fillStyle = 'rgba(255, 0, 0, 0.5)';
                c.fillRect(this.position.x, this.position.y, this.width, this.height);
            }

            update() {
                this.draw();
            }
        }

        const floorCollisions2D = [];
        for (let i = 0; i < floorCollisions.length; i += 36) {
            floorCollisions2D.push(floorCollisions.slice(i, i + 36));
        }

        const CollisionBlocks = [];
        floorCollisions2D.forEach((row, y) => {
            row.forEach((symbol, x) => {
                if (symbol === 202) {
                    CollisionBlocks.push(new CollisionBlock({
                        position: {
                            x: x * 16,
                            y: y * 16
                        },
                        c
                    }));
                }
            });
        });

        const platformCollisions2D = [];
        for (let i = 0; i < platformCollisions.length; i += 36) {
            platformCollisions2D.push(platformCollisions.slice(i, i + 36));
        }

        const platformCollisionBlocks = [];
        platformCollisions2D.forEach((row, y) => {
            row.forEach((symbol, x) => {
                if (symbol === 202) {
                    platformCollisionBlocks.push(new CollisionBlock({
                        position: {
                            x: x * 16,
                            y: y * 16
                        },
                        height: 4,
                        c
                    }));
                }
            });
        });

        const player = new Player({
            position: {
                x: 100,
                y: 300,
            },
            CollisionBlocks,
            platformCollisionBlocks,
            c,
            gravity,
            imageSrc: idle,
            frameRate: 11,
            animations: {
                Idle: {
                    imageSrc: idle,
                    frameRate: 11,
                    frameBuffer: 10
                },
                Run: {
                    imageSrc: run,
                    frameRate: 8,
                    frameBuffer: 10
                },
                Jump: {
                    imageSrc: jump,
                    frameRate: 1,
                    frameBuffer: 3
                },
                Fall: {
                    imageSrc: fall,
                    frameRate: 1,
                    frameBuffer: 3
                },
                FallLeft: {
                    imageSrc: fallleft,
                    frameRate: 1,
                    frameBuffer: 3
                },
                JumpLeft: {
                    imageSrc: jumpleft,
                    frameRate: 1,
                    frameBuffer: 3
                },
                IdleLeft: {
                    imageSrc: idleleft,
                    frameRate: 11,
                    frameBuffer: 10
                },
                RunLeft: {
                    imageSrc: runleft,
                    frameRate: 8,
                    frameBuffer: 10
                }
            }
        });

        const keys = {
            d: {
                pressed: false,
            },
            a: {
                pressed: false,
            }
        };

        const background = new Sprite({
            position: {
                x: 0,
                y: 0
            },
            imageSrc: 'https://i.imgur.com/gwTCzye.png',
            c
        });

        const backgroundImageHeight = 432;

        const camera = {
            position: {
                x: 0,
                y: -backgroundImageHeight + scaledCanvas.height
            },
        };

        let alive = true;

        function animate() {
            if (!alive) return;
            window.requestAnimationFrame(animate);

            c.fillStyle = 'white';
            c.fillRect(0, 0, canvas.width, canvas.height);

            c.save();
            c.scale(4, 4);
            c.translate(camera.position.x, camera.position.y);
            background.update();

            player.checkForHorizontalCanvasCollisions();
            player.update();

            player.velocity.x = 0;
            if (keys.d.pressed) {
                player.switchSprite('Run');
                player.velocity.x = 1.25;
                player.lastDirection = 'right';
                player.shouldPanCameraToTheLeft({ canvas, camera });
            } else if (keys.a.pressed) {
                player.switchSprite('RunLeft');
                player.velocity.x = -1.25;
                player.lastDirection = 'left';
                player.shouldPanCameraToTheRight({ canvas, camera });
            } else if (player.velocity.y === 0) {
                if (player.lastDirection === 'right') {
                    player.switchSprite('Idle');
                } else {
                    player.switchSprite('IdleLeft');
                }
            }

            if (player.velocity.y < 0) {
                player.shouldPanCameraDown({ canvas, camera });
                if (player.lastDirection === 'right') {
                    player.switchSprite('Jump');
                } else {
                    player.switchSprite('JumpLeft');
                }
            } else if (player.velocity.y > 0) {
                player.shouldPanCameraUp({ canvas, camera });
                if (player.lastDirection === 'right') {
                    player.switchSprite('Fall');
                } else {
                    player.switchSprite('FallLeft');
                }
            }

            c.restore();
        }

        animate();

        const onKeyDown = (event) => {
            switch (event.key) {
                case 'd':
                    keys.d.pressed = true;
                    break;
                case 'a':
                    keys.a.pressed = true;
                    break;
                case 'w':
                    if (player.JumpCounter === false) {
                        player.velocity.y = -4;
                        player.changeJumpCounter(true);
                    }
                    break;
                case 'ArrowUp':
                    if (player.JumpCounter === false) {
                        player.velocity.y = -4;
                        player.changeJumpCounter(true);
                    }
                    break;
                case 'ArrowLeft':
                    keys.a.pressed = true;
                    break;
                case 'ArrowRight':
                    keys.d.pressed = true;
                    break;
                default:
                    break;
            }
        };

        const onKeyUp = (event) => {
            switch (event.key) {
                case 'd':
                    keys.d.pressed = false;
                    break;
                case 'a':
                    keys.a.pressed = false;
                    break;
                case 'ArrowLeft':
                    keys.a.pressed = false;
                    break;
                case 'ArrowRight':
                    keys.d.pressed = false;
                    break;
                default:
                    break;
            }
        };

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        return () => {
            alive = false;
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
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
                <h1 className="script">...okay. there WAS a game. there was always a game.</h1>
                <p className="nf-controls script">a / d to run · w to jump · easter eggs included</p>
                <PlatformerGame />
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
                    <div key={attempts} className="nf-note hand2 script" role="status">
                        {note}
                    </div>
                )}
            </div>
        </div>
    );
}
