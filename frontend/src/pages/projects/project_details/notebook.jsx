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

    </svg>
    <figcaption>
      two agents on the same repeated task. the one on the left makes its mistake every lap;
      the one on the right writes the lesson down after lap one and stops making it.
    </figcaption>
  </figure>
);

/* what hundreds of revision traces actually look like: requirement whack-a-mole */
const REQS = ['parses', 'edge cases', 'fast'];
const ATTEMPTS = [
  { x: 10, marks: ['y', 'n', 'y'], cls: 'nb-reg__a1' },
  { x: 192, marks: ['y', 'y', 'n'], broke: 2, ecls: 'nb-reg__e2', cls: 'nb-reg__a2' },
  { x: 374, marks: ['n', 'y', 'y'], broke: 0, ecls: 'nb-reg__e3', cls: 'nb-reg__a3' },
];
const ROW_Y = [58, 86, 114];

const SeqFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt1">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 224"
      role="img"
      aria-label="Three sequential attempts at a task: each attempt fixes the requirement the feedback flagged, while a requirement that already passed quietly breaks"
    >
      {ATTEMPTS.map((a, ai) => (
        <g key={ai} className={a.cls}>
          <text x={a.x + 68} y="24" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>
            attempt {ai + 1}
          </text>
          <rect x={a.x} y="34" width="136" height="112" rx="8" style={{ stroke: INK }} strokeWidth="2" fill="none" />
          {REQS.map((r, ri) => {
            const y = ROW_Y[ri];
            const mx = a.x + 114;
            return (
              <g key={r}>
                <text x={a.x + 12} y={y} fontFamily="Caveat, cursive" fontSize="16" style={{ fill: MUTED }}>
                  {r}
                </text>
                {a.marks[ri] === 'y' ? (
                  <path d={`M${mx - 8} ${y - 6} L${mx - 2} ${y} L${mx + 10} ${y - 14}`} style={{ stroke: GREEN }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
                ) : (
                  <path d={`M${mx - 7} ${y - 12} L${mx + 7} ${y} M${mx + 7} ${y - 12} L${mx - 7} ${y}`} style={{ stroke: RED }} strokeWidth="2.2" strokeLinecap="round" />
                )}
              </g>
            );
          })}
        </g>
      ))}
      {/* the regressions, circled in alarm */}
      <ellipse className="nb-reg__e2" cx="306" cy="108" rx="18" ry="13" style={{ stroke: RED }} strokeWidth="2" fill="none" transform="rotate(-6 306 108)" />
      <ellipse className="nb-reg__e3" cx="488" cy="52" rx="18" ry="13" style={{ stroke: RED }} strokeWidth="2" fill="none" transform="rotate(5 488 52)" />
      {/* the feedback, duly obeyed */}
      <g className="nb-reg__f1">
        <path d="M152 88 C 162 78, 176 78, 186 88" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M181 82 L187 88 L180 91" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="169" y="168" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: BLUE }}>
          &ldquo;fix the edges&rdquo;
        </text>
      </g>
      <g className="nb-reg__f2">
        <path d="M334 88 C 344 78, 358 78, 368 88" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M363 82 L369 88 L362 91" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="351" y="168" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: BLUE }}>
          &ldquo;too slow now&rdquo;
        </text>
      </g>
    </svg>
    <figcaption>
      three attempts from a typical revision trajectory. the feedback is followed each time,
      and each fix breaks a requirement that was already passing.
    </figcaption>
  </figure>
);

/* the memory harness itself: beliefs pinned to evidence, gaps turned into questions */
const CurveFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt2">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 174"
      role="img"
      aria-label="The agent's preference ledger filling over episodes: each belief carries its evidence, and the unresolved row becomes the question the agent asks next"
    >
      <text x="16" y="24" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>
        the agent's ledger
      </text>
      <rect x="14" y="36" width="350" height="124" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
      {/* row one: a belief with a receipt */}
      <g className="nb-led__r1">
        <text x="26" y="63" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>hates wool</text>
        <text x="150" y="63" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>said so — ep 1</text>
        <path d="M332 57 L338 63 L350 47" style={{ stroke: GREEN }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
      <path d="M20 76 H358" style={{ stroke: MUTED }} strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
      {/* row two: inferred from behavior, not words */}
      <g className="nb-led__r2">
        <text x="26" y="96" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>likes navy</text>
        <text x="150" y="96" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: MUTED }}>browsing — ep 2</text>
        <path d="M332 90 L338 96 L350 80" style={{ stroke: GREEN }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
      <path d="M20 109 H358" style={{ stroke: MUTED }} strokeWidth="1" strokeDasharray="3 5" opacity="0.5" />
      {/* row three: a hole in the ledger */}
      <g className="nb-led__r3">
        <text x="26" y="129" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>budget</text>
        <text className="nb-led__q" x="336" y="132" fontFamily="Caveat, cursive" fontSize="22" style={{ fill: RED }}>?</text>
      </g>
      {/* the gap becomes the next question */}
      <g className="nb-led__ask">
        <path d="M352 118 C 362 112, 368 108, 376 100" style={{ stroke: RED }} strokeWidth="1.8" fill="none" strokeLinecap="round" strokeDasharray="4 4" />
        <path d="M369 100 L377 99 L373 107" style={{ stroke: RED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <rect x="382" y="48" width="126" height="54" rx="10" style={{ stroke: BLUE }} strokeWidth="2" fill="none" />
        <path d="M398 102 C 392 110, 388 114, 380 118" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
        <text x="445" y="71" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: BLUE }}>&ldquo;what's your</text>
        <text x="445" y="91" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: BLUE }}>budget?&rdquo;</text>
      </g>
      {/* and the answer gets filed, with its receipt */}
      <g className="nb-led__res">
        <text x="150" y="129" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: GREEN }}>&ldquo;under $120&rdquo; — ep 3</text>
        <path d="M332 143 L338 149 L350 133" style={{ stroke: GREEN }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
      </g>
    </svg>
    <figcaption>
      the memory harness. each belief is stored with the evidence that produced it, and the
      unresolved rows decide what the agent asks about next episode.
    </figcaption>
  </figure>
);

/* the isolating experiment: hand over the playbook vs. make them read the game tape */
const CycleFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt1">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 200"
      role="img"
      aria-label="Two conditions against the same rival: told the rival's strategy, the agent counters it and its win rate climbs; shown only the rival's moves, it fails to infer the strategy and the win rate stays flat"
    >
      <path d="M258 22 C 262 86, 258 140, 262 196" style={{ stroke: MUTED }} strokeWidth="1.4" fill="none" strokeDasharray="3 6" opacity="0.6" />

      {/* ——— condition one: the playbook is handed over ——— */}
      <g className="nb-rvi__setup">
        <text x="130" y="28" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>
          told the rival's plan
        </text>
        <rect x="40" y="44" width="180" height="40" rx="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
        <path d="M206 44 L220 58 L206 58 Z" style={{ stroke: INK, fill: 'var(--nb-scrap)' }} strokeWidth="1.6" strokeLinejoin="round" />
        <text x="130" y="70" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: INK }}>&ldquo;hoard cash, snipe late&rdquo;</text>
      </g>
      <text className="nb-rvi__planL" x="130" y="112" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: BLUE }}>
        &ldquo;then I'll bid early&rdquo;
      </text>
      <text x="30" y="136" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>win rate</text>
      <rect x="30" y="142" width="200" height="16" rx="3" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
      <rect className="nb-rvi__barL" x="32" y="144" width="158" height="12" rx="2" style={{ fill: GREEN }} opacity="0.75" />
      <text className="nb-rvi__vL" x="130" y="186" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: GREEN }}>
        beats it
      </text>

      {/* ——— condition two: only the game tape ——— */}
      <g className="nb-rvi__setup">
        <text x="390" y="28" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="18" style={{ fill: INK }}>
          shown only its moves
        </text>
        <text x="390" y="68" textAnchor="middle" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="14" style={{ fill: INK }}>
          pass · pass · $3 · $61
        </text>
      </g>
      <text className="nb-rvi__planR" x="390" y="112" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="16" style={{ fill: BLUE }}>
        &ldquo;&hellip;random?&rdquo;
      </text>
      <rect x="310" y="142" width="200" height="16" rx="3" style={{ stroke: INK }} strokeWidth="1.8" fill="none" />
      <rect className="nb-rvi__barR" x="312" y="144" width="46" height="12" rx="2" style={{ fill: RED }} opacity="0.75" />
      <text className="nb-rvi__vR" x="390" y="186" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: RED }}>
        can't use it
      </text>
    </svg>
    <figcaption>
      the same rival under two conditions. told the rival's strategy, the agent counters it and
      wins; shown only the rival's moves, it fails to infer the strategy and loses.
    </figcaption>
  </figure>
);

/* the fidelity cliff: round-trips survive at statement length and die at program length */
const LcmFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt2">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 30 520 210"
      role="img"
      aria-label="Three pieces of code of increasing length are encoded into one vector each and decoded back: the short one survives, the medium one loses its colon, the long one comes back with multiple errors"
    >
      {/* row one: a statement survives */}
      <text x="16" y="62" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="14" style={{ fill: INK }}>x += 1</text>
      <path d="M160 58 H 182" style={{ stroke: MUTED }} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="204" cy="58" r="15" style={{ stroke: RED }} strokeWidth="2" fill="none" />
      <text x="204" y="63" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: RED }}>vec</text>
      <path d="M222 58 H 248 M242 52 L249 58 L242 64" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <g className="nb-lcm2__r1">
        <text x="260" y="62" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="14" style={{ fill: INK }}>x += 1</text>
        <path d="M424 56 L430 62 L442 46" style={{ stroke: GREEN }} strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <text x="450" y="62" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: GREEN }}>runs</text>
      </g>

      {/* row two: a sentence loses its colon */}
      <text x="16" y="112" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="14" style={{ fill: INK }}>for i in range(n):</text>
      <path d="M160 108 H 182" style={{ stroke: MUTED }} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="204" cy="108" r="15" style={{ stroke: RED }} strokeWidth="2" fill="none" />
      <text x="204" y="113" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: RED }}>vec</text>
      <path d="M222 108 H 248 M242 102 L249 108 L242 114" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <g className="nb-lcm2__r2">
        <text x="260" y="112" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="14" style={{ fill: INK }}>for i in range(n)</text>
        <path d="M424 102 L438 116 M438 102 L424 116" style={{ stroke: RED }} strokeWidth="2.2" strokeLinecap="round" />
        <text x="450" y="112" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: RED }}>breaks</text>
      </g>
      <g className="nb-lcm2__m2">
        <text x="396" y="130" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: RED }}>^ colon gone</text>
        <text x="260" y="148" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: GREEN }}>decoder fine-tune fixes this</text>
      </g>

      {/* row three: a program comes back wrong twice over */}
      <text x="16" y="192" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="12" style={{ fill: INK }}>def f(xs):</text>
      <text x="16" y="208" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="12" style={{ fill: INK }}>&nbsp;&nbsp;return sum(xs)</text>
      <path d="M160 198 H 182" style={{ stroke: MUTED }} strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="204" cy="198" r="15" style={{ stroke: RED }} strokeWidth="2" fill="none" />
      <text x="204" y="203" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: RED }}>vec</text>
      <path d="M222 198 H 248 M242 192 L249 198 L242 204" style={{ stroke: MUTED }} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <g className="nb-lcm2__r3">
        <text x="260" y="192" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="12" style={{ fill: INK }}>def f(xs)</text>
        <text x="260" y="208" fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="12" style={{ fill: INK }}>&nbsp;&nbsp;return sum(x)</text>
        <path d="M424 192 L438 206 M438 192 L424 206" style={{ stroke: RED }} strokeWidth="2.2" strokeLinecap="round" />
        <text x="450" y="196" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: RED }}>still</text>
        <text x="450" y="212" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: RED }}>breaks</text>
      </g>
      <g className="nb-lcm2__m3">
        <text x="260" y="228" fontFamily="Caveat, cursive" fontSize="15" style={{ fill: RED }}>colon gone · xs &rarr; x</text>
      </g>
    </svg>
    <figcaption>
      the same encoder and decoder at three lengths. a statement survives the round trip; a
      program comes back with errors that keep it from running.
    </figcaption>
  </figure>
);

/* ————————————————— chapter two's sketch ————————————————— */

const SEQUENCE = 'ATGCGATTACGCATGA'.split('');
/* which features carry meaning, which are just echoes */
const DICT = [
  {}, {}, { cls: 'nb-sae__fx', label: 'exon!' }, { cls: 'nb-sae__twin' }, { cls: 'nb-sae__twin' },
  {}, { cls: 'nb-sae__fi', label: 'intron!' }, {}, {}, { cls: 'nb-sae__fs', label: 'splice!' }, {}, {},
];

/* the dream and the fight, on one napkin: features that mean biology — and the twins that don't */
const SaeFigure = () => (
  <figure className="nb-article__figure nb-saefig tilt1">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-sae"
      viewBox="0 0 440 198"
      role="img"
      aria-label="A window scans a DNA sequence annotated with exon and intron segments; dictionary features named exon, intron and splice fire as the window crosses each region, while two collapsed features fire identically"
    >
      <text x="12" y="16" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: MUTED }}>
        the feature dictionary
      </text>
      {DICT.map((f, i) => {
        const x = 30 + i * 32;
        return (
          <g key={i}>
            <circle
              cx={x} cy="44" r="7"
              style={{ stroke: f.cls ? RED : MUTED }}
              strokeWidth="1.8" fill="none" opacity={f.cls ? 1 : 0.4}
            />
            {f.cls && <circle className={f.cls} cx={x} cy="44" r="5.2" style={{ fill: RED }} />}
            {f.label && (
              <text className={f.cls} x={x} y="26" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: RED }}>
                {f.label}
              </text>
            )}
          </g>
        );
      })}
      {/* the collapse: two features that learned the same thing */}
      <ellipse cx="142" cy="44" rx="42" ry="15" style={{ stroke: RED }} strokeWidth="1.6" fill="none" strokeDasharray="4 4" opacity="0.8" />
      <text x="142" y="74" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: RED }}>
        twins — collapsed
      </text>
      {/* the genome, with its anatomy pencilled underneath */}
      {SEQUENCE.map((base, i) => (
        <text
          key={i} x={22 + i * 26} y="140" textAnchor="middle"
          fontFamily="ui-monospace, 'SF Mono', Menlo, monospace" fontSize="17"
          style={{ fill: INK }} opacity="0.8"
        >
          {base}
        </text>
      ))}
      <path d="M16 156 C 60 154, 110 154, 154 156" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M168 156 C 206 154, 248 154, 288 156" style={{ stroke: MUTED }} strokeWidth="2" fill="none" strokeLinecap="round" strokeDasharray="5 4" />
      <path d="M300 156 C 340 154, 380 154, 420 156" style={{ stroke: BLUE }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <text x="85" y="174" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: BLUE }}>exon</text>
      <text x="228" y="174" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: MUTED }}>intron</text>
      <text x="360" y="174" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: BLUE }}>exon</text>
      {/* the model's reading window, sliding along */}
      <rect
        className="nb-sae__win"
        x="8" y="120" width="78" height="28" rx="6"
        style={{ stroke: BLUE, fill: BLUE }}
        strokeWidth="1.8" fillOpacity="0.08" strokeDasharray="6 4"
      />
      <text x="12" y="192" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>
        the model, reading
      </text>
    </svg>
    <figcaption>
      the idea: as the model reads across exon, splice site, and intron, a different nameable
      feature should fire. the circled pair is feature collapse — two dictionary entries that
      learned the same thing.
    </figcaption>
  </figure>
);

/* ————————————————— chapter one's sketch ————————————————— */

/* why UWB: GPS can't tell curb from crosswalk; four anchors and least-squares can */
const UwbFigure = () => (
  <figure className="nb-article__figure nb-anifig tilt2">
    <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
    <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
    <svg
      className="nb-ani"
      viewBox="0 0 520 224"
      role="img"
      aria-label="GPS places a pedestrian inside a five-meter blob that covers both sidewalk and road; UWB arcs from four anchors intersect at the pedestrian's exact position"
    >
      <defs>
        <clipPath id="uwbclip">
          <rect x="268" y="32" width="248" height="166" />
        </clipPath>
      </defs>
      <path d="M258 24 C 262 94, 258 160, 262 208" style={{ stroke: MUTED }} strokeWidth="1.4" fill="none" strokeDasharray="3 6" opacity="0.6" />

      {/* ——— gps: a shrug the size of a lane ——— */}
      <text x="130" y="26" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>
        gps: &plusmn;5 meters
      </text>
      <path d="M20 170 H126 M126 170 V176 M126 176 H240" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <text x="70" y="192" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>sidewalk</text>
      <text x="185" y="196" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>road</text>
      <circle cx="118" cy="128" r="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
      <path d="M118 134 V156 M118 156 L112 170 M118 156 L124 170 M118 140 L110 148 M118 140 L126 148" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse className="nb-uwb__blob" cx="130" cy="136" rx="88" ry="46" style={{ stroke: RED }} strokeWidth="2" fill="none" strokeDasharray="7 6" />
      <text x="130" y="56" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: RED }}>
        &ldquo;somewhere in here&rdquo;
      </text>

      {/* ——— uwb: four anchors, one answer ——— */}
      <text x="390" y="26" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="17" style={{ fill: INK }}>
        uwb: &plusmn;10 centimeters
      </text>
      <path d="M280 170 H396 M396 170 V176 M396 176 H500" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      <text x="340" y="192" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>sidewalk</text>
      <text x="455" y="196" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="13" style={{ fill: MUTED }}>road</text>
      <circle cx="388" cy="128" r="6" style={{ stroke: INK }} strokeWidth="2" fill="none" />
      <path d="M388 134 V156 M388 156 L382 170 M388 156 L394 170 M388 140 L380 148 M388 140 L396 148" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" />
      {[[297, 67], [483, 67], [297, 155], [483, 155]].map(([ax, ay], i) => (
        <rect key={i} x={ax - 5} y={ay - 5} width="10" height="10" style={{ stroke: BLUE }} strokeWidth="1.8" fill="none" transform={`rotate(${i % 2 ? -6 : 7} ${ax} ${ay})`} />
      ))}
      <g clipPath="url(#uwbclip)">
        {[[297, 67, 110], [483, 67, 113], [297, 155, 95], [483, 155, 99]].map(([ax, ay, r], i) => (
          <circle
            key={i} className={`nb-uwb__arc nb-uwb__arc--${i + 1}`}
            cx={ax} cy={ay} r={r}
            style={{ stroke: BLUE }} strokeWidth="1.6" fill="none" strokeDasharray="5 6"
          />
        ))}
      </g>
      <circle className="nb-uwb__dot" cx="388" cy="128" r="4" style={{ fill: RED }} />
      <circle className="nb-uwb__ping" cx="388" cy="128" r="7" style={{ stroke: RED }} strokeWidth="1.8" fill="none" />
      <text className="nb-uwb__say" x="388" y="48" textAnchor="middle" fontFamily="Caveat, cursive" fontSize="14" style={{ fill: BLUE }}>
        &ldquo;right there.&rdquo;
      </text>

    </svg>
    <figcaption>
      GPS places a pedestrian within about five meters, a range that spans the sidewalk and the
      road. four UWB anchors and least squares place them within about ten centimeters.
    </figcaption>
  </figure>
);

/* ————————————————— the page that isn't ready ————————————————— */

export const WetInk = ({ num }) => (
  <section className="nb-chapter nb-wet">
    <div className="nb-chapter__head">
      <span className="nb-chapter__num">{num}</span>
      <h2 className="nb-chapter__title">careful — this page is still wet</h2>
    </div>
    <svg className="nb-wet__art" viewBox="0 0 520 200" aria-hidden="true">
      <defs>
        <filter id="wetblur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.6" />
        </filter>
      </defs>
      {/* puddles of ink that never set */}
      <path
        className="nb-wet__blob"
        d="M62 78 C 88 44, 152 48, 174 78 C 196 108, 164 136, 120 134 C 78 132, 40 108, 62 78 Z"
        style={{ fill: INK }} opacity="0.75"
      />
      <ellipse className="nb-wet__sheen" cx="104" cy="82" rx="26" ry="10" style={{ fill: 'var(--nb-paper)' }} opacity="0.25" transform="rotate(-14 104 82)" />
      <path
        className="nb-wet__blob nb-wet__blob--2"
        d="M330 110 C 346 86, 386 88, 398 110 C 410 132, 382 148, 354 142 C 330 137, 318 126, 330 110 Z"
        style={{ fill: INK }} opacity="0.6"
      />
      <path className="nb-wet__blob nb-wet__blob--3" d="M438 64 C 448 52, 468 54, 472 66 C 476 78, 462 86, 450 82 C 438 78, 432 72, 438 64 Z" style={{ fill: INK }} opacity="0.5" />
      {/* what was going to be written here, already smudging */}
      <text x="258" y="66" fontFamily="Caveat, cursive" fontSize="26" style={{ fill: INK }} opacity="0.55" filter="url(#wetblur)" transform="rotate(-2 258 66)">
        it was going to say&hellip;
      </text>
      {/* drips */}
      <path d="M150 134 C 152 150, 150 162, 152 172" style={{ stroke: INK }} strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.6" />
      <circle className="nb-wet__drip" cx="152" cy="178" r="4" style={{ fill: INK }} opacity="0.6" />
      <path d="M382 146 C 383 158, 382 164, 383 170" style={{ stroke: INK }} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
      <circle className="nb-wet__drip nb-wet__drip--2" cx="383" cy="176" r="3.2" style={{ fill: INK }} opacity="0.5" />
    </svg>
    <p className="nb-wet__msg script">
      the ink hasn't dried yet. touch it now and it'll smudge — come back later!
    </p>
  </section>
);

/* ————————————————— the notebook itself ————————————————— */

/* chronological, left to right — but the book falls open to the newest */
const BOOKMARKS = [
  { id: 'crosswalks', label: 'crosswalks', color: 'var(--nb-green)' },
  { id: 'genomes', label: 'genomes', color: 'var(--nb-blue)' },
  { id: 'agents', label: 'agents', color: 'var(--nb-red)' },
  { id: 'next', label: 'ch. 4', color: 'var(--nb-muted)', wet: true },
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
        Every research project I've worked on, bound together. The ribbons are bookmarks; the
        book opens to the current chapter, and the earlier chapters are how I got here.
      </p>

      <div className="nb-book">
        <div className="nb-book__marks" role="tablist" aria-label="chapters">
          {BOOKMARKS.map((b) => (
            <button
              key={b.id}
              type="button"
              role="tab"
              aria-selected={chapter === b.id}
              className={`nb-bmk${chapter === b.id ? ' nb-bmk--on' : ''}${b.wet ? ' nb-bmk--wet' : ''}`}
              style={{ '--bmk': b.color }}
              onClick={() => setChapter(b.id)}
            >
              {b.label}
            </button>
          ))}
        </div>

        <div className="nb-book__page" key={chapter}>
          {chapter === 'next' && <WetInk num="chapter four · not yet" />}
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
                An agent with a million tokens of context will still retry a tool call that
                failed a minute ago, reintroduce a bug it fixed that morning, and ask a question
                it already got answered. The history is all there in the context window. What's
                missing is whatever turns history into a lesson. My current research is about
                that gap: how agents extract knowledge from experience, how they should store
                it, and how it should change the next decision.
              </p>

              <LoopFigure />

              <p>
                Over the past two years this has become three projects: learning from feedback,
                learning from experience, and learning from rivals.
              </p>

              <h3>thread one · learning from feedback</h3>
              <p>
                Pass@K measures success across K independent samples: generate K attempts, count
                the problem solved if any of them works. The model never sees its own failures.
                Seq@K, which we built as the complement, scores success within K{' '}
                <em>sequential</em> attempts, with feedback after each failure. It isolates the
                ability Pass@K averages away: refinement.
              </p>
              <p>
                To run it I built evaluation infrastructure on AWS, designed 12 feedback modes
                ranging from a bare verdict to a detailed critique, and evaluated 18 models on 9
                benchmarks. The rankings come out differently than Pass@K's, and the revision
                trajectories say why. I read several hundred of them, and two failures repeat:
                the model ignores the correction, or it fixes the flagged problem and breaks a
                requirement it had already satisfied. Improving on feedback requires holding
                your earlier progress at the same time, and models are bad at the second half.
              </p>

              <SeqFigure />

              <h3>thread two · learning from experience</h3>
              <p>
                A professional's tenth client benefits from the first nine. Most agent
                benchmarks can't measure anything like that, because they grade each task
                independently, so I built BELA to measure it directly. It generates interactive
                shopping environments — two billion possible configurations from 71K products
                and a million simulated customers — where the recommendation task changes every
                episode but the customer and their preferences persist. An agent that learns
                should recommend better in episode ten than in episode one.
              </p>
              <p>
                Frontier models mostly don't. Their performance across episodes came out flat,
                which made me question whether the benchmark was even solvable, so I built
                positive controls: an agent that asks deliberate, information-seeking questions
                reaches near-optimal recommendations. The problem is in the learning. Breaking
                it into evidence synthesis, belief updating, and action selection showed
                failures at each stage, and that analysis became a memory harness that records
                each inferred preference with the evidence behind it and directs questions at
                the preferences still unresolved. With the harness, performance improves across
                episodes. The follow-up with Capital One Research moves the same setup onto a
                full web store, where the agent browses and clicks instead of reading text; for
                that one I also ran blinded human comparisons to check that our simulated
                customers behave enough like real ones.
              </p>

              <CurveFigure />

              <h3>thread three · learning from rivals</h3>
              <p>
                Benchmarks for strategic reasoning mostly use small stylized games. Fantasy
                sports have the properties those games leave out — partial observability, noisy
                outcomes, budgets — and I had an economics background looking for a use, so I
                proposed FantasyClash: LLM agents compete in fantasy hockey through player
                auctions, lineup decisions, and parimutuel betting, with payoffs computed from
                16 anonymized NHL seasons of real performances.
              </p>
              <p>
                I wrote seven interpretable strategies and played them against each other. The
                win rates are non-transitive: A beats B, B beats C, C beats A. There is no best
                strategy, only best responses, so reading your opponent is the whole game. The
                experiment that mattered was separating two abilities. Given a rival's strategy
                in writing, agents adapt and win. Asked to infer the same strategy from the
                rival's observed moves, they can't. The limit is not in exploiting information
                about an opponent. It is in extracting that information from experience.
              </p>

              <CycleFigure />

              <h3>on the bench right now</h3>
              <p>
                All three projects point at the same bottleneck: compressing what happened into
                something reusable. Lately I've been training Large Concept Models, which
                predict sentence-level embeddings autoregressively instead of tokens, to see
                whether bigger units are the right size for storing lessons. The cost shows up
                first in code. Decoding a sentence embedding back to text loses details that
                barely matter semantically and matter completely at runtime — a colon, a
                variable name. Fine-tuning the decoder recovers short Python statements but not
                longer programs, so I'm now fine-tuning the encoder and decoder together.
              </p>

              <LcmFigure />

              <h3>where this is pointed</h3>
              <p>
                The open question is what an agent's memory should be. Text it rereads, latent
                vectors it conditions on, and weights it updates all remember differently, and
                the trade-offs between them aren't well understood. The hard part is that a
                lesson learned now may only matter five tasks later, so an agent has to decide
                what to keep before it knows what it's worth. That is what I want to spend a
                PhD on. The papers so far are on <Link to="/research">the research page</Link>.
              </p>

              <p className="nb-now__closer script">
                today's agents remember the past and repeat it. I want to build the ones that
                learn from it.
              </p>
            </section>
          )}

          {chapter === 'genomes' && (
            <section className="nb-chapter">
              <div className="nb-chapter__head">
                <span className="nb-chapter__num">chapter two · first lab</span>
                <h2 className="nb-chapter__title">teaching a genome model to explain itself</h2>
                <span className="nb-chapter__meta">
                  AlQuraishi Lab @ Columbia · one of my first research experiences · sparse autoencoders
                </span>
              </div>

              <SaeFigure />

              <h3>how I got here</h3>
              <p>
                This was one of my first research experiences. I joined the{' '}
                <a href="https://www.aqlab.io/" target="_blank" rel="noopener noreferrer">AlQuraishi Lab</a>,
                which builds machine learning for biology, and I knew the machine learning half
                of that sentence much better than the biology half. One of the first items in my
                meeting notes is &ldquo;review what splicing is.&rdquo; I did. Splicing is well
                characterized in eukaryotes and still not completely understood, which I came to
                learn describes a lot of biology.
              </p>

              <h3>the problem we were chasing</h3>
              <p>
                Genomic language models are trained to predict a nucleotide from its
                surrounding sequence, and to do that well they have to absorb the genome's
                functional structure. That makes them useful for predicting the fitness of
                alleles, generating novel viable sequences, and transfer learning. It also
                makes them hard to inspect: the knowledge is in the weights, and nobody can
                point to it.
              </p>
              <p>
                We worked with Evo, a hybrid architecture with 29 data-controlled convolutional
                layers and 3 attention layers, trained on prokaryotic genomes. The plan was
                sparse autoencoders: train a wide dictionary over the model's activations, 4×
                the embedding size at first and 16× later, so that each learned direction fires
                rarely and, ideally, corresponds to something a biologist could name — an exon,
                an intron, a splice site.
              </p>

              <h3>what I actually worked on</h3>
              <ul>
                <li>
                  Training SAEs on Evo's activations at layers 2 and 15, early and late in the
                  network, to see where the biology lives. The runs started small: one FASTA
                  file, one GPU.
                </li>
                <li>
                  Feature collapse. Vanilla SAEs kept folding many directions into a few, and
                  the paper plan was to document the failure and test whether Matryoshka-style
                  SAEs reduce it.
                </li>
                <li>
                  Debugging. The reconstruction loss was low at initialization, before any
                  training, which usually means the problem is upstream. We tried two
                  initializations — random linear combinations, and an SVD basis of the
                  embeddings — and went looking in the data encoding.
                </li>
                <li>
                  The goal we never reached: label the features, use them to annotate unlabeled
                  sequences, and eventually steer generation along feature directions. At the
                  time we could not reliably separate introns from exons.
                </li>
              </ul>

              <h3>what it gave me</h3>
              <p>
                No paper came out of it. I did get to watch a clean three-section paper plan
                meet reality, and I learned that most of research is checking the loss,
                questioning the data pipeline, and writing environment files so the run is
                reproducible. It is also where I started caring about the question
                interpretability keeps asking — what did this model actually learn? — which is
                the question{' '}
                <button type="button" className="nb-notebook__jump" onClick={() => setChapter('agents')}>
                  chapter three
                </button>{' '}
                is still asking about agents.
              </p>
            </section>
          )}

          {chapter === 'crosswalks' && (
            <section className="nb-chapter">
              <div className="nb-chapter__head">
                <span className="nb-chapter__num">chapter one · where it started</span>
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

              <UwbFigure />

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
