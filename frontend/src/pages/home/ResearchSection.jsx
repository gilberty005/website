import React from 'react';
import { Link } from 'react-router-dom';
import { BrowserDoodle, SeqDoodle, LcmDoodle, PaddlePeakDoodle } from '../../components/doodles/Doodles';

/* not a mirror of the research page — the two freshest papers,
   plus the other things currently eating my evenings */
const entries = [
  {
    tag: 'research',
    title: 'Seq@K: Evaluating Language Models Under Sequential Feedback',
    description:
      'Pass@K scores K independent tries; Seq@K scores K sequential tries with feedback in between. Across 18 models and 9 benchmarks it ranks models differently, and the revision traces show why the gains from feedback are small.',
    link: 'https://arxiv.org/abs/2610.37859',
    linkLabel: '→ paper on arXiv',
    doodle: <SeqDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    tag: 'research',
    title: 'Benchmarking In-Context Experiential Learning Across Heterogeneous Action and Feedback Channels',
    description:
      'BELA moved onto a real web store: the agent browses and clicks, and the customer stays the same across episodes. A memory that ties each inferred preference to its evidence finally produces improvement across episodes.',
    link: null,
    linkLabel: '→ preprint coming soon',
    doodle: <BrowserDoodle />,
    boxClass: 'hand2 tilt2',
  },
  {
    tag: 'tinkering',
    title: 'Large Concept Models: thinking in sentences, not tokens',
    description:
      'Training autoregressive models over sentence embeddings instead of tokens. The open problem is reconstruction: decoded code currently loses the syntax it needs to run, so I\'m fine-tuning the encoder and decoder together.',
    to: '/notebook',
    linkLabel: '→ the research notebook',
    doodle: <LcmDoodle />,
    boxClass: 'hand tilt2',
  },
  {
    tag: 'irl',
    title: 'Senior year at Columbia',
    description:
      'Chasing the degree with a healthy break of table tennis, pickleball, and hiking. Coursework, research, and PhD applications fill the hours in between.',
    to: '/travels',
    linkLabel: '→ where the wandering goes',
    doodle: <PaddlePeakDoodle />,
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
