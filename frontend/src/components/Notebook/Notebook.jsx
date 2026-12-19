import React from 'react';
import { Link } from 'react-router-dom';
import './notebook.css';

export function NotebookIndex({ title, order, entries, entryPath }) {
  return (
    <main className="nb-article nb-notebook notes">
      <Link to="/scratchpad" className="nb-article__back">← scratchpad</Link>
      <h1>{title}</h1>
      <p className="notes__order">{order}</p>
      <div className="nb-book">
        <ol className="notes__index">
          {entries.map(({ slug, topic, title }, i) => (
            <li key={slug}>
              <Link to={entryPath(slug)}>
                <span className="script" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="notes__topic">{topic}</span>
                  <span className="notes__title">{title}</span>
                </span>
                <span className="script" aria-hidden="true">→</span>
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </main>
  );
}

export function NotebookEntry({ entry, next, entryPath, backTo, backLabel, footer, children }) {
  return (
    <main className="nb-article nb-notebook notes">
      <Link to={backTo} className="nb-article__back">← {backLabel}</Link>
      <article className="nb-book">
        <header className="notes__head">
          <div className="notes__topic">{entry.topic}</div>
          <h1>{entry.title}</h1>
        </header>
        {children}
        <footer className="notes__links script">{footer}</footer>
      </article>
      {next && (
        <Link to={entryPath(next.slug)} className="notes__next script">
          Older post · {next.title} →
        </Link>
      )}
    </main>
  );
}
