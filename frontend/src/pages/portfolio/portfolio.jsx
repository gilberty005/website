import React from "react";
import { Link } from "react-router-dom";
import "./portfolio.css";
import { experiences } from "../../config/constants";

const OrgName = ({ experience }) => {
  if (!experience.url) {
    return <span className="nb-tl__org script">@ {experience.company_name}</span>;
  }
  if (experience.url.startsWith("/")) {
    return (
      <Link to={experience.url} className="nb-tl__org nb-tl__org--link script">
        @ {experience.company_name}
      </Link>
    );
  }
  return (
    <a
      href={experience.url}
      target="_blank"
      rel="noopener noreferrer"
      className="nb-tl__org nb-tl__org--link script"
    >
      @ {experience.company_name}
    </a>
  );
};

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
        <OrgName experience={experience} />
        <ul>
          {experience.points.map((point, i) => (
            <li key={`${experience.company_name}-${i}`}>{point}</li>
          ))}
        </ul>
        {experience.moreLink && (
          <Link to={experience.moreLink.to} className="nb-tl__more script">
            {experience.moreLink.label}
          </Link>
        )}
      </div>
    </li>
  );
};

export function Portfolio() {
  return (
    <main className="nb-page nb-folio">
      <div className="nb-page__heading">
        <h1>the paper trail</h1>
        <span className="nb-page__aside">(school, labs, and the occasional real job)</span>
      </div>

      <ol className="nb-timeline">
        {experiences.map((experience, index) => (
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
