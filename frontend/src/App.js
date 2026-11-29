import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Contact } from './pages/contact/contact.jsx';
import { Portfolio } from './pages/portfolio/portfolio.jsx';
import { Scratchpad } from './pages/scratchpad/scratchpad.jsx';
import { Travels } from './pages/travels/travels.jsx';
import { Home } from './pages/home/home.jsx';
import { Research } from './pages/research/research.jsx';
import { Lithum } from './pages/lithum/lithum.jsx';
import { Frosci } from './pages/frosci/frosci.jsx';
import { Notfound } from './pages/notfound/notfound.jsx';
import Footer from './components/Footer/Footer';
import { Pedestrian } from './pages/projects/project_details/pedestrian.jsx';
import { Pokemon } from './pages/blog/blogs/pokemon.jsx';
import Navbar from './components/navbar/Navbar';
import ScatterDoodles from './components/doodles/ScatterDoodles';
import { routes, hideNavbarFooterRoutes } from './config/routes';

const RouteWrapper = () => {
  const location = useLocation();
  const showHeaderFooter = !hideNavbarFooterRoutes.includes(location.pathname);

  return (
    <>
      {showHeaderFooter && <ScatterDoodles />}
      {showHeaderFooter && <Navbar />}
      <Routes>
        <Route path={routes.home} element={<Home />} />
        <Route path={routes.research} element={<Research />} />
        <Route path={routes.portfolio} element={<Portfolio />} />
        <Route path={routes.scratchpad} element={<Scratchpad />} />
        <Route path={routes.travels} element={<Travels />} />
        <Route path={routes.projects} element={<Navigate to={routes.scratchpad} replace />} />
        <Route path={routes.blog} element={<Navigate to={routes.scratchpad} replace />} />
        <Route path={routes.contact} element={<Contact />} />
        <Route path={routes.lithum} element={<Lithum />} />
        <Route path={routes.frosci} element={<Frosci />} />
        <Route path={routes.pedestrian} element={<Pedestrian />} />
        <Route path={routes.pokemon} element={<Pokemon />} />
        <Route path={routes.notFound} element={<Notfound />} />
      </Routes>
      {showHeaderFooter && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <Router>
      <RouteWrapper />
    </Router>
  );
};

export default App;
