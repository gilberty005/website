import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./projects.css";
import { projects } from "../../config/constants";

// Old data stores absolute production URLs; route the internal ones through
// the router so they work locally and don't full-reload the app.
const internalPath = (url) => {
  const marker = "gilbertworld.com/#";
  const i = url.indexOf(marker);
  return i === -1 ? null : url.slice(i + marker.length);
};

const ProjectCard = ({ project, index, onTagClick }) => {
  const path = internalPath(project.source_code_link);
  const look = index % 2 === 0 ? "hand tilt1" : "hand2 tilt2";

  return (
    <article className={`nb-project ${look}`}>
      <div className="nb-project__photo">
        <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
        <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
        <img src={project.image} alt={project.name} />
      </div>
      <div className="nb-project__body">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="nb-project__foot script">
          <span className="nb-project__tags">
            {project.tags.map((tag) => (
              <button
                key={`${project.name}-${tag.name}`}
                type="button"
                className="nb-project__tag"
                onClick={() => onTagClick(tag.name)}
              >
                #{tag.name}
              </button>
            ))}
          </span>
          {path ? (
            <Link to={path} className="nb-project__link">→ have a look</Link>
          ) : (
            <a
              href={project.source_code_link}
              target="_blank"
              rel="noopener noreferrer"
              className="nb-project__link"
            >
              → have a look
            </a>
          )}
        </div>
      </div>
    </article>
  );
};

export function Projects() {
  const [selectedTag, setSelectedTag] = useState("");

  const uniqueTags = useMemo(
    () => [...new Set(projects.flatMap((p) => p.tags.map((t) => t.name)))],
    []
  );

  const filteredProjects = selectedTag
    ? projects.filter((p) => p.tags.some((t) => t.name === selectedTag))
    : projects;

  return (
    <main className="nb-page nb-projpage">
      <div className="nb-page__heading">
        <h1>things I've built</h1>
        <span className="nb-page__aside">(snapshots taped in, roughly chronological)</span>
      </div>

      <div className="nb-projpage__filters script">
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

      <div className="nb-projpage__grid">
        {filteredProjects.map((project, index) => (
          <ProjectCard
            key={project.name}
            project={project}
            index={index}
            onTagClick={setSelectedTag}
          />
        ))}
      </div>
    </main>
  );
}
