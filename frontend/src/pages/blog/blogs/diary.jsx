import React from "react";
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
import { NotebookIndex, NotebookEntry } from "../../../components/Notebook/Notebook";

const slides = [
  { img: pokemon3, alt: "SSP Craze", caption: "At SSP, Kenna somehow pulled the alt art out of his first ETB, July 2022" },
  { img: pokemon1, alt: "The Post SSP Collection", caption: "The newly furnished collection with the SSP award, July 2022" },
  { img: pokemon4, alt: "High School Movie Night", caption: "Nothing good was pulled... Black Panther 2 was pretty good at least? November 2022" },
  { img: pokemon2, alt: "80 Packs for 18", caption: "80+ packs at my 18th birthday party, May 2023" },
  { img: pokemon6, alt: "Japanese Pokemon Center", caption: "Japan! Snorlax! Everything card related was sold out :(, August 2023" },
  { img: pokemon5, alt: "Poncho Pikachu", caption: "First Collect-a-con, first poncho, craziness occured..., July 2023" },
];

// Add new entries at the top.
export const posts = [
  {
    slug: 'pokemon',
    topic: 'a decade in the making',
    title: 'a story told through pokémon',
    description: 'A few Pokémon cards I kept and the people and places I remember when I look at them.',
    Article: Pokemon,
  },
];

export const postPath = slug => `/diary/${slug}`;

export function Diary({ index }) {
  const entry = posts[index];
  if (!entry) {
    return (
      <NotebookIndex title="blog posts" order="Entries are listed from newest to oldest."
        entries={posts} entryPath={postPath} />
    );
  }

  const Article = entry.Article;
  return (
    <NotebookEntry entry={entry} next={posts[index + 1]} entryPath={postPath}
      backTo="/diary" backLabel="all blog posts" footer={<Link to="/diary">all blog posts</Link>}>
      <Article />
    </NotebookEntry>
  );
}

function Pokemon() {
  return (
    <>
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
    </>
  );
}

export default Diary;
