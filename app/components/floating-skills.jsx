"use client";

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FiPause, FiPlay } from 'react-icons/fi';
import { SiReact, SiNextdotjs, SiNodedotjs, SiJavascript, SiHtml5, SiCss3, SiMysql, SiPostgresql, SiTailwindcss, SiGit, SiVite, SiFlutter, SiVuedotjs } from 'react-icons/si';

const skills = [
  { name: 'React', Icon: SiReact, color: '#087ea4', x: '47%', y: '22%' },
  { name: 'HTML', Icon: SiHtml5, color: '#d64520', x: '43%', y: '5%' },
  { name: 'Next.js', Icon: SiNextdotjs, color: '#182435', x: '59%', y: '11%' },
  { name: 'JavaScript', Icon: SiJavascript, color: '#947000', x: '55%', y: '43%' },
  { name: 'CSS', Icon: SiCss3, color: '#1769aa', x: '62%', y: '59%' },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#438534', x: '46%', y: '64%' },
  { name: 'MySQL', Icon: SiMysql, color: '#176683', x: '56%', y: '78%' },
  { name: 'PostgreSQL', Icon: SiPostgresql, color: '#336791', x: '95%', y: '65%' },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#07889e', x: '22%', y: '91%' },
  { name: 'Git', Icon: SiGit, color: '#d8432e', x: '46%', y: '91%' },
  { name: 'Vite', Icon: SiVite, color: '#7951c9', x: '73%', y: '92%' },
  { name: 'Flutter', Icon: SiFlutter, color: '#087fb5', x: '18%', y: '7%' },
  { name: 'Vue.js', Icon: SiVuedotjs, color: '#278760', x: '35%', y: '89%' },
  { name: 'React accent', Icon: SiReact, color: '#087ea4', x: '39%', y: '24%' },
  { name: 'Flutter accent', Icon: SiFlutter, color: '#087fb5', x: '43%', y: '49%' },
  { name: 'Vue.js accent', Icon: SiVuedotjs, color: '#278760', x: '38%', y: '73%' },
];

export default function FloatingSkills() {
  const [paused, setPaused] = useState(false);
  const [tick, setTick] = useState(0);
  const reduceMotion = useReducedMotion();
  const field = useRef(null);

  useEffect(() => {
    if (paused || reduceMotion || !field.current) return;
    let visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(field.current);
    // Offset each slot so the whole field does not change at once.
    const timer = window.setInterval(() => {
      if (visible && !document.hidden) setTick(value => value + 1);
    }, 900);
    return () => { window.clearInterval(timer); observer.disconnect(); };
  }, [paused, reduceMotion]);

  const iconPool = skills.slice(0, 13);
  return <>
    <div ref={field} className={`floating-skills${paused ? ' is-paused' : ''}`} aria-hidden="true">
      {skills.map(({ name, x, y }, index) => {
        const selected = iconPool[(index + Math.floor((tick + index % 4) / 4)) % iconPool.length];
        const Icon = selected.Icon;
        return <span key={name} className={`floating-skill skill-${index}`} style={{ '--skill-x': x, '--skill-y': y, '--skill-color': selected.color, '--skill-delay': `${-index * 0.85}s`, '--skill-duration': `${5 + (index % 4) * 0.5}s` }}>
          <AnimatePresence initial={false} mode="wait">
            <motion.span className="floating-skill-symbol" key={selected.name}
              initial={reduceMotion ? false : { opacity: 0, y: 7, rotateY: -65, scale: .8 }}
              animate={{ opacity: 1, y: 0, rotateY: 0, scale: 1 }}
              exit={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -7, rotateY: 65, scale: .8 }}
              transition={{ duration: reduceMotion ? 0 : .25, ease: 'easeOut' }}
              style={{ color: selected.color }}><Icon /></motion.span>
          </AnimatePresence>
        </span>;
      })}
    </div>
    <button type="button" className="floating-skills-toggle" onClick={() => setPaused(value => !value)} aria-label={paused ? 'Resume decorative skill animations' : 'Pause decorative skill animations'} aria-pressed={paused}>{paused ? <FiPlay /> : <FiPause />}</button>
  </>;
}
