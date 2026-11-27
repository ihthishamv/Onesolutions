"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { RevealText, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Arrow, Icon } from "@/components/ui/Icon";
import { Container, Eyebrow } from "@/components/ui/Button";
import { pillars } from "@/content/site";

export function Pillars() {
  const [active, setActive] = useState(0);

  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="pillars-title">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow>Four pillars</Eyebrow>
          <RevealText id="pillars-title" text="Everything your operations need, from one partner." className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl" />
        </div>

        <Stagger className="mt-14 flex flex-col gap-4 lg:h-[440px] lg:flex-row">
          {pillars.map((p, i) => {
            const isActive = active === i;
            return (
              <StaggerItem
                key={p.id}
                className={`relative lg:min-w-0 lg:transition-[flex-grow] lg:duration-700 lg:ease-[cubic-bezier(0.16,1,0.3,1)] ${isActive ? "lg:grow-[2.4]" : "lg:grow"} lg:basis-0`}
              >
                <div
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition-colors duration-500 sm:p-8 ${
                    isActive ? "border-teal/50 bg-gradient-to-br from-navy-700 to-navy-800" : "border-white/[0.08] bg-navy-800/60 hover:border-white/20"
                  }`}
                >
                  <div className={`pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.4),transparent_68%)] transition-opacity duration-700 ${isActive ? "opacity-100" : "opacity-0"}`} aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    aria-expanded={isActive}
                    aria-controls={`pillar-${p.id}`}
                    className="relative flex w-full items-start justify-between gap-4 text-left"
                  >
                    <span>
                      <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal/10 text-teal ring-1 ring-teal/30">
                        <Icon name={p.icon} />
                      </span>
                      <span className="block text-xs font-semibold tracking-[0.2em] text-teal">0{i + 1}</span>
                      <span className="mt-2 block font-display text-2xl font-bold leading-tight">{p.title}</span>
                    </span>
                    <span className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 transition-transform duration-500 lg:hidden ${isActive ? "rotate-45" : ""}`} aria-hidden="true">
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                  </button>
                  <p className="relative mt-4 text-[15px] leading-relaxed text-mist">{p.summary}</p>
                  <AnimatePresence initial={false}>
                    {isActive ? (
                      <motion.div
                        id={`pillar-${p.id}`}
                        key="detail"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        className="relative overflow-hidden lg:mt-auto"
                      >
                        <p className="pt-5 text-[15px] leading-relaxed text-white/90">{p.detail}</p>
                        <Link href={`/services?pillar=${p.id}`} className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-teal-light hover:text-white">
                          See services <Arrow />
                        </Link>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </Container>
    </section>
  );
}
