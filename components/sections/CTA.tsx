import { LogoMark } from "@/components/logo/LogoMark";
import { Reveal, RevealText } from "@/components/motion/Reveal";
import { ButtonLink, Container } from "@/components/ui/Button";
import { cta } from "@/content/site";

export function CTA() {
  return (
    <section className="relative py-24 sm:py-32" aria-labelledby="cta-title">
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-teal/25 bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 px-6 py-16 text-center sm:px-16 sm:py-24">
          <div className="bg-grid pointer-events-none absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(20,184,166,0.28),transparent_68%)]" aria-hidden="true" />
          <LogoMark className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 opacity-[0.07] motion-safe:animate-[spin_60s_linear_infinite]" />
          <div className="relative mx-auto max-w-3xl">
            <RevealText id="cta-title" text={cta.heading} className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" />
            <Reveal delay={0.2}>
              <p className="mx-auto mt-6 max-w-xl text-lg text-mist">{cta.body}</p>
              <div className="mt-10 flex justify-center">
                <ButtonLink href={cta.button.href}>{cta.button.label}</ButtonLink>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
