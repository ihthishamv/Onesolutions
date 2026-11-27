"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Arrow, Icon } from "@/components/ui/Icon";
import { Container, Eyebrow } from "@/components/ui/Button";
import { industries } from "@/content/site";

/**
 * Industries: GSAP-pinned horizontal scroll on desktop,
 * native swipe carousel with scroll-snap on touch / small screens.
 */
export function IndustriesStrip() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = root.current;
    const tr = track.current;
    if (!el || !tr) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      // Stop the mobile address bar (which changes the viewport height) from re-laying out every trigger.
      ScrollTrigger.config({ ignoreMobileResize: true });
      const mm = gsap.matchMedia();
      ctx = mm;
      mm.add("(min-width: 1024px) and (pointer: fine)", () => {
        const distance = () => tr.scrollWidth - window.innerWidth + 64;
        gsap.to(tr, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
      });
      window.setTimeout(() => ScrollTrigger.refresh(), 1200);
    })();
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative flex flex-col justify-center overflow-hidden py-24 desk:min-h-screen" aria-labelledby="industries-title">
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <Eyebrow>Industries</Eyebrow>
            <h2 id="industries-title" className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Built on real operations experience.
            </h2>
          </div>
          <Link href="/industries" className="inline-flex items-center gap-2 text-sm font-semibold text-teal-light hover:text-white">
            All industries <Arrow />
          </Link>
        </div>
      </Container>

      <ul
        ref={track}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] desk:w-max desk:snap-none desk:overflow-visible desk:pr-16"
        aria-label="Industries we serve"
      >
        {industries.map((ind, i) => (
          <li key={ind.slug} className="w-[82vw] shrink-0 snap-start sm:w-[380px] lg:w-[400px]">
            <Link
              href={`/industries#${ind.slug}`}
              className="group relative flex h-[360px] flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-gradient-to-br from-navy-800 to-navy-900 p-8 transition-colors duration-500 hover:border-teal/50"
            >
              <div className="bg-grid pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true" />
              <div className="pointer-events-none absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.3),transparent_68%)] opacity-50 transition-opacity duration-700 group-hover:opacity-100" aria-hidden="true" />
              <div className="relative flex items-center justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/10 text-teal ring-1 ring-teal/30 transition-transform duration-500 group-hover:scale-110">
                  <Icon name={ind.icon} className="h-7 w-7" />
                </span>
                <span className="font-display text-5xl font-bold text-white/[0.07]" aria-hidden="true">
                  0{i + 1}
                </span>
              </div>
              <h3 className="relative mt-auto font-display text-3xl font-bold">{ind.title}</h3>
              <p className="relative mt-3 text-[15px] leading-relaxed text-mist">{ind.focus}</p>
              <span className="relative mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal-light">
                Explore <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
