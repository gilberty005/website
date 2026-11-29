import React, { useEffect, useRef, useState } from 'react';

/**
 * Wraps anything; clicking it pops a ripped-notepad scrap with a message
 * right at the cursor. Deliberately no cursor change — they're secrets.
 */
const EasterEgg = ({ message, children, className = '' }) => {
  const [pop, setPop] = useState(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onClick = (e) => {
    let x = e.clientX;
    let y = e.clientY;
    if (!x && !y) {
      const rect = e.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.bottom;
    }
    x = Math.min(Math.max(x, 150), window.innerWidth - 150);
    y = Math.min(Math.max(y + 14, 14), window.innerHeight - 110);
    setPop({ x, y });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPop(null), 2600);
  };

  return (
    <>
      <span className={className} onClick={onClick}>{children}</span>
      {pop && (
        <div className="nb-toast nb-scrapnote script" style={{ left: pop.x, top: pop.y }} role="status">
          {message}
        </div>
      )}
    </>
  );
};

export default EasterEgg;
