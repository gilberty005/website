import React from "react";
import { Link } from "react-router-dom";
import "./blogpage.css";
import { blogs } from "../../config/constants";

const internalPath = (url) => {
  const marker = "gilbertworld.com/#";
  const i = url.indexOf(marker);
  return i === -1 ? null : url.slice(i + marker.length);
};

const JournalEntry = ({ blog, index }) => {
  const path = internalPath(blog.source_code_link);
  const look = index % 2 === 0 ? "hand tilt1" : "hand2 tilt2";

  return (
    <article className={`nb-journal ${look}`}>
      <div className="nb-journal__photo">
        <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
        <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
        <img src={blog.image} alt={blog.name} />
      </div>
      <div className="nb-journal__body">
        <span className="nb-journal__tags script">
          {blog.tags.map((tag) => (
            <span key={`${blog.name}-${tag.name}`}>#{tag.name}</span>
          ))}
        </span>
        <h3>{blog.name}</h3>
        <p>{blog.description}</p>
        <span className="nb-journal__link script">
          {path ? (
            <Link to={path}>→ read the entry</Link>
          ) : (
            <a href={blog.source_code_link} target="_blank" rel="noopener noreferrer">→ read the entry</a>
          )}
        </span>
      </div>
    </article>
  );
};

export function Blog() {
  return (
    <main className="nb-page nb-blogpage">
      <div className="nb-page__heading">
        <h1>field journal</h1>
        <span className="nb-page__aside">(off-topic, on purpose)</span>
      </div>

      <div className="nb-blogpage__list">
        {blogs.map((blog, index) => (
          <JournalEntry key={blog.name} blog={blog} index={index} />
        ))}
      </div>

      <span className="nb-blogpage__soon script">more entries when the research lets me breathe —</span>
    </main>
  );
}
