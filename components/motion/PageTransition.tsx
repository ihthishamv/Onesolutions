"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { LogoMark } from "@/components/logo/LogoMark";

let hasMounted = false;

/**
 * Route transition: a navy curtain carrying the logo mark lifts off the new page.
 * Skipped on the very first load (the intro handles that).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  const reduce = useReducedMotion();
  const [play] = useState(() => typeof window !== "undefined" && hasMounted);
  const [curtainDone, setCurtainDone] = useState(false);
  useEffect(() => {
    hasMounted = true;
  }, []);

  if (!play) return <>{children}</>;

  if (reduce) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
        {children}
      </motion.div>
    );
  }

  return (
    <>
      {curtainDone ? null : (
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95] grid place-items-center bg-navy-900"
        initial={{ y: "0%" }}
        animate={{ y: "-100%" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.25 }}
        onAnimationComplete={() => setCurtainDone(true)}
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -90 }}
          animate={{ scale: 1, opacity: [0, 1, 1, 0], rotate: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <LogoMark className="h-16 w-16" />
        </motion.div>
      </motion.div>
      )}
      {/* Opacity only: a transform here would break position:fixed/sticky children and GSAP pins. */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }}>
        {children}
      </motion.div>
    </>
  );
}
