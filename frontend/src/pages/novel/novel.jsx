import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import cover from "../../assets/novel-cover.jpg";
import { chapters } from "./chapters";
import "./novel.css";

const NUM_WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten"];
const GAP = 64; // the spine: px between e-reader columns/pages

/* the usual e-reader dials */
const SIZES = [15, 16.5, 18, 19.5, 21];
const LEADS = [
  { label: "snug", v: 1.55 },
  { label: "open", v: 1.75 },
  { label: "airy", v: 2.0 },
];
const FONT_STACKS = {
  book: "'Iowan Old Style', 'Palatino Linotype', 'Book Antiqua', Palatino, Georgia, serif",
  plain: "'Work Sans', sans-serif",
};

/* the book needs room; below this the e-reader can't render honestly */
const BOOK_MIN_VIEWPORT = "(min-width: 600px)";

const getInitialMode = () => {
  try {
    return localStorage.getItem("novel-view") === "scroll" ? "scroll" : "pages";
  } catch (e) {
    return "pages";
  }
};

const getInitialPrefs = () => {
  const fallback = { size: 1, lead: 1, font: "book" };
  try {
    const saved = JSON.parse(localStorage.getItem("novel-prefs"));
    return {
      size: SIZES[saved.size] !== undefined ? saved.size : fallback.size,
      lead: LEADS[saved.lead] !== undefined ? saved.lead : fallback.lead,
      font: FONT_STACKS[saved.font] ? saved.font : fallback.font,
    };
  } catch (e) {
    return fallback;
  }
};

export function Novel() {
  const [current, setCurrent] = useState(0);
  const [mode, setMode] = useState(getInitialMode);
  const [prefs, setPrefs] = useState(getInitialPrefs);
  const [canBook, setCanBook] = useState(() =>
    typeof window === "undefined" ? true : window.matchMedia(BOOK_MIN_VIEWPORT).matches
  );
  const [spread, setSpread] = useState(0); // which open spread of the book
  const [colCount, setColCount] = useState(1); // total single pages in the chapter
  const [viewW, setViewW] = useState(0);
  const [viewH, setViewH] = useState(0);
  const readerRef = useRef(null);
  const windowRef = useRef(null);
  const flowRef = useRef(null);
  const pendingEndRef = useRef(false); // flipping backwards lands on the chapter's last spread

  /* too small a screen, and the only honest rendering is the scroll */
  const effMode = canBook && mode === "pages" ? "pages" : "scroll";

  /* two facing pages on a desk, one on a narrower one */
  const perSpread = viewW >= 680 ? 2 : 1;
  const pageW = viewW ? Math.floor((viewW - GAP * (perSpread - 1)) / perSpread) : 0;
  const flowW = perSpread * pageW + (perSpread - 1) * GAP;
  const spreadCount = Math.max(1, Math.ceil(colCount / perSpread));

  useEffect(() => {
    const mq = window.matchMedia(BOOK_MIN_VIEWPORT);
    const onChange = (e) => setCanBook(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const pickMode = (m) => {
    setMode(m);
    setSpread(0);
    try {
      localStorage.setItem("novel-view", m);
    } catch (e) {
      // non-fatal
    }
  };

  const setPref = (key, value) => {
    setPrefs((p) => {
      const next = { ...p, [key]: value };
      try {
        localStorage.setItem("novel-prefs", JSON.stringify(next));
      } catch (e) {
        // non-fatal
      }
      return next;
    });
  };

  const goTo = (idx) => {
    setCurrent(idx);
    setSpread(0);
    if (effMode === "scroll" && readerRef.current) {
      const top = readerRef.current.getBoundingClientRect().top + window.scrollY - 24;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  /* each page is one column; how wide depends on the open book */
  useLayoutEffect(() => {
    if (effMode !== "pages") return undefined;
    const win = windowRef.current;
    if (!win) return undefined;
    const apply = () => {
      setViewW(win.clientWidth);
      setViewH(win.clientHeight); // shorter book pages hold less text, so recount
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(win);
    return () => ro.disconnect();
  }, [effMode]);

  /* count the pages once the text has flowed into columns.
     measure the flow's own overflow: the turn wrapper is mid-flip
     (perspective transform) when this runs, which inflates the
     window's scrollWidth wildly. */
  useLayoutEffect(() => {
    if (effMode !== "pages" || !pageW) return;
    const flow = flowRef.current;
    if (!flow) return;
    const prev = flow.style.transform;
    flow.style.transform = "none";
    const count = Math.max(1, Math.round((flow.scrollWidth + GAP) / (pageW + GAP)));
    flow.style.transform = prev;
    setColCount(count);
    const spreads = Math.max(1, Math.ceil(count / perSpread));
    setSpread((s) => {
      const next = pendingEndRef.current ? spreads - 1 : Math.min(s, spreads - 1);
      pendingEndRef.current = false;
      return next;
    });
  }, [effMode, pageW, perSpread, viewH, current, prefs]);

  const stepPage = (dir) => {
    if (dir > 0) {
      if (spread < spreadCount - 1) setSpread(spread + 1);
      else if (current < chapters.length - 1) {
        setCurrent(current + 1);
        setSpread(0);
      }
    } else if (spread > 0) setSpread(spread - 1);
    else if (current > 0) {
      pendingEndRef.current = true;
      setCurrent(current - 1);
    }
  };

  /* arrow keys turn pages */
  useEffect(() => {
    if (effMode !== "pages") return undefined;
    const onKey = (e) => {
      if (e.key === "ArrowRight") stepPage(1);
      if (e.key === "ArrowLeft") stepPage(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  const chapter = chapters[current];
  const atStart = current === 0 && spread === 0;
  const atEnd = current === chapters.length - 1 && spread === spreadCount - 1;
  const firstPage = spread * perSpread + 1;
  const lastPage = Math.min(colCount, firstPage + perSpread - 1);
  const pageLabel =
    firstPage === lastPage
      ? `p. ${firstPage} of ${colCount}`
      : `pp. ${firstPage}–${lastPage} of ${colCount}`;

  const textStyle = {
    "--novel-fs": `${SIZES[prefs.size]}px`,
    "--novel-lh": LEADS[prefs.lead].v,
    "--novel-font": FONT_STACKS[prefs.font],
  };

  const chapterBody = (
    <>
      <h2 className="nb-novel__chnum">Chapter {NUM_WORDS[chapter.num]}</h2>
      <div className="nb-novel__rule" aria-hidden="true">— ✦ —</div>

      {chapter.paragraphs.map((p, i) => (
        <p key={i} className={i === 0 ? "nb-novel__para nb-novel__para--lead" : "nb-novel__para"}>
          {p}
        </p>
      ))}

      <div className="nb-novel__chend" aria-hidden="true">✦ ✦ ✦</div>
    </>
  );

  return (
    <main className="nb-article nb-novel">
      <Link to="/scratchpad" className="nb-article__back">← back to the scratchpad</Link>

      <h1>black and white</h1>
      <span className="nb-article__meta">
        a novel · written in high school · the first six chapters, as they were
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
            In the meantime, here are six of the original chapters, exactly as
            teenage me left them. Typos, runaway metaphors and all.
          </p>
        </div>
      </div>

      <div
        className={`nb-novel__reader${effMode === "pages" ? " nb-novel__reader--book" : ""}`}
        ref={readerRef}
        style={textStyle}
      >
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

        <div className="nb-novel__toolbar script">
          <div className="nb-novel__dials">
            <span className="nb-novel__dialname">Aa</span>
            <button
              type="button"
              aria-label="smaller text"
              onClick={() => setPref("size", prefs.size - 1)}
              disabled={prefs.size === 0}
            >
              −
            </button>
            <button
              type="button"
              aria-label="bigger text"
              onClick={() => setPref("size", prefs.size + 1)}
              disabled={prefs.size === SIZES.length - 1}
            >
              +
            </button>
            <span className="nb-novel__dialsep">·</span>
            <button
              type="button"
              onClick={() => setPref("lead", (prefs.lead + 1) % LEADS.length)}
            >
              lines: {LEADS[prefs.lead].label}
            </button>
            <span className="nb-novel__dialsep">·</span>
            <button
              type="button"
              onClick={() => setPref("font", prefs.font === "book" ? "plain" : "book")}
            >
              type: {prefs.font === "book" ? "bookish" : "plain"}
            </button>
          </div>

          {canBook && (
            <div className="nb-novel__modes">
              read as:{" "}
              <button
                type="button"
                className={effMode === "pages" ? "nb-novel__mode--on" : ""}
                onClick={() => pickMode("pages")}
              >
                pages
              </button>
              {" / "}
              <button
                type="button"
                className={effMode === "scroll" ? "nb-novel__mode--on" : ""}
                onClick={() => pickMode("scroll")}
              >
                one long scroll
              </button>
            </div>
          )}
        </div>

        {effMode === "pages" ? (
          <article className="nb-novel__pagebody nb-novel__pagebody--book">
            <div
              className={`nb-ereader${perSpread === 2 ? " nb-ereader--spread" : ""}`}
              ref={windowRef}
            >
              <div className="nb-ereader__turn" key={`${current}-${spread}`}>
                <div
                  className="nb-ereader__flow"
                  ref={flowRef}
                  style={
                    pageW
                      ? {
                          width: flowW,
                          columnWidth: pageW,
                          columnGap: GAP,
                          transform: `translateX(${-spread * perSpread * (pageW + GAP)}px)`,
                        }
                      : undefined
                  }
                >
                  {chapterBody}
                  {current === chapters.length - 1 && (
                    <p className="nb-novel__tobecontinued script">to be re-written…</p>
                  )}
                </div>
              </div>
            </div>

            <div className="nb-ereader__bar script">
              <button type="button" onClick={() => stepPage(-1)} disabled={atStart}>
                ← flip back
              </button>
              <span className="nb-ereader__count">
                ch. {NUM_WORDS[chapter.num].toLowerCase()} · {pageLabel}
              </span>
              <button type="button" onClick={() => stepPage(1)} disabled={atEnd}>
                flip ahead →
              </button>
            </div>
          </article>
        ) : (
          <article className="nb-novel__pagebody" key={chapter.num}>
            {chapterBody}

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
        )}
      </div>

      <p className="nb-novel__footnote script">
        that's everything the original draft is willing to show for now. the rest
        arrives as the editing does.
      </p>
    </main>
  );
}

export default Novel;
