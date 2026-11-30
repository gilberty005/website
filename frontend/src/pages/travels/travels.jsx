import React, { useEffect, useRef, useState } from "react";
import "./travels.css";
import pokemon3 from "../../assets/pokemon3.png";

/*
 * Pins live in map coordinates (viewBox 0 0 1000 520, equirectangular:
 * x = (lon+180)/360*1000, y = (90-lat)/180*520).
 * Add a place: { name, x, y, img (optional), caption }.
 */
export const places = [
  { name: "calgary", x: 183, y: 113, img: "/travels/calgary.jpg", caption: "home. the executive in charge." },
  { name: "boulder", x: 208, y: 145, img: pokemon3, caption: "SSP summer. we chased an asteroid from here." },
  { name: "new york", x: 294, y: 142, img: "/travels/newyork.jpg", caption: "current coordinates. a very large room, mid-concert." },
  { name: "tokyo", x: 888, y: 157, img: "/travels/tokyo.jpg", caption: "teamlab. the ceiling went on forever." },
  { name: "vancouver", x: 158, y: 118, img: "/travels/vancouver.jpg", caption: "deep cove. the view that made me late." },
  { name: "seattle", x: 160, y: 123, img: "/travels/seattle.jpg", caption: "cherry blossom season clocked in." },
  { name: "austin", x: 229, y: 173, img: "/travels/austin.jpg", caption: "brisket studies, summer term." },
  { name: "san francisco", x: 160, y: 151, img: "/travels/sanfrancisco.jpg", caption: "startup this, startup that. I just want to hug a tree." },
  { name: "toronto", x: 279, y: 134, img: "/travels/toronto.jpg", caption: "unfortunately, the night the blue jays lost game 7. still crying." },
  { name: "boston", x: 303, y: 138, img: "/travels/boston.jpg", caption: "allegedly a city. I mostly saw concerts." },
  { name: "bahamas", x: 285, y: 188, img: "/travels/bahamas.jpg", caption: "the water is not photoshopped. promise." },
  { name: "puerto rico", x: 315, y: 207, img: "/travels/puertorico.jpg", caption: "old san juan, before breakfast." },
  { name: "paris", x: 507, y: 119, img: "/travels/paris.jpg", caption: "paris from the tower, pretending to be a map." },
  { name: "amsterdam", x: 514, y: 109, img: "/travels/amsterdam.jpg", caption: "canals at golden hour, exactly as advertised." },
  { name: "brussels", x: 512, y: 113, img: "/travels/brussels.jpg", caption: "the waffle situation is serious here." },
  { name: "bruges", x: 509, y: 112, img: "/travels/bruges.jpg", caption: "gothic to an unreasonable degree." },
  { name: "venice", x: 534, y: 129, img: "/travels/venice.jpg", caption: "canal-side seating. the boats are double-parked." },
  { name: "beijing", x: 823, y: 145, img: "/travels/beijing.jpg", caption: "10,500 km from calgary. found tim hortons anyway." },
  { name: "zhengzhou", x: 816, y: 160, img: "/travels/zhengzhou.jpg", caption: "family turf. lotus season on the canal." },
  { name: "shanghai", x: 838, y: 170, img: "/travels/shanghai.jpg", caption: "the pearl tower, dressed for the evening." },
];

/*
 * Coastlines sketched over the same projection, messy on purpose.
 * Vertices were plotted from real coordinates, then left wobbly.
 */
export const CONTINENTS = [
  // north america: alaska, arctic, hudson bay, east coast, gulf, baja
  "M 39 75 L 64 55 L 111 58 L 153 58 L 194 61 L 236 64 L 267 76 L 258 95 L 264 108 L 286 98 L 319 84 L 331 92 L 342 104 L 351 120 L 334 124 L 322 118 L 325 131 L 314 131 L 303 138 L 294 143 L 290 158 L 275 169 L 278 182 L 276 188 L 269 176 L 250 176 L 231 179 L 233 204 L 247 205 L 258 198 L 261 214 L 272 225 L 279 234 L 264 228 L 247 221 L 233 214 L 208 202 L 197 182 L 195 194 L 181 176 L 175 166 L 160 151 L 156 144 L 156 123 L 144 110 L 111 90 L 78 92 L 83 84 L 39 75 Z",
  // south america
  "M 286 237 L 303 225 L 322 230 L 347 243 L 361 260 L 403 276 L 403 283 L 392 298 L 389 318 L 381 326 L 367 340 L 353 358 L 339 360 L 328 373 L 319 390 L 311 404 L 308 417 L 297 393 L 296 367 L 301 347 L 306 318 L 290 300 L 286 295 L 275 277 L 278 267 L 285 257 Z",
  // greenland
  "M 339 75 L 344 64 L 339 52 L 317 38 L 333 40 L 372 23 L 411 19 L 450 39 L 431 48 L 439 58 L 411 64 L 389 72 L 381 87 L 356 87 Z",
  // iceland
  "M 433 70 L 447 69 L 452 74 L 443 78 L 432 75 Z",
  // eurasia: iberia, north sea, scandinavia, siberia, kamchatka, china,
  // indochina, india, arabia, the mediterranean with italy's boot
  "M 485 156 L 474 147 L 475 134 L 494 134 L 488 121 L 500 117 L 506 113 L 514 107 L 522 95 L 528 90 L 514 81 L 533 72 L 542 64 L 572 55 L 611 69 L 622 64 L 694 52 L 778 38 L 861 49 L 917 55 L 994 69 L 994 75 L 953 84 L 935 113 L 931 92 L 897 90 L 883 104 L 867 136 L 858 157 L 850 160 L 836 147 L 828 150 L 840 153 L 838 170 L 828 189 L 817 196 L 800 202 L 803 222 L 792 233 L 778 222 L 786 256 L 772 237 L 769 211 L 761 214 L 750 196 L 739 202 L 722 215 L 715 237 L 703 214 L 692 196 L 685 188 L 658 185 L 664 195 L 653 211 L 636 220 L 625 224 L 619 211 L 608 199 L 597 179 L 590 173 L 597 166 L 586 155 L 572 149 L 564 153 L 556 146 L 553 139 L 535 129 L 540 140 L 552 145 L 545 152 L 536 142 L 525 132 L 517 135 L 500 146 L 497 153 Z",
  // africa
  "M 484 157 L 508 154 L 528 152 L 547 170 L 556 168 L 583 170 L 590 175 L 600 196 L 604 208 L 619 227 L 643 226 L 633 246 L 626 254 L 614 266 L 610 272 L 609 280 L 612 295 L 613 303 L 597 317 L 590 335 L 586 346 L 551 359 L 547 347 L 540 332 L 533 312 L 537 285 L 534 277 L 526 263 L 525 259 L 527 248 L 517 248 L 509 242 L 500 244 L 489 245 L 470 242 L 464 235 L 452 218 L 456 208 L 456 199 L 479 163 Z",
  // british isles + ireland
  "M 489 93 L 495 99 L 500 108 L 497 114 L 490 116 L 492 106 L 487 98 Z",
  "M 481 104 L 486 107 L 484 113 L 478 110 Z",
  // cuba + hispaniola/puerto rico
  "M 267 194 L 280 195 L 293 200 L 291 204 L 277 200 L 266 197 Z",
  "M 298 202 L 312 205 L 318 207 L 312 210 L 299 206 Z",
  // japan, as an arc
  "M 893 130 L 901 133 L 897 139 L 890 142 L 891 150 L 888 157 L 878 159 L 868 166 L 863 171 L 867 163 L 876 155 L 884 148 L 886 140 Z",
  // taiwan, philippines, sri lanka
  "M 834 186 L 839 188 L 837 195 L 832 192 Z",
  "M 834 208 L 839 212 L 841 222 L 836 228 L 833 218 Z",
  "M 721 234 L 728 236 L 730 243 L 723 245 L 719 239 Z",
  // sumatra, java, borneo, new guinea
  "M 765 246 L 775 252 L 788 266 L 796 277 L 790 279 L 777 264 L 764 250 Z",
  "M 794 281 L 812 284 L 828 286 L 826 291 L 806 288 L 793 285 Z",
  "M 803 243 L 817 241 L 825 252 L 820 265 L 808 263 L 800 252 Z",
  "M 864 268 L 886 266 L 903 272 L 908 281 L 888 280 L 866 274 Z",
  // australia + tasmania
  "M 816 324 L 839 309 L 850 300 L 864 296 L 878 305 L 886 309 L 896 291 L 905 309 L 925 340 L 920 358 L 903 370 L 885 361 L 858 351 L 847 354 L 819 359 L 822 352 Z",
  "M 905 378 L 912 380 L 909 388 L 902 384 Z",
  // new zealand
  "M 973 365 L 980 371 L 976 378 Z",
  "M 975 380 L 983 386 L 978 394 L 971 386 Z",
  // madagascar
  "M 627 300 L 636 308 L 639 320 L 632 333 L 625 322 L 624 308 Z",
];

const BASE = { x: 0, y: 0, w: 1000 };
const MIN_W = 110;
const vh = (w) => w * 0.52;

/* zooming out past the map leaves the map. the narrator objects. */
const SPACE_NOTES = {
  1: "huh. that's the planet now. all of it.",
  2: "I think you're going too far.",
  3: "this is a NOTEBOOK. about MY TRAVELS.",
  4: "...and now everything is a dot. hope that was worth it.",
};

const SpaceStage = ({ stage }) => {
  const ink = 'var(--nb-ink)';
  const red = 'var(--nb-red)';
  const blue = 'var(--nb-blue)';
  const muted = 'var(--nb-muted)';
  const label = { fontFamily: 'Caveat, cursive', fontSize: 24, fill: muted };

  return (
    <g key={stage} className="nb-space" style={{ transformOrigin: '500px 260px' }}>
      {stage === 1 && (
        <>
          <circle cx="500" cy="260" r="185" fill="none" stroke={ink} strokeWidth="3" />
          {/* a hint of sphere: two meridians and a lazy equator */}
          <path d="M 500 76 C 428 134, 428 386, 500 444 M 500 76 C 572 134, 572 386, 500 444"
            fill="none" stroke={blue} strokeWidth="1.3" strokeDasharray="5 7" opacity="0.45" />
          <path d="M 318 278 C 400 296, 600 296, 682 278" fill="none" stroke={blue} strokeWidth="1.3" strokeDasharray="5 7" opacity="0.45" />
          {/* the atlantic side of home: north america… */}
          <path d="M 378 152 C 398 128, 442 118, 468 130 C 488 120, 510 126, 506 142 C 522 150, 518 166, 502 172 C 508 186, 498 206, 483 212 C 474 227, 458 233, 452 220 C 432 227, 415 216, 410 200 C 395 190, 378 172, 378 152 Z"
            fill="none" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          {/* …south america tapering away… */}
          <path d="M 468 246 C 490 238, 512 248, 506 274 C 500 304, 486 334, 470 348 C 459 334, 451 302, 455 276 C 458 258, 461 250, 468 246 Z"
            fill="none" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          {/* …greenland, iceland-adjacent… */}
          <path d="M 494 100 C 510 90, 530 95, 527 110 C 524 122, 506 127, 495 119 C 489 112, 489 106, 494 100 Z"
            fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          {/* …europe squeezed on the horizon… */}
          <path d="M 560 142 C 574 130, 596 132, 602 146 C 596 157, 580 164, 566 159 C 558 152, 556 148, 560 142 Z"
            fill="none" stroke={ink} strokeWidth="2" strokeLinejoin="round" />
          {/* …and africa with the proper bulge */}
          <path d="M 558 182 C 584 170, 616 176, 632 196 C 646 216, 642 240, 626 256 C 620 282, 606 312, 590 322 C 577 306, 569 280, 572 256 C 560 240, 549 216, 552 200 C 554 190, 555 186, 558 182 Z"
            fill="none" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
          {/* antarctica, peeking */}
          <path d="M 424 422 C 462 434, 538 434, 576 422" fill="none" stroke={ink} strokeWidth="1.8" opacity="0.5" strokeLinecap="round" />
          {/* the pin, holding down new york */}
          <circle cx="486" cy="196" r="4.5" fill={red} />
          <text x="596" y="128" style={label}>my pins (all of them)</text>
          <path d="M 596 136 C 556 152, 516 176, 494 192" fill="none" stroke={muted} strokeWidth="1.5" strokeDasharray="3 4" />
        </>
      )}
      {stage === 2 && (
        <>
          {/* the sun, slightly too pleased with itself */}
          <circle cx="140" cy="260" r="52" fill="none" stroke={red} strokeWidth="3" />
          <path d="M140 188 V166 M140 332 V354 M64 260 H42 M216 260 H238 M88 208 L72 192 M192 208 L208 192 M88 312 L72 328 M192 312 L208 328"
            stroke={red} strokeWidth="2" fill="none" strokeLinecap="round" />
          {/* orbits */}
          {[90, 150, 215, 285, 360, 450, 560, 660].map((r) => (
            <ellipse key={r} cx="140" cy="260" rx={r} ry={r * 0.42} fill="none"
              stroke={ink} strokeWidth="1.4" strokeDasharray="6 8" opacity="0.4" />
          ))}
          {/* the lineup, each actually on its orbit */}
          <circle cx="214" cy="238" r="4" fill={ink} />
          <circle cx="270" cy="292" r="6.5" fill="none" stroke={ink} strokeWidth="2" />
          <circle cx="348" cy="237" r="7.5" fill={blue} />
          <circle cx="304" cy="358" r="5" fill="none" stroke={red} strokeWidth="2" />
          <circle cx="458" cy="189" r="15" fill="none" stroke={ink} strokeWidth="2.2" />
          <path d="M 444 185 C 452 189, 464 189, 472 185" stroke={ink} strokeWidth="1.5" fill="none" />
          <circle cx="568" cy="318" r="12" fill="none" stroke={ink} strokeWidth="2.2" />
          <ellipse cx="568" cy="318" rx="26" ry="6.5" fill="none" stroke={ink} strokeWidth="1.6"
            transform="rotate(-14 568 318)" />
          <circle cx="694" cy="227" r="8" fill="none" stroke={ink} strokeWidth="2" />
          <circle cx="790" cy="308" r="7" fill="none" stroke={blue} strokeWidth="2" />
          {/* a comet, late for something */}
          <circle cx="742" cy="118" r="4.5" fill="none" stroke={ink} strokeWidth="2" />
          <path d="M 749 113 L 802 84 M 748 121 L 798 102" stroke={muted} strokeWidth="1.5"
            fill="none" strokeDasharray="4 5" strokeLinecap="round" />
          {/* stray stars */}
          {[[880, 180], [920, 350], [850, 450], [640, 460]].map(([x, y], i) => (
            <path key={i} d={`M ${x - 6} ${y} H ${x + 6} M ${x} ${y - 6} V ${y + 6}`}
              stroke={muted} strokeWidth="1.4" strokeLinecap="round" />
          ))}
          {/* the point of all this */}
          <text x="390" y="155" style={label}>there. that's the map.</text>
          <path d="M 400 163 C 380 185, 364 210, 353 228" fill="none" stroke={muted}
            strokeWidth="1.5" strokeDasharray="3 4" />
        </>
      )}
      {stage === 3 && (
        <>
          <path d="M 500 260 C 540 240, 570 260, 560 295 C 545 340, 470 350, 430 310 C 385 265, 410 185, 480 165 C 570 140, 660 200, 665 280"
            fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 500 260 C 460 280, 430 260, 440 225 C 455 180, 530 170, 570 210 C 615 255, 590 335, 520 355 C 430 380, 340 320, 335 240"
            fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="500" cy="260" r="14" fill="none" stroke={red} strokeWidth="2.5" />
          {[[300, 150], [380, 110], [640, 120], [700, 330], [290, 370], [600, 400], [720, 200], [255, 250]].map(([x, y], i) => (
            <path key={i} d={`M ${x - 7} ${y} H ${x + 7} M ${x} ${y - 7} V ${y + 7}`} stroke={muted} strokeWidth="1.5" strokeLinecap="round" />
          ))}
          <circle cx="585" cy="302" r="3" fill={blue} />
          <text x="610" y="365" style={label}>you're somewhere in here. statistically.</text>
          <path d="M 640 352 C 615 335, 600 320, 590 308" fill="none" stroke={muted} strokeWidth="1.5" strokeDasharray="3 4" />
          <circle cx="395" cy="170" r="3" fill={red} />
          <text x="150" y="120" style={label}>qatar-1b! hey, I remember you.</text>
          <path d="M 300 128 C 340 140, 370 152, 390 164" fill="none" stroke={muted} strokeWidth="1.5" strokeDasharray="3 4" />
        </>
      )}
      {stage === 4 && (
        <>
          <circle cx="500" cy="260" r="3.5" fill={ink} />
          <text x="530" y="225" style={label}>everything.</text>
          <path d="M 535 232 C 520 242, 510 250, 505 256" fill="none" stroke={muted} strokeWidth="1.5" strokeDasharray="3 4" />
        </>
      )}
    </g>
  );
};

export function Travels() {
  const [active, setActive] = useState(null);
  const [view, setView] = useState(BASE);
  const viewRef = useRef(view);
  viewRef.current = view;

  /* the zoom-out easter egg */
  const [stage, setStage] = useState(0);          // 0 map · 1 earth · 2 solar · 3 galaxy · 4 dot
  const [spaceNote, setSpaceNote] = useState(null);
  const [spaceKey, setSpaceKey] = useState(0);
  const [minusTaped, setMinusTaped] = useState(false);
  const lastOut = useRef(0);
  const stageRef = useRef(0);
  stageRef.current = stage;

  /* touching the ocean wets the paper. the paper does not survive. */
  const [soak, setSoak] = useState(null);
  const [sheetKey, setSheetKey] = useState(0);
  const soakRef = useRef(null);
  soakRef.current = soak;

  const startSoak = (clientX, clientY) => {
    const card = svgRef.current ? svgRef.current.parentElement : null;
    const r = card ? card.getBoundingClientRect() : { left: 0, top: 0 };
    setSoak({ x: clientX - r.left, y: clientY - r.top });
    narrate("wait— no no no, that's the OCEAN—");
    setTimeout(() => {
      setSoak(null);
      setSheetKey((k) => k + 1);
      setView(BASE);
      setStage(0);
      setActive(null);
      narrate("you WET the paper. I redrew the WHOLE THING from memory. do not touch the water again.");
    }, 2200);
  };

  /* the tape is waterproof to clicks, not to carried ocean */
  const wetStart = useRef(false);
  const tapeClicks = useRef(0);

  const onTapeClick = () => {
    tapeClicks.current += 1;
    narrate(tapeClicks.current === 1 ? 'no.' : "it's TAPE. it's not coming off dry.");
  };

  /* the photo overlays the map, taped on; tearing it off dismisses it */
  const [pull, setPull] = useState(null);       // {dx,dy} while held
  const [tearing, setTearing] = useState(null); // fling vector once ripped
  const pullRef = useRef(null);
  const tearStart = useRef(null);

  /* notes fade on their own once we're back on the map */
  useEffect(() => {
    if (!spaceNote || stage !== 0) return undefined;
    const t = setTimeout(() => setSpaceNote(null), 4200);
    return () => clearTimeout(t);
  }, [spaceNote, spaceKey, stage]);

  /* fresh tape whenever the place changes */
  useEffect(() => {
    tearStart.current = null;
    pullRef.current = null;
    setPull(null);
    setTearing(null);
  }, [active]);

  const step = (dir) => {
    const i = places.findIndex((p) => p.name === active);
    if (i === -1) return;
    setActive(places[(i + dir + places.length) % places.length].name);
  };

  const onTearDown = (e) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    tearStart.current = { x: e.clientX, y: e.clientY };
    pullRef.current = { dx: 0, dy: 0 };
    setPull(pullRef.current);
  };
  const onTearMove = (e) => {
    if (!tearStart.current) return;
    pullRef.current = { dx: e.clientX - tearStart.current.x, dy: e.clientY - tearStart.current.y };
    setPull(pullRef.current);
  };
  const onTearUp = () => {
    if (!tearStart.current) return;
    tearStart.current = null;
    const p = pullRef.current || { dx: 0, dy: 0 };
    if (Math.hypot(p.dx, p.dy) > 70) {
      setTearing(p);
      setTimeout(() => {
        setActive(null);
        setTearing(null);
        setPull(null);
        pullRef.current = null;
      }, 520);
    } else {
      pullRef.current = null;
      setPull(null);
    }
  };

  const overlayStyle = tearing
    ? {
        transform: `translate(calc(-50% + ${tearing.dx * 5}px), calc(-50% + ${tearing.dy * 5}px)) rotate(${Math.sign(tearing.dx || 1) * 28}deg)`,
        opacity: 0,
        transition: 'transform 0.5s ease-in, opacity 0.45s ease-in',
      }
    : pull
      ? {
          transform: `translate(calc(-50% + ${pull.dx}px), calc(-50% + ${pull.dy}px)) rotate(${-2 + pull.dx * 0.04}deg)`,
          transition: 'none',
          cursor: 'grabbing',
        }
      : undefined;

  const svgRef = useRef(null);
  const ptrs = useRef(new Map());
  const gesture = useRef(null);
  const didPan = useRef(false);

  const current = places.find((p) => p.name === active) || null;

  const narrate = (text) => {
    setSpaceNote(text);
    setSpaceKey((k) => k + 1);
  };

  const attemptZoomOut = () => {
    const now = performance.now();
    if (now - lastOut.current < 1000) return;
    lastOut.current = now;
    const next = Math.min(stageRef.current + 1, 4);
    if (next === stageRef.current) return;
    setStage(next);
    setActive(null);
    narrate(SPACE_NOTES[next]);
    if (next === 4) {
      setTimeout(() => {
        if (stageRef.current !== 4) return;   // they climbed back out on their own
        setStage(0);
        setView(BASE);
        setMinusTaped(true);
        narrate("there. reset. and the minus button is MINE now.");
        setTimeout(() => setSpaceNote(null), 5000);
      }, 3400);
    }
  };

  /* zooming back in climbs down through the stages */
  const stepBackIn = () => {
    const now = performance.now();
    if (now - lastOut.current < 700) return;
    lastOut.current = now;
    const next = Math.max(stageRef.current - 1, 0);
    setStage(next);
    if (next === 0) {
      setView(BASE);
      narrate("there. back where things make sense.");
    }
  };

  const exitSpace = () => {
    setStage(0);
    setView(BASE);
    narrate("thank you.");
  };

  const clampView = (v) => {
    const w = Math.min(1000, Math.max(MIN_W, v.w));
    return {
      w,
      x: Math.min(1000 - w, Math.max(0, v.x)),
      y: Math.min(520 - vh(w), Math.max(0, v.y)),
    };
  };

  const zoomAt = (clientX, clientY, factor) => {
    if (soakRef.current) return;
    if (stageRef.current > 0) {
      if (factor < 1) attemptZoomOut(); else stepBackIn();
      return;
    }
    if (factor < 1 && viewRef.current.w >= 999.5) {
      attemptZoomOut();
      return;
    }
    const el = svgRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const v = viewRef.current;
    const mx = v.x + ((clientX - r.left) / r.width) * v.w;
    const my = v.y + ((clientY - r.top) / r.height) * vh(v.w);
    const w = Math.min(1000, Math.max(MIN_W, v.w / factor));
    setView(clampView({ x: mx - (mx - v.x) * (w / v.w), y: my - (my - v.y) * (w / v.w), w }));
  };

  /* wheel zoom needs a non-passive listener */
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const onWheel = (e) => {
      e.preventDefault();
      zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.18 : 1 / 1.18);
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onPointerDown = (e) => {
    if (stage > 0 || soak) return;
    const el = svgRef.current;
    el.setPointerCapture(e.pointerId);
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    didPan.current = false;
    const under = document.elementFromPoint(e.clientX, e.clientY);
    wetStart.current = !!(under && under.classList && under.classList.contains('nb-travels__ocean'));
    const pts = [...ptrs.current.values()];
    if (pts.length === 1) {
      gesture.current = { type: 'pan', sx: e.clientX, sy: e.clientY, v: viewRef.current };
    } else if (pts.length === 2) {
      gesture.current = {
        type: 'pinch',
        d0: Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y),
        mid: { x: (pts[0].x + pts[1].x) / 2, y: (pts[0].y + pts[1].y) / 2 },
        v: viewRef.current,
      };
    }
  };

  const onPointerMove = (e) => {
    if (!ptrs.current.has(e.pointerId)) return;
    ptrs.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const g = gesture.current;
    if (!g) return;
    const r = svgRef.current.getBoundingClientRect();

    if (g.type === 'pan' && ptrs.current.size === 1) {
      const dx = e.clientX - g.sx;
      const dy = e.clientY - g.sy;
      if (Math.hypot(dx, dy) > 5) didPan.current = true;
      setView(clampView({
        x: g.v.x - (dx / r.width) * g.v.w,
        y: g.v.y - (dy / r.height) * vh(g.v.w),
        w: g.v.w,
      }));
    } else if (g.type === 'pinch' && ptrs.current.size === 2) {
      didPan.current = true;
      const pts = [...ptrs.current.values()];
      const d = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const factor = d / (g.d0 || 1);
      if (factor < 0.97 && g.v.w >= 999.5) {
        attemptZoomOut();
        return;
      }
      const w = Math.min(1000, Math.max(MIN_W, g.v.w / factor));
      const mx = g.v.x + ((g.mid.x - r.left) / r.width) * g.v.w;
      const my = g.v.y + ((g.mid.y - r.top) / r.height) * vh(g.v.w);
      setView(clampView({ x: mx - (mx - g.v.x) * (w / g.v.w), y: my - (my - g.v.y) * (w / g.v.w), w }));
    }
  };

  const onPointerUp = (e) => {
    /* a wet finger dragged from the ocean onto the tape dissolves it */
    if (wetStart.current && minusTaped) {
      const over = document.elementFromPoint(e.clientX, e.clientY);
      if (over && over.classList && over.classList.contains('nb-travels__minustape')) {
        setMinusTaped(false);
        wetStart.current = false;
        setTimeout(() => narrate('...you carried OCEAN to my tape. it dissolved. fine. take the button.'), 60);
      }
    }

    /* pointer capture retargets click events to the svg, so pins are
       hit-tested by hand on release instead; clicking a pin while a
       photo is up simply swaps to that place */
    if (!didPan.current && ptrs.current.size === 1) {
      const r = svgRef.current.getBoundingClientRect();
      const v = viewRef.current;
      const mx = v.x + ((e.clientX - r.left) / r.width) * v.w;
      const my = v.y + ((e.clientY - r.top) / r.height) * vh(v.w);
      const reach = 18 * (v.w / 1000);   // pins render at constant screen size
      let hit = null;
      let bestD = Infinity;
      for (const p of places) {
        const d = Math.hypot(mx - p.x, my - (p.y - 12 * (v.w / 1000)));
        if (d < reach && d < bestD) { bestD = d; hit = p.name; }
      }
      if (hit) {
        setActive((prev) => (prev === hit ? null : hit));
      } else if (!soak) {
        /* pointer capture hides the real target, so ask the document */
        const el = document.elementFromPoint(e.clientX, e.clientY);
        if (el && el.classList && el.classList.contains('nb-travels__ocean')) {
          startSoak(e.clientX, e.clientY);
        }
      }
    }

    ptrs.current.delete(e.pointerId);
    if (ptrs.current.size === 1) {
      const [rest] = [...ptrs.current.values()];
      gesture.current = { type: 'pan', sx: rest.x, sy: rest.y, v: viewRef.current };
    } else if (ptrs.current.size === 0) {
      gesture.current = null;
    }
  };

  const zoomCenter = (factor) => {
    if (stageRef.current > 0) {
      if (factor < 1) attemptZoomOut(); else stepBackIn();
      return;
    }
    if (factor < 1 && viewRef.current.w >= 999.5) {
      attemptZoomOut();
      return;
    }
    const v = viewRef.current;
    const cx = v.x + v.w / 2;
    const cy = v.y + vh(v.w) / 2;
    const w = Math.min(1000, Math.max(MIN_W, v.w / factor));
    setView(clampView({ x: cx - w / 2, y: cy - vh(w) / 2, w }));
  };

  const pinScale = view.w / 1000;   // pins keep a constant on-screen size

  return (
    <main className="nb-page nb-travels">
      <div className="nb-page__heading">
        <h1>where I've wandered</h1>
        <span className="nb-page__aside">(click a pin · scroll or pinch to zoom · drag to pan)</span>
      </div>

      <div className="nb-travels__map hand tilt1">
        <div className="nb-travels__zoom script">
          <button type="button" className="hand2" onClick={() => zoomCenter(1.4)} aria-label="Zoom in">+</button>
          <span className="nb-travels__minuswrap">
            <button type="button" className="hand" onClick={() => zoomCenter(1 / 1.4)} aria-label="Zoom out">−</button>
            {minusTaped && (
              <span
                className="nb-travels__minustape nb-scrapnote script"
                onClick={onTapeClick}
                role="presentation"
              >
                no.
              </span>
            )}
          </span>
          <button type="button" className="hand2" onClick={() => (stageRef.current > 0 ? exitSpace() : setView(BASE))} aria-label="Reset zoom">reset</button>
        </div>
        <svg
          key={sheetKey}
          ref={svgRef}
          className={`nb-travels__sheet ${soak ? 'nb-travels__sheet--soaked' : ''}`}
          viewBox={`${view.x} ${view.y} ${view.w} ${vh(view.w)}`}
          role="img"
          aria-label="Hand-drawn world map with travel pins"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          {stage === 0 && (
            <rect className="nb-travels__ocean" x="0" y="0" width="1000" height="520" fill="transparent" />
          )}
          {stage > 0 && <SpaceStage stage={stage} />}
          {stage === 0 && CONTINENTS.map((d, i) => (
            <path key={i} d={d} className="nb-travels__land" />
          ))}

          {stage === 0 && places.map((p) => {
            const isActive = active === p.name;
            return (
              <g
                key={p.name}
                className={`nb-travels__pin ${isActive ? "nb-travels__pin--active" : ""}`}
                transform={`translate(${p.x} ${p.y}) scale(${pinScale}) translate(${-p.x} ${-p.y})`}
              >
                {/* hover area; actual clicks are hit-tested in onPointerUp */}
                <circle cx={p.x} cy={p.y - 12} r="16" fill="transparent" />
                <path
                  d={`M ${p.x} ${p.y} C ${p.x - 9} ${p.y - 12}, ${p.x - 7} ${p.y - 24}, ${p.x} ${p.y - 25} C ${p.x + 7} ${p.y - 24}, ${p.x + 9} ${p.y - 12}, ${p.x} ${p.y} Z`}
                  className="nb-travels__pinhead"
                />
                <circle cx={p.x} cy={p.y - 17} r="3.4" className="nb-travels__pinhole" />
                <text x={p.x} y={p.y + 22} textAnchor="middle" className="nb-travels__label">
                  {p.name}
                </text>
              </g>
            );
          })}
        </svg>

        {soak && (
          <span
            className="nb-travels__blotch"
            style={{ left: soak.x, top: soak.y }}
            aria-hidden="true"
          ></span>
        )}

        {spaceNote && (
          <div key={spaceKey} className="nb-travels__spacenote nb-scrapnote script" role="status">
            {spaceNote}
          </div>
        )}

        {current && stage === 0 && (
          <div
            className="nb-travels__overlay"
            style={overlayStyle}
            onPointerDown={onTearDown}
            onPointerMove={onTearMove}
            onPointerUp={onTearUp}
            onPointerCancel={onTearUp}
          >
            <button
              type="button"
              className="nb-travels__step nb-travels__step--prev hand script"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => step(-1)}
              aria-label="Previous place"
            >
              ←
            </button>
            <button
              type="button"
              className="nb-travels__step nb-travels__step--next hand2 script"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => step(1)}
              aria-label="Next place"
            >
              →
            </button>
            {current.img ? (
              <figure className="nb-polaroid">
                <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
                <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
                <img src={current.img} alt={current.name} draggable="false" />
                <figcaption className="script">{current.caption}</figcaption>
                <span className="nb-travels__tearhint script">(rip it off to keep exploring)</span>
              </figure>
            ) : (
              <div className="nb-scrapnote script nb-travels__pendingnote">
                {current.name}: photo still in the camera roll. it'll get taped in.
                <span className="nb-travels__tearhint script">(rip this off to keep exploring)</span>
              </div>
            )}
          </div>
        )}
      </div>

      <span className="nb-travels__hint script">more pins pending. the passport is doing its best.</span>
    </main>
  );
}
