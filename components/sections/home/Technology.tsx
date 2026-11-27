import { RevealText, Stagger, StaggerItem } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { Container, Eyebrow } from "@/components/ui/Button";
import { technology } from "@/content/site";

export function Technology() {
  return (
    <section className="relative bg-paper py-24 text-navy sm:py-32" aria-labelledby="tech-title">
      <Container>
        <div className="max-w-3xl">
          <Eyebrow tone="light">{technology.eyebrow}</Eyebrow>
          <RevealText id="tech-title" text={technology.heading} className="font-display text-3xl font-bold leading-tight tracking-tight sm:text-5xl" />
        </div>

        <Stagger className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {technology.tiles.map((t, i) => (
            <StaggerItem
              key={t.title}
              as="article"
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white p-7 shadow-[0_20px_50px_-30px_rgba(11,31,58,0.35)] transition-all duration-500 hover:-translate-y-1.5 hover:border-teal-dark/40 hover:shadow-[0_30px_60px_-30px_rgba(13,148,136,0.5)]"
            >
              <div className="absolute right-6 top-6 font-display text-sm font-bold text-navy/20" aria-hidden="true">
                0{i + 1}
              </div>
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-teal transition-transform duration-500 group-hover:rotate-[-6deg] group-hover:scale-105">
                <Icon name={t.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-7 font-display text-2xl font-bold">{t.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-slate">{t.body}</p>
              <ul className="mt-6 flex flex-wrap gap-2 pt-1">
                {t.tools.map((tool) => (
                  <li key={tool} className="rounded-full border border-navy/10 bg-paper px-3 py-1 text-xs font-medium text-navy">
                    {tool}
                  </li>
                ))}
              </ul>
              <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-teal-dark to-teal transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-8 text-xs text-slate">{technology.note}</p>
      </Container>
    </section>
  );
}
