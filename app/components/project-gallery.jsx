"use client";

import { Children, useState } from "react";
import { FiGrid, FiGithub } from "react-icons/fi";
import { personalData } from "@/utils/data/personal-data";

export default function ProjectGallery({ children, onViewAll }) {
  const [expanded, setExpanded] = useState(false);
  const projects = Children.toArray(children.props?.children ?? children).filter(Boolean);
  const displayed = expanded ? projects : projects.slice(0, 2);
  return <div className="project-gallery is-expanded">
    <div className="project-grid all-projects-grid" id="project-collection" role="region" aria-label="Project collection">{displayed}</div>
    <div className="gallery-bottom"><span>{expanded ? "The complete collection." : "A few things I have brought to life."}</span><div className="gallery-footer-actions">
      <a className="gallery-github" href={personalData.github} target="_blank" rel="noreferrer"><FiGithub /> More on GitHub</a>
      <button className="button primary view-all-projects" aria-expanded={expanded} aria-controls="project-collection" onClick={() => { if (!expanded) onViewAll(); setExpanded(!expanded); }}><FiGrid />{expanded ? "Show selected work" : "View all projects"}</button>
    </div></div>
  </div>;
}
