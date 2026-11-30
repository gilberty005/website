import React from 'react';
import './footer.css';
import EasterEgg from '../EasterEgg/EasterEgg';
import { InstaDoodle, GithubDoodle, LinkedinDoodle, ScholarDoodle, SpotifyDoodle } from '../doodles/Doodles';

const socialLinks = [
  { id: 1, label: 'Instagram', icon: <InstaDoodle />, url: 'https://www.instagram.com/gilberty005/' },
  { id: 2, label: 'GitHub', icon: <GithubDoodle />, url: 'https://github.com/gilberty005' },
  { id: 3, label: 'LinkedIn', icon: <LinkedinDoodle />, url: 'https://www.linkedin.com/in/gilbert-y-b3b901114/' },
  { id: 4, label: 'Google Scholar', icon: <ScholarDoodle />, url: 'https://scholar.google.com/citations?user=Fk_esOAAAAAJ&hl=en' },
  { id: 5, label: 'Spotify', icon: <SpotifyDoodle />, url: 'https://open.spotify.com/user/rssy28luca89a00yw0jqxsynu' },
];

const Footer = () => (
  <footer className="nb-footer">
    <div className="nb-footer__social">
      {socialLinks.map((link) => (
        <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" aria-label={link.label}>
          {link.icon}
        </a>
      ))}
    </div>
    <EasterEgg message="yes, I sign everything like this.">
      <span className="nb-footer__sig script">— scribbled by gilbert, 2026</span>
    </EasterEgg>
  </footer>
);

export default Footer;
