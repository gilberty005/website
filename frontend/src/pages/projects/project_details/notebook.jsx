import React from 'react';
import { Link } from 'react-router-dom';
import { notes, notePath } from '../../../config/notebook';
import { Seq, Bela, Shopping, Hockey } from './AgentNotes';
import { Code, Genomes, Crosswalks } from './ProjectNotes';
import { NotebookIndex, NotebookEntry } from '../../../components/Notebook/Notebook';
import './notes.css';

const articles = {
  seqk: Seq, bela: Bela, shopping: Shopping, fantasyclash: Hockey,
  code: Code, genomes: Genomes, crosswalks: Crosswalks,
};

export function Notebook({ index }) {
  const note = notes[index];
  if (!note) {
    return (
      <NotebookIndex title="the research notebook" order="I've listed the projects from newest to oldest."
        entries={notes} entryPath={notePath} />
    );
  }

  const Article = articles[note.slug];
  return (
    <NotebookEntry entry={note} next={notes[index + 1]} entryPath={notePath}
      backTo="/notebook" backLabel="all research notes"
      footer={
        <>
          {note.paper && <a href={note.paper}>read the paper ↗</a>}
          <Link to="/research">all papers</Link>
          <Link to="/notebook">all notes</Link>
        </>
      }>
      <Article />
    </NotebookEntry>
  );
}

export default Notebook;
