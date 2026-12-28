"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, MotionConfig, useReducedMotion, useScroll, useSpring } from "framer-motion";
import CinematicHero from "./cinematic-hero";
import AnimatedWordmark from "./animated-wordmark";
import ProjectShowcase from "./project-showcase";
import ProjectDashboardPreview from "./project-dashboard-preview";
import CapabilitiesShowcase from "./capabilities-showcase";
import PortfolioHighlights from "./portfolio-highlights";
import ProjectInquiry, { ProjectRequestPicker, inquiryTypes, whatsappInquiryUrl } from "./project-inquiry";
import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiArrowDown, FiGithub, FiLinkedin, FiDownload, FiMenu, FiX, FiSend, FiMessageSquare, FiCode, FiLayers, FiDatabase, FiCheck, FiTarget, FiCompass, FiZap, FiShield, FiTrendingUp } from "react-icons/fi";
import { personalData as person } from "@/utils/data/personal-data";
import { projectsData } from "@/utils/data/projects-data";
import { experiences } from "@/utils/data/experience";
import { educations } from "@/utils/data/educations";

const projectDetails = {
  1:
  { challenge: "Clothing production involves people, wages, advances, and daily output. Keeping those workflows connected was the central challenge.", approach: "A full-stack management application brings staff records, production tracking, payments, dashboards, and reporting into one workflow.", features: ["Staff and wage management", "Advance payment tracking", "Production dashboards and reports"] },
  3: { challenge: "Research scattered across web pages is difficult to compare and turn into a coherent brief.", approach: "The application accepts 1-10 web sources, scrapes content, and uses LLM-assisted synthesis to produce a structured brief with database storage and health monitoring.", features: ["Multi-source research input", "LLM-assisted brief generation", "Persistent storage and health monitoring"] },
  4: { challenge: "A portfolio should make a developer's work easy to explore and give visitors a clear way to connect.", approach: "A responsive Next.js experience combines project discovery, accessible navigation, a contact API, and a portfolio-aware AI assistant.", features: ["Responsive project gallery", "Portfolio-aware AI chat", "Contact form and downloadable CV"] },
  5: { challenge: "A food delivery experience needs a consistent flow from finding a restaurant to placing an order.", approach: "A full-stack platform connects restaurant browsing, cart management, order placement, and an admin workflow for menu updates.", features: ["Restaurant and menu browsing", "Cart and order placement", "Admin menu management"] },
};
function Heading({ number, label, children }) { return <div className="section-heading"><div className="eyebrow"><span>{number}</span> {label}</div><h2>{children}</h2></div>; }
function ProjectPreview({ index }) {
  const project = projectsData[index];
  if (project.image) return <div className="preview real-project-preview"><Image src={project.image} alt={`${project.name} website screenshot`} width={1280} height={800} sizes="(max-width: 700px) 90vw, 45vw" className="project-screenshot" /></div>;
  if (project.id === 1) return <ProjectDashboardPreview />;
  if (project.id === 3) return <div className="preview research"><div className="research-window"><div className="tiny-logo">✳ briefly<span>Research, distilled.</span></div><h4>From information<br />to understanding.</h4><div className="mock-search">Paste a source URL <span>↗</span></div><div className="research-result"><span>YOUR RESEARCH BRIEF</span><b>A clearer picture. In minutes.</b><i /><i /><i /><div><small>01 Key findings</small><small>02 Sources</small></div></div></div><span className="preview-caption">LESS NOISE. MORE KNOWLEDGE.</span></div>;
  if (project.id === 4) return <div className="preview portfolio-preview"><div className="mini-portfolio"><span>AK. <i>Developer portfolio</i></span><h4>Ideas into<br /><em>experiences.</em></h4><div className="mini-orbit" /><small>DESIGN × DEVELOPMENT</small></div></div>;
  return <div className="preview food"><div className="food-window"><div>● fresh<span>Good food. Good mood.</span></div><h4>Your next favorite<br />meal is right here.</h4><div className="food-plates"><span>🥗<small>Fresh & delicious</small></span><span>🍜<small>Made with love</small></span><span>🍕<small>Everyday favorites</small></span></div><b>Explore the menu ↗</b></div></div>;
}
export default function PremiumPortfolio() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scrollScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [requestType, setRequestType] = useState(inquiryTypes[0]);
  const [selectedProject, setSelectedProject] = useState(null);
  const selectedDetails = selectedProject !== null ? projectsData[selectedProject].details || projectDetails[projectsData[selectedProject].id] || {} : {};
  const [activeSection, setActiveSection] = useState("");
  const [menu, setMenu] = useState(false);
  const [chat, setChat] = useState(false);
  const [messages, setMessages] = useState([{role:"assistant", content:"Hi! I'm Aman's portfolio assistant. Ask me about his projects, skills, or experience."}]);
  const [question, setQuestion] = useState("");
  const [thinking, setThinking] = useState(false);
  const [chatError, setChatError] = useState("");
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null);
  const chatEnd = useRef(null);
  const detailClose = useRef(null);
  const detailTrigger = useRef(null);
  useEffect(() => {
    const sections = document.querySelectorAll("main > section[id], main > section > div[id]");
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) setActiveSection(entry.target.id);
    }), {rootMargin:"-15% 0px -55% 0px"});
    sections.forEach(section => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (selectedProject === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    detailClose.current?.focus();
    const keyHandler = event => {
      if (event.key === "Escape") setSelectedProject(null);
      if (event.key === "Tab") {
        const controls = [...document.querySelectorAll(".project-dialog button, .project-dialog a[href]")];
        const first = controls[0]; const last = controls.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
        if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
      }
    };
    document.addEventListener("keydown", keyHandler);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", keyHandler); detailTrigger.current?.focus(); };
  }, [selectedProject]);
  useEffect(() => { chatEnd.current?.scrollIntoView({behavior:"smooth", block:"nearest"}); }, [messages, thinking]);
  useEffect(() => { if (!chat && !menu) return; const close = e => { if (e.key === "Escape") { setChat(false); setMenu(false); } }; window.addEventListener("keydown",close); return () => window.removeEventListener("keydown",close); }, [chat,menu]);
  async function sendChat(e) { e.preventDefault(); if (!question.trim() || thinking) return; const next = [...messages,{role:"user",content:question.trim()}]; setMessages(next); setQuestion(""); setThinking(true); setChatError(""); try { const response = await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:next.at(-1).content,messages:next})}); const data = await response.json(); if (!response.ok || !data.success) throw new Error(data.message || "Unable to connect. Please try again."); setMessages([...next,{role:"assistant",content:data.message}]); } catch(e) { setChatError(e.message); } finally { setThinking(false); } }
  async function sendContact(e) { e.preventDefault(); const form = e.currentTarget; setSending(true); setStatus(null); try { const response = await fetch("/api/contact",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(Object.fromEntries(new FormData(form)))}); const data = await response.json(); if (!response.ok || !data.success) throw new Error(data.message || "Message could not be sent. Please email me directly."); setStatus({ok:true,text:"Thank you! Your message has been sent."}); form.reset(); setRequestType(inquiryTypes[0]); } catch(e) { setStatus({ok:false,text:e.message}); } finally { setSending(false); } }
  return <MotionConfig reducedMotion="user" transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
    <a href="#main" className="skip-link">Skip to content</a>
    <motion.div className="scroll-progress" style={{scaleX:scrollScale}} aria-hidden="true" /><header className="site-header"><AnimatedWordmark /><nav className={menu ? "navigation open" : "navigation"} aria-label="Main navigation">{[["Home","home"],["About","about"],["Work","projects"],["Services","approach"],["Contact","contact"]].map(([label,id]) => <a key={id} className={activeSection === id ? "nav-active" : ""} aria-current={activeSection === id ? "location" : undefined} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}<a className="nav-contact" href="#hire" onClick={() => setMenu(false)}>Let's work together</a></nav><button className="menu-toggle" aria-label={menu ? "Close menu" : "Open menu"} aria-expanded={menu} onClick={() => setMenu(!menu)}>{menu ? <FiX /> : <FiMenu />}</button></header>
    <main id="main">
      <CinematicHero />
      <PortfolioHighlights />
      <ProjectShowcase onOpen={(index, trigger) => { detailTrigger.current = trigger; setSelectedProject(index); }} renderPreview={index => <ProjectPreview index={index} />} />
      <CapabilitiesShowcase />
      <section className="about-section" id="about"><div className="section-wrap section-space about-grid"><motion.div className="about-photo motion-reveal" initial={reduceMotion ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}}><Image sizes="(max-width: 700px) 90vw, 40vw" src={person.profile} alt="Aman Kumar" width={560} height={660} className="portrait" /><div className="portrait-label"><span>THE HUMAN BEHIND THE CODE</span><b>Aman Kumar <FiArrowUpRight /></b></div></motion.div><motion.div className="about-copy motion-reveal" initial={reduceMotion ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}}><Heading number="03" label="ABOUT ME">A builder at heart.<br /><span>A learner, always.</span></Heading><p>I’m Aman, a web developer based in Bihar, India. I enjoy bringing ideas to life through clean code and interfaces that feel effortless.</p><p>From managing real manufacturing workflows to making research easier with AI, I’m drawn to work that solves a meaningful problem. Curiosity drives my process; attention to detail shapes the result.</p><div className="about-values"><div><FiLayers /><span>Thoughtful interfaces<small>Clarity in every interaction.</small></span></div><div><FiDatabase /><span>End-to-end thinking<small>From the first pixel to the database.</small></span></div><div><FiCode /><span>Built to grow<small>Clean, maintainable foundations.</small></span></div></div><a className="text-link" href={person.resume} target="_blank" rel="noreferrer">A closer look at my journey <FiArrowUpRight /></a></motion.div></div></section>
      <section className="section-wrap section-space" id="experience"><motion.div className="motion-reveal" initial={reduceMotion ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}}><Heading number="04" label="THE JOURNEY">Learning. Building.<br /><span>Moving forward.</span></Heading></motion.div><div className="journey-grid"><motion.div className="motion-reveal" initial={reduceMotion ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}}><h3 className="column-title">Experience <span>↗</span></h3>{experiences.map(exp => <article className="timeline-item" key={exp.id}><span className="timeline-dot" /><p className="timeline-date">{exp.duration.replace(/[()]/g, "")}</p><h4>{exp.title === "Self Employed" ? "Independent Developer" : exp.title}</h4><p>{exp.title === "Self Employed" ? "Self-directed projects & continuous learning" : exp.company}</p></article>)}</motion.div><motion.div className="motion-reveal" initial={reduceMotion ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}}><h3 className="column-title">Education <span>↗</span></h3>{educations.map(edu => <article className="timeline-item" key={edu.id}><span className="timeline-dot" /><p className="timeline-date">{edu.duration}</p><h4>{edu.title}</h4><p>{edu.institution}</p></article>)}</motion.div></div><motion.div className="journey-code" initial={reduceMotion ? false : {opacity:0,y:24}} whileInView={{opacity:1,y:0}} viewport={{once:true}}><div className="code-window-top" aria-hidden="true"><i /><i /><i /></div><pre><code><span className="code-comment">// What drives my work</span>{"\n"}<span className="code-keyword">const</span> goals = [{"\n"}{'  "Build useful products",\n  "Write better code",\n  "Keep learning",\n  "Create meaningful experiences"\n'}];</code></pre><span className="code-panel-caption">A little curiosity. A lot of building.</span></motion.div></section>
      <ProjectInquiry onSelect={setRequestType} reduceMotion={reduceMotion} />
      <section id="contact" className="contact-section"><div className="section-wrap section-space contact-grid"><motion.div className="motion-reveal" initial={reduceMotion ? false : {opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.08}}><div className="eyebrow"><span>05</span> LET’S CONNECT</div><h2>Have something<br />in mind?<br /><span>Let’s build it.</span><FiArrowUpRight /></h2><p>A project, an opportunity, or just a hello.<br />I’d love to hear from you.</p><a className="contact-whatsapp" href={whatsappInquiryUrl(requestType)} target="_blank" rel="noreferrer"><FaWhatsapp /> Connect on WhatsApp <FiArrowUpRight /></a><a className="contact-email" href={`mailto:${person.email}`}>{person.email} <FiArrowUpRight /></a><div className="contact-socials"><a href={person.github} target="_blank" rel="noreferrer">GitHub ↗</a><a href={person.linkedIn} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={`tel:${person.phone}`}>Call me ↗</a></div></motion.div><form className="contact-form reveal" onSubmit={sendContact}><ProjectRequestPicker value={requestType} onChange={setRequestType} /><div className="form-row"><label htmlFor="name">Your name<input id="name" name="name" placeholder="Alex Johnson" autoComplete="name" required maxLength={100} /></label><label htmlFor="email">Email address<input id="email" name="email" type="email" placeholder="alex@company.com" autoComplete="email" required maxLength={100} /></label></div><label htmlFor="phone">Phone <span>(optional)</span><input id="phone" name="phone" type="tel" placeholder="Your phone number" autoComplete="tel" maxLength={20} /></label><label htmlFor="message">What are you thinking?<textarea id="message" name="message" placeholder="Tell me a little about your project or opportunity…" rows={4} required maxLength={500} /></label>{status && <p role="status" className={status.ok ? "form-success" : "form-error"}>{status.text}</p>}<button className="button primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"}<FiArrowUpRight /></button><p className="form-note">Good conversations are where great things begin.</p></form></div></section>
    </main><footer className="site-footer section-wrap"><a className="wordmark" href="#">Aman Kumar</a><span>© {new Date().getFullYear()} Aman Kumar</span><span>Crafted with care. Built with purpose.</span><a href="#">Back to top ↑</a></footer>
    <button className="chat-trigger" onClick={() => setChat(!chat)} aria-expanded={chat} aria-controls="portfolio-chat" aria-label={chat ? "Close portfolio assistant" : "Ask the portfolio assistant"}>{chat ? <FiX /> : <><FiMessageSquare /><span>Ask about Aman</span><i /></>}</button>
    <AnimatePresence>{selectedProject !== null && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} transition={{duration:0.2}} className="dialog-backdrop" onClick={e => { if (e.target === e.currentTarget) setSelectedProject(null); }}><motion.section initial={reduceMotion ? false : {y:40,scale:0.96}} animate={{y:0,scale:1}} exit={{y:20,scale:0.98}} className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title"><button ref={detailClose} className="dialog-close" onClick={() => setSelectedProject(null)} aria-label="Close project details"><FiX /></button><div className="dialog-visual"><ProjectPreview index={selectedProject} />{!projectsData[selectedProject]?.image && <span className="concept-label">Visual concept</span>}</div><div className="dialog-content"><div className="eyebrow">PROJECT {String(selectedProject+1).padStart(2, "0")} / {projectsData[selectedProject].role}</div><h2 id="project-dialog-title">{projectsData[selectedProject].name}</h2><div className="project-tags">{projectsData[selectedProject].tools.map(tool => <span key={tool}>{tool}</span>)}</div>{selectedDetails.overview && <p className="project-overview">{selectedDetails.overview}</p>}{(selectedDetails.challenge || selectedDetails.approach) && <div className="detail-columns">{selectedDetails.challenge && <div><h3>The challenge</h3><p>{selectedDetails.challenge}</p></div>}{selectedDetails.approach && <div><h3>The approach</h3><p>{selectedDetails.approach}</p></div>}</div>}{selectedDetails.features?.length > 0 && <><h3 className="feature-title">Key features</h3><ul className="feature-list">{selectedDetails.features.map(feature => <li key={feature}><FiCheck /> {feature}</li>)}</ul></>}<div className="dialog-actions">{projectsData[selectedProject].demo && <a className="button primary" href={projectsData[selectedProject].demo} target="_blank" rel="noreferrer">View live project <FiArrowUpRight /></a>}<a className="button secondary" href="#contact" onClick={() => setSelectedProject(null)}>Discuss a similar project <FiArrowUpRight /></a></div></div></motion.section></motion.div>}
    </AnimatePresence>
    <AnimatePresence>{chat && <motion.aside initial={{opacity:0,y:20,scale:0.96}} animate={{opacity:1,y:0,scale:1}} exit={{opacity:0,y:10,scale:0.96}} className="chat-panel" id="portfolio-chat" aria-label="Portfolio assistant"><div className="chat-heading"><div><span className="chat-avatar">a.</span><span><b>Aman’s assistant</b><small>Projects, skills & experience</small></span></div><button onClick={() => setChat(false)} aria-label="Close assistant"><FiX /></button></div><div className="chat-suggestions">{["What has Aman built?", "What are his skills?"].map(q => <button key={q} disabled={thinking} onClick={() => setQuestion(q)}>{q} <FiArrowUpRight /></button>)}</div><div className="chat-messages" role="log" aria-live="polite">{messages.map((m,i) => <p key={i} className={`chat-message ${m.role}`}>{m.content}</p>)}{thinking && <p className="chat-message assistant">Thinking…</p>}{chatError && <p role="alert" className="form-error">{chatError}</p>}<div ref={chatEnd} /></div><form onSubmit={sendChat}><input aria-label="Your question" value={question} onChange={e => setQuestion(e.target.value)} placeholder="Ask me anything about Aman…" maxLength={1000} autoFocus /><button disabled={thinking || !question.trim()} aria-label="Send question"><FiSend /></button></form></motion.aside>}</AnimatePresence>
  </MotionConfig>;
}
