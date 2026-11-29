import React from 'react';
import './header.css';
import { Link } from 'react-router-dom';
import { Squiggle, CheckMark } from '../doodles/Doodles';
import EasterEgg from '../EasterEgg/EasterEgg';
import gilbert from '../../assets/photo.jpeg';

const scrollToResearch = () => {
  const el = document.getElementById('research');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Header = () => (
  <header className="nb-hero">
    <div className="nb-hero__content">
      <h1 className="nb-hero__title script">Hi, I'm Gilbert.</h1>
      <Squiggle />
      <p className="nb-hero__bio">
        A senior at Columbia thinking about how to get LLMs to think better. This notebook collects
        my past thoughts and experiments, things that will probably haunt me in a few years. When
        I'm not thinking, I'm playing table tennis, badminton, or pickleball. Or I'm off journeying
        on the other side of the world. Hard to say.
      </p>
      <div className="nb-hero__todos script">
        <span className="nb-hero__todo">
          <span className="nb-hero__check hand"><CheckMark /></span>
          benchmark experiential learning — BELA
        </span>
        <span className="nb-hero__todo">
          <span className="nb-hero__check hand2"><CheckMark /></span>
          score sequential feedback — Seq@K
        </span>
        <span className="nb-hero__todo">
          <span className="nb-hero__check hand"><CheckMark /></span>
          build the web-based world
        </span>
        <EasterEgg message="still unchecked. the benchmarks were easier.">
          <span className="nb-hero__todo nb-hero__todo--open">
            <span className="nb-hero__check hand2"></span>
            figure out life (ongoing)
          </span>
        </EasterEgg>
      </div>
      <div className="nb-hero__actions">
        <button type="button" className="nb-btn nb-btn--primary hand" onClick={scrollToResearch}>
          read the research ↓
        </button>
        <Link to="/contact" className="nb-btn hand2">say hi →</Link>
        <span className="nb-hero__links script">
          <a href="https://github.com/gilberty005" target="_blank" rel="noopener noreferrer">github</a>
          {' · '}
          <a href="https://www.linkedin.com/in/gilbert-y-b3b901114/" target="_blank" rel="noopener noreferrer">linkedin</a>
        </span>
      </div>
    </div>

    <div className="nb-hero__photo">
      <EasterEgg message="caught mid-thought. probably line changes.">
        <figure className="nb-polaroid tilt2">
          <img src={gilbert} alt="Gilbert" />
          <figcaption className="script">me, probably thinking about hockey</figcaption>
        </figure>
      </EasterEgg>
    </div>
  </header>
);

export default Header;
