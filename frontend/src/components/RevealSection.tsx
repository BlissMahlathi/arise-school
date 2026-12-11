import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

interface RevealSectionProps {
  readonly className?: string;
  readonly delay?: number;
  readonly immediate?: boolean;
  readonly children: ReactNode;
}

/**
 * Scroll-triggered reveal container using transform only. Keeps opacity at 1 so
 * content remains fully readable even if observers or animations do not run.
 */
export function RevealSection({
  className = "",
  delay = 0,
  immediate = false,
  children,
}: RevealSectionProps): ReactNode {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const [hasEntered, setHasEntered] = useState<boolean>(
    () => immediate || typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    if (hasEntered || prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }
    const element = containerRef.current;
    if (element === null) {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
    };
  }, [hasEntered, prefersReducedMotion]);

  const clampedDelay = Math.min(Math.max(delay, 0), 0.18);
  const yOffset = prefersReducedMotion || hasEntered ? 0 : 12;

  return (
    <motion.div
      ref={containerRef}
      animate={{ opacity: 1, y: yOffset }}
      className={className}
      initial={false}
      transition={{ duration: 0.24, delay: clampedDelay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
