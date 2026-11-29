import React, { useState } from 'react';
import { RiMenu3Line, RiCloseLine } from 'react-icons/ri';
import { NavLink } from 'react-router-dom';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './navbar.css';

const links = [
  { to: '/', label: 'home', end: true },
  { to: '/research', label: 'research' },
  { to: '/portfolio', label: 'portfolio' },
  { to: '/projects', label: 'projects' },
  { to: '/blog', label: 'blog' },
  { to: '/contact', label: 'contact' },
];

const Menu = ({ onNavigate }) => (
  <>
    {links.map((link) => (
      <NavLink
        key={link.to}
        to={link.to}
        end={link.end}
        onClick={onNavigate}
        className={({ isActive }) => (isActive ? 'nav-link nav-link--active' : 'nav-link')}
      >
        {link.label}
      </NavLink>
    ))}
  </>
);

const Navbar = () => {
  const [toggleMenu, setToggleMenu] = useState(false);

  return (
    <nav className="nb-navbar">
      <NavLink to="/" className="nb-navbar__brand script">gilbert yang</NavLink>

      <div className="nb-navbar__links script">
        <Menu />
        <ThemeToggle />
      </div>

      <div className="nb-navbar__mobile">
        {toggleMenu
          ? <RiCloseLine className="nb-navbar__burger" size={27} onClick={() => setToggleMenu(false)} />
          : <RiMenu3Line className="nb-navbar__burger" size={27} onClick={() => setToggleMenu(true)} />}
        {toggleMenu && (
          <div className="nb-navbar__menu hand script">
            <Menu onNavigate={() => setToggleMenu(false)} />
            <ThemeToggle />
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
