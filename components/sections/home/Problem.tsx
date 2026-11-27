"use client";

import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { Container, Eyebrow } from "@/components/ui/Button";
import { problem } from "@/content/site";

const tilts = [-4, 3, -2, 5, -3];
const offsets = [0, 18, -10, 12, -6];

export function Problem() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });
  const chaos = useTransform(p, [0, 0.55], [1, 0]);
  const order = useTransform(p, [0.35, 0.9], [0, 1]);
  const line = useTransform(p, [0.2, 0.75], [0, 1]);

  return (
    <section id="problem" className="relative scroll-mt-24 bg-paper py-24 text-navy sm:py-32" aria-labelledby="problem-title">
      <Container className="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Eyebrow tone="light">{problem.eyebrow}</Eyebrow>
          <RevealText id="problem-title" text={problem.heading} className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl" />
          {problem.body.map((b, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <p className="mt-6 text-lg leading-relaxed text-slate">{b}</p>
            </Reveal>
          ))}
        </div>

        <div ref={ref} className="relative lg:col-span-7">
          <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-6">
            {/* Manual */}
            <div>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate">Manual</p>
              <ul className="space-y-3">
                {problem.manual.map((m, i) => (
                  <ManualItem key={m} label={m} i={i} chaos={chaos} p={p} />
                ))}
              </ul>
            </div>

            {/* Connector */}
            <div className="relative flex h-full w-8 items-center sm:w-16" aria-hidden="true">
              <svg viewBox="0 0 64 300" className="h-full w-full" preserveAspectRatio="none">
                <path d="M2 150 H62" stroke="rgba(11,31,58,0.12)" strokeWidth="2" strokeDasharray="4 5" vectorEffect="non-scaling-stroke" />
                <motion.path d="M2 150 H62" stroke="#0D9488" strokeWidth="2.5" fill="none" style={{ pathLength: line }} vectorEffect="non-scaling-stroke" />
              </svg>
              <motion.span style={{ scale: order }} className="absolute left-1/2 top-1/2 -ml-3 -mt-3 flex h-6 w-6 items-center justify-center rounded-full bg-teal-dark text-white shadow-lg">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </motion.span>
            </div>

            {/* Automated */}
            <div className="relative">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-teal-dark">Automated</p>
              <div className="absolute bottom-6 left-[19px] top-12 w-px bg-teal-dark/20 sm:left-[23px]" aria-hidden="true" />
              <ul className="space-y-3">
                {problem.automated.map((a, i) => (
                  <AutoItem key={a} label={a} i={i} order={order} />
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function ManualItem({ label, i, chaos, p }: { label: string; i: number; chaos: MotionValue<number>; p: MotionValue<number> }) {
  const rotate = useTransform(chaos, (c) => c * tilts[i]);
  const x = useTransform(chaos, (c) => c * offsets[i]);
  const opacity = useTransform(p, [0.4, 0.9], [1, 0.45]);
  return (
    <motion.li
      style={{ rotate, x, opacity }}
      className="flex items-center gap-2 rounded-lg border border-dashed border-navy/25 bg-white px-2.5 py-2.5 text-[13px] font-medium leading-snug sm:px-4 sm:py-3 sm:text-sm text-navy shadow-sm sm:px-4"
    >
      <span className="h-2 w-2 shrink-0 rounded-full bg-amber-500" aria-hidden="true" />
      {label}
    </motion.li>
  );
}

function AutoItem({ label, i, order }: { label: string; i: number; order: MotionValue<number> }) {
  const opacity = useTransform(order, [i * 0.12, i * 0.12 + 0.4], [0.15, 1]);
  const x = useTransform(order, [i * 0.12, i * 0.12 + 0.4], [-16, 0]);
  return (
    <motion.li
      style={{ opacity, x }}
      className="relative flex items-center gap-2 rounded-lg bg-navy px-2.5 py-2.5 text-[13px] font-medium leading-snug sm:px-4 sm:py-3 sm:text-sm text-white shadow-[0_12px_30px_-14px_rgba(11,31,58,0.6)] sm:px-4"
    >
      <span className="relative z-10 h-2 w-2 shrink-0 rounded-full bg-teal shadow-[0_0_10px_#14b8a6]" aria-hidden="true" />
      {label}
    </motion.li>
  );
}
