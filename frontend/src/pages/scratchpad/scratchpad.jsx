import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./scratchpad.css";
import { projects, blogs } from "../../config/constants";
import { DnaDoodle } from "../../components/doodles/Doodles";

// Old data stores absolute production URLs; route the internal ones through
// the router so they work locally and don't full-reload the app.
const internalPath = (url) => {
  const marker = "gilbertworld.com/#";
  const i = url.indexOf(marker);
  return i === -1 ? null : url.slice(i + marker.length);
};

const scraps = [...projects, ...blogs];

const CardLink = ({ url, children, className }) => {
  const path = internalPath(url);
  return path ? (
    <Link to={path} className={className}>{children}</Link>
  ) : (
    <a href={url} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
  );
};

const ScrapCard = ({ scrap, index, onTagClick }) => {
  const look = index % 2 === 0 ? "hand tilt1" : "hand2 tilt2";

  return (
    <article className={`nb-scrap ${look}`}>
      <div className="nb-scrap__photo">
        <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
        <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
        <img src={scrap.image} alt={scrap.name} />
      </div>
      <div className="nb-scrap__body">
        <h3>{scrap.name}</h3>
        <p>{scrap.description}</p>
        <div className="nb-scrap__foot script">
          <span className="nb-scrap__tags">
            {scrap.tags.map((tag) => (
              <button
                key={`${scrap.name}-${tag.name}`}
                type="button"
                className="nb-scrap__tag"
                onClick={() => onTagClick(tag.name)}
              >
                #{tag.name}
              </button>
            ))}
          </span>
          <CardLink url={scrap.source_code_link} className="nb-scrap__link">
            → have a look
          </CardLink>
        </div>
      </div>
    </article>
  );
};

export function Scratchpad() {
  const [selectedTag, setSelectedTag] = useState("");

  const uniqueTags = useMemo(
    () => [...new Set(scraps.flatMap((s) => s.tags.map((t) => t.name)))],
    []
  );

  const filtered = selectedTag
    ? scraps.filter((s) => s.tags.some((t) => t.name === selectedTag))
    : scraps;

  return (
    <main className="nb-page nb-scratch">
      <div className="nb-page__heading">
        <h1>scratchpad</h1>
        <span className="nb-page__aside">(side quests, experiments &amp; other loose ink)</span>
      </div>

      <div className="nb-scratch__filters script">
        {uniqueTags.map((tag) => (
          <button
            key={tag}
            type="button"
            className={`nb-chip hand2 ${selectedTag === tag ? "nb-chip--active" : ""}`}
            onClick={() => setSelectedTag(tag)}
          >
            #{tag}
          </button>
        ))}
        {selectedTag && (
          <button
            type="button"
            className="nb-chip nb-chip--clear hand"
            onClick={() => setSelectedTag("")}
          >
            clear ✕
          </button>
        )}
      </div>

      <div className="nb-scratch__grid">
        {filtered.map((scrap, index) => (
          <ScrapCard
            key={scrap.name}
            scrap={scrap}
            index={index}
            onTagClick={setSelectedTag}
          />
        ))}

        {(!selectedTag || selectedTag === "research") && (
          <article className="nb-scrap nb-scrap--note hand2 tilt2">
            <div className="nb-scrap__doodle"><DnaDoodle /></div>
            <div className="nb-scrap__body">
              <h3>Sparse autoencoders for genomic language models</h3>
              <p>
                A stretch in the AlQuraishi Lab (CUIMC) training SAEs to pull monosemantic
                features out of DNA language models, then steering generation with them.
                Never grew into a full paper — but the notes were good.
              </p>
              <div className="nb-scrap__foot script">
                <span className="nb-scrap__tags">
                  <button type="button" className="nb-scrap__tag" onClick={() => setSelectedTag("research")}>
                    #research
                  </button>
                </span>
                <span className="nb-scrap__soon">→ notes only, for now</span>
              </div>
            </div>
          </article>
        )}
      </div>
    </main>
  );
}
