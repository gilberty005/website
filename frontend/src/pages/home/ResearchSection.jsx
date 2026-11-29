import React from 'react';
import { DnaDoodle, LoopDoodle, HockeyDoodle } from '../../components/doodles/Doodles';

const entries = [
  {
    tag: 'interpretability',
    meta: 'AlQuraishi Lab @ CUIMC · since nov 2024',
    title: 'Sparse autoencoders for genomic language models',
    description:
      'Pulling monosemantic features out of superposition in DNA models — then steering generation with them, feature by feature.',
    link: null,
    linkLabel: '→ writeup in progress',
    doodle: <DnaDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    tag: 'benchmark',
    meta: 'Columbia Business School · since jan 2025',
    title: 'An experiential-learning benchmark for LLM agents',
    description:
      'Can an agent get better at a task by living it? Repeated product-recommendation dialogues where each episode should make the next one better. A web-based, non-textual version is underway.',
    link: 'https://www.experiential-learning-benchmark.com/',
    linkLabel: '→ the benchmark site',
    doodle: <LoopDoodle />,
    boxClass: 'hand2 tilt2',
  },
  {
    tag: 'evaluation',
    meta: 'Columbia Business School · 2025 —',
    title: 'LLM agents under uncertainty (fantasy hockey edition)',
    description:
      'Sequential decisions where everything is interconnected and feedback is noisy. Fantasy sports turn out to be an honest testbed. (Yay hockey.)',
    link: null,
    linkLabel: '→ in progress',
    doodle: <HockeyDoodle />,
    boxClass: 'hand tilt1',
  },
];

const ResearchSection = () => (
  <section id="research" className="nb-research">
    <div className="nb-research__heading">
      <h2 className="script">what I'm working on</h2>
      <span className="script nb-research__aside">(the load-bearing pages of this notebook)</span>
    </div>

    {entries.map((entry) => (
      <article key={entry.title} className={`nb-card ${entry.boxClass}`}>
        <div className="nb-card__body">
          <div className="nb-card__meta script">
            <span className="nb-card__tag">{entry.tag}</span>
            <span className="nb-card__lab">{entry.meta}</span>
          </div>
          <h3>{entry.title}</h3>
          <p>{entry.description}</p>
          <span className="nb-card__link script">
            {entry.link
              ? <a href={entry.link} target="_blank" rel="noopener noreferrer">{entry.linkLabel}</a>
              : <span className="nb-card__soon">{entry.linkLabel}</span>}
          </span>
        </div>
        <div className="nb-card__doodle">{entry.doodle}</div>
      </article>
    ))}
  </section>
);

export default ResearchSection;
