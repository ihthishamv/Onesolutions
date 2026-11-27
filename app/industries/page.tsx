import type { Metadata } from "next";
import Link from "next/link";
import { Reveal, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { CTA } from "@/components/sections/CTA";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { industries } from "@/content/site";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Microsoft systems, data and automation for aviation, logistics, manpower, facilities management, manufacturing and SMEs in the UAE.",
  alternates: { canonical: "/industries" },
  openGraph: { url: "/industries", title: "Industries | One Solutions" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Solutions shaped by real operations."
        sub="We know these industries from the inside. Here are the problems we see most, and how we solve them."
      />

      <Container>
        <nav aria-label="Jump to industry" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-10 sm:mx-0 sm:flex-wrap sm:px-0">
          {industries.map((ind) => (
            <Link key={ind.slug} href={`#${ind.slug}`} className="shrink-0 rounded-full border border-white/10 px-4 py-2 text-sm text-mist transition-colors hover:border-teal hover:text-white">
              {ind.title}
            </Link>
          ))}
        </nav>

        <div className="space-y-8 pb-12">
          {industries.map((ind, i) => (
            <section key={ind.slug} id={ind.slug} aria-labelledby={`${ind.slug}-title`} className="scroll-mt-28">
              <Reveal>
                <div className="grid gap-10 overflow-hidden rounded-3xl border border-white/[0.08] bg-navy-800/50 p-7 sm:p-10 lg:grid-cols-12">
                  <div className="lg:col-span-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-teal/10 text-teal ring-1 ring-teal/30">
                        <Icon name={ind.icon} className="h-7 w-7" />
                      </span>
                      <span className="font-display text-sm font-bold text-teal">0{i + 1}</span>
                    </div>
                    <h2 id={`${ind.slug}-title`} className="mt-6 font-display text-3xl font-bold">
                      {ind.title}
                    </h2>
                    <p className="mt-2 text-sm font-medium text-teal-light">{ind.focus}</p>
                    <p className="mt-5 text-[15px] leading-relaxed text-mist">{ind.intro}</p>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                    <div className="rounded-2xl border border-white/[0.06] bg-navy-900/60 p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-mist">Typical problems</h3>
                      <Stagger as="ul" className="mt-5 space-y-3">
                        {ind.problems.map((p) => (
                          <StaggerItem as="li" key={p} className="flex gap-3 text-[15px] leading-snug text-white/85">
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" aria-hidden="true" />
                            {p}
                          </StaggerItem>
                        ))}
                      </Stagger>
                    </div>
                    <div className="rounded-2xl border border-teal/25 bg-teal/[0.06] p-6">
                      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Example solutions</h3>
                      <Stagger as="ul" className="mt-5 space-y-3">
                        {ind.solutions.map((s) => (
                          <StaggerItem as="li" key={s} className="flex gap-3 text-[15px] leading-snug text-white">
                            <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-teal shadow-[0_0_8px_#14b8a6]" aria-hidden="true" />
                            {s}
                          </StaggerItem>
                        ))}
                      </Stagger>
                    </div>
                    <p className="text-xs text-mist sm:col-span-2">[CASE STUDY: {ind.title}]</p>
                  </div>
                </div>
              </Reveal>
            </section>
          ))}
        </div>
      </Container>
      <CTA />
    </>
  );
}
