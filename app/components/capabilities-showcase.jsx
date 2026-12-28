"use client";

import { motion, useReducedMotion } from 'framer-motion';
import { FiBriefcase, FiCode, FiLayers, FiUsers, FiZap, FiShield, FiTrendingUp } from 'react-icons/fi';

const capabilities = [
  { Icon: FiCode, title: 'Clean, Maintainable Code', text: 'Clear structure and considered foundations that make applications easier to maintain.' },
  { Icon: FiLayers, title: 'End-to-End Development', text: 'Connected interfaces, APIs, and databases that work together as one experience.' },
  { Icon: FiUsers, title: 'User-First Thinking', text: 'Intuitive, accessible interfaces designed around the people who use them.' },
  { Icon: FiZap, title: 'Performance in Mind', text: 'Responsive layouts and thoughtful loading for a smoother everyday experience.' },
  { Icon: FiShield, title: 'Care in Every Detail', text: 'Consistent interactions, clear feedback, and attention to the complete user journey.' },
  { Icon: FiTrendingUp, title: 'Always Improving', text: 'Learning new approaches and refining the work with every project I build.' },
];

export default function CapabilitiesShowcase() {
  const reduceMotion = useReducedMotion();
  return <section id="approach" className="capability-showcase" aria-labelledby="capability-heading">
    <div className="section-wrap bring-inner">
      <div className="bring-heading"><div><span className="bring-kicker"><FiBriefcase aria-hidden="true" />What I Bring</span><h2 id="capability-heading">Good experiences<br />start with <span>intention.</span></h2></div><p>From a first idea to the final detail,<br className="desktop-break" /> every decision has a purpose.</p></div>
      <div className="bring-grid">{capabilities.map(({ Icon, title, text }, index) => <motion.article className="bring-card" key={title}
        initial={reduceMotion ? false : { y: 12 }}
        whileInView={{ y: 0 }} viewport={{ once: true, amount: .15 }}
        transition={{ duration: .45, delay: reduceMotion ? 0 : index % 3 * .06 }}
        whileHover={reduceMotion ? undefined : { y: -5 }}>
        <span className="bring-icon" aria-hidden="true"><Icon /></span>
        <span className="bring-watermark" aria-hidden="true"><Icon /></span>
        <h3>{title}</h3><p>{text}</p>
      </motion.article>)}</div>
    </div>
  </section>;
}
