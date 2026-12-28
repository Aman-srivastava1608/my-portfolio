import { FiBriefcase, FiLayers, FiMapPin, FiGlobe } from 'react-icons/fi';
import { projectsData } from '@/utils/data/projects-data';

export default function PortfolioHighlights() {
  const highlights = [
    { Icon: FiBriefcase, title: `${projectsData.length} projects`, text: 'Explore the collection' },
    { Icon: FiLayers, title: 'Full stack', text: 'From interface to database' },
    { Icon: FiMapPin, title: 'Bihar, India', text: 'Based here. Building everywhere.' },
    { Icon: FiGlobe, title: 'Open to work', text: 'Remote collaboration welcome' },
  ];
  return <section className="portfolio-highlights section-wrap" aria-label="At a glance">
    <div className="highlights-panel">{highlights.map(({ Icon, title, text }) => <div className="highlight-item" key={title}><span className="highlight-icon"><Icon /></span><div><strong>{title}</strong><p>{text}</p></div></div>)}</div>
  </section>;
}
