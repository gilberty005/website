import React from 'react';
import { Link } from 'react-router-dom';
import { LoopDoodle, BrowserDoodle, HockeyDoodle, SeqDoodle } from '../../components/doodles/Doodles';

const entries = [
  {
    tag: 'evaluation',
    meta: 'Columbia Business School · submitted oct 2026',
    title: 'Seq@K: evaluating language models under sequential feedback',
    description:
      'When a model fails and gets feedback, does attempt two actually get smarter? Seq@K scores success within K sequential tries — and it reshuffles the Pass@K rankings.',
    link: 'https://arxiv.org/abs/2610.37859',
    linkLabel: '→ paper on arXiv',
    doodle: <SeqDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    tag: 'benchmark',
    meta: 'Columbia Business School · submitted nov 2025',
    title: 'BELA: an experiential-learning benchmark for LLM agents',
    description:
      'Can an agent get better at a task by living it? Repeated product-recommendation dialogues where each episode should make the next one better.',
    link: 'https://arxiv.org/abs/2511.22130',
    linkLabel: '→ paper on arXiv',
    doodle: <LoopDoodle />,
    boxClass: 'hand2 tilt2',
  },
  {
    tag: 'environment',
    meta: 'Columbia Business School · submitted',
    title: 'The benchmark, but non-textual: a web-based world',
    description:
      'Same question, harder habitat. BELA rebuilt as an interactive web environment, so the agent has to look, click, and learn — not just read.',
    link: null,
    linkLabel: '→ preprint coming soon',
    doodle: <BrowserDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    tag: 'evaluation',
    meta: 'Columbia Business School · submitted',
    title: 'LLM agents under uncertainty (fantasy hockey edition)',
    description:
      'Sequential decisions where everything is interconnected and feedback is noisy. Fantasy sports turn out to be an honest testbed. (Yay hockey.)',
    link: null,
    linkLabel: '→ preprint coming soon',
    doodle: <HockeyDoodle />,
    boxClass: 'hand2 tilt2',
  },
];

const ResearchSection = () => (
  <section id="research" className="nb-research">
    <div className="nb-research__heading">
      <h2 className="script">what I'm working on</h2>
      <span className="script nb-research__aside">(one question, four angles: do agents actually learn?)</span>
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

    <span className="nb-research__more script">
      <Link to="/research">→ the full research pages</Link>
    </span>
  </section>
);

export default ResearchSection;
