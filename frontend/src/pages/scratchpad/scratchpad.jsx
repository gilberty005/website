import React from "react";
import { Link } from "react-router-dom";
import "./scratchpad.css";
import { PokeballDoodle, BookDoodle, MemoryDoodle } from "../../components/doodles/Doodles";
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
    name: "The Research Notebook",
    description:
      "Every research project in one spiral binding, a bookmark per chapter: the agents I'm teaching to learn from experience, the genome model I tried to crack open, and the crosswalk that warns your phone before a car finds you.",
    tags: ["research"],
    doodle: <MemoryDoodle />,
    to: "/notebook",
    linkLabel: "→ open the notebook",
  },
  {
    name: "The Diary",
    description:
      "The non-research notebook: hobbies, stories, and whatever else sticks. Right now it holds a decade of Pokémon cards and the memories taped to each one; more entries as life happens.",
    tags: ["lifestyle"],
    doodle: <PokeballDoodle />,
    to: "/diary",
    linkLabel: "→ open the diary",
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
