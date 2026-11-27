"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { scrollToTarget } from "@/components/motion/SmoothScroll";
import { Icon } from "@/components/ui/Icon";
import { pillars, services, type PillarId } from "@/content/site";

type Filter = "all" | PillarId;

/** Reads ?pillar= from the URL (client only). */
export function ServicesExplorer() {
  const params = useSearchParams();
  const p = params.get("pillar");
  const initial: Filter = p && pillars.some((x) => x.id === p) ? (p as Filter) : "all";
  return <ServicesExplorerView key={initial} initial={initial} />;
}

/** Server-renderable explorer (used as the Suspense fallback too). */
export function ServicesExplorerView({ initial = "all" }: { initial?: Filter }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [current, setCurrent] = useState<string>(services[0].id);

  const visible = useMemo(() => (filter === "all" ? services : services.filter((s) => s.pillar === filter)), [filter]);

  // Track the section in view for the sticky menu
  useEffect(() => {
    const els = visible.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [visible]);

  const tabs: { id: Filter; label: string }[] = [{ id: "all", label: "All services" }, ...pillars.map((p) => ({ id: p.id as Filter, label: p.title }))];

  const choose = (id: Filter) => {
    setFilter(id);
    const url = new URL(window.location.href);
    if (id === "all") url.searchParams.delete("pillar");
    else url.searchParams.set("pillar", id);
    window.history.replaceState(null, "", url);
  };

  return (
    <div>
      {/* Filter tabs */}
      <div role="tablist" aria-label="Filter services by pillar" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
        {tabs.map((t) => {
          const on = filter === t.id;
          const count = t.id === "all" ? services.length : services.filter((s) => s.pillar === t.id).length;
          return (
            <button
              key={t.id}
              role="tab"
              aria-selected={on}
              aria-controls="services-panel"
              onClick={(e) => {
                choose(t.id);
                e.currentTarget.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
              }}
              className={`relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${on ? "text-navy" : "text-mist hover:text-white"}`}
            >
              {on ? <motion.span layoutId="svc-tab" className="absolute inset-0 rounded-full bg-teal" transition={{ type: "spring", stiffness: 400, damping: 34 }} /> : null}
              <span className="relative">
                {t.label} <span className={on ? "text-navy/70" : "text-mist/70"}>· {count}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        {/* Sticky side menu */}
        <nav aria-label="Service lines" className="hidden lg:col-span-4 lg:block">
          <div className="sticky top-28">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-mist">Service lines</p>
            <ul className="space-y-1 border-l border-white/10">
              <AnimatePresence initial={false}>
                {visible.map((s) => {
                  const on = current === s.id;
                  return (
                    <motion.li key={s.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, transition: { duration: 0.1 } }} transition={{ duration: 0.3 }}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scrollToTarget(`#${s.id}`, -110);
                        }}
                        aria-current={on ? "true" : undefined}
                        className={`relative -ml-px flex gap-3 border-l py-2.5 pl-5 pr-2 text-sm transition-colors ${
                          on ? "border-teal text-white" : "border-transparent text-mist hover:text-white"
                        }`}
                      >
                        <span className={`font-display text-xs font-bold ${on ? "text-teal" : "text-mist/70"}`}>{String(s.n).padStart(2, "0")}</span>
                        {s.title}
                      </a>
                    </motion.li>
                  );
                })}
              </AnimatePresence>
            </ul>
          </div>
        </nav>

        {/* Service sections */}
        <div id="services-panel" role="tabpanel" className="lg:col-span-8">
          {/* One keyed wrapper fades out/in on filter change. Cheap opacity/transform only,
              no layout animation (that caused jank and flashes on phones). */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            >
            {visible.map((s) => {
              const pillar = pillars.find((p) => p.id === s.pillar)!;
              return (
                <section
                  key={s.id}
                  id={s.id}
                  aria-labelledby={`${s.id}-title`}
                  className={`relative mb-8 scroll-mt-28 overflow-hidden rounded-3xl border p-7 sm:p-10 ${
                    s.highlight ? "border-teal/50 bg-gradient-to-br from-teal/[0.14] via-navy-800 to-navy-900 shadow-[0_30px_80px_-40px_rgba(20,184,166,0.6)]" : "border-white/[0.08] bg-navy-800/50"
                  }`}
                >
                  {s.highlight ? <div className="bg-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" /> : null}
                  <div className="relative">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${s.highlight ? "bg-teal text-navy" : "bg-teal/10 text-teal ring-1 ring-teal/30"}`}>
                        <Icon name={s.icon} />
                      </span>
                      <span className="font-display text-sm font-bold text-teal">{String(s.n).padStart(2, "0")}</span>
                      <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-mist">{pillar.title}</span>
                      {s.label ? (
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold ${s.highlight ? "bg-teal text-navy" : "bg-white/[0.06] text-teal-light"}`}>{s.label}</span>
                      ) : null}
                    </div>
                    <h2 id={`${s.id}-title`} className="mt-6 font-display text-2xl font-bold leading-tight sm:text-3xl">
                      {s.title}
                    </h2>
                    <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-mist">{s.intro}</p>
                    <ul className="mt-7 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                      {s.items.map((it) => (
                        <li key={it} className="flex gap-3 text-[15px] leading-snug text-white/90">
                          <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />
                          {it}
                        </li>
                      ))}
                    </ul>
                    {s.technology ? (
                      <p className="mt-8 border-t border-white/10 pt-5 text-sm text-mist">
                        <span className="font-semibold text-white">Technology:</span> {s.technology}
                      </p>
                    ) : null}
                  </div>
                </section>
              );
            })}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
