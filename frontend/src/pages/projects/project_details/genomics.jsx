import React from "react";
import { Link } from "react-router-dom";
import "./project.css";
import "./genomics.css";

const INK = 'var(--nb-ink)';
const RED = 'var(--nb-red)';
const BLUE = 'var(--nb-blue)';
const MUTED = 'var(--nb-muted)';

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

export function Genomics() {
  return (
    <main className="nb-article">
      <Link to="/scratchpad" className="nb-article__back">← back to the scratchpad</Link>

      <h1>teaching a genome model to explain itself</h1>
      <span className="nb-article__meta">
        AlQuraishi Lab @ Columbia · one of my first research chapters · sparse autoencoders, pytorch
      </span>

      <SaeFigure />

      <h2>how I got here</h2>
      <p>
        This was one of my first real research experiences — the kind where you show up to the
        first meeting, nod a lot, and then go home and look up half the words. I joined the{' '}
        <a href="https://www.aqlab.io/" target="_blank" rel="noopener noreferrer">AlQuraishi Lab</a>,
        which builds machine learning for biology, knowing the machine-learning half of that
        sentence far better than the biology half. One of my first to-dos, verbatim from my notes:
        &ldquo;review what splicing is.&rdquo; I did. It's a well-characterized function in
        eukaryotes and still not completely understood — which, I'd learn, describes most of
        biology.
      </p>

      <h2>the problem we were chasing</h2>
      <p>
        Genomic language models are trained to predict a nucleotide from its surrounding sequence
        context, and along the way they implicitly pick up the genome's functional elements. That
        makes them good at useful things — predicting an allele's fitness, generating novel viable
        sequences, transfer learning to new tasks. But like their text-trained cousins, they're
        black boxes: the knowledge is in there, and nobody can point at it.
      </p>
      <p>
        Our model of interest was Evo, a hybrid architecture — 29 data-controlled convolutional
        layers and just 3 attention layers — trained on prokaryotic genomes. The plan was to crack
        it open with sparse autoencoders: train a wide dictionary (4× the embedding size, then
        push toward 16×) over the model's internal activations, so that each learned direction
        fires rarely and, hopefully, means something a biologist could name. An exon. An intron.
        A splice site.
      </p>

      <h2>what I actually worked on</h2>
      <ul>
        <li>
          Training SAEs on Evo's residual activations at layers 2 and 15 — early and late, to see
          where the biology lives. Start small (one modest FASTA file, one GPU), then scale.
        </li>
        <li>
          Fighting feature collapse: vanilla SAEs kept folding many directions into few. The paper
          plan was to show the failure cleanly, then show Matryoshka-style SAEs easing it.
        </li>
        <li>
          Debugging from first principles. My favorite mystery: the reconstruction loss was already
          suspiciously low at initialization — before any training. We tested two init schemes
          (random linear combinations vs. an SVD basis of the embeddings themselves) and went
          hunting through the data encoding for the real culprit.
        </li>
        <li>
          The downstream dream: once features earn labels, use them to annotate unlabeled
          sequences — and, time permitting, steer along feature directions to generate new ones.
          We never got that far. At the time, we couldn't even cleanly separate introns from exons.
        </li>
      </ul>

      <h2>what it gave me</h2>
      <p>
        No paper came out of this, and that turned out to be the lesson. I watched a clean
        three-section paper plan meet reality, and learned that most of research is the
        unglamorous middle: checking the loss, questioning the data pipeline, writing environment
        files so the cluster run is reproducible. It's also where I got hooked on
        interpretability's central question — what did this model actually learn? — which is more
        or less the question I'm{' '}
        <Link to="/now">still asking</Link>, just about agents now instead of genomes.
      </p>
    </main>
  );
}

export default Genomics;
