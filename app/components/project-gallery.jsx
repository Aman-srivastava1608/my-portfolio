"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { personalData } from "@/utils/data/personal-data";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiGrid, FiPause, FiPlay } from "react-icons/fi";

export default function ProjectGallery({ children, resetKey, onViewAll }) {
  const [expanded, setExpanded] = useState(false);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const viewport = useRef(null);
  const interaction = useRef({ hover: false, focus: false, touch: false, visible: false, until: 0 });
  useEffect(() => {
    const element = viewport.current;
    if (!element || expanded || paused || reduce) return;
    let frame;
    let previous = 0;
    let direction = 1;
    const observer = new IntersectionObserver(([entry]) => { interaction.current.visible = entry.isIntersecting; }, {threshold:0.15});
    observer.observe(element);
    function tick(now) {
      const elapsed = previous ? Math.min(now - previous, 40) : 0;
      previous = now;
      const state = interaction.current;
      if (state.visible && !document.hidden && !state.hover && !state.focus && !state.touch && now > state.until) {
        const maximum = element.scrollWidth - element.clientWidth;
        if (maximum > 1) {
          if (element.scrollLeft >= maximum - 1) direction = -1;
          if (element.scrollLeft <= 0) direction = 1;
          element.scrollLeft = Math.max(0, Math.min(maximum, element.scrollLeft + direction * elapsed * 0.032));
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [expanded, paused, reduce, resetKey]);
  useEffect(() => { if (viewport.current) viewport.current.scrollLeft = 0; }, [resetKey, expanded]);
  function step(direction) {
    interaction.current.until = performance.now() + 4500;
    viewport.current?.scrollBy({left: direction * Math.max(280, viewport.current.clientWidth * 0.7), behavior: reduce ? "instant" : "smooth"});
  }
  function toggle() {
    if (!expanded) onViewAll();
    setExpanded(value => !value);
  }
  return <div className={`project-gallery${expanded ? " is-expanded" : ""}`}>
    <div className="gallery-toolbar"><span><i /> {expanded ? "THE COMPLETE COLLECTION" : "A CLOSER LOOK AT WHAT I BUILD"}</span>{!expanded && <div className="gallery-controls">{!reduce && <button type="button" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play project carousel" : "Pause project carousel"} aria-pressed={paused}>{paused ? <FiPlay /> : <FiPause />}</button>}<button type="button" onClick={() => step(-1)} aria-label="Previous projects"><FiArrowLeft /></button><button type="button" onClick={() => step(1)} aria-label="Next projects"><FiArrowRight /></button></div>}</div>
    <div ref={viewport} id="project-collection" className={expanded ? "project-grid all-projects-grid" : "project-carousel"} role="region" aria-label={expanded ? "All projects" : "Scrolling project gallery"} tabIndex={expanded ? undefined : 0}
      onPointerEnter={event => { if (event.pointerType === "mouse") interaction.current.hover = true; }}
      onPointerLeave={() => { interaction.current.hover = false; interaction.current.touch = false; }}
      onPointerDown={() => { interaction.current.touch = true; }}
      onPointerUp={() => { interaction.current.touch = false; interaction.current.until = performance.now() + 4500; }}
      onPointerCancel={() => { interaction.current.touch = false; }}
      onWheel={() => { interaction.current.until = performance.now() + 4500; }}
      onFocusCapture={() => { interaction.current.focus = true; }}
      onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) interaction.current.focus = false; }}>
      {children}
    </div>
    <div className="gallery-bottom"><span>{expanded ? "All projects, in one place." : "Scroll to explore · Hover to pause"}</span><div className="gallery-footer-actions"><a className="gallery-github" href={personalData.github} target="_blank" rel="noreferrer">More on GitHub <FiArrowUpRight /></a><button type="button" className="button secondary view-all-projects" aria-expanded={expanded} aria-controls="project-collection" onClick={toggle}><FiGrid /> {expanded ? "Back to carousel" : "View all projects"} <FiArrowRight /></button></div></div>
  </div>;
}
