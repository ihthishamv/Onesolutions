import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { ContactForm } from "@/components/sections/contact/ContactForm";
import { Container } from "@/components/ui/Button";
import { contactPage, site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a consultation with One Solutions, Microsoft technology consulting in Dubai, UAE.",
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact", title: "Contact | One Solutions" },
};

function whatsappHref() {
  const digits = site.contact.whatsapp.replace(/\D/g, "");
  const text = encodeURIComponent("Hello One Solutions, I would like to book a consultation.");
  return digits ? `https://wa.me/${digits}?text=${text}` : `https://wa.me/?text=${text}`;
}

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title={contactPage.heading} sub={contactPage.sub} />
      <section className="pb-28" aria-label="Contact form and details">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ContactForm />
          </div>
          <aside className="space-y-5 lg:col-span-4">
            <a
              href={whatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-4 rounded-3xl border border-[#25D366]/30 bg-[#25D366]/[0.08] p-6 transition-colors hover:border-[#25D366]/70"
            >
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#25D366] text-navy">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
                  <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
                </svg>
              </span>
              <span>
                <span className="block font-display text-lg font-bold">Chat on WhatsApp</span>
                <span className="block text-sm text-mist">{site.contact.whatsapp}</span>
              </span>
            </a>

            <div className="rounded-3xl border border-white/[0.08] bg-navy-800/60 p-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-teal">Contact details</h2>
              <dl className="mt-5 space-y-4 text-[15px]">
                <div>
                  <dt className="text-sm text-mist">Email</dt>
                  <dd className="font-medium">{site.contact.email}</dd>
                </div>
                <div>
                  <dt className="text-sm text-mist">Phone</dt>
                  <dd className="font-medium">{site.contact.phone}</dd>
                </div>
                <div>
                  <dt className="text-sm text-mist">Location</dt>
                  <dd className="font-medium">
                    {site.location.city}, {site.location.country}
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
