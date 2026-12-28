"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { FiArrowUpRight, FiArrowDown, FiGithub, FiLinkedin, FiDownload, FiCode } from "react-icons/fi";
import FloatingSkills from "./floating-skills";
import { personalData as person } from "@/utils/data/personal-data";

const ease = [0.22, 1, 0.36, 1];

export function MagneticLink({ children, className, ...props }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 240, damping: 22 });
  const springY = useSpring(y, { stiffness: 240, damping: 22 });
  function move(e) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left - rect.width / 2) * 0.13);
    y.set((e.clientY - rect.top - rect.height / 2) * 0.2);
  }
  return <motion.a {...props} className={className} style={{ x: springX, y: springY }} onPointerMove={move} onPointerLeave={() => {x.set(0); y.set(0);}} whileTap={{scale:0.97}}>{children}</motion.a>;
}

export default function CinematicHero() {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [3, -3]), {stiffness:100,damping:22});
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-3, 3]), {stiffness:100,damping:22});
  function move(e) {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  return <section className="cinematic-hero section-wrap" id="home">
    <FloatingSkills />
    <svg className="hero-wave-art" viewBox="0 0 1600 650" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="heroWaveFill" x1="0" y1="0" x2="0.8" y2="1"><stop stopColor="#009dff" stopOpacity=".55"/><stop offset=".45" stopColor="#034bba" stopOpacity=".2"/><stop offset="1" stopColor="#07162d" stopOpacity="0"/></linearGradient><linearGradient id="heroWaveEdge"><stop stopColor="#12baff"/><stop offset=".55" stopColor="#095ed2" stopOpacity=".25"/><stop offset="1" stopColor="#2984ff" stopOpacity=".6"/></linearGradient></defs><path d="M-60 390C190 650 360 730 675 600S1050 240 1270 400s220 40 400-130V700H-60Z" fill="url(#heroWaveFill)"/><path d="M-60 390C190 650 360 730 675 600S1050 240 1270 400s220 40 400-130" fill="none" stroke="url(#heroWaveEdge)" strokeWidth="2"/><path d="M850 680c270-260 440-40 810-330v350Z" fill="#075dec" opacity=".13"/></svg>
    <div className="hero-ambient ambient-two" aria-hidden="true" />
    <motion.div className="cinematic-copy" initial={reduce ? false : { y: 14 }} animate={{ y: 0 }} transition={{ duration: 0.6, ease }}>

      <h1>
        <span className="headline-line"><motion.span>Thoughtful code.</motion.span></span>
        <span className="headline-line"><motion.span>Remarkable</motion.span></span>
        <span className="headline-line"><motion.span><em>experiences.</em></motion.span></span>
      </h1>
      <motion.p className="cinematic-description">I build modern web applications that solve real problems, look great, and deliver a seamless user experience.</motion.p>
      <motion.div className="hero-actions"><MagneticLink className="button primary" href="#projects">View my work</MagneticLink><MagneticLink className="button secondary" href="#contact">Get in touch</MagneticLink></motion.div>

    </motion.div>
    <motion.div className="portrait-stage" initial={reduce ? false : {opacity:0,y:45}} animate={{opacity:1,y:0}} transition={{duration:1,delay:0.3,ease}} onPointerMove={move} onPointerLeave={() => { x.set(0); y.set(0); }}>
      <div className="portrait-halo" aria-hidden="true" />
      <motion.div className="hero-portrait-card" style={{rotateX: reduce ? 0 : rotateX, rotateY: reduce ? 0 : rotateY, transformPerspective:1000}}>
        <Image src={person.profile} alt="Aman Kumar, full stack developer" width={560} height={690} priority sizes="(max-width: 800px) 85vw, 38vw" className="hero-portrait-image" />
        <div className="portrait-gradient" />
        <div className="portrait-card-top"><span className="portrait-availability"><i aria-hidden="true" />Available for work</span></div>
        <div className="portrait-card-bottom"><small>Hello, I'm</small><strong>Aman Kumar</strong><p>Full-Stack Web Developer</p></div>
      </motion.div>
    </motion.div>
</section>;
}
