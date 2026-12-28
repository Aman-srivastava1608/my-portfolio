"use client";

import { motion, useReducedMotion } from "framer-motion";

const name = "Aman Kumar";

export default function AnimatedWordmark() {
  const reduceMotion = useReducedMotion();

  return <motion.a
    className="wordmark animated-wordmark"
    href="#home"
    aria-label="Aman Kumar, Full-Stack Web Developer — home"
    initial={reduceMotion ? false : "hidden"}
    animate="visible"
    whileHover="hover"
    whileFocus="hover"
  >
    <span className="wordmark-name" aria-hidden="true">
      {Array.from(name).map((letter, index) => <motion.span
        className="name-letter"
        key={index}
        variants={{
          hidden: { y: "105%", opacity: 0 },
          visible: { y: 0, opacity: 1, color: "#ffffff", transition: { delay: index * 0.045, duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
          hover: reduceMotion
            ? { color: "#80d1ff" }
            : { y: [0, -5, 0], color: "#80d1ff", transition: { delay: index * 0.025, duration: 0.4, ease: "easeOut" } },
        }}
      >{letter === " " ? "\u00a0" : letter}</motion.span>)}
    </span>
    <span className="wordmark-role" aria-hidden="true">Full-Stack Web Developer</span>
    <motion.span className="wordmark-underline" aria-hidden="true" variants={{
      hidden: { scaleX: 0 },
      visible: { scaleX: 0, transition: { duration: 0.2 } },
      hover: { scaleX: 1, transition: { duration: reduceMotion ? 0 : 0.3, ease: "easeOut" } },
    }} />
  </motion.a>;
}
