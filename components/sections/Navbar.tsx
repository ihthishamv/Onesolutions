"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { LogoButton } from "@/components/logo/Logo";
import { getLenis, scrollToTarget } from "@/components/motion/SmoothScroll";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    // No body overflow toggling: on iOS Safari that forces a relayout that made the menu blink.
    // The menu is opaque and blocks touch scrolling itself (touch-none + overscroll-contain).
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const onLogo = () => {
    setOpen(false);
    if (pathname === "/") scrollToTarget(0);
    else router.push("/");
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[80] [transform:translateZ(0)]">
        {/* Background fades with opacity only (never toggles backdrop-filter, which flickers on iOS Safari).
            Blur is desktop-only; phones get a near-solid background, which is cheaper and steadier. */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 border-b border-white/[0.06] bg-navy/95 transition-opacity duration-300 md:bg-navy/75 md:backdrop-blur-xl ${
            scrolled || open ? "opacity-100" : "opacity-0"
          }`}
        />
        <nav aria-label="Main" className="relative mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <LogoButton onActivate={onLogo} markClassName="h-9 w-9" wordmarkClassName="text-lg" />

          <ul className="hidden items-center gap-1 lg:flex">
            {site.nav.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                      active ? "text-white" : "text-mist hover:text-white"
                    }`}
                  >
                    {active ? (
                      <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/[0.07]" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                    ) : null}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="hidden lg:block">
            <ButtonLink href="/contact" className="!min-h-10 !px-5 !py-2 text-sm">
              Book a consultation
            </ButtonLink>
          </div>

          <button
            ref={toggleRef}
            type="button"
            className="relative z-[90] flex h-11 w-11 items-center justify-center rounded-full border border-white/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-5" aria-hidden="true">
              <span className={`absolute left-0 block h-0.5 w-5 rounded bg-white transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 block h-0.5 w-5 rounded bg-white transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-2.5"}`} />
            </span>
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[79] flex touch-none flex-col overscroll-contain bg-navy-900 px-6 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-28 lg:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="bg-grid pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />
            <ul className="relative flex flex-col gap-2">
              {[{ label: "Home", href: "/" }, ...site.nav].map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: 0.08 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="flex items-baseline gap-4 py-2 font-display text-4xl font-bold text-white"
                  >
                    <span className="font-sans text-sm font-medium text-teal">0{i + 1}</span>
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <motion.div
              className="relative mt-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.3 }}
            >
              <ButtonLink href="/contact" block className="w-full justify-center">
                Book a consultation
              </ButtonLink>
              <p className="mt-6 text-sm text-mist">
                {site.location.city}, {site.location.country}
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
