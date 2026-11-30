import React from "react";
import { Link } from "react-router-dom";
import "./scratchpad.css";
import { DnaDoodle, CrossingDoodle, PokeballDoodle, BookDoodle, MemoryDoodle } from "../../components/doodles/Doodles";
import { CONTINENTS, places } from "../travels/travels";

/* a tiny live rendering of the actual travel map, pins and all */
const MiniMap = () => (
  <svg width="185" height="96" viewBox="0 0 1000 520" aria-hidden="true">
    {CONTINENTS.map((d, i) => (
      <path key={i} d={d} fill="none" stroke="var(--nb-ink)" strokeWidth="8" strokeLinejoin="round" />
    ))}
    {places.map((p) => (
      <circle key={p.name} cx={p.x} cy={p.y} r="10" fill="var(--nb-red)" />
    ))}
  </svg>
);

/* everything is sketched here; the photos live inside each page */
const scraps = [
  {
    name: "Where I've Wandered",
    description:
      "A hand-drawn map of everywhere the passport has dragged me. Click a pin, get a photo.",
    tags: ["travel"],
    doodle: <MiniMap />,
    to: "/travels",
    linkLabel: "→ open the map",
  },
  {
    name: "Agents that learn, not just remember",
    description:
      "The live notebook of my current research: why agents with million-token memories still repeat their mistakes, and what I'm building to stop it — benchmarks, memory harnesses, and models that think in sentences.",
    tags: ["research"],
    doodle: <MemoryDoodle />,
    to: "/now",
    linkLabel: "→ open the notebook",
  },
  {
    name: "Sparse autoencoders for genomic language models",
    description:
      "A stretch in the AlQuraishi Lab teaching DNA language models to explain themselves, one sparse feature at a time. Never became a paper, but the notes were good.",
    tags: ["research"],
    doodle: <DnaDoodle />,
    to: "/genomics",
    linkLabel: "→ read the story",
  },
  {
    name: "Pedestrian Safety System",
    description:
      "An app that watches an intersection, runs Kalman filters, and warns your phone before a car finds you. UWB localization, because GPS's ±5 meters could never (we got ±10 cm).",
    tags: ["research"],
    doodle: <CrossingDoodle />,
    to: "/pedestrian",
    linkLabel: "→ have a look",
  },
  {
    name: "Pokemon: The Game of Life",
    description:
      "A decade of collecting little cardboard rectangles, and the memories taped to each one. Scroll the showcase :)",
    tags: ["lifestyle"],
    doodle: <PokeballDoodle />,
    to: "/pokemon",
    linkLabel: "→ have a look",
  },
  {
    name: "Black and White",
    description:
      "The novel I wrote in high school — an underground town, a ban on innovation, and a brother who got Chosen. Never finished to my liking, so I'm re-editing it here, chapter by chapter. (I know it is really bad)",
    tags: ["writing"],
    doodle: <BookDoodle />,
    to: "/novel",
    linkLabel: "→ start reading",
  },
];

const ScrapCard = ({ scrap, index }) => {
  const look = index % 2 === 0 ? "hand tilt1" : "hand2 tilt2";

  return (
    <article className={`nb-scrap ${look}`}>
      <div className="nb-scrap__media">
        <div className="nb-scrap__sketch">{scrap.doodle}</div>
      </div>
      <div className="nb-scrap__body">
        <h3>{scrap.name}</h3>
        <p>{scrap.description}</p>
        <div className="nb-scrap__foot script">
          <span className="nb-scrap__tags">
            {scrap.tags.map((tag) => (
              <span key={`${scrap.name}-${tag}`} className="nb-scrap__tag">
                #{tag}
              </span>
            ))}
          </span>
          {scrap.to ? (
            <Link to={scrap.to} className="nb-scrap__link">{scrap.linkLabel}</Link>
          ) : (
            <a href={scrap.href} target="_blank" rel="noopener noreferrer" className="nb-scrap__link">
              {scrap.linkLabel}
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export function Scratchpad() {
  return (
    <main className="nb-page nb-scratch">
      <div className="nb-page__heading">
        <h1>scratchpad</h1>
        <span className="nb-page__aside">(side quests, experiments &amp; other loose ink)</span>
      </div>

      <div className="nb-scratch__grid">
        {scraps.map((scrap, index) => (
          <ScrapCard key={scrap.name} scrap={scrap} index={index} />
        ))}
      </div>
    </main>
  );
}
