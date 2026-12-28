"use client";

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { FiLayers, FiCalendar, FiExternalLink, FiEye, FiGithub, FiCode, FiStar, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { SiReact, SiNextdotjs, SiNodedotjs, SiExpress, SiPostgresql, SiMysql, SiTailwindcss, SiHtml5, SiCss3, SiJavascript, SiVite, SiOpenai } from 'react-icons/si';
import { projectsData } from '@/utils/data/projects-data';

const filters = ['All Projects', 'Full Stack', 'Frontend', 'Backend'];
const toolIcons = { React: SiReact, 'Next.js': SiNextdotjs, 'Node.js': SiNodedotjs, Express: SiExpress, PostgreSQL: SiPostgresql, MySQL: SiMysql, 'Tailwind CSS': SiTailwindcss, HTML: SiHtml5, CSS: SiCss3, JavaScript: SiJavascript, ViteJS: SiVite, 'OpenAI API': SiOpenai };
const toolColors = { React: '#049cdb', 'Next.js': '#111827', 'Node.js': '#42902b', Express: '#243752', PostgreSQL: '#336791', MySQL: '#176d91', 'Tailwind CSS': '#008ea8', HTML: '#d7451b', CSS: '#1769aa', JavaScript: '#8c7100', ViteJS: '#7755c7' };

export default function ProjectShowcase({ onOpen, renderPreview }) {
  const [filter, setFilter] = useState(filters[0]);
  const section = useRef(null);
  const viewport = useRef(null);
  const track = useRef(null);
  const sidebar = useRef(null);
  const reduceMotion = useReducedMotion();
  const [pinned, setPinned] = useState(false);
  const [geometry, setGeometry] = useState({ top: 104, height: 650, travel: 0, cardWidth: 620, width: 0 });
  const [current, setCurrent] = useState(0);
  const [nativeProgress, setNativeProgress] = useState(0);
  const { scrollYProgress } = useScroll({ target: section, offset: [`start ${geometry.top}px`, 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -geometry.travel]);
  const matching = projectsData.map((project, index) => ({ project, index })).filter(({ project }) => {
    if (filter === 'Full Stack') return project.role === 'Full Stack Developer';
    if (filter === 'Frontend') return project.role === 'Front-End Developer';
    if (filter === 'Backend') return /back.?end/i.test(project.role);
    return true;
  });
  useEffect(() => {
    let frame;
    const measure = () => {
      const top = Math.ceil((document.querySelector('.site-header')?.offsetHeight || 76) + 28);
      const width = viewport.current?.clientWidth || 700;
      const cardWidth = Math.max(240, Math.min(680, width - 24));
      const travel = Math.max(0, matching.length * (cardWidth + 24) - 24 - width);
      const height = window.innerHeight - top;
      // Pin only when natural card and sidebar heights fit; otherwise retain a native reel.
      const contentHeight = Math.max(track.current?.offsetHeight || 0, sidebar.current?.offsetHeight || 0) + 48;
      setPinned(window.innerWidth >= 1000 && !reduceMotion && contentHeight <= height);
      const next = { top, height, travel, cardWidth, width };
      setGeometry(previous => Object.keys(next).every(key => next[key] === previous[key]) ? previous : next);
    };
    const schedule = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(measure); };
    measure();
    const observer = new ResizeObserver(schedule);
    [viewport.current, track.current, sidebar.current, document.querySelector('.site-header')].filter(Boolean).forEach(element => observer.observe(element));
    document.fonts?.ready.then(schedule);
    window.addEventListener('resize', schedule);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); window.removeEventListener('resize', schedule); };
  }, [matching.length, reduceMotion]);

  useEffect(() => scrollYProgress.on('change', progress => {
    if (!pinned) return;
    const index = progress >= .999 ? matching.length - 1 : Math.round(progress * geometry.travel / (geometry.cardWidth + 24));
    setCurrent(Math.min(Math.max(index, 0), Math.max(matching.length - 1, 0)));
  }), [scrollYProgress, geometry.travel, geometry.cardWidth, matching.length, pinned]);

  function updateNativeProgress() {
    if (pinned || !viewport.current) return;
    const element = viewport.current;
    const maximum = Math.max(0, element.scrollWidth - element.clientWidth);
    const progress = maximum ? element.scrollLeft / maximum : 0;
    setNativeProgress(progress);
    setCurrent(progress >= .999 ? Math.max(matching.length - 1, 0) : Math.min(Math.round(element.scrollLeft / (geometry.cardWidth + 24)), Math.max(matching.length - 1, 0)));
  }

  function goToProject(index) {
    const position = Math.max(0, Math.min(index * (geometry.cardWidth + 24), geometry.travel));
    if (!pinned) {
      viewport.current?.scrollTo({ left: position, behavior: reduceMotion ? 'instant' : 'smooth' });
      return;
    }
    if (!section.current) return;
    const sectionTop = section.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: sectionTop - geometry.top + position, behavior: reduceMotion ? 'instant' : 'smooth' });
  }

  function changeFilter(category) {
    if (pinned && section.current && section.current.getBoundingClientRect().top < geometry.top) {
      window.scrollTo({ top: section.current.getBoundingClientRect().top + window.scrollY - geometry.top, behavior: 'instant' });
    }
    setFilter(category);
    setCurrent(0);
    setNativeProgress(0);
    viewport.current?.scrollTo({ left: 0, behavior: 'instant' });
  }

  return <section ref={section} className={`selected-work scroll-showcase${pinned && matching.length > 0 ? ' is-pinned' : ''}`} id="projects" style={{ '--showcase-top': `${geometry.top}px`, '--showcase-stage': `${geometry.height}px`, '--showcase-card-width': `${geometry.cardWidth}px`, ...(pinned && matching.length > 0 ? { height: geometry.height + geometry.travel } : {}) }}>
    <div className="section-wrap showcase-inner showcase-sticky">
      <div ref={sidebar} className="showcase-heading">
        <div className="showcase-title"><span className="showcase-kicker"><FiLayers />Selected Work</span><h2>Built to make<br />a <span>difference.</span></h2><div className="showcase-project-total"><strong>{String(matching.length).padStart(2, '0')}</strong><span>{filter === filters[0] ? 'Projects in the collection' : `${filter} projects`}</span></div></div>
        <div className="showcase-intro"><p>A selection of projects where thoughtful<br className="desktop-break" /> design meets practical engineering.</p><div className="showcase-filters" role="group" aria-label="Filter projects by development type">{filters.map(category => <button type="button" key={category} aria-pressed={filter === category} className={filter === category ? 'is-active' : ''} onClick={() => changeFilter(category)}>{category}{category === filters[0] && <span>{String(projectsData.length).padStart(2, '0')}</span>}</button>)}</div></div>
        {matching.length > 0 && <div className="showcase-scroll-guide"><p>{pinned ? 'Scroll to explore each project' : 'Swipe or use the arrows to explore'}</p><div className="showcase-scroll-progress"><motion.span style={{scaleX:pinned ? scrollYProgress : nativeProgress}} /></div><div className="showcase-scroll-controls"><span>{String(current + 1).padStart(2, '0')} / {String(matching.length).padStart(2, '0')}</span><button type="button" disabled={current === 0} aria-label="Previous project" onClick={() => goToProject(current - 1)}><FiChevronLeft /></button><button type="button" disabled={current >= matching.length - 1} aria-label="Next project" onClick={() => goToProject(current + 1)}><FiChevronRight /></button></div><a href="#approach" className="showcase-skip">Continue to services</a></div>}
      </div>
      <div ref={viewport} className="showcase-reel-viewport" onScroll={updateNativeProgress} tabIndex={0} role="region" aria-label="Project collection" onFocusCapture={event => { if (!pinned) return; const card = event.target.closest('[data-project-position]'); if (card) goToProject(Number(card.dataset.projectPosition)); }}>
      <motion.div ref={track} className="showcase-grid showcase-reel" style={pinned ? { x } : { x: 0 }}>

        {matching.map(({ project, index }, position) => <article className="showcase-card" key={project.id} data-project-position={position}>
          <div className="showcase-visual">{renderPreview(index)}{project.featured && <span className="showcase-featured"><FiStar />Featured</span>}{!project.image && <span className="showcase-concept">Interface concept</span>}</div>
          <div className="showcase-content">
            <div className="showcase-category"><span><FiLayers />{project.role}</span><span>{String(index + 1).padStart(2, '0')}</span></div>
            <div className="showcase-name"><h3><button type="button" onClick={event => onOpen(index, event.currentTarget)}>{project.name}</button></h3>{project.demo && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} live website`}><FiExternalLink /></a>}</div>
            {project.duration && <p className="showcase-date"><FiCalendar />{project.duration}</p>}
            <p className="showcase-description">{project.description}</p>
            <ul className="showcase-tools" aria-label={`${project.name} technologies`}>{project.tools.map(tool => { const Icon = toolIcons[tool] || FiCode; return <li key={tool}><Icon aria-hidden="true" style={{color:toolColors[tool] || '#28456c'}} />{tool}</li>; })}</ul>
            <div className="showcase-actions"><button type="button" className="showcase-explore" onClick={event => onOpen(index, event.currentTarget)}>Explore {project.featured ? project.name : 'Project'}</button><div className="showcase-secondary-links">{project.demo && <a className="showcase-live" href={project.demo} target="_blank" rel="noreferrer"><FiEye />View Live Project<FiExternalLink /></a>}{project.code && project.code !== 'https://github.com/aman/portfolio' && <a className="showcase-live" href={project.code} target="_blank" rel="noreferrer"><FiGithub />Source code</a>}</div></div>
          </div>
        </article>)}
      </motion.div></div>
      {matching.length === 0 && <div className="showcase-empty"><FiCode /><h3>No standalone backend projects listed yet.</h3><p>Explore the full-stack projects to see my backend and database work.</p><button type="button" className="button primary" onClick={() => changeFilter('Full Stack')}>View full-stack projects</button></div>}

    </div>
  </section>;
}
