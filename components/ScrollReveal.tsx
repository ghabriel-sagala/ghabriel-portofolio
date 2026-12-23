"use client";

import { motion, type Variants } from "framer-motion";
import { useReducedMotionPreference } from "@/hooks/useReducedMotionPreference";
import { ReactNode } from "react";

interface ScrollRevealProps {
  id?: string;
  children: ReactNode;
}

const variants: Variants = {
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
  hidden: { opacity: 0, y: 24 },
};

export default function ScrollReveal({ id, children }: ScrollRevealProps) {
  const reduceMotion = useReducedMotionPreference();

  return (
    <motion.div
      id={id}
      variants={variants}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {children}
    </motion.div>
  );
}
