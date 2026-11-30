import React from "react";
import { Link } from "react-router-dom";
import "./scratchpad.css";
import { projects, blogs } from "../../config/constants";
import { DnaDoodle } from "../../components/doodles/Doodles";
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

// Old data stores absolute production URLs; route the internal ones through
// the router so they work locally and don't full-reload the app.
const internalPath = (url) => {
  const marker = "gilbertworld.com/#";
  const i = url.indexOf(marker);
  return i === -1 ? null : url.slice(i + marker.length);
};

/* newest to oldest */
const scraps = [
  {
    name: "Where I've Wandered",
    description:
      "A hand-drawn map of everywhere the passport has dragged me. Click a pin, get a photo.",
    tags: [{ name: "travel" }],
    doodle: <MiniMap />,
    source_code_link: "https://gilbertworld.com/#/travels",
    linkLabel: "→ open the map",
  },
  {
    name: "Sparse autoencoders for genomic language models",
    description:
      "A stretch in the AlQuraishi Lab teaching DNA language models to explain themselves, one sparse feature at a time. Never became a paper, but the notes were good.",
    tags: [{ name: "research" }],
    doodle: <DnaDoodle />,
    source_code_link: "https://www.aqlab.io/",
    linkLabel: "→ the lab",
  },
  ...projects,
  ...blogs,
];

const CardLink = ({ url, children, className }) => {
  const path = internalPath(url);
  return path ? (
    <Link to={path} className={className}>{children}</Link>
  ) : (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  );
};

const ScrapCard = ({ scrap, index }) => {
  const look = index % 2 === 0 ? "hand tilt1" : "hand2 tilt2";

  return (
    <article className={`nb-scrap ${look}`}>
      <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
      <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
      <div className="nb-scrap__media">
        {scrap.image
          ? <img src={scrap.image} alt={scrap.name} />
          : <div className="nb-scrap__sketch">{scrap.doodle}</div>}
      </div>
      <div className="nb-scrap__body">
        <h3>{scrap.name}</h3>
        <p>{scrap.description}</p>
        <div className="nb-scrap__foot script">
          <span className="nb-scrap__tags">
            {scrap.tags.map((tag) => (
              <span key={`${scrap.name}-${tag.name}`} className="nb-scrap__tag">
                #{tag.name}
              </span>
            ))}
          </span>
          <CardLink url={scrap.source_code_link} className="nb-scrap__link">
            {scrap.linkLabel || "→ have a look"}
          </CardLink>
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
