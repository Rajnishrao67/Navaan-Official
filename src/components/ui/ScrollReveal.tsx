"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { brandMotion } from "@/styles/brand";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  immediate?: boolean;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 26,
  duration = 0.78,
  immediate = false,
  className = "",
}: ScrollRevealProps) {
  const hidden = {
    opacity: 0,
    y,
    filter: "blur(6px)",
  };

  const visible = {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
  };

  const transition = {
    duration,
    delay,
    ease: brandMotion.ease,
  };

  if (immediate) {
    return (
      <motion.div
        initial={hidden}
        animate={visible}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={hidden}
      whileInView={visible}
      viewport={{ once: true, margin: "0px 0px -48px 0px" }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
