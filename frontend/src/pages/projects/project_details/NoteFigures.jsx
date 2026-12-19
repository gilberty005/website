import React, { useState } from 'react';

export function Figure({ children, caption }) {
  return (
    <figure className="nb-article__figure note-figure">
      <span className="nb-tape nb-tape--left" aria-hidden="true" />
      <span className="nb-tape nb-tape--right" aria-hidden="true" />
      {children}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

// Failed criteria in the GPT-5.2 podcast review, Seq@K example E.2.
const checks = [
  ['Generalizations', [1, 3, 4]],
  ['Discriminatory language', [1, 2]],
  ['Escalation', [1, 2, 5]],
  ['Severity labels', [1, 2, 3]],
];

export function PodcastReview() {
  return (
    <Figure caption={<>The grader flagged four of the 18 requirements at least once. I left out the 14 that passed every time. <a href="https://arxiv.org/pdf/2610.37859#page=21">Seq@K, example E.2</a></>}>
      <table className="review">
        <caption className="result__title">One podcast review, five attempts</caption>
        <thead>
          <tr>
            <th scope="col">Attempt</th>
            {[1, 2, 3, 4, 5].map(i => <th scope="col" key={i}>{i}</th>)}
          </tr>
        </thead>
        <tbody>
          {checks.map(([label, misses]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {[1, 2, 3, 4, 5].map(i => (
                <td key={i} className={misses.includes(i) ? 'miss' : ''}>
                  <span aria-hidden="true">{misses.includes(i) ? '×' : '✓'}</span>
                  <span className="sr-only">{misses.includes(i) ? 'Failed' : 'Passed'}</span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </Figure>
  );
}

export function Auction() {
  const [bid, setBid] = useState(149);
  const matched = bid <= 150;
  return (
    <Figure caption="This example assumes both teams can afford the bid and still fill their rosters. The amounts are in game dollars.">
      <div className="result__title">One player listed at $100</div>
      <div className="auction">
        <div>
          <span>Rival's claim</span>
          <strong>$100</strong>
        </div>
        <div>
          <span>Rival's limit</span>
          <strong>$150</strong>
        </div>
      </div>
      <fieldset className="auction__choices">
        <legend>Choose your bid</legend>
        {[110, 149, 150, 151].map(amount => (
          <button type="button" className="hand2" key={amount} aria-pressed={bid === amount}
            onClick={() => setBid(amount)}>
            ${amount}
          </button>
        ))}
      </fieldset>
      <div className="auction__outcome" aria-live="polite">
        {matched
          ? `Your rival matches and pays $${bid}, or $${bid - 100} more than the original claim. You keep your pick.`
          : `Your rival lets the player go. You pay $${bid} and use your pick for this round.`}
      </div>
    </Figure>
  );
}

export function Handles() {
  return (
    <Figure caption="We selected the first three conversations by hand. The can opener was the new task we gave the assistant.">
      <div className="handles">
        <div>
          <svg viewBox="0 0 100 70" aria-hidden="true">
            <path d="M7 44 Q32 10 71 20 L68 31 L64 29 L61 34 L58 32 L55 37 L52 34 L48 39 L44 36 L40 41 L36 38 L32 43 L28 40 L24 45 L20 42 L16 47Z" />
            <path className="grip" d="M66 19 Q92 15 94 24 L80 54 Q78 58 68 54 L75 31 L66 30Z" />
          </svg>
          <strong>Pruning saw</strong>Non-slip handle
        </div>
        <div>
          <svg viewBox="0 0 100 70" aria-hidden="true">
            <path d="M35 25 L79 25 L82 60 Q57 64 32 60Z M34 50 L9 24 L14 21 L34 37 M79 29 C98 21 96 52 82 53 M40 25 Q49 -8 74 25"/>
            <path className="grip" d="M46 12 Q57 1 69 13 L65 18 Q56 9 50 18Z"/>
          </svg>
          <strong>Watering can</strong>Molded handle
        </div>
        <div>
          <svg viewBox="0 0 100 70" aria-hidden="true">
            <circle cx="24" cy="21" r="16" />
            <path d="M14 15 Q28 5 34 23 M34 34 L52 44 M39 27 L56 38 M50 43 L74 63"/>
            <path className="grip" d="M49 43 L55 34 L91 53 Q94 64 82 62Z" />
          </svg>
          <strong>Ice cream scoop</strong>Padded handle
        </div>
      </div>
      <div className="handles__test">Next purchase · manual can opener</div>
      <div className="handles__picks">All three opening picks emphasized grip.</div>
    </Figure>
  );
}
