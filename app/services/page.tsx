import type { Metadata } from "next";
import { Suspense } from "react";
import { CTA } from "@/components/sections/CTA";
import { PageHeader } from "@/components/sections/PageHeader";
import { ServicesExplorer, ServicesExplorerView } from "@/components/sections/services/ServicesExplorer";
import { Container } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Nine Microsoft service lines across four pillars: business systems, data and intelligence, automation and AI, and governance and managed services.",
  alternates: { canonical: "/services" },
  openGraph: { url: "/services", title: "Services | One Solutions" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="Nine service lines. Four pillars. One partner."
        sub="From process consulting to data platforms, automation and long-term managed services, all on the Microsoft stack."
      />
      <section className="pb-12">
        <Container>
          <Suspense fallback={<ServicesExplorerView />}>
            <ServicesExplorer />
          </Suspense>
        </Container>
      </section>
      <CTA />
    </>
  );
}
