import React from 'react';
import './header.css';
import { Link } from 'react-router-dom';
import { Squiggle, CheckMark } from '../doodles/Doodles';
import gilbert from '../../assets/photo.jpeg';

const scrollToResearch = () => {
  const el = document.getElementById('research');
  if (el) el.scrollIntoView({ behavior: 'smooth' });
};

const Header = () => (
  <header className="nb-hero">
    <div className="nb-hero__content">
      <span className="nb-hero__eyebrow">field notes · columbia university · est. 2023</span>
      <h1 className="nb-hero__title script">Hi — I'm Gilbert.</h1>
      <Squiggle />
      <p className="nb-hero__bio">
        A junior at Columbia keeping this notebook on <span className="hi">how models learn from experience</span> and{' '}
        <span className="hi">what's happening inside them</span>. CS &amp; Econ-Math by day; benchmarks, sparse
        autoencoders, and the occasional platformer by night.
      </p>
      <div className="nb-hero__todos script">
        <span className="nb-hero__todo">
          <span className="nb-hero__check hand"><CheckMark /></span>
          steer genomic language models — AlQuraishi Lab
        </span>
        <span className="nb-hero__todo">
          <span className="nb-hero__check hand2"><CheckMark /></span>
          benchmark experiential learning — CBS
        </span>
        <span className="nb-hero__todo nb-hero__todo--open">
          <span className="nb-hero__check hand"></span>
          write it all up (soon. promise.)
        </span>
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
      <figure className="nb-polaroid tilt2">
        <img src={gilbert} alt="Gilbert" />
        <figcaption className="script">me, probably thinking about hockey</figcaption>
      </figure>
    </div>
  </header>
);

export default Header;
