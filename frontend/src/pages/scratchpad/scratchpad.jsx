import React from "react";
import { Link } from "react-router-dom";
import "./scratchpad.css";
import { projects, blogs } from "../../config/constants";
import { DnaDoodle, PlaneDoodle } from "../../components/doodles/Doodles";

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
    doodle: <PlaneDoodle />,
    source_code_link: "https://gilbertworld.com/#/travels",
    linkLabel: "→ open the map",
  },
  {
    name: "Sparse autoencoders for genomic language models",
    description:
      "A stretch in the AlQuraishi Lab teaching DNA language models to explain themselves, one sparse feature at a time. Never became a paper, but the notes were good.",
    tags: [{ name: "research" }],
    doodle: <DnaDoodle />,
    source_code_link: "https://systemsbiology.columbia.edu/faculty/mohammed-alquraishi",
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
      {scrap.image ? (
        <div className="nb-scrap__photo">
          <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
          <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
          <img src={scrap.image} alt={scrap.name} />
        </div>
      ) : (
        <div className="nb-scrap__doodle">{scrap.doodle}</div>
      )}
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
