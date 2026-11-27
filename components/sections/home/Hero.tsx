"use client";

import dynamic from "next/dynamic";
import { LogoButton } from "@/components/logo/Logo";
import { ButtonLink, Container } from "@/components/ui/Button";
import { hero } from "@/content/site";

const NetworkCanvas = dynamic(() => import("./NetworkCanvas"), { ssr: false });

export function Hero() {
  const words = hero.headline.split(" ");
  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16" aria-labelledby="hero-title">
      {/* Background */}
      <div className="absolute inset-0 -z-10" aria-hidden="true">
        <div className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
        <NetworkCanvas />
        <div className="absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.26),transparent_68%)]" />
        <div className="absolute -left-40 bottom-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(13,148,136,0.2),transparent_68%)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-navy" />
      </div>

      <Container className="grid items-center gap-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="hero-fade mb-6 inline-flex items-center gap-2 rounded-full border border-teal/30 bg-teal/[0.07] px-4 py-1.5 text-xs font-medium tracking-wide text-teal-light">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="font-display text-[clamp(2.1rem,9vw,4.5rem)] font-bold leading-[1.04] tracking-tight" aria-label={hero.headline}>
            {words.map((w, i) => (
              <span key={i} aria-hidden="true">
                <span className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-bottom">
                  <span className={`hero-word inline-block ${i >= words.length - 2 ? "text-gradient" : ""}`} style={{ animationDelay: `calc(var(--hero-delay) + ${i * 0.06}s)` }}>
                    {w}
                  </span>
                </span>
                {i < words.length - 1 ? " " : null}
              </span>
            ))}
          </h1>
          <p className="hero-fade mt-7 max-w-xl text-lg leading-relaxed text-mist" style={{ animationDelay: "calc(var(--hero-delay) + 0.45s)" }}>
            {hero.sub}
          </p>
          <div className="hero-fade mt-10 flex flex-wrap gap-4" style={{ animationDelay: "calc(var(--hero-delay) + 0.6s)" }}>
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="ghost">
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>

        <div className="hero-fade relative mx-auto flex aspect-square w-56 items-center justify-center sm:w-72 lg:col-span-5 lg:w-full lg:max-w-[440px]" style={{ animationDelay: "calc(var(--hero-delay) + 0.3s)" }}>
          <div className="absolute inset-0 rounded-full border border-teal/15" aria-hidden="true" />
          <div className="absolute inset-[12%] rounded-full border border-dashed border-teal/20 motion-safe:animate-[spin_40s_linear_infinite]" aria-hidden="true" />
          <div className="absolute inset-[24%] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.25),transparent_68%)]" aria-hidden="true" />
          <LogoButton withWordmark={false} markClassName="h-full w-full" className="relative z-10 h-[56%] w-[56%] justify-center rounded-full" />
          <p className="absolute -bottom-2 text-center text-xs text-mist/80" aria-hidden="true">
            Click the mark
          </p>
        </div>
      </Container>

      <a href="#problem" className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-xs text-mist desk:flex">
        Scroll
        <span className="block h-10 w-px overflow-hidden bg-white/15" aria-hidden="true">
          <span className="block h-4 w-px bg-teal motion-safe:animate-[scrollcue_1.8s_ease-in-out_infinite]" />
        </span>
      </a>
    </section>
  );
}
