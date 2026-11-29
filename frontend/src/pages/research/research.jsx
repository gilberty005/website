import React from 'react';
import './research.css';
import { LoopDoodle, BrowserDoodle, HockeyDoodle, DnaDoodle } from '../../components/doodles/Doodles';

const papers = [
  {
    num: '01',
    title: 'An experiential-learning benchmark for LLM agents',
    venue: 'Columbia Business School · jan 2025 —',
    status: 'manuscript in progress',
    summary:
      'A benchmark for in-context experiential learning: agents face repeated product-recommendation dialogues with incomplete knowledge, and are scored on whether each episode actually makes the next one better. Measures active exploration, not just recall.',
    links: [{ label: 'benchmark site', url: 'https://www.experiential-learning-benchmark.com/' }],
    doodle: <LoopDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    num: '02',
    title: 'A web-based, non-textual experiential-learning environment',
    venue: 'Columbia Business School · 2025 —',
    status: 'building',
    summary:
      'The follow-up to the benchmark above, with the text rail removed. Agents operate a real web interface — looking, clicking, and learning from what the page does back — so experience has to be earned through interaction rather than read off a transcript.',
    links: [],
    doodle: <BrowserDoodle />,
    boxClass: 'hand2 tilt2',
  },
  {
    num: '03',
    title: 'Evaluating LLM agents under uncertainty: the fantasy-hockey testbed',
    venue: 'Columbia Business School · 2025 —',
    status: 'in progress',
    summary:
      'An evaluation framework for sequential decision-making where events are deeply interconnected and feedback is noisy. Fantasy sports supply honest, externally-scored ground truth: every roster decision is a bet, and the league does not grade on a curve.',
    links: [],
    doodle: <HockeyDoodle />,
    boxClass: 'hand tilt2',
  },
  {
    num: '04',
    title: 'Sparse autoencoders for genomic language models',
    venue: 'AlQuraishi Lab @ Columbia (CUIMC) · nov 2024 —',
    status: 'writeup in progress',
    summary:
      'Training SAEs (and variants) to pull monosemantic features out of superposition in DNA language models, then using feature-level steering to control what the models generate — targeted manipulation of outputs, one feature at a time.',
    links: [],
    doodle: <DnaDoodle />,
    boxClass: 'hand2 tilt1',
  },
];

export function Research() {
  return (
    <main className="nb-page nb-respage">
      <div className="nb-page__heading">
        <h1>research</h1>
        <span className="nb-page__aside">(papers, preprints &amp; things that will be papers)</span>
      </div>

      <ol className="nb-respage__list">
        {papers.map((p) => (
          <li key={p.num} className={`nb-paper ${p.boxClass}`}>
            <span className="nb-paper__num script hand2">{p.num}</span>
            <div className="nb-paper__body">
              <div className="nb-paper__meta">
                <span className="nb-paper__venue script">{p.venue}</span>
                <span className="nb-paper__status script">{p.status}</span>
              </div>
              <h2>{p.title}</h2>
              <p>{p.summary}</p>
              {p.links.length > 0 && (
                <span className="nb-paper__links script">
                  {p.links.map((l) => (
                    <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer">
                      → {l.label}
                    </a>
                  ))}
                </span>
              )}
            </div>
            <div className="nb-paper__doodle">{p.doodle}</div>
          </li>
        ))}
      </ol>

      <aside className="nb-respage__note hand script tilt2">
        preprint &amp; arXiv links get taped in here the moment they exist. promise.
      </aside>
    </main>
  );
}
