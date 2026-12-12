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
  y = 24,
  duration = 0.68,
  immediate = false,
  className = "",
}: ScrollRevealProps) {
  // Pure transform + opacity (GPU-composited, avoids per-frame filter:blur repaints during scroll)
  const hidden = {
    opacity: 0,
    y,
  };

  const visible = {
    opacity: 1,
    y: 0,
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
      viewport={{ once: true, margin: "0px 0px -40px 0px" }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
