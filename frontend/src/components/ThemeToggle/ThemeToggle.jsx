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

  const toggle = (e) => {
    const next = theme === 'night' ? 'day' : 'night';
    setTheme(next);

    // Pop the note right where the click happened. Keyboard activation
    // reports (0,0), so fall back to just under the button itself.
    let x = e.clientX;
    let y = e.clientY;
    if (!x && !y) {
      const rect = e.currentTarget.getBoundingClientRect();
      x = rect.left + rect.width / 2;
      y = rect.bottom;
    }
    x = Math.min(Math.max(x, 150), window.innerWidth - 150);
    y = Math.min(Math.max(y + 16, 16), window.innerHeight - 100);

    setToast({ mode: next, x, y });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 3400);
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
        <div
          className="nb-toast nb-scrapnote script"
          role="status"
          style={{ left: toast.x, top: toast.y }}
        >
          <OwlDoodle />
          <span>{toast.mode === 'night' ? 'night owl? me too.' : 'ah, daylight. hello again.'}</span>
        </div>
      )}
    </>
  );
};

export default ThemeToggle;
