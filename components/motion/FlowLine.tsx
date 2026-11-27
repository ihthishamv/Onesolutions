"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

/**
 * A workflow connector between sections: an SVG path that draws as you scroll,
 * with nodes that light up when the line reaches them.
 */
export function FlowLine({ variant = "center", tone = "dark" }: { variant?: "center" | "left" | "right"; tone?: "dark" | "light" }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const n1 = useTransform(progress, [0.05, 0.12], [0, 1]);
  const n2 = useTransform(progress, [0.9, 1], [0, 1]);

  const d =
    variant === "left"
      ? "M100 0 C100 40 30 40 30 80 C30 120 100 120 100 160"
      : variant === "right"
        ? "M100 0 C100 40 170 40 170 80 C170 120 100 120 100 160"
        : "M100 0 L100 160";

  const stroke = tone === "dark" ? "rgba(20,184,166,0.18)" : "rgba(13,148,136,0.2)";

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none relative mx-auto h-28 w-40 sm:h-40">
      <svg viewBox="0 0 200 160" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={d} fill="none" stroke={stroke} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="4 6" />
        <motion.path
          d={d}
          fill="none"
          stroke="#14B8A6"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          style={{ pathLength: progress }}
        />
      </svg>
      <motion.span style={{ scale: n1, opacity: n1 }} className="absolute left-1/2 top-0 -ml-1.5 -mt-1.5 h-3 w-3 rounded-full bg-teal shadow-[0_0_14px_#14b8a6]" />
      <motion.span style={{ scale: n2, opacity: n2 }} className="absolute bottom-0 left-1/2 -mb-1.5 -ml-1.5 h-3 w-3 rounded-full bg-teal shadow-[0_0_14px_#14b8a6]" />
    </div>
  );
}
