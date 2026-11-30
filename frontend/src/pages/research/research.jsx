import React from 'react';
import './research.css';
import { LoopDoodle, BrowserDoodle, HockeyDoodle, SeqDoodle } from '../../components/doodles/Doodles';

const papers = [
  {
    num: '01',
    title: 'Seq@K: Evaluating Language Models Under Sequential Feedback',
    venue: 'evaluation · oct 2026',
    status: 'arXiv',
    authors: (
      <>Thomson Yen*, <strong>Gilbert Yang</strong>*, Naimeng Ye*, Minghui Chen*, Dong Xia, Tianyi Shen,
      Yechan Jeon, Yaqin Chen, Daksh Mittal, Fangyu Wu, Hongseok Namkoong</>
    ),
    summary:
      'Pass@K rewards lucky resamples; Seq@K scores success within K sequential attempts, feedback in the loop — 12 feedback modes, from bare verdicts to detailed critiques, across 18 models and 9 benchmarks. Reading hundreds of revision trajectories shows where refinement dies: models ignore corrections, and quietly break requirements they had already satisfied. Getting better isn\'t just taking feedback — it\'s not losing ground while you do.',
    links: [{ label: 'arXiv:2610.37859', url: 'https://arxiv.org/abs/2610.37859' }],
    doodle: <SeqDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    num: '02',
    title: 'Benchmarking In-Context Experiential Learning Across Heterogeneous Action and Feedback Channels',
    venue: 'benchmark · 2026',
    status: 'under review @ ICLR 2027',
    authors: (
      <><strong>Gilbert Yang</strong>, Thomson Yen, Yaqin Chen, Dehao Yuan, Pranav Sankar,
      Nam H. Nguyen, C. Bayan Bruss, Hongseok Namkoong</>
    ),
    summary:
      "BELA's extension to the open web, with Capital One Research: an interactive shopping site where agents must infer a customer's preferences from dialogue and browsing behavior, not just text. Decomposing learning into evidence synthesis, belief updating, and action selection locates the failures at every stage — and a structured memory that grounds each inferred preference in observed evidence finally delivers sustained cross-episode improvement.",
    links: [],
    doodle: <BrowserDoodle />,
    boxClass: 'hand2 tilt2',
  },
  {
    num: '03',
    title: 'FantasyClash: Benchmarking Strategic Reasoning in Fantasy Sports',
    venue: 'benchmark · 2026',
    status: 'under review @ ICLR 2027',
    authors: (
      <><strong>Gilbert Yang</strong>*, Alena Chan*, Thomson Yen, Richard Zemel, Hongseok Namkoong</>
    ),
    summary:
      'A multi-agent benchmark where LLMs compete through budget-constrained auctions, lineup selection, and parimutuel betting over 16 anonymized NHL seasons. Seven interpretable strategies reveal non-transitive win cycles — no best strategy, only best responses. The sharp finding: hand an agent its rival\'s strategy and it adapts; ask it to infer that strategy from observed play, and it can\'t. (Yay hockey.)',
    links: [],
    doodle: <HockeyDoodle />,
    boxClass: 'hand tilt2',
  },
  {
    num: '04',
    title: 'BELA: Benchmarking In-Context Experiential Learning Through Repeated Product Recommendations',
    venue: 'benchmark · nov 2025',
    status: 'arXiv · under review @ TMLR',
    authors: (
      <><strong>Gilbert Yang</strong>*, Yaqin Chen*, Thomson Yen*, Hongseok Namkoong</>
    ),
    summary:
      'A benchmark for experiential learning and active exploration: 2B composable environments built from 71K products and 1M simulated shoppers, where tasks change across episodes but the customer\'s preferences persist. Frontier models learn within an episode but barely across them — while a positive control shows deliberate questioning reaches optimal recommendations, so the ceiling isn\'t the problem. The bottleneck isn\'t getting feedback; it\'s consolidating and reusing it.',
    links: [
      { label: 'arXiv:2511.22130', url: 'https://arxiv.org/abs/2511.22130' },
      { label: 'benchmark site', url: 'https://www.experiential-learning-benchmark.com/' },
    ],
    doodle: <LoopDoodle />,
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
              {p.authors && <p className="nb-paper__authors">{p.authors}</p>}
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

      <span className="nb-respage__footnote script">* equal contribution</span>
    </main>
  );
}
