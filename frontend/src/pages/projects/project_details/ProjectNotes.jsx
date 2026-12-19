import React from 'react';
import { Link } from 'react-router-dom';
import { notePath } from '../../../config/notebook';
import { Figure } from './NoteFigures';
import uwb from '../../../assets/uwb.png';

export function Code() {
  return (
    <>
      <p>
        Lately I've been thinking about how much of a conversation I'd want
        an agent to keep. In <Link to={notePath('bela')}>BELA</Link>, a
        shopper might spend a whole visit picking out lights. By the time
        they come back for shoes, I might be able to save the useful part
        of that conversation in a sentence.
      </p>
      <p>
        If I write down "cares about the environment," I've lost the part
        where the shopper said they'd go over budget for a sustainable
        product. I don't know yet whether I'll need that detail.
        I'm interested in whether a model can learn what to keep, and what
        happens if I give it more than a word or two to work with at a time.
      </p>
      <p>
        That's how I got interested in large concept models. An encoder
        represents a sentence as a vector of numbers. The model predicts
        the vector for the next sentence, and a decoder turns it back into
        words. I wanted to know what details would survive that last step.
      </p>

      <h2>Why start with Python?</h2>
      <p>
        I'd have trouble grading two versions of that sentence about the
        shopper. In Python I can often tell exactly what a small change
        costs me. So I took the prediction problem out of the experiment.
        I gave SONAR's decoder the vector for the original Python statement
        and asked it to recover the statement.
      </p>
      <Figure caption="Three examples from my first run with SONAR. The changes are highlighted.">
        <div className="diff">
          <div>
            <span>Syntax error</span>
            <code>except ImportError:</code>
            <code>except <ins>for </ins>ImportError:</code>
          </div>
          <div>
            <span>Spacing</span>
            <code>textsURL = []</code>
            <code>textsURL = [<ins> </ins>]</code>
          </div>
          <div>
            <span>New name</span>
            <code>if strip<del>e</del> % 2:</code>
            <code>if strip % 2:</code>
          </div>
        </div>
      </Figure>
      <p>
        Python catches the extra "for" immediately. It doesn't care about
        the space. The missing letter in <code>stripe</code> is the one I
        keep thinking about. If there's a variable called <code>strip</code>
        in scope, I could run the code, get a perfectly plausible answer
        and never know it was wrong.
      </p>
      <p>
        None of the 24 files I tried passed a syntax check after I put
        the decoded statements back together. I could put all of them
        back together from the original statements, so I knew where to
        start looking.
      </p>
      <p>
        I'm trying to work out how much the encoder threw away and how
        much is still there if I teach the decoder to read it. Training
        just the decoder helped with short statements. Longer pieces of
        code are harder, and I'm now training the two together.
      </p>
      <p>
        What I like about code is that I can write a test today for a
        detail the model will need much later
        in the file. I'd like to be able to do the same for an agent
        that works with me over the course of a few months.
      </p>
    </>
  );
}

export function Genomes() {
  return (
    <>
      <p>
        One of the first things I wrote down after joining the
        {' '}<a href="https://www.aqlab.io/">AlQuraishi Lab</a> at Columbia
        was "review what splicing is." I came in a lot more comfortable with
        the machine learning than with the biology.
      </p>
      <p>
        My task was to understand what Evo, a language model trained
        on genomic sequences, had learned. I liked the idea that I might
        learn something about biology by studying the patterns Evo picked
        up. How would I recognize a useful explanation if I saw one?
      </p>
      <p>
        Say I found a pattern inside the model that showed up in the
        same places as a feature a biologist had already identified.
        That would give us a way to check my interpretation. What
        interested me more was the possibility of finding a pattern in
        places nobody had labeled yet. I'd want a good reason to trust
        the first result before I went looking for the second.
      </p>

      <h2>What the training loss could tell me</h2>
      <p>
        We used a sparse autoencoder to try to explain Evo's internal
        activity with a small set of recurring patterns. We called each
        pattern a feature. I could measure how accurately I could
        reconstruct the original activity from those features. But I
        kept finding features that did almost exactly the same thing.
      </p>
      <Figure caption="A simplified example. Two identical features can share the work of one without changing the reconstruction.">
        <div className="result__title">Two ways to reconstruct the same value</div>
        <div className="feature-sum">
          <span>One feature</span>
          <div><b style={{width: '100%'}}>6</b></div>
          <span>Two copies</span>
          <div><b style={{width: '50%'}}>3</b><b style={{width: '50%'}}>3</b></div>
        </div>
      </Figure>
      <p>
        In one run we had a low reconstruction error before we even
        started training. We tried different ways of initializing the
        model and went back through the way we had prepared the data.
        I still think about how pleased I would've been with that low
        error if I'd only checked it at the end.
      </p>
      <p>
        We never got to the point where I could reliably distinguish an
        intron from an exon using those features. There was no paper.
        What I did take with me was a habit of asking what else could
        give me the result I'm hoping for. Later, when a
        {' '}<Link to={notePath('seqk')}>language model fixed a mistake</Link>,
        I wanted to know how often it would've gotten the answer right
        just by trying again.
      </p>
    </>
  );
}

function CrosswalkPlan() {
  const anchors = [[39, 34], [361, 34], [39, 178], [361, 178]];
  const x = 115;
  const y = 99;
  return (
    <Figure caption="A sketch of the geometry. Each blue square is a fixed radio. The dashed lines are the four distances to the tag.">
      <svg className="crosswalk" viewBox="0 0 400 210" role="img"
        aria-label="A tag just inside the curb, with distances to four radios at known positions on opposite sidewalks.">
        <path d="M125 0 V210 H275 V0Z" fill="var(--nb-grid)" />
        <path d="M125 0 V210 M275 0 V210" stroke="var(--nb-ink)" strokeWidth="2" />
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} x={134 + 19 * i} y="59" width="13" height="92" fill="var(--nb-ring)" />
        ))}
        {anchors.map(([ax, ay]) => (
          <g key={ax + '-' + ay}>
            <line x1={ax} y1={ay} x2={x} y2={y} stroke="var(--nb-blue)" strokeWidth="1.8" strokeDasharray="5 4" />
            <rect x={ax - 6} y={ay - 6} width="12" height="12" rx="2" fill="var(--nb-blue)" />
          </g>
        ))}
        <circle cx={x} cy={y} r="7" fill="var(--nb-red)" stroke="var(--nb-pframe)" strokeWidth="2" />
        <text x="96" y="106" textAnchor="end" fill="var(--nb-red)">tag</text>
        <text x="200" y="184" textAnchor="middle" fill="var(--nb-ink)">crosswalk</text>
      </svg>
    </Figure>
  );
}

export function Crosswalks() {
  return (
    <>
      <p>
        Imagine getting a warning on your phone every time a car drives
        past while you're waiting on the sidewalk. How long before you
        turn the notifications off?
      </p>
      <p>
        This was one of my first research projects at Columbia. I worked
        with Professor Sharon Di and Yongjie Fu at the DiTech Lab on a
        warning system for pedestrians at 120th Street and Amsterdam
        Avenue. A camera overlooked the intersection. The team used the
        footage to estimate where each car might go next. I wrote the
        iPhone app that would warn someone in its path.
      </p>
      <p>
        When I think about that project now, the part that interests me
        most is deciding when to leave someone alone. It's easy to imagine
        how bad it would be to miss a warning. I was also worried about
        the person who'd gotten so many unnecessary ones that they'd
        stopped paying attention.
      </p>
      <CrosswalkPlan />
      <p>
        Take the person at the red dot. An error of a few feet would
        barely register if I were using my phone to find the intersection.
        Here it could put me on the wrong side of the curb. That's why I
        used four ultra-wideband radios to locate a tag the pedestrian
        carried. Each radio gave me a distance to the tag. I looked for
        the position that best agreed with all four distances.
      </p>
      <Figure caption="The Qorvo DWM3001CDK board I used for the project.">
        <img src={uwb} alt="Qorvo ultra-wideband development board" loading="lazy" />
      </Figure>
      <p>
        When I first wrote about the project I quoted an accuracy of
        about 10 cm. I'd be more careful with that number now. It described
        the distance measurement between two radios. The error in my
        position estimate also depended on where I put them.
      </p>
      <p>
        And suppose I got the position exactly right. By the time the
        phone buzzed, I might already have stepped into the street.
        We built a prototype, and the test I'd most like to run would
        follow a person through the whole crossing. At what point did
        the warning arrive? Did they still have time to act on it?
        Would they have wanted it at all?
      </p>
    </>
  );
}
