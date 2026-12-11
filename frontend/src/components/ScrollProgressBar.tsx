import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import type { ReactNode } from "react";

/**
 * Lightweight GPU-composited scroll progress indicator pinned to the top viewport edge.
 * Hidden automatically when the user prefers reduced motion.
 */
export function ScrollProgressBar(): ReactNode {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 right-0 left-0 z-50 h-0.5 origin-left bg-blue-strong"
      style={{ scaleX }}
    />
  );
}
