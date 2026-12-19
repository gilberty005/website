import React from 'react';
import './results.css';

// Web shopping, §5.4. The first slate counts as one turn, a miss as ten.
const turns = [5.22, 5.11, 4.33, 4.00, 3.33];

export function ShoppingTurns() {
  return (
    <div className="result">
      <div className="result__title">Turns to find the target</div>
      <div className="result__columns">
        {turns.map((mean, i) => (
          <div key={i}>
            <strong>{mean.toFixed(2)}</strong>
            <div aria-hidden="true" style={{ height: `${mean * 14}px` }} />
            <span><span className="sr-only">Episode </span>{i + 1}</span>
          </div>
        ))}
      </div>
      <small>Episode · GPT-Astra · 5 shoppers</small>
    </div>
  );
}

// FantasyClash, §5.4. Counts only. The dots do not encode bid order.
export function Bids() {
  return (
    <div className="result">
      <div className="result__title">Bids near the cap</div>
      {[[false, 0, 8], [true, 9, 11]].map(([known, count, total]) => (
        <div className="result__bids" key={total}>
          <span>{known ? 'Rule disclosed' : 'Rule hidden'}</span>
          <strong>{count} of {total}</strong>
          <div aria-hidden="true">
            {Array.from({ length: total }, (_, i) => <i className={i < count ? 'near' : ''} key={i} />)}
          </div>
        </div>
      ))}
      <small>Terra · 1.49 to 1.52 × list price</small>
    </div>
  );
}
