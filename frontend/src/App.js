import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Contact } from './pages/contact/contact.jsx';
import { Portfolio } from './pages/portfolio/portfolio.jsx';
import { Scratchpad } from './pages/scratchpad/scratchpad.jsx';
import { Travels } from './pages/travels/travels.jsx';
import { Home } from './pages/home/home.jsx';
import { Research } from './pages/research/research.jsx';
import { Notfound } from './pages/notfound/notfound.jsx';
import Footer from './components/Footer/Footer';
import { Notebook } from './pages/projects/project_details/notebook.jsx';
import { Diary } from './pages/blog/blogs/diary.jsx';
import { Novel } from './pages/novel/novel.jsx';
import Navbar from './components/navbar/Navbar';
import ScatterDoodles from './components/doodles/ScatterDoodles';
import { routes, hideNavbarFooterRoutes } from './config/routes';

/* each route is a sheet: the old one rips up and off the pad,
   the new one lays down in its place */
const pageFlip = {
  initial: { opacity: 0, y: 16, rotate: 0.4 },
  animate: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0.22, ease: 'easeOut' } },
  exit: { opacity: 0, y: -70, x: 24, rotate: -2.5, transition: { duration: 0.18, ease: 'easeIn' } },
};

const RouteWrapper = () => {
  const location = useLocation();
  const showHeaderFooter = !hideNavbarFooterRoutes.includes(location.pathname);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      {showHeaderFooter && <ScatterDoodles />}
      {showHeaderFooter && <Navbar />}
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={location.pathname}
          variants={pageFlip}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ transformOrigin: 'top left' }}
        >
          <Routes location={location}>
            <Route path={routes.home} element={<Home />} />
            <Route path={routes.research} element={<Research />} />
            <Route path={routes.portfolio} element={<Portfolio />} />
            <Route path={routes.scratchpad} element={<Scratchpad />} />
            <Route path={routes.travels} element={<Travels />} />
            <Route path={routes.projects} element={<Navigate to={routes.scratchpad} replace />} />
            <Route path={routes.blog} element={<Navigate to={routes.scratchpad} replace />} />
            <Route path={routes.contact} element={<Contact />} />
            <Route path={routes.notebook} element={<Notebook />} />
            <Route path={routes.diary} element={<Diary />} />
            <Route path={routes.pedestrian} element={<Navigate to={routes.notebook} replace />} />
            <Route path={routes.genomics} element={<Navigate to={routes.notebook} replace />} />
            <Route path={routes.now} element={<Navigate to={routes.notebook} replace />} />
            <Route path={routes.pokemon} element={<Navigate to={routes.diary} replace />} />
            <Route path={routes.novel} element={<Novel />} />
            <Route path={routes.notFound} element={<Notfound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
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
