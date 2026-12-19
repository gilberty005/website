import React, { useEffect } from 'react';
import './research.css';
import { Link, useLocation } from 'react-router-dom';
import { belaPaper, belaWebsite, notePath, seqkPaper } from '../../config/notebook';
import { BasketDoodle, BrowserDoodle, HockeyDoodle, SeqDoodle } from './ResearchIcons';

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
    slug: 'seqk',
    paper: seqkPaper,
    summary:
      "Seq@K measures how often a language model solves a task in up to K attempts with feedback after each failure. We evaluated 16 models on seven benchmarks. Gains from independent retries (Pass@K) were a poor predictor of gains from revision. On CLBench DKR, models fixed 73.8% of initially missed requirements when the critic saw the grading rubric, compared with 36.8% when it did not.",
    icon: <SeqDoodle />,
    boxClass: 'hand tilt1',
  },
  {
    num: '02',
    title: 'Benchmarking In-Context Experiential Learning Across Heterogeneous Action and Feedback Channels',
    venue: 'with Capital One Research · 2026',
    status: 'under review @ ICLR 2027',
    authors: (
      <><strong>Gilbert Yang</strong>, Thomson Yen, Yaqin Chen, Dehao Yuan, Pranav Sankar,
      Nam H. Nguyen, C. Bayan Bruss, Hongseok Namkoong</>
    ),
    slug: 'shopping',
    summary:
      "We extend BELA to a web store where assistants observe a simulated customer's messages and clicks. Reliable clicks improved recommendations within a visit, but search times stayed flat across visits. In a trial with five customers, we asked GPT-Astra to record evidence for each preference and consult those notes before recommending products. It took an average of 5.22 turns to find the target on the first visit and 3.33 on the fifth.",
    icon: <BrowserDoodle />,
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
    slug: 'fantasyclash',
    summary:
      "FantasyClash evaluates strategic reasoning in fantasy hockey using data from 16 NHL seasons. Agents draft players at auction and stake part of their bankroll on weekly lineups. Three of the seven strategies formed a cycle in which each beat one rival and lost to the other. In paired drafts, agents exploited a rival's bidding limit when we disclosed it. Asking agents to track their rivals had little effect on average rank.",
    icon: <HockeyDoodle />,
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
    slug: 'bela',
    summary:
      "BELA tests whether a language model can use earlier conversations to make better product recommendations. We held the simulated customer fixed across ten visits and changed the products each time. Models improved over the course of a conversation but showed no consistent improvement across visits. In a separate experiment, we handpicked one of five conversations to keep after each visit. With these histories, GPT-5.4 made better recommendations while asking fewer questions.",
    paper: belaPaper,
    site: belaWebsite,
    icon: <BasketDoodle />,
    boxClass: 'hand2 tilt1',
  },
];

export function Research() {
  const { hash } = useLocation();

  // Wait for the research page to mount after the outgoing page animation.
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' });
  }, [hash]);

  return (
    <main className="nb-page nb-respage">
      <div className="nb-page__heading">
        <h1>research</h1>
        <Link className="nb-page__aside" to="/notebook">read the notebook →</Link>
      </div>

      <ol className="nb-respage__list">
        {papers.map((p) => (
          <li key={p.num} id={p.slug} className={`nb-paper ${p.boxClass}`}>
            <span className="nb-paper__num script hand2">{p.num}</span>
            <div className="nb-paper__body">
              <div className="nb-paper__meta">
                <span className="nb-paper__venue script">{p.venue}</span>
                <span className="nb-paper__status script">{p.status}</span>
              </div>
              <h2>{p.title}</h2>
              {p.authors && <p className="nb-paper__authors">{p.authors}</p>}
              <p>{p.summary}</p>
              <span className="nb-paper__links script">
                <Link to={notePath(p.slug)}>→ read my notes</Link>
                {p.paper && <a href={p.paper} target="_blank" rel="noopener noreferrer">→ paper on arXiv</a>}
                {p.site && <a href={p.site} target="_blank" rel="noopener noreferrer">→ benchmark site</a>}
              </span>
            </div>
            <div className="nb-paper__doodle">{p.icon}</div>
          </li>
        ))}
      </ol>

      <span className="nb-respage__footnote script">* equal contribution</span>
    </main>
  );
}
