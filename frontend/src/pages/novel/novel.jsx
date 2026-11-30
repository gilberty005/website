import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import cover from "../../assets/novel-cover.jpg";
import { chapters } from "./chapters";
import "./novel.css";

const NUM_WORDS = ["", "One", "Two", "Three", "Four", "Five"];

export function Novel() {
  const [current, setCurrent] = useState(0);
  const readerRef = useRef(null);

  const goTo = (idx) => {
    setCurrent(idx);
    if (readerRef.current) {
      const top = readerRef.current.getBoundingClientRect().top + window.scrollY - 24;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const chapter = chapters[current];

  return (
    <main className="nb-article nb-novel">
      <Link to="/scratchpad" className="nb-article__back">← back to the scratchpad</Link>

      <h1>black and white</h1>
      <span className="nb-article__meta">
        a novel · written in high school · the first three chapters, as they were
      </span>

      <div className="nb-novel__intro">
        <figure className="nb-novel__cover tilt1">
          <span className="nb-tape nb-tape--left" aria-hidden="true"></span>
          <span className="nb-tape nb-tape--right" aria-hidden="true"></span>
          <img src={cover} alt="Black and White — cover art: a rowboat on dark water under a hanging lantern" />
          <figcaption>the cover, from its brief kindle era</figcaption>
        </figure>

        <div className="nb-scrapnote nb-novel__note script">
          <p>
            This is something I did in high school, and it never reached a state I was
            truly happy with. I'll be editing it and adding it to this website as time
            goes on — a passion project to do my younger self happy.
          </p>
          <p>
            In the meantime, here are three of the original chapters, exactly as
            teenage me left them. Typos, runaway metaphors and all.
          </p>
        </div>
      </div>

      <div className="nb-novel__reader" ref={readerRef}>
        <nav className="nb-novel__tabs script" aria-label="chapters">
          {chapters.map((ch, i) => (
            <button
              key={ch.num}
              type="button"
              className={`nb-novel__tab${i === current ? " nb-novel__tab--on" : ""}`}
              onClick={() => goTo(i)}
            >
              ch. {NUM_WORDS[ch.num].toLowerCase()}
            </button>
          ))}
        </nav>

        <article className="nb-novel__pagebody" key={chapter.num}>
          <h2 className="nb-novel__chnum">Chapter {NUM_WORDS[chapter.num]}</h2>
          <div className="nb-novel__rule" aria-hidden="true">— ✦ —</div>

          {chapter.paragraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "nb-novel__para nb-novel__para--lead" : "nb-novel__para"}>
              {p}
            </p>
          ))}

          <div className="nb-novel__chend" aria-hidden="true">✦ ✦ ✦</div>

          <div className="nb-novel__pagenav script">
            {current > 0 ? (
              <button type="button" onClick={() => goTo(current - 1)}>
                ← chapter {NUM_WORDS[chapters[current - 1].num].toLowerCase()}
              </button>
            ) : (
              <span />
            )}
            {current < chapters.length - 1 ? (
              <button type="button" onClick={() => goTo(current + 1)}>
                chapter {NUM_WORDS[chapters[current + 1].num].toLowerCase()} →
              </button>
            ) : (
              <span className="nb-novel__tobecontinued">to be re-written…</span>
            )}
          </div>
        </article>
      </div>

      <p className="nb-novel__footnote script">
        that's everything the original draft is willing to show for now. the rest
        arrives as the editing does.
      </p>
    </main>
  );
}

export default Novel;
