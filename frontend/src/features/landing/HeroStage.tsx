import { BookOpen, Sparkles } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const MAX_OFFSET_PX = 10;

function clampUnit(value: number): number {
  return Math.min(Math.max(value, -1), 1);
}

/**
 * Pastel book stage with subtle clamped pointer depth response on desktop pointers.
 * Resets smoothly on pointer leave and stays static under reduced motion or touch.
 */
export function HeroStage(): ReactNode {
  const prefersReducedMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);

  const springConfig = { stiffness: 140, damping: 22, mass: 0.6 };
  const frontX = useSpring(targetX, springConfig);
  const frontY = useSpring(targetY, springConfig);
  const backX = useTransform(frontX, (value) => value * -0.55);
  const backY = useTransform(frontY, (value) => value * -0.55);

  function handlePointerMove(event: PointerEvent<HTMLDivElement>): void {
    if (prefersReducedMotion || event.pointerType === "touch") {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return;
    }
    const unitX = clampUnit(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    const unitY = clampUnit(((event.clientY - rect.top) / rect.height - 0.5) * 2);
    targetX.set(unitX * MAX_OFFSET_PX);
    targetY.set(unitY * MAX_OFFSET_PX);
  }

  function handlePointerLeave(): void {
    targetX.set(0);
    targetY.set(0);
  }

  return (
    <div
      aria-label="Illustration of books representing primary learning at Arise"
      className="relative grid min-h-72 place-items-center overflow-hidden rounded-3xl bg-cream/60 py-6 md:min-h-96"
      onPointerLeave={handlePointerLeave}
      onPointerMove={handlePointerMove}
      role="img"
    >
      <div className="absolute h-60 w-60 rounded-full bg-[#f8e9d8] sm:h-72 sm:w-72" />
      <div className="absolute h-44 w-72 -rotate-28 rounded-full border border-[#d6c6ae] sm:h-52 sm:w-88" />
      <div className="absolute h-52 w-80 rotate-38 rounded-full border border-[#e3c2ca] sm:h-60 sm:w-96" />
      <motion.div
        className="relative -mt-6 ml-10 grid h-38 w-32 rotate-11 place-items-center rounded-[7px_22px_18px_7px] border-8 border-[#f8f2e7] bg-[#4696a5] text-white shadow-lg sm:h-48 sm:w-40"
        style={{ x: backX, y: backY }}
      >
        <BookOpen aria-hidden="true" size={50} strokeWidth={1.5} />
      </motion.div>
      <motion.div
        className="relative -mt-20 mr-14 grid h-36 w-30 -rotate-11 place-items-center rounded-[22px_7px_7px_18px] border-8 border-[#fff9f0] bg-[#f3c9d4] text-pink-strong shadow-lg sm:-mt-24 sm:h-44 sm:w-36"
        style={{ x: frontX, y: frontY }}
      >
        <Sparkles aria-hidden="true" size={40} strokeWidth={1.6} />
      </motion.div>
      <div className="absolute bottom-3 flex items-center gap-2 rounded-full bg-white px-4 py-2.5 text-[9px] font-extrabold tracking-[0.14em] text-ink shadow-sm">
        <span>LEARN</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-pink-strong" />
        <span>GROW</span>
        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-pink-strong" />
        <span>SHINE</span>
      </div>
    </div>
  );
}
