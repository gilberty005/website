import React from 'react';
import ReactDOM from 'react-dom/client';

import './index.css';
import App from './App';

/* the site used hash routing for years — land old /#/path links on the
   real path so nothing shared before the switch goes stale */
if (window.location.hash.startsWith('#/')) {
  window.history.replaceState(null, '', window.location.hash.slice(1));
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


