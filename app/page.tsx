import type { Metadata } from "next";
import { FlowLine } from "@/components/motion/FlowLine";
import { CTA } from "@/components/sections/CTA";
import { Hero } from "@/components/sections/home/Hero";
import { IndustriesStrip } from "@/components/sections/home/Industries";
import { Pillars } from "@/components/sections/home/Pillars";
import { Problem } from "@/components/sections/home/Problem";
import { Process } from "@/components/sections/home/Process";
import { Technology } from "@/components/sections/home/Technology";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Problem />
      <FlowLine variant="left" />
      <Pillars />
      <FlowLine variant="right" />
      <Process />
      <Technology />
      <FlowLine />
      <IndustriesStrip />
      <FlowLine variant="left" />
      <CTA />
    </>
  );
}
