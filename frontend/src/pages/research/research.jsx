import React from 'react';
import { Link } from 'react-router-dom';
import './research.css';
import { LoopDoodle, BrowserDoodle, HockeyDoodle, SeqDoodle } from '../../components/doodles/Doodles';

const papers = [
  {
    num: '01',
    title: 'Seq@K: Evaluating language models under sequential feedback',
    venue: 'Columbia Business School · submitted oct 2026',
    status: 'preprint on arXiv',
    summary:
      'When a model fails and gets feedback, does attempt two actually get smarter? Seq@K scores success within K sequential tries, feedback in the loop — and across 7 benchmarks and 16 frontier models it reshuffles the Pass@K rankings.',
    links: [{ label: 'arXiv:2610.37859', url: 'https://arxiv.org/abs/2610.37859' }],
    doodle: <SeqDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    num: '02',
    title: 'BELA: Benchmarking in-context experiential learning through repeated product recommendations',
    venue: 'Columbia Business School · submitted nov 2025',
    status: 'preprint on arXiv',
    summary:
      'A benchmark for experiential learning and active exploration: agents face repeated product-recommendation dialogues with incomplete knowledge, and are scored on whether each episode makes the next one better. Frontier models learn within an episode — but barely across them.',
    links: [
      { label: 'arXiv:2511.22130', url: 'https://arxiv.org/abs/2511.22130' },
      { label: 'benchmark site', url: 'https://www.experiential-learning-benchmark.com/' },
    ],
    doodle: <LoopDoodle />,
    boxClass: 'hand2 tilt2',
  },
  {
    num: '03',
    title: 'A web-based, non-textual experiential-learning environment',
    venue: 'Columbia Business School',
    status: 'submitted · preprint soon',
    summary:
      'The follow-up to BELA, with the text rail removed. Agents operate a real web interface — looking, clicking, and learning from what the page does back — so experience has to be earned through interaction rather than read off a transcript.',
    links: [],
    doodle: <BrowserDoodle />,
    boxClass: 'hand tilt2',
  },
  {
    num: '04',
    title: 'Evaluating LLM agents under uncertainty: the fantasy-sports testbed',
    venue: 'Columbia Business School',
    status: 'submitted · preprint soon',
    summary:
      'An evaluation framework for sequential decision-making where events are deeply interconnected and feedback is noisy. Fantasy sports supply honest, externally-scored ground truth: every roster decision is a bet, and the league does not grade on a curve. (Yay hockey.)',
    links: [],
    doodle: <HockeyDoodle />,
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
        smaller experiments live in the <Link to="/scratchpad">scratchpad</Link> until they earn a page here.
      </aside>
    </main>
  );
}
