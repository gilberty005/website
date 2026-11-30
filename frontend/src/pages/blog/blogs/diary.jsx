import React, { useState } from "react";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import { Link } from "react-router-dom";
import pokemon1 from "./../../../assets/pokemon1.png";
import pokemon2 from "./../../../assets/pokemon2.png";
import pokemon3 from "./../../../assets/pokemon3.png";
import pokemon4 from "./../../../assets/pokemon4.png";
import pokemon5 from "./../../../assets/pokemon5.png";
import pokemon6 from "./../../../assets/pokemon6.png";
import "./carousel.css";
import "../../projects/project_details/notebook.css";
import { WetInk } from "../../projects/project_details/notebook.jsx";

const slides = [
  { img: pokemon3, alt: "SSP Craze", caption: "At SSP, Kenna somehow pulled the alt art out of his first ETB, July 2022" },
  { img: pokemon1, alt: "The Post SSP Collection", caption: "The newly furnished collection with the SSP award, July 2022" },
  { img: pokemon4, alt: "High School Movie Night", caption: "Nothing good was pulled... Black Panther 2 was pretty good at least? November 2022" },
  { img: pokemon2, alt: "80 Packs for 18", caption: "80+ packs at my 18th birthday party, May 2023" },
  { img: pokemon6, alt: "Japanese Pokemon Center", caption: "Japan! Snorlax! Everything card related was sold out :(, August 2023" },
  { img: pokemon5, alt: "Poncho Pikachu", caption: "First Collect-a-con, first poncho, craziness occured..., July 2023" },
];

const BOOKMARKS = [
  { id: 'pokemon', label: 'pokémon', color: 'var(--nb-red)' },
  { id: 'next', label: 'entry 2', color: 'var(--nb-muted)', wet: true },
];

export function Diary() {
  const [chapter, setChapter] = useState('pokemon');

  return (
    <main className="nb-article nb-notebook">
      <Link to="/scratchpad" className="nb-article__back">← back to the scratchpad</Link>

      <h1>the diary</h1>
      <span className="nb-article__meta">
        the other notebook · life, hobbies &amp; loose thoughts · more entries as they happen
      </span>

      <p>
        Not everything belongs in the research notebook. This one holds the rest — the hobbies,
        the stories, the things collected along the way. One entry so far; the binding has room
        for plenty more.
      </p>

      <div className="nb-book">
        <div className="nb-book__marks" role="tablist" aria-label="entries">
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
          {chapter === 'next' && <WetInk num="entry two · not yet" />}
          {chapter === 'pokemon' && (
            <section className="nb-chapter">
              <div className="nb-chapter__head">
                <span className="nb-chapter__num">entry one · a decade in the making</span>
                <h2 className="nb-chapter__title">a story told through pokémon</h2>
                <span className="nb-chapter__meta">
                  field journal · a decade of little cardboard rectangles
                </span>
              </div>

              <div className="nb-carousel">
                <Carousel showThumbs={false} autoPlay infiniteLoop showStatus={false}>
                  {slides.map((slide) => (
                    <div key={slide.alt}>
                      <img src={slide.img} alt={slide.alt} />
                      <p className="legend script">{slide.caption}</p>
                    </div>
                  ))}
                </Carousel>
              </div>

              <p>
                170. That was the threshold. Or at least, that was the threshold a decade ago, a
                threshold that knows no decline. Perhaps it's 300 now. It doesn't really matter.
                It's just a marker of the "coolness" of a card. To the elementary kids discreetly
                trading in the shadows of the playground, I would have been considered one of the
                richest people alive. Overflowing with thousands of high hit point cards, my
                drawers now sit forlornly in the corner of my room—drawers that any overly
                enthusiastic kid would have once dreamt of having. But the cards most important
                to me aren't the ones with the highest hit points.
              </p>
              <p>
                I have always been a collector of Pokémon cards. Long after all my peers gave up
                their collections in junior high, I still persist in the endavour. For the
                longest time, I too didn't know why exactly I collected Pokémon cards. What
                purpose could there possibly be in getting overpriced pieces of cardboard? Over
                the years, however, I've come to realize that it isn't about the card itself, but
                rather it's about what it represents. It is a joy to have cards worth hundreds,
                and even thousands of dollars, but they are not the Carbink among the Geodudes.
                Rather, it is some of the most mundane cards that prove to be the most valuable
                to me.
              </p>
              <p>
                The Bidoof Ditto from that chase through the streets of Boulder during the Summer
                Science Program. The Psyduck from my 14th birthday party at the Detective Pikachu
                premiere. The Lunala that marked victory at the 2017 Calgary Table Tennis Team
                Open Competition. A Pokémon card may simply be a drawing of a character with a
                few stats, but it carries far more than that. It's a house of memories—a personal
                museum that bridges the imaginative world of Pokémon with my real-world
                experiences. Where others collect photographs, souvenirs, or stamps, I collect
                little pieces of cardboard.
              </p>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}

export default Diary;
