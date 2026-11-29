import React, { useState } from "react";
import "./portfolio.css";
import { experiences } from "../../config/constants";

const categories = [
  { key: "all", label: "everything" },
  { key: "education", label: "education" },
  { key: "professional", label: "work" },
  { key: "research", label: "research" },
];

const TimelineEntry = ({ experience, index }) => {
  const look = index % 2 === 0 ? "hand tilt1" : "hand2 tilt2";

  return (
    <li className="nb-tl__item">
      <span className="nb-tl__marker" aria-hidden="true">
        <img src={experience.icon} alt="" />
      </span>
      <div className={`nb-tl__card ${look}`}>
        <span className="nb-tl__date script">{experience.date}</span>
        <h3>{experience.title}</h3>
        <span className="nb-tl__org script">@ {experience.company_name}</span>
        <ul>
          {experience.points.map((point, i) => (
            <li key={`${experience.company_name}-${i}`}>{point}</li>
          ))}
        </ul>
      </div>
    </li>
  );
};

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filtered =
    activeCategory === "all"
      ? experiences
      : experiences.filter((e) => e.category === activeCategory);

  return (
    <main className="nb-page nb-folio">
      <div className="nb-page__heading">
        <h1>the paper trail</h1>
        <span className="nb-page__aside">(school, labs, and the occasional real job)</span>
      </div>

      <div className="nb-folio__tabs script" role="tablist" aria-label="Filter experiences">
        {categories.map((c) => (
          <button
            key={c.key}
            type="button"
            role="tab"
            aria-selected={activeCategory === c.key}
            className={`nb-chip hand2 ${activeCategory === c.key ? "nb-chip--active" : ""}`}
            onClick={() => setActiveCategory(c.key)}
          >
            {c.label}
          </button>
        ))}
      </div>

      <ol className="nb-timeline">
        {filtered.map((experience, index) => (
          <TimelineEntry
            key={`${experience.company_name}-${experience.date}`}
            experience={experience}
            index={index}
          />
        ))}
      </ol>
    </main>
  );
}
