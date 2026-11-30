import React from 'react';
import { Link } from 'react-router-dom';
import { BrowserDoodle, SeqDoodle, LcmDoodle, BookDoodle } from '../../components/doodles/Doodles';

/* not a mirror of the research page — the two freshest papers,
   plus the other things currently eating my evenings */
const entries = [
  {
    tag: 'research',
    title: 'Seq@K: Evaluating Language Models Under Sequential Feedback',
    description:
      'When a model fails and gets feedback, does attempt two actually get smarter? Seq@K scores success within K sequential tries — and watching the retries, models ignore corrections and un-fix things they had already gotten right.',
    link: 'https://arxiv.org/abs/2610.37859',
    linkLabel: '→ paper on arXiv',
    doodle: <SeqDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    tag: 'research',
    title: 'Benchmarking In-Context Experiential Learning Across Heterogeneous Action and Feedback Channels',
    description:
      'Same question, harder habitat: BELA rebuilt as a real web store, so the agent has to look, click, and remember. A memory that pins every inferred preference to observed evidence finally makes episode five beat episode one.',
    link: null,
    linkLabel: '→ preprint coming soon',
    doodle: <BrowserDoodle />,
    boxClass: 'hand2 tilt2',
  },
  {
    tag: 'tinkering',
    title: 'Large Concept Models: thinking in sentences, not tokens',
    description:
      'Training autoregressive models over sentence embeddings to see what abstraction buys — and what it costs. So far: decoded code loses the syntax that makes it run, so I\'m fine-tuning the encoder and decoder together.',
    to: '/notebook',
    linkLabel: '→ the research notebook',
    doodle: <LcmDoodle />,
    boxClass: 'hand tilt2',
  },
  {
    tag: 'passion project',
    title: 'Black and White: re-editing my high-school novel',
    description:
      'Teenage me wrote a novel about an underground town where innovation is banned. Present me is typesetting it into this site and re-editing it chapter by chapter, as a long-overdue apology to him.',
    to: '/novel',
    linkLabel: '→ start reading',
    doodle: <BookDoodle />,
    boxClass: 'hand2 tilt1',
  },
];

const ResearchSection = () => (
  <section id="research" className="nb-research">
    <div className="nb-research__heading">
      <h2 className="script">what I'm working on</h2>
      <span className="script nb-research__aside">(a.k.a. what I'm currently bashing my head against)</span>
    </div>

    {entries.map((entry) => (
      <article key={entry.title} className={`nb-card ${entry.boxClass}`}>
        <div className="nb-card__body">
          <div className="nb-card__meta script">
            <span className="nb-card__tag">{entry.tag}</span>
          </div>
          <h3>{entry.title}</h3>
          <p>{entry.description}</p>
          <span className="nb-card__link script">
            {entry.to
              ? <Link to={entry.to}>{entry.linkLabel}</Link>
              : entry.link
                ? <a href={entry.link} target="_blank" rel="noopener noreferrer">{entry.linkLabel}</a>
                : <span className="nb-card__soon">{entry.linkLabel}</span>}
          </span>
        </div>
        <div className="nb-card__doodle">{entry.doodle}</div>
      </article>
    ))}

    <span className="nb-research__more script">
      <Link to="/research">→ the full research pages</Link>
      {' · '}
      <Link to="/scratchpad">→ everything else, in the scratchpad</Link>
    </span>
  </section>
);

export default ResearchSection;
