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
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[95] grid place-items-center bg-navy-900"
        initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
        animate={{ clipPath: "inset(0% 0% 100% 0%)" }}
        transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.25 }}
      >
        <motion.div
          initial={{ scale: 0.6, opacity: 0, rotate: -90 }}
          animate={{ scale: 1, opacity: [0, 1, 1, 0], rotate: 0 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          <LogoMark className="h-16 w-16" />
        </motion.div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
      >
        {children}
      </motion.div>
    </>
  );
}
