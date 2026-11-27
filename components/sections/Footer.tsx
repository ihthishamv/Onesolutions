import Link from "next/link";
import { LogoMark } from "@/components/logo/LogoMark";
import { Wordmark } from "@/components/logo/Logo";
import { Container } from "@/components/ui/Button";
import { pillars, site } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-white/[0.07] bg-navy-900 pt-20 pb-10">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
      <Container className="relative">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="One Solutions – home">
              <LogoMark className="h-10 w-10" />
              <Wordmark className="text-xl" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist">{site.tagline}. Independent practice based in {site.location.city}, {site.location.country}.</p>
          </div>

          <nav aria-label="Quick links" className="md:col-span-2">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">Company</h2>
            <ul className="space-y-3 text-sm">
              {[{ label: "Home", href: "/" }, ...site.nav].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-mist transition-colors hover:text-teal-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services" className="md:col-span-3">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">Services</h2>
            <ul className="space-y-3 text-sm">
              {pillars.map((p) => (
                <li key={p.id}>
                  <Link href={`/services?pillar=${p.id}`} className="text-mist transition-colors hover:text-teal-light">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-white">Contact</h2>
            <ul className="space-y-3 text-sm text-mist">
              <li>Email: {site.contact.email}</li>
              <li>Phone: {site.contact.phone}</li>
              <li>WhatsApp: {site.contact.whatsapp}</li>
              <li>
                {site.location.city}, {site.location.country}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/[0.07] pt-8 text-xs text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <p>Independent consultancy. Microsoft product names are trademarks of Microsoft Corporation.</p>
        </div>
      </Container>
    </footer>
  );
}
