import React, { useEffect, useRef, useState } from 'react';
import { MoonIcon, SunIcon, OwlDoodle } from '../doodles/Doodles';
import './themetoggle.css';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem('theme');
    if (saved === 'night' || saved === 'day') return saved;
  } catch (e) {
    // localStorage unavailable (private mode etc.) — fall through
  }
  if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'night';
  }
  return 'day';
};

const ThemeToggle = () => {
  const [theme, setTheme] = useState(getInitialTheme);
  const [toast, setToast] = useState(null);
  const timer = useRef(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {
      // non-fatal
    }
  }, [theme]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const toggle = () => {
    const next = theme === 'night' ? 'day' : 'night';
    setTheme(next);
    setToast(next);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2800);
  };

  return (
    <>
      <button
        type="button"
        className="theme-toggle script hand2"
        onClick={toggle}
        aria-label={theme === 'night' ? 'Switch to day mode' : 'Switch to night mode'}
      >
        {theme === 'night' ? <SunIcon /> : <MoonIcon />}
        <span>{theme === 'night' ? 'lights on' : 'lights off'}</span>
      </button>
      {toast && (
        <div className="nb-toast hand2 script" role="status">
          <OwlDoodle />
          <span>{toast === 'night' ? 'night owl? me too.' : 'ah, daylight. hello again.'}</span>
        </div>
      )}
    </>
  );
};

export default ThemeToggle;
