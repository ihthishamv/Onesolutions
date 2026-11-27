import Link from "next/link";
import type { ReactNode } from "react";
import { Magnetic } from "@/components/motion/Magnetic";
import { Arrow } from "./Icon";

type Variant = "primary" | "ghost" | "dark";

const styles: Record<Variant, string> = {
  primary: "bg-teal text-navy hover:bg-teal-light shadow-[0_10px_40px_-10px_rgba(20,184,166,0.7)]",
  ghost: "border border-white/20 text-white hover:border-teal hover:text-teal-light bg-white/[0.04]",
  dark: "bg-navy text-white hover:bg-navy-700",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  arrow = true,
  className = "",
  block = false,
}: {
  block?: boolean;
  href: string;
  children: ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Magnetic className={block ? "w-full" : ""}>
      <Link
        href={href}
        className={`group inline-flex min-h-12 items-center gap-2 rounded-full px-6 py-3 text-[15px] font-semibold transition-colors duration-300 ${styles[variant]} ${className}`}
      >
        {children}
        {arrow ? <Arrow className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /> : null}
      </Link>
    </Magnetic>
  );
}

export function Eyebrow({ children, tone = "dark" }: { children: ReactNode; tone?: "dark" | "light" }) {
  return (
    <p
      className={`mb-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] ${
        tone === "dark" ? "text-teal" : "text-teal-dark"
      }`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${tone === "dark" ? "bg-teal" : "bg-teal-dark"}`} aria-hidden="true" />
      {children}
    </p>
  );
}

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
}
