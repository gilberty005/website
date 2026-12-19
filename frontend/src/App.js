import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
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
import { Diary, posts, postPath } from './pages/blog/blogs/diary.jsx';
import { Novel } from './pages/novel/novel.jsx';
import Navbar from './components/navbar/Navbar';
import ScatterDoodles from './components/doodles/ScatterDoodles';
import { notes, notePath } from './config/notebook';
import { routes, hideNavbarFooterRoutes } from './config/routes';

/* what each page tells search engines; the homepage's copy also lives
   statically in public/index.html for crawlers that skip javascript */
const SITE_URL = 'https://gilbertworld.com';
const DEFAULT_META = {
  title: 'Gilbert Yang — research notebook',
  desc: "Columbia senior researching whether LLM agents can learn from experience. Papers, benchmarks, travels, and a hand-drawn notebook of side quests.",
};
const PAGE_META = {
  '/': DEFAULT_META,
  '/research': {
    title: 'Research — Gilbert Yang',
    desc: 'How do language models revise answers, learn about returning customers and respond to other players in a fantasy hockey draft?',
  },
  '/portfolio': {
    title: 'Portfolio — Gilbert Yang',
    desc: 'Selected engineering and research work by Gilbert Yang.',
  },
  '/scratchpad': {
    title: 'Scratchpad — Gilbert Yang',
    desc: 'Side quests and loose ink: the research notebook, the diary, a hand-drawn travel map, and a high-school novel being re-edited in public.',
  },
  '/travels': {
    title: 'Travels — Gilbert Yang',
    desc: 'A hand-drawn world map of everywhere the passport has dragged me. Click a pin, get a photo.',
  },
  '/notebook': {
    title: 'The Research Notebook — Gilbert Yang',
    desc: 'Notes on my experiments at Columbia, from locating pedestrians at a crosswalk to studying how language models learn from feedback.',
  },
  ...Object.fromEntries(notes.map(({ slug, title, description }) => [
    notePath(slug), { title: `${title} | Gilbert Yang`, desc: description },
  ])),
  '/diary': {
    title: 'Blog posts — Gilbert Yang',
    desc: 'Personal writing by Gilbert Yang, starting with a decade of collecting Pokémon cards.',
  },
  ...Object.fromEntries(posts.map(({ slug, title, description }) => [
    postPath(slug), { title: `${title} | Gilbert Yang`, desc: description },
  ])),
  '/novel': {
    title: 'Black and White, a novel — Gilbert Yang',
    desc: 'The novel I wrote in high school, typeset into a two-page e-reader and re-edited chapter by chapter.',
  },
  '/contact': {
    title: 'Contact — Gilbert Yang',
    desc: 'Say hi. The form reaches a real inbox.',
  },
};

const setHeadTag = (selector, create, mutate) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  mutate(el);
};

const applyMeta = (pathname) => {
  const meta = PAGE_META[pathname];
  const { title, desc } = meta || { title: 'page not found — Gilbert Yang', desc: DEFAULT_META.desc };
  document.title = title;
  setHeadTag('meta[name="description"]', () => {
    const m = document.createElement('meta');
    m.name = 'description';
    return m;
  }, (m) => { m.content = desc; });
  setHeadTag('link[rel="canonical"]', () => {
    const l = document.createElement('link');
    l.rel = 'canonical';
    return l;
  }, (l) => { l.href = SITE_URL + (meta ? pathname : '/'); });
  setHeadTag('meta[property="og:title"]', () => {
    const m = document.createElement('meta');
    m.setAttribute('property', 'og:title');
    return m;
  }, (m) => { m.content = title; });
  setHeadTag('meta[property="og:url"]', () => {
    const m = document.createElement('meta');
    m.setAttribute('property', 'og:url');
    return m;
  }, (m) => { m.content = SITE_URL + (meta ? pathname : '/'); });
  /* keep 404s (and anything unrecognized) out of the index */
  setHeadTag('meta[name="robots"]', () => {
    const m = document.createElement('meta');
    m.name = 'robots';
    return m;
  }, (m) => { m.content = meta ? 'index,follow' : 'noindex'; });
};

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
    if (location.pathname !== routes.research || !location.hash) window.scrollTo(0, 0);
    applyMeta(location.pathname);
  }, [location.pathname, location.hash]);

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
            {notes.map((note, index) => (
              <Route key={note.slug} path={notePath(note.slug)} element={<Notebook index={index} />} />
            ))}
            <Route path={routes.diary} element={<Diary />} />
            {posts.map((post, index) => (
              <Route key={post.slug} path={postPath(post.slug)} element={<Diary index={index} />} />
            ))}
            <Route path={routes.pedestrian} element={<Navigate to={notePath('crosswalks')} replace />} />
            <Route path={routes.genomics} element={<Navigate to={notePath('genomes')} replace />} />
            <Route path={routes.now} element={<Navigate to={routes.notebook} replace />} />
            <Route path={routes.pokemon} element={<Navigate to={postPath('pokemon')} replace />} />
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
