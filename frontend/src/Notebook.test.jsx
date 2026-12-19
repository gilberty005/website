import React from 'react';
import '@testing-library/jest-dom';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from './App';
import { notes, notePath } from './config/notebook';

function openPage(path) {
  window.history.replaceState(null, '', path);
  window.scrollTo = jest.fn();
  render(<App />);
}

test('the home page leads to the papers and the four corresponding posts', async () => {
  openPage('/');
  fireEvent.click(screen.getByRole('link', { name: 'research' }));
  await screen.findByRole('heading', { name: 'research' });
  const links = screen.getAllByRole('link', { name: /read my notes/i });
  expect(links.map(a => a.pathname)).toEqual(['seqk', 'shopping', 'fantasyclash', 'bela'].map(notePath));
  fireEvent.click(links[0]);
  await screen.findByRole('heading', { name: notes.find(note => note.slug === 'seqk').title });
  expect(screen.getByRole('table')).toHaveAccessibleName('One podcast review, five attempts');
});

test('the contents page lists the newest work first, starting with the LCM experiment', () => {
  openPage('/notebook');
  expect(screen.getByText(/newest to oldest/)).toBeVisible();
  const links = within(screen.getByRole('main')).getAllByRole('listitem');
  expect(links.map(li => within(li).getByRole('link').pathname)).toEqual(
    ['code', 'seqk', 'fantasyclash', 'shopping', 'bela', 'genomes', 'crosswalks'].map(notePath)
  );
  expect(links[0]).toHaveTextContent('Large concept models');
  for (const note of notes) {
    expect(screen.getByText(note.title).closest('a')).toHaveAttribute('href', notePath(note.slug));
  }
});

test('the diary card opens blog posts and the original essay with its photos', async () => {
  openPage('/scratchpad');
  fireEvent.click(screen.getByRole('link', { name: /open the diary/ }));
  await screen.findByRole('heading', { name: 'blog posts' });
  await waitFor(() => expect(screen.getByText(/newest to oldest/)).toBeVisible());
  const entry = screen.getByRole('link', { name: /a story told through pokémon/ });
  expect(entry).toHaveAttribute('href', '/diary/pokemon');
  fireEvent.click(entry);
  const article = within(await screen.findByRole('article'));
  await waitFor(() => expect(article.getByText(/170. That was the threshold/)).toBeVisible());
  expect(article.getByRole('img', { name: '80 Packs for 18' })).toBeInTheDocument();
  fireEvent.click(article.getByRole('link', { name: 'all blog posts' }));
  await screen.findByRole('heading', { name: 'blog posts' });
});

test('the original Pokémon link still opens the essay', async () => {
  openPage('/pokemon');
  await screen.findByRole('heading', { name: 'a story told through pokémon' });
  expect(window.location.pathname).toBe('/diary/pokemon');
});

test.each(notes)('loads $slug directly with a title, figure and link back', note => {
  openPage(notePath(note.slug));
  const article = within(screen.getByRole('article'));
  expect(article.getByRole('heading', { level: 1 })).toHaveTextContent(note.title);
  expect(article.getAllByRole('figure').length).toBeGreaterThan(0);
  expect(article.getByRole('link', { name: 'all notes' })).toHaveAttribute('href', '/notebook');
  expect(document.title).toContain(note.title);
  if (note.paper) expect(article.getByRole('link', { name: /read the paper/ })).toHaveAttribute('href', note.paper);
  const next = notes[notes.indexOf(note) + 1];
  const older = screen.queryByRole('link', { name: /Older post/ });
  if (next) expect(older).toHaveAttribute('href', notePath(next.slug));
  else expect(older).toBeNull();
});

test('Loyalist matches bids through the cap, then yields the player', () => {
  openPage(notePath('fantasyclash'));
  for (const bid of [110, 149, 150, 151]) {
    const button = screen.getByRole('button', { name: '$' + bid });
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(bid > 150 ? /You pay \$151/ : /Your rival matches/)).toHaveTextContent('$' + bid);
  }
});

test.each([
  ['Seq@K', 'seqk'],
  ['BELA', 'bela'],
])('the home update "%s" scrolls to its paper', async (label, slug) => {
  const scroll = jest.fn();
  const original = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = scroll;
  try {
    openPage('/');
    fireEvent.click(screen.getByRole('link', { name: label }));
    await screen.findByRole('heading', { name: 'research' });
    expect(window.location.hash).toBe('#' + slug);
    await waitFor(() => expect(scroll.mock.instances[0]).toHaveAttribute('id', slug));
  } finally {
    Element.prototype.scrollIntoView = original;
  }
});

test('the two preprint updates include direct links to arXiv and the BELA site', () => {
  openPage('/');
  const updates = within(screen.getByRole('region', { name: 'recent updates' }));
  expect(updates.getByRole('link', { name: 'Read Seq@K on arXiv' })).toHaveAttribute('href', 'https://arxiv.org/abs/2610.37859');
  expect(updates.getByRole('link', { name: 'Read BELA on arXiv' })).toHaveAttribute('href', 'https://arxiv.org/abs/2511.22130');
  expect(updates.getByRole('link', { name: 'benchmark website' })).toHaveAttribute('href', 'https://www.experiential-learning-benchmark.com/');
});

test('the travel update opens the full map', async () => {
  openPage('/');
  fireEvent.click(screen.getByRole('link', { name: 'map of my travels' }));
  await screen.findByRole('heading', { name: "where I've wandered" });
  expect(window.location.search).toBe('');
});

test('the homepage keeps just the two paper updates and travel map without extra navigation', () => {
  openPage('/');
  const updates = within(screen.getByRole('region', { name: 'recent updates' }));
  expect(updates.getAllByRole('listitem')).toHaveLength(3);
  expect(updates.getAllByRole('link').filter(a => a.origin === window.location.origin)
    .map(a => a.getAttribute('href'))).toEqual(['/research#seqk', '/research#bela', '/travels']);
});

test.each([['/pedestrian', 'crosswalks'], ['/genomics', 'genomes']])(
  'the original %s link opens the corresponding note', async (path, slug) => {
    openPage(path);
    const note = notes.find(item => item.slug === slug);
    await screen.findByRole('heading', { name: note.title });
    expect(window.location.pathname).toBe(notePath(slug));
  }
);
