import React, { useState } from "react";
import "./travels.css";
import gilbert from "../../assets/photo.jpeg";
import pokemon2 from "../../assets/pokemon2.png";
import pokemon3 from "../../assets/pokemon3.png";
import pokemon6 from "../../assets/pokemon6.png";

/*
 * Pins live in map coordinates (viewBox 0 0 1000 520).
 * Add a place: { name, x, y, img (optional), caption }.
 */
const places = [
  {
    name: "calgary",
    x: 183, y: 113,
    img: pokemon2,
    caption: "home. where the hockey allegiance was set.",
  },
  {
    name: "boulder",
    x: 208, y: 145,
    img: pokemon3,
    caption: "SSP summer. we chased an asteroid from here.",
  },
  {
    name: "new york",
    x: 294, y: 142,
    img: gilbert,
    caption: "current coordinates. columbia, mostly the library.",
  },
  {
    name: "tokyo",
    x: 888, y: 157,
    img: pokemon6,
    caption: "pokémon center pilgrimage. everything was sold out.",
  },
  /* photos to be taped in */
  { name: "vancouver", x: 158, y: 118 },
  { name: "seattle", x: 160, y: 123 },
  { name: "san francisco", x: 160, y: 151 },
  { name: "toronto", x: 279, y: 134 },
  { name: "boston", x: 303, y: 138 },
  { name: "bahamas", x: 285, y: 188 },
  { name: "puerto rico", x: 315, y: 207 },
  { name: "paris", x: 507, y: 119 },
  { name: "amsterdam", x: 514, y: 109 },
  { name: "brussels", x: 512, y: 113 },
  { name: "venice", x: 534, y: 129 },
  { name: "beijing", x: 823, y: 145 },
  { name: "zhengzhou", x: 816, y: 160 },
  { name: "shanghai", x: 838, y: 170 },
];

/*
 * Continent outlines sketched over an equirectangular projection
 * (x = (lon+180)/360*1000, y = (90-lat)/180*520), so everything sits
 * where it actually belongs; the jitter keeps it hand-drawn.
 */
const CONTINENTS = [
  // north america
  "M 33 72 L 111 58 L 194 52 L 264 69 L 333 92 L 347 116 L 306 139 L 285 162 L 278 185 L 236 179 L 231 202 L 269 234 L 244 217 L 208 196 L 186 179 L 158 150 L 153 121 L 125 92 Z",
  // south america
  "M 286 237 L 328 231 L 365 255 L 403 280 L 392 312 L 383 326 L 347 361 L 319 390 L 308 416 L 297 376 L 283 295 L 278 260 Z",
  // greenland
  "M 356 84 L 380 35 L 403 20 L 430 40 L 439 58 L 405 80 L 381 87 Z",
  // eurasia (with india and arabia hanging off it)
  "M 475 136 L 494 124 L 514 87 L 569 58 L 667 52 L 778 43 L 889 52 L 994 69 L 944 98 L 897 107 L 839 150 L 806 199 L 797 225 L 778 246 L 764 220 L 744 196 L 722 222 L 714 237 L 694 199 L 658 188 L 653 222 L 625 222 L 597 179 L 592 159 L 575 153 L 544 147 L 528 136 L 483 156 Z",
  // africa
  "M 483 159 L 528 153 L 589 170 L 611 217 L 642 228 L 614 266 L 611 289 L 597 324 L 556 358 L 539 335 L 533 303 L 525 248 L 508 243 L 494 246 L 478 246 L 453 220 L 456 196 L 472 173 Z",
  // australia
  "M 817 324 L 864 295 L 894 292 L 925 338 L 908 370 L 858 352 L 819 358 Z",
  // japan
  "M 886 142 L 892 159 L 880 168 L 869 162 L 878 150 Z",
  // british isles
  "M 489 95 L 500 110 L 486 116 L 482 104 Z",
  // madagascar
  "M 628 305 L 638 318 L 630 332 L 622 318 Z",
  // indonesia-ish chain
  "M 800 262 L 840 266 L 880 272 L 870 282 L 820 274 L 798 270 Z",
  // new zealand
  "M 975 370 L 985 382 L 975 392 L 968 380 Z",
];

export function Travels() {
  const [active, setActive] = useState(null);
  const current = places.find((p) => p.name === active) || null;

  return (
    <main className="nb-page nb-travels">
      <div className="nb-page__heading">
        <h1>where I've wandered</h1>
        <span className="nb-page__aside">(click a pin, get a photo)</span>
      </div>

      <div className="nb-travels__map hand tilt1">
        <svg viewBox="0 0 1000 520" role="img" aria-label="Hand-drawn world map with travel pins">
          {CONTINENTS.map((d, i) => (
            <path key={i} d={d} className="nb-travels__land" />
          ))}

          {places.map((p) => {
            const isActive = active === p.name;
            return (
              <g
                key={p.name}
                className={`nb-travels__pin ${isActive ? "nb-travels__pin--active" : ""}`}
                onClick={() => setActive(isActive ? null : p.name)}
              >
                {/* invisible hit area for fingers; small enough that clustered pins stay clickable */}
                <circle cx={p.x} cy={p.y} r="14" fill="transparent" />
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
      </div>

      {current ? (
        current.img ? (
          <div className="nb-travels__photo">
            <figure className="nb-polaroid tilt2">
              <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
              <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
              <img src={current.img} alt={current.name} />
              <figcaption className="script">{current.caption}</figcaption>
            </figure>
          </div>
        ) : (
          <div className="nb-travels__pending nb-scrapnote script tilt2">
            {current.name}: photo still in the camera roll. it'll get taped in.
          </div>
        )
      ) : (
        <span className="nb-travels__hint script">more pins pending. the passport is doing its best.</span>
      )}
    </main>
  );
}
