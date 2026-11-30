import React, { useState } from "react";
import { Link } from "react-router-dom";
import uwb from "./../../../assets/uwb.png";
import "./project.css";
import "./now.css";
import "./genomics.css";
import "./notebook.css";

const INK = 'var(--nb-ink)';
const RED = 'var(--nb-red)';
const BLUE = 'var(--nb-blue)';
const MUTED = 'var(--nb-muted)';
const GREEN = 'var(--nb-green)';

/* ————————————————— chapter one's sketches ————————————————— */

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

/* pass@k rerolls the dice; seq@k hands the dice back with advice */
const SeqFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt1">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 200"
      role="img"
      aria-label="Pass@K shown as independent attempts that mostly fail, versus Seq@K as a chain of attempts with feedback between them ending in success"
    >
      {/* ——— left: pass@k, independent rolls ——— */}
      <text x="125" y="26" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>
        pass@k: roll again
      </text>
      {[22, 76, 130, 184].map((x, i) => (
        <g key={i} className="nb-seq__roll" style={{ animationDelay: `${i * 0.9}s` }}>
          <rect x={x} y="70" width="40" height="40" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
          {i === 2 ? (
            <path d={`M${x + 9} 90 L${x + 17} 99 L${x + 32} 79`} style={{ stroke: GREEN }} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          ) : (
            <path d={`M${x + 11} 81 L${x + 29} 99 M${x + 29} 81 L${x + 11} 99`} style={{ stroke: RED }} strokeWidth="2.4" strokeLinecap="round" />
          )}
        </g>
      ))}
      <text x="125" y="140" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>
        no attempt hears about the others
      </text>
      <text x="125" y="184" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>
        success = luck
      </text>

      {/* divider */}
      <path d="M258 36 C 262 80, 258 130, 262 172" style={{ stroke: MUTED }} strokeWidth="1.4" fill="none" strokeDasharray="3 6" opacity="0.6" />

      {/* ——— right: seq@k, a chain with feedback ——— */}
      <text x="395" y="26" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>
        seq@k: try, learn, try again
      </text>
      <g className="nb-seq__s1">
        <rect x="292" y="70" width="40" height="40" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
        <path d="M303 81 L321 99 M321 81 L303 99" style={{ stroke: RED }} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="nb-seq__a1">
        <path d="M336 84 C 344 76, 354 76, 362 84" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M357 79 L362 84 L356 87" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="349" y="132" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: BLUE }}>
          &ldquo;wrong spot&rdquo;
        </text>
      </g>
      <g className="nb-seq__s2">
        <rect x="366" y="70" width="40" height="40" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
        <path d="M377 81 L395 99 M395 81 L377 99" style={{ stroke: RED }} strokeWidth="2.4" strokeLinecap="round" />
      </g>
      <g className="nb-seq__a2">
        <path d="M410 84 C 418 76, 428 76, 436 84" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M431 79 L436 84 L430 87" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="423" y="132" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: BLUE }}>
          &ldquo;closer!&rdquo;
        </text>
      </g>
      <g className="nb-seq__s3">
        <rect x="440" y="70" width="40" height="40" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
        <path d="M449 90 L457 99 L472 79" style={{ stroke: GREEN }} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      </g>
      <text x="395" y="184" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>
        success = learning
      </text>
    </svg>
    <figcaption>
      the whole argument: resampling measures how often you get lucky; sequential attempts with
      feedback measure whether you improve
    </figcaption>
  </figure>
);

/* the BELA fight, as a chart: the flat line vs. the line we bent */
const CurveFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt2">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 216"
      role="img"
      aria-label="A hand-drawn chart of recommendation quality over episodes: a flat line for agents without memory, a rising curve with the memory harness"
    >
      {/* axes */}
      <path d="M60 164 C 190 162, 330 166, 482 163" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M61 164 C 59 120, 62 72, 60 30" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M54 38 L60 28 L66 38" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M472 157 L482 163 L472 169" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <text x="482" y="206" textAnchor="end" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>
        episodes with the same customer →
      </text>
      <text x="30" y="100" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }} transform="rotate(-90 30 100)" textAnchor="middle">
        rec quality
      </text>
      {/* episode ticks */}
      {[120, 200, 280, 360, 440].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 160 V168`} style={{ stroke: MUTED }} strokeWidth="1.6" strokeLinecap="round" />
          <text x={x} y="184" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>
            ep{i + 1}
          </text>
        </g>
      ))}
      {/* flat line: frontier models, no memory */}
      <path
        className="nb-curve__flat"
        pathLength="1"
        d="M84 122 C 150 117, 230 126, 310 120 S 430 124, 462 120"
        style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round"
      />
      <text className="nb-curve__flatlabel" x="438" y="108" textAnchor="end" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: RED }}>
        no memory: episode 10 ≈ episode 1
      </text>
      {/* the bent line: with the memory harness */}
      <path
        className="nb-curve__rise"
        pathLength="1"
        d="M84 124 C 150 122, 200 110, 258 92 S 380 56, 462 44"
        style={{ stroke: BLUE }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <text className="nb-curve__riselabel" x="250" y="52" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: BLUE }}>
        with the memory harness
      </text>
    </svg>
    <figcaption>
      months of work, one picture: the red line is where every frontier model started. the blue
      one is the point.
    </figcaption>
  </figure>
);

/* no best strategy — spend beats save beats snipe beats spend */
const CycleFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt1">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 208"
      role="img"
      aria-label="Three fantasy-draft strategies arranged in a circle, each beating the next: spend beats save, save beats snipe, snipe beats spend"
    >
      {/* the three strategies */}
      <circle cx="260" cy="48" r="30" style={{ stroke: INK }} strokeWidth="2" fill="none" />
      <text x="260" y="54" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>spend</text>
      <circle cx="150" cy="156" r="30" style={{ stroke: INK }} strokeWidth="2" fill="none" />
      <text x="150" y="162" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>save</text>
      <circle cx="370" cy="156" r="30" style={{ stroke: INK }} strokeWidth="2" fill="none" />
      <text x="370" y="162" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>snipe</text>
      {/* the cycle: each arrow takes its turn glowing */}
      <g className="nb-cycle__arrow" style={{ animationDelay: '0s' }}>
        <path d="M232 66 C 204 90, 182 112, 166 132" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M166 120 L164 134 L177 130" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <text x="178" y="92" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: RED }}>beats</text>
      </g>
      <g className="nb-cycle__arrow" style={{ animationDelay: '2s' }}>
        <path d="M184 166 C 240 184, 290 184, 336 166" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M324 163 L338 165 L330 176" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <text x="244" y="200" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: RED }}>beats</text>
      </g>
      <g className="nb-cycle__arrow" style={{ animationDelay: '4s' }}>
        <path d="M354 132 C 338 112, 316 90, 288 66" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M300 66 L286 64 L292 77" style={{ stroke: RED }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <text x="324" y="92" textAnchor="start" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: RED }}>beats</text>
      </g>
      <text x="260" y="130" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>
        no best strategy —
      </text>
      <text x="260" y="150" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>
        only best responses
      </text>
    </svg>
    <figcaption>
      rock–paper–scissors, but with salary caps: win rates chase each other in a circle, so you
      have to read the rival in front of you
    </figcaption>
  </figure>
);

/* a sentence of code squeezed into one concept — and what leaks out */
const LcmFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt2">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 170"
      role="img"
      aria-label="A line of code is compressed into a single concept embedding and decoded back, losing the colon that makes it run"
    >
      {/* the source */}
      <text x="16" y="66" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="15" style={{ fill: INK }}>
        for i in range(n):
      </text>
      <text x="80" y="96" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>
        one sentence of code
      </text>
      {/* squeeze lines */}
      <path
        className="nb-lcm__squeeze"
        d="M172 48 C 186 52, 196 56, 204 60 M172 62 C 184 62, 194 62, 202 62 M172 76 C 186 72, 196 68, 204 64"
        style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="3 4"
      />
      {/* the concept */}
      <circle className="nb-lcm__concept" cx="238" cy="62" r="24" style={{ stroke: RED }} strokeWidth="2.2" fill="none" />
      <text x="238" y="67" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: RED }}>
        1 vector
      </text>
      {/* decode arrow */}
      <g className="nb-lcm__decode">
        <path d="M268 62 C 280 62, 290 62, 300 62" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M294 56 L301 62 L294 68" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* the decoded text, colon missing */}
        <text x="312" y="66" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="15" style={{ fill: INK }}>
          for i in range(n)
        </text>
        <text x="390" y="96" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>
          decoded back
        </text>
      </g>
      {/* the leak */}
      <g className="nb-lcm__leak">
        <ellipse cx="470" cy="60" rx="15" ry="18" style={{ stroke: RED }} strokeWidth="2" fill="none" transform="rotate(-8 470 60)" />
        <path d="M466 112 C 468 102, 468 92, 468 80" style={{ stroke: RED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <path d="M463 90 L468 79 L473 90" style={{ stroke: RED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <text x="462" y="132" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: RED }}>
          the colon! it ate
        </text>
        <text x="462" y="150" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: RED }}>
          the colon!
        </text>
      </g>
    </svg>
    <figcaption>
      eighteen characters in, seventeen out — and the missing one is the one python refuses to
      live without
    </figcaption>
  </figure>
);

/* ————————————————— chapter two's sketch ————————————————— */

const SEQUENCE = 'ATGCGATTACGCATGA'.split('');
/* which of the 14 dictionary features fire, and when in the loop */
const FIRING = { 2: '0s', 5: '-2.2s', 9: '-4.1s', 12: '-5.7s' };

/* the whole idea, animated: a window slides along the genome,
   and a few features in the dictionary wake up */
const SaeFigure = () => (
  <figure className="nb-article__figure nb-saefig tilt1">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-sae"
      viewBox="0 0 440 150"
      role="img"
      aria-label="A window scans along a DNA sequence while a few of many dictionary features light up"
    >
      {/* the feature dictionary */}
      <text x="12" y="20" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>
        the feature dictionary
      </text>
      <text x="428" y="20" textAnchor="end" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>
        (thousands of these)
      </text>
      {Array.from({ length: 14 }, (_, i) => {
        const x = 30 + i * 28;
        const delay = FIRING[i];
        return (
          <g key={i}>
            <circle
              cx={x} cy="42" r="7"
              style={{ stroke: delay ? RED : MUTED }}
              strokeWidth="1.8" fill="none" opacity={delay ? 1 : 0.45}
            />
            {delay && (
              <circle
                className="nb-sae__fire" cx={x} cy="42" r="5.2"
                style={{ fill: RED, animationDelay: delay }}
              />
            )}
          </g>
        );
      })}
      {/* faint wires from sequence to dictionary */}
      <path
        d="M86 100 C 86 80, 86 64, 86 52 M170 100 C 220 78, 262 64, 282 52 M310 100 C 326 82, 342 66, 366 52"
        style={{ stroke: BLUE }} strokeWidth="1.4" fill="none" strokeDasharray="2 5" opacity="0.4"
      />
      {/* the genome itself */}
      {SEQUENCE.map((base, i) => (
        <text
          key={i} x={22 + i * 26} y="122" textAnchor="middle"
          fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="17"
          style={{ fill: INK }} opacity="0.8"
        >
          {base}
        </text>
      ))}
      {/* the model's reading window, sliding along */}
      <rect
        className="nb-sae__win"
        x="8" y="102" width="78" height="28" rx="6"
        style={{ stroke: BLUE, fill: BLUE }}
        strokeWidth="1.8" fillOpacity="0.08" strokeDasharray="6 4"
      />
      <text x="12" y="146" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>
        the model, reading
      </text>
    </svg>
    <figcaption>
      the whole pitch on one napkin: as the model reads, most features stay dark and a few
      light up — the &ldquo;sparse&rdquo; is the point
    </figcaption>
  </figure>
);

/* ————————————————— the notebook itself ————————————————— */

/* chronological, left to right — but the book falls open to the newest */
const BOOKMARKS = [
  { id: 'crosswalks', label: 'crosswalks', color: 'var(--nb-green)' },
  { id: 'genomes', label: 'genomes', color: 'var(--nb-blue)' },
  { id: 'agents', label: 'agents', color: 'var(--nb-red)' },
];

export function Notebook() {
  /* the bookmark left between the current pages */
  const [chapter, setChapter] = useState('agents');

  return (
    <main className="nb-article nb-notebook">
      <Link to="/scratchpad" className="nb-article__back">← back to the scratchpad</Link>

      <h1>the research notebook</h1>
      <span className="nb-article__meta">
        every research project, one spiral binding · it falls open to the current chapter
      </span>

      <p>
        Three chapters, three labs, one habit: picking a system nobody fully understands and
        poking it until it confesses something. The ribbons are bookmarks — pull one to flip to
        that chapter. It opens where the ink is still wet.
      </p>

      <div className="nb-book">
        <div className="nb-book__marks" role="tablist" aria-label="chapters">
          {BOOKMARKS.map((b) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={chapter === b.id}
              className={`nb-bmk${chapter === b.id ? ' nb-bmk--on' : ''}`}
              style={{ '--bmk': b.color }}
              onClick={() => setChapter(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="nb-book__page" key={chapter}>
          {chapter === 'agents' && (
            <section className="nb-chapter">
              <div className="nb-chapter__head">
                <span className="nb-chapter__num">chapter three · ongoing</span>
                <h2 className="nb-chapter__title">agents that learn, not just remember</h2>
                <span className="nb-chapter__meta">
                  with the Namkoong lab (Columbia Business School) &amp; the Zemel lab (Columbia CS)
                </span>
              </div>

              <p>
                Here's a thing that bothers me. Give an agent a context window with a million
                tokens of its own history, and it will still happily retry the tool call that
                failed thirty seconds ago, reintroduce the bug it patched this morning, and
                re-ask a question whose answer is sitting a few thousand tokens up. The past is{' '}
                <em>right there</em>. Having it in context and having learned from it turn out to
                be very different things — and that gap is what my current research keeps
                circling: how agents pull transferable knowledge out of experience, how they
                should store it, and how it should steer the next decision.
              </p>

              <LoopFigure />

              <p>
                Over the past two years this has turned into three threads — feedback,
                experience, and rivals — each one a different place where an agent should be
                learning and measurably isn't. Here's the tour, sketches included.
              </p>

              <h3>thread one · learning from feedback</h3>
              <p>
                The standard way to measure a model is Pass@K: sample K independent attempts,
                count it a win if any lands. But nobody gets good at anything by rerolling. You
                attempt, someone tells you what's broken, and the next attempt is supposed to be
                better. So we built Seq@K, which scores models over K <em>sequential</em>{' '}
                attempts, each conditioned on feedback about the last failure — measuring exactly
                the thing Pass@K averages away.
              </p>
              <p>
                Making that measurement real meant building scalable evaluation infrastructure on
                AWS and designing 12 flavors of feedback — from a bare &ldquo;wrong&rdquo; to a
                detailed critique — then running them across 18 models and 9 benchmarks. The
                aggregate numbers were interesting; the autopsies were better. I read several
                hundred revision trajectories by hand and kept seeing the same two failures:
                models that shrug off a correction entirely, and models that fix the flagged
                problem while quietly breaking a requirement they had already satisfied.
                Refinement isn't just taking feedback — it's holding onto your progress while you
                do.
              </p>

              <SeqFigure />

              <h3>thread two · learning from experience</h3>
              <p>
                A professional's tenth client benefits from the first nine. An agent's tenth
                episode usually doesn't — because almost every benchmark, even the multi-turn
                ones, grades each task in isolation and never asks whether the agent is improving{' '}
                <em>across</em> them. BELA is my attempt to ask. I engineered interactive
                shopping environments — 2B composable setups from 71K products and a million
                simulated shoppers — where the recommendation task changes every episode but the
                customer and their tastes persist. To learn, an agent has to infer preferences
                from dialogue and browsing behavior, then actually carry them forward.
              </p>
              <p>
                The models flatlined across episodes, which raised an uncomfortable question: is
                that their failure, or my benchmark's? So I built positive controls — agents that
                ask deliberate, information-seeking questions — and showed optimal
                recommendations were reachable. The ceiling was fine; the learning wasn't.
                Breaking learning into evidence synthesis, belief updating, and action selection
                exposed leaks at every stage, and that diagnosis became a memory harness: track
                each inferred preference, pin it to the evidence behind it, and steer exploration
                toward preferences still unresolved. The learning curve finally bent upward. The
                follow-up with Capital One Research pushes the same question onto a real web
                store, where the agent has to look and click, not just read — and where I
                borrowed blinded human comparisons from the behavioral sciences to check that our
                simulated shoppers behave like people at all.
              </p>

              <CurveFigure />

              <h3>thread three · learning from rivals</h3>
              <p>
                Most strategic-reasoning benchmarks live in stylized games with tidy payoffs.
                Real competition is noisier and meaner, which is roughly why I — armed with an
                economics habit I can't shake — proposed FantasyClash: LLM agents playing fantasy
                hockey against each other. Budget-constrained auctions for players, weekly lineup
                decisions, parimutuel betting, with payoffs driven by 16 anonymized NHL seasons
                of real performances. Partial observability and randomness included at no extra
                charge.
              </p>
              <p>
                I wrote seven interpretable strategies and ran them against each other, and the
                win rates came back non-transitive — strategy A beats B beats C beats A. No best
                build, only best responses, which means reading your opponent is the whole game.
                Then the clean experiment: when I handed an agent its rival's strategy outright,
                it adapted and exploited it. When I asked it to infer the same strategy from
                watching the rival play, it couldn't. The bottleneck isn't the game theory —
                it's, once again, extracting knowledge from experience.
              </p>

              <CycleFigure />

              <h3>on the bench right now</h3>
              <p>
                All three threads end at the same door: agents are bad at compressing what
                happened into something reusable. So lately I've been training Large Concept
                Models — autoregressive models that operate over sentence-level embeddings
                instead of individual tokens. The bet is that thinking in bigger units is the
                right granularity for lessons; the worry is that abstraction quietly throws away
                detail. With code, the worry is winning: decoding those sentence vectors back to
                text loses exactly the syntax that makes a program run. Fine-tuning the decoder
                rescues short Python statements but not longer programs, so the current
                experiment is tuning the encoder and decoder jointly — keep the abstraction, stop
                the leaks.
              </p>

              <LcmFigure />

              <h3>where this is pointed</h3>
              <p>
                The question underneath all of it: what should an agent's memory even{' '}
                <em>be</em>? Plain text it rereads, latent vectors it conditions on, weights it
                updates — each remembers differently, and nobody has a good account of the
                trade-offs. The nasty part is that a lesson learned now might only pay off five
                tasks later, so an agent has to decide what's worth keeping long before it finds
                out. That's the problem I want to spend a PhD on: teaching agents not just to
                act, but to keep the right notes. The papers so far live on{' '}
                <Link to="/research">the research page</Link>.
              </p>

              <p className="nb-now__closer script">
                today's agents remember everything and learn almost nothing. I'd like to fix the
                second part.
              </p>
            </section>
          )}

          {chapter === 'genomes' && (
            <section className="nb-chapter">
              <div className="nb-chapter__head">
                <span className="nb-chapter__num">chapter two · the origin story</span>
                <h2 className="nb-chapter__title">teaching a genome model to explain itself</h2>
                <span className="nb-chapter__meta">
                  AlQuraishi Lab @ Columbia · one of my first research experiences · sparse autoencoders
                </span>
              </div>

              <SaeFigure />

              <h3>how I got here</h3>
              <p>
                This was one of my first real research experiences — the kind where you show up
                to the first meeting, nod a lot, and then go home and look up half the words. I
                joined the{' '}
                <a href="https://www.aqlab.io/" target="_blank" rel="noopener noreferrer">AlQuraishi Lab</a>,
                which builds machine learning for biology, knowing the machine-learning half of
                that sentence far better than the biology half. One of my first to-dos, verbatim
                from my notes: &ldquo;review what splicing is.&rdquo; I did. It's a
                well-characterized function in eukaryotes and still not completely understood —
                which, I'd learn, describes most of biology.
              </p>

              <h3>the problem we were chasing</h3>
              <p>
                Genomic language models are trained to predict a nucleotide from its surrounding
                sequence context, and along the way they implicitly pick up the genome's
                functional elements. That makes them good at useful things — predicting an
                allele's fitness, generating novel viable sequences, transfer learning to new
                tasks. But like their text-trained cousins, they're black boxes: the knowledge is
                in there, and nobody can point at it.
              </p>
              <p>
                Our model of interest was Evo, a hybrid architecture — 29 data-controlled
                convolutional layers and just 3 attention layers — trained on prokaryotic
                genomes. The plan was to crack it open with sparse autoencoders: train a wide
                dictionary (4× the embedding size, then push toward 16×) over the model's
                internal activations, so that each learned direction fires rarely and, hopefully,
                means something a biologist could name. An exon. An intron. A splice site.
              </p>

              <h3>what I actually worked on</h3>
              <ul>
                <li>
                  Training SAEs on Evo's residual activations at layers 2 and 15 — early and
                  late, to see where the biology lives. Start small (one modest FASTA file, one
                  GPU), then scale.
                </li>
                <li>
                  Fighting feature collapse: vanilla SAEs kept folding many directions into few.
                  The paper plan was to show the failure cleanly, then show Matryoshka-style SAEs
                  easing it.
                </li>
                <li>
                  Debugging from first principles. My favorite mystery: the reconstruction loss
                  was already suspiciously low at initialization — before any training. We tested
                  two init schemes (random linear combinations vs. an SVD basis of the embeddings
                  themselves) and went hunting through the data encoding for the real culprit.
                </li>
                <li>
                  The downstream dream: once features earn labels, use them to annotate unlabeled
                  sequences — and, time permitting, steer along feature directions to generate
                  new ones. We never got that far. At the time, we couldn't even cleanly separate
                  introns from exons.
                </li>
              </ul>

              <h3>what it gave me</h3>
              <p>
                No paper came out of this, and that turned out to be the lesson. I watched a
                clean three-section paper plan meet reality, and learned that most of research is
                the unglamorous middle: checking the loss, questioning the data pipeline, writing
                environment files so the cluster run is reproducible. It's also where I got
                hooked on interpretability's central question — what did this model actually
                learn? — which is more or less the question{' '}
                <button type="button" className="nb-notebook__jump" onClick={() => setChapter('agents')}>
                  chapter three
                </button>{' '}
                is still asking, just about agents now instead of genomes.
              </p>
            </section>
          )}

          {chapter === 'crosswalks' && (
            <section className="nb-chapter">
              <div className="nb-chapter__head">
                <span className="nb-chapter__num">chapter one · the first lab coat</span>
                <h2 className="nb-chapter__title">developing a pedestrian safety system</h2>
                <span className="nb-chapter__meta">
                  DiTech Lab @ Columbia Engineering · mar – dec 2024 · swift, uwb, mqtt
                </span>
              </div>

              <figure className="nb-article__figure tilt1">
                <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
                <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
                <img src={uwb} alt="Qorvo's DWM3001CDK UWB chip" />
                <figcaption>the Qorvo DWM3001CDK — the little chip doing the heavy lifting</figcaption>
              </figure>

              <h3>motive</h3>
              <p>
                In the US, 18% of all crash fatalities involve pedestrians, with 7,522 pedestrian
                deaths occurring in 2022 alone.<sup><a href="#footnote1">1</a></sup> This project
                is a proof of concept for a safety system that gets ahead of that. By analyzing a
                live camera feed of an intersection, Kalman filtering defines a &lsquo;danger
                zone&rsquo; in front of each moving vehicle — shaped by the current traffic-light
                status, the vehicle's direction, and its speed. If a pedestrian enters that zone,
                a notification is pushed to their phone (or any wearable) warning them of
                imminent danger.
              </p>

              <h3>overview</h3>
              <p>
                The testbed was the intersection at 120th Street and Amsterdam Avenue, where a
                live camera was set up for monitoring. I contributed as a student researcher
                under Professor Sharon Di and PhD candidate Yongjie Fu. My main responsibility
                was building the app component from scratch: a Swift app wired to an MQTT broker
                to continuously pull danger-zone updates, plus the localization software that
                pinpoints pedestrians using UWB.
              </p>

              <h3>the hard parts</h3>
              <ul>
                <li>
                  The whole premise collapses if latency is high. MQTT's lightweight protocol
                  kept data moving fast between app and server, so danger-zone updates and
                  warnings arrive in real time — when they're still useful.
                </li>
                <li>
                  A phone's GPS (±5m) can't tell the sidewalk from the crosswalk. UWB chips
                  measure chip-to-chip distance to about ±10cm, so I set up four anchors and
                  triangulated each pedestrian's exact position with a least-squares algorithm.
                </li>
              </ul>

              <div className="nb-article__footnote">
                <p id="footnote1">
                  1.{' '}
                  <a
                    href="https://www.iihs.org/topics/fatality-statistics/detail/pedestrians#:~:text=Posted%20June%202024.-,Trends,their%20lowest%20point%20in%202009."
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    IIHS Pedestrian Fatality Statistics
                  </a>
                </p>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

export default Notebook;
