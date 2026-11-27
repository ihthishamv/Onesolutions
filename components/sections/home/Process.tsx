"use client";

import { useEffect, useRef } from "react";
import { Container, Eyebrow } from "@/components/ui/Button";
import { howWeWork as steps } from "@/content/site";

/**
 * Scroll-pinned three-step timeline (GSAP ScrollTrigger, loaded lazily).
 * Desktop: section pins while a line draws across the steps.
 * Mobile: no pin, a vertical line scrubs with scroll.
 * Reduced motion: static.
 */
export function Process() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.querySelectorAll<HTMLElement>("[data-step]").forEach((s) => s.setAttribute("data-on", "true"));
      return;
    }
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
      const stepsEls = gsap.utils.toArray<HTMLElement>("[data-step]", el);

      const setActive = (progress: number) => {
        stepsEls.forEach((s, i) => s.setAttribute("data-on", String(i === 0 || progress >= i / stepsEls.length)));
      };

      mm.add("(min-width: 1024px) and (pointer: fine)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el.querySelector("[data-pin]"),
            start: "top top",
            end: "+=160%",
            pin: true,
            scrub: 0.6,
            onUpdate: (self) => setActive(self.progress),
          },
        });
        tl.fromTo(el.querySelector("[data-line-h]"), { scaleX: 0 }, { scaleX: 1, ease: "none" });
      });

      mm.add("(max-width: 1023px), (pointer: coarse)", () => {
        gsap.fromTo(
          el.querySelector("[data-line-v]"),
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.querySelector("[data-list]"),
              start: "top 70%",
              end: "bottom 60%",
              scrub: 0.5,
              onUpdate: (self) => setActive(self.progress),
            },
          },
        );
      });

      window.setTimeout(() => ScrollTrigger.refresh(), 1200);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={root} className="relative" aria-labelledby="process-title">
      <div data-pin className="relative flex items-center overflow-hidden py-24 desk:min-h-screen desk:py-0">
        <div className="bg-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,transparent,black_20%,black_80%,transparent)]" aria-hidden="true" />
        <Container className="relative">
          <div className="max-w-2xl">
            <Eyebrow>{steps.eyebrow}</Eyebrow>
            <h2 id="process-title" className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              {steps.heading}
            </h2>
          </div>

          <div data-list className="relative mt-16 lg:mt-24">
            {/* Horizontal line (desktop) */}
            <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-white/10 lg:block" aria-hidden="true">
              <div data-line-h className="h-full origin-left bg-gradient-to-r from-teal to-teal-light shadow-[0_0_12px_#14b8a6]" />
            </div>
            {/* Vertical line (mobile) */}
            <div className="absolute bottom-0 left-[27px] top-0 w-px bg-white/10 lg:hidden" aria-hidden="true">
              <div data-line-v className="h-full w-full origin-top bg-gradient-to-b from-teal to-teal-light" />
            </div>

            <ol className="relative grid gap-12 lg:grid-cols-3 lg:gap-10">
              {steps.steps.map((s) => (
                <li key={s.n} data-step data-on="false" className="group flex gap-6 lg:block">
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 bg-navy font-display text-sm font-bold text-mist transition-all duration-500 group-data-[on=true]:border-teal group-data-[on=true]:bg-teal group-data-[on=true]:text-navy group-data-[on=true]:shadow-[0_0_30px_rgba(20,184,166,0.6)]">
                    {s.n}
                  </span>
                  <div className="transition-all duration-700 lg:mt-10 desk:translate-y-4 desk:opacity-70 group-data-[on=true]:translate-y-0 group-data-[on=true]:opacity-100">
                    <h3 className="font-display text-2xl font-bold sm:text-3xl">{s.title}</h3>
                    <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-mist">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </div>
    </section>
  );
}
