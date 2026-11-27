import type { Metadata } from "next";
import { LogoMark } from "@/components/logo/LogoMark";
import { Reveal, RevealText, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CTA } from "@/components/sections/CTA";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container, Eyebrow } from "@/components/ui/Button";
import { about } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: about.positioning,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about", title: "About | One Solutions" },
};

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow={about.eyebrow} title="Built from the operations floor." sub={about.positioning} />

      <section className="pb-24" aria-labelledby="story-title">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-navy-700 to-navy-900">
                <div className="bg-grid absolute inset-0 opacity-60" aria-hidden="true" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
                  <LogoMark className="h-24 w-24 opacity-40" />
                  <p className="text-sm text-mist">{about.founder.photo}</p>
                </div>
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-900 to-transparent p-6">
                  <p className="font-display text-xl font-bold">{about.founder.name}</p>
                  <p className="text-sm text-teal-light">{about.founder.role}</p>
                </div>
              </div>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Eyebrow>Our story</Eyebrow>
            <RevealText id="story-title" text="Real operations experience in Dubai." className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl" />
            {about.story.map((p, i) => (
              <Reveal key={i} delay={i * 0.08}>
                <p className="mt-6 text-lg leading-relaxed text-mist">{p}</p>
              </Reveal>
            ))}
            <Reveal>
              <p className="mt-6 text-[15px] italic leading-relaxed text-mist">{about.founder.bio}</p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-24 text-navy sm:py-32" aria-labelledby="mission-title">
        <Container>
          <div className="max-w-4xl">
            <Eyebrow tone="light">Mission</Eyebrow>
            <RevealText id="mission-title" text={about.mission} className="font-display text-2xl font-bold leading-snug tracking-tight sm:text-4xl" />
          </div>
          <h2 className="mt-20 text-xs font-semibold uppercase tracking-[0.2em] text-teal-dark">Values</h2>
          <Stagger className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.values.map((v, i) => (
              <StaggerItem key={v.title} className="rounded-3xl border border-navy/10 bg-white p-7 shadow-[0_20px_50px_-30px_rgba(11,31,58,0.35)]">
                <span className="font-display text-sm font-bold text-teal-dark">0{i + 1}</span>
                <h3 className="mt-4 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-slate">{v.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </Container>
      </section>

      <CTA />
    </>
  );
}
