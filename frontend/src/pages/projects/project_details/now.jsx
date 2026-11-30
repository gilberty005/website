import React from "react";
import { Link } from "react-router-dom";
import "./project.css";
import "./now.css";

const INK = 'var(--nb-ink)';
const RED = 'var(--nb-red)';
const BLUE = 'var(--nb-blue)';
const MUTED = 'var(--nb-muted)';
const GREEN = 'var(--nb-green)';

/* two agents on the same loop: one trips on the same spot forever,
   the other writes a line in its notebook and stops tripping */
const LoopFigure = () => (
  <figure className="nb-article__figure nb-loopfig tilt2">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-loop"
      viewBox="0 0 520 210"
      role="img"
      aria-label="Two agents circling a task loop: one repeats the same mistake every lap, the other writes a note and succeeds on later laps"
    >
      {/* ——— left: doomed to repeat ——— */}
      <circle cx="110" cy="96" r="52" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeDasharray="5 6" />
      <g className="nb-loop__spin" style={{ transformOrigin: '110px 96px' }}>
        <circle cx="110" cy="44" r="6" style={{ stroke: INK }} strokeWidth="2" fill="var(--nb-scrap)" />
      </g>
      <path
        className="nb-loop__x"
        d="M166 88 L182 104 M182 88 L166 104"
        style={{ stroke: RED }} strokeWidth="2.6" strokeLinecap="round" fill="none"
      />
      <text x="110" y="101" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: MUTED }}>
        no notes
      </text>
      <text x="110" y="186" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="19" style={{ fill: INK }}>
        remembers the past
      </text>

      {/* ——— right: actually learning ——— */}
      <circle cx="390" cy="96" r="52" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeDasharray="5 6" />
      <g className="nb-loop__spin" style={{ transformOrigin: '390px 96px' }}>
        <circle cx="390" cy="44" r="6" style={{ stroke: INK }} strokeWidth="2" fill="var(--nb-scrap)" />
      </g>
      {/* its notebook, filling one lap at a time */}
      <rect x="366" y="76" width="48" height="40" rx="3" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
      <path className="nb-loop__note nb-loop__note--1" d="M372 86 H408" style={{ stroke: BLUE }} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path className="nb-loop__note nb-loop__note--2" d="M372 95 H404" style={{ stroke: BLUE }} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path className="nb-loop__note nb-loop__note--3" d="M372 104 H400" style={{ stroke: BLUE }} strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path
        className="nb-loop__x2"
        d="M446 88 L462 104 M462 88 L446 104"
        style={{ stroke: RED }} strokeWidth="2.6" strokeLinecap="round" fill="none"
      />
      <path
        className="nb-loop__check"
        d="M446 97 L452 105 L464 86"
        style={{ stroke: GREEN }} strokeWidth="2.8" strokeLinecap="round" fill="none"
      />
      <text x="390" y="186" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="19" style={{ fill: INK }}>
        learns from it
      </text>

      {/* between the two */}
      <text x="260" y="100" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: MUTED }}>
        vs.
      </text>
    </svg>
    <figcaption>
      same loop, same stumble — but only one of them writes it down. laps two and three go
      differently.
    </figcaption>
  </figure>
);

export function Now() {
  return (
    <main className="nb-article">
      <Link to="/scratchpad" className="nb-article__back">← back to the scratchpad</Link>

      <h1>agents that learn, not just remember</h1>
      <span className="nb-article__meta">
        the lab notebook · ongoing research @ columbia · updated as it happens
      </span>

      <p>
        Here's a thing that bothers me. Give an agent a context window with a million tokens of
        its own history, and it will still happily retry the tool call that failed thirty seconds
        ago, reintroduce the bug it patched this morning, and re-ask a question whose answer is
        sitting a few thousand tokens up. The past is <em>right there</em>. Having it in context
        and having learned from it turn out to be very different things — and that gap is what my
        current research keeps circling: how agents pull transferable knowledge out of experience,
        how they should store it, and how it should steer the next decision.
      </p>

      <LoopFigure />

      <h2>three ways I've been poking at it</h2>
      <p>
        <strong>Learning from feedback.</strong> Most evaluations resample a model K times and
        call the best run skill. But people don't get good by rerolling — they get told what went
        wrong and fix it. Seq@K scores models across sequential attempts with feedback in the
        loop, and the retries are revealing: models shrug off corrections, and break things they
        had already gotten right. <Link to="/research">→ the paper</Link>
      </p>
      <p>
        <strong>Learning from experience.</strong> A professional's tenth client benefits from the
        first nine; an agent's tenth episode usually doesn't. BELA drops agents into repeated
        shopping-recommendation episodes where the tasks change but the customer doesn't. The
        models kept flatlining across episodes, so I built positive controls to prove the problem
        was solvable, then a structured memory that pins every inferred preference to the evidence
        behind it — and the learning curve finally bent upward.{' '}
        <Link to="/research">→ the papers</Link>
      </p>
      <p>
        <strong>Learning from rivals.</strong> FantasyClash makes LLMs compete in fantasy hockey —
        auctions, lineups, noisy real-season payoffs. Strategies beat each other in circles, so
        reading your opponent matters. The agents can exploit a rival's strategy when it's handed
        to them, but can't reverse-engineer it from watching the rival play. The bottleneck isn't
        the game theory; it's extracting the signal from experience.{' '}
        <Link to="/research">→ the paper</Link>
      </p>

      <h2>on the bench right now</h2>
      <p>
        Lately I've been training Large Concept Models — autoregressive models that operate over
        sentence-level embeddings instead of individual tokens. The bet is that thinking in bigger
        units helps agents keep the right lessons; the worry is that abstraction quietly throws
        away detail. With code, the worry is winning so far: decoding those embeddings back to
        text loses exactly the syntax that makes a program run. Fine-tuning the decoder rescues
        short Python snippets but not longer programs, so the current experiment is tuning the
        encoder and decoder jointly — keep the abstraction, stop the leaks.
      </p>

      <h2>where this is pointed</h2>
      <p>
        The question underneath all of it: what should an agent's memory even <em>be</em>? Plain
        text it rereads, latent vectors it conditions on, weights it updates — each remembers
        differently, and nobody has a good account of the trade-offs. The nasty part is that a
        lesson learned now might only pay off five tasks later, so an agent has to decide what's
        worth keeping long before it finds out. That's the problem I want to spend a PhD on:
        teaching agents not just to act, but to keep the right notes.
      </p>

      <p className="nb-now__closer script">
        today's agents remember everything and learn almost nothing. I'd like to fix the second
        part.
      </p>
    </main>
  );
}

export default Now;
