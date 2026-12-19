import React from 'react';
import { Link } from 'react-router-dom';
import { BasketDoodle, SeqDoodle } from '../research/ResearchIcons';
import { PlaneDoodle } from '../../components/doodles/Doodles';
import { belaPaper, belaWebsite, seqkPaper } from '../../config/notebook';

const updates = [
  {
    to: '/research#seqk',
    label: 'Seq@K',
    after: <> is now on <a href={seqkPaper} aria-label="Read Seq@K on arXiv">arXiv</a>.</>,
    icon: <SeqDoodle />,
  },
  {
    to: '/research#bela',
    label: 'BELA',
    after: <> is also on <a href={belaPaper} aria-label="Read BELA on arXiv">arXiv</a>, and you can visit the <a href={belaWebsite}>benchmark website</a>.</>,
    icon: <BasketDoodle />,
  },
  {
    to: '/travels',
    before: 'I added a ',
    label: 'map of my travels',
    after: ' with a photo from each stop.',
    icon: <PlaneDoodle />,
  },
];

const ResearchSection = () => (
  <section id="research" className="nb-updates" aria-labelledby="updates-title">
    <h2 className="script" id="updates-title">recent updates</h2>
    <ul>
      {updates.map(({ to, before, label, after, icon }) => (
        <li key={to} className="nb-update">
          <span className="nb-update__doodle">{icon}</span>
          <span>
            {before}<Link className="nb-update__link" to={to}>{label}</Link>{after}
            <span className="nb-update__go script" aria-hidden="true"> →</span>
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default ResearchSection;
