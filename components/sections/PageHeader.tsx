import { RevealText } from "@/components/motion/Reveal";
import { Container, Eyebrow } from "@/components/ui/Button";

export function PageHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <section className="relative overflow-hidden pt-40 pb-16 sm:pt-48 sm:pb-20">
      <div className="bg-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" aria-hidden="true" />
      <div className="pointer-events-none absolute -top-40 right-0 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.2),transparent_68%)]" aria-hidden="true" />
      <Container className="relative">
        <Eyebrow>{eyebrow}</Eyebrow>
        <RevealText as="h1" text={title} className="max-w-4xl font-display text-[clamp(2.1rem,8vw,4.5rem)] font-bold leading-[1.05] tracking-tight" />
        {sub ? <p className="mt-7 max-w-2xl text-lg leading-relaxed text-mist">{sub}</p> : null}
      </Container>
    </section>
  );
}
