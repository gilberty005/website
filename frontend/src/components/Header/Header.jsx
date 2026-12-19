import React from 'react';
import './header.css';
import { Link } from 'react-router-dom';
import { Squiggle } from '../doodles/Doodles';
import EasterEgg from '../EasterEgg/EasterEgg';
import gilbert from '../../assets/photo.jpeg';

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
      <div className="nb-hero__actions">
        <Link to="/contact" className="nb-sayhi script">say hi <span aria-hidden="true">→</span></Link>
        <span className="nb-hero__links script">
          <a href="https://www.linkedin.com/in/gilbert-y-b3b901114/" target="_blank" rel="noopener noreferrer">linkedin</a>
          {' · '}
          <a href="https://scholar.google.com/citations?user=Fk_esOAAAAAJ&hl=en" target="_blank" rel="noopener noreferrer">google scholar</a>
          {' · '}
          <a href="/cv.pdf" target="_blank" rel="noopener noreferrer">cv</a>
        </span>
      </div>
    </div>

    <div className="nb-hero__photo">
      <EasterEgg className="nb-hero__frame" message="caught mid-thought. probably line changes.">
        <figure className="nb-polaroid tilt2">
          <img src={gilbert} alt="Gilbert" />
          <figcaption className="script">me, in the middle of the bahamas</figcaption>
        </figure>
      </EasterEgg>
    </div>
  </header>
);

export default Header;
