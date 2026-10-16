"use client";

import { useState } from "react";
import { FiPause, FiPlay } from "react-icons/fi";
import { SiReact, SiNextdotjs, SiJavascript, SiNodedotjs, SiPostgresql, SiTailwindcss } from "react-icons/si";

const toolkit = [
  { name: "React", Icon: SiReact, color: "#80d7ef" },
  { name: "Next.js", Icon: SiNextdotjs, color: "#e4e4f0" },
  { name: "JavaScript", Icon: SiJavascript, color: "#e5ce74" },
  { name: "Node.js", Icon: SiNodedotjs, color: "#97c68b" },
  { name: "PostgreSQL", Icon: SiPostgresql, color: "#8daed8" },
  { name: "Tailwind CSS", Icon: SiTailwindcss, color: "#79cbdc" },
];

export default function ToolkitStrip() {
  const [paused, setPaused] = useState(false);
  return <section className="toolkit-strip" aria-label="My everyday toolkit">
    <div className="section-wrap toolkit-inner">
      <span className="toolkit-caption">MY EVERYDAY<br />TOOLKIT</span>
      <div className="toolkit-marquee" aria-label="Automatically scrolling technology stack">
        <div className={`toolkit-track${paused ? " is-paused" : ""}`}>
          {[0, 1].map(copy => <ul className="toolkit-group" key={copy} aria-hidden={copy === 1 ? true : undefined}>
            {toolkit.map(({name, Icon, color}) => <li className="toolkit-item" key={name} style={{"--tech-color":color}}><Icon aria-hidden="true" /><span>{name}</span><i aria-hidden="true" /></li>)}
          </ul>)}
        </div>
      </div>
      <button type="button" className="toolkit-toggle" onClick={() => setPaused(value => !value)} aria-label={paused ? "Play toolkit scrolling" : "Pause toolkit scrolling"} aria-pressed={paused}>{paused ? <FiPlay /> : <FiPause />}</button>
    </div>
  </section>;
}
