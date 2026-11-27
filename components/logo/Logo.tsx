"use client";

import { useRef } from "react";
import { LogoMark } from "./LogoMark";
import { playLogoAnimation } from "./playLogoAnimation";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`whitespace-nowrap font-display font-bold tracking-tight leading-none ${className}`}>
      One <span className="font-medium text-teal">Solutions</span>
    </span>
  );
}

type LogoButtonProps = {
  /** Tailwind size classes for the mark, e.g. "h-9 w-9" */
  markClassName?: string;
  withWordmark?: boolean;
  wordmarkClassName?: string;
  className?: string;
  /** Called right after the animation starts */
  onActivate?: () => void;
  label?: string;
};

/** The full logo (mark + wordmark) as a button that plays the signature animation. */
export function LogoButton({
  markClassName = "h-9 w-9",
  withWordmark = true,
  wordmarkClassName = "text-lg",
  className = "",
  onActivate,
  label = "One Solutions – home",
}: LogoButtonProps) {
  const ref = useRef<SVGSVGElement>(null);
  return (
    <button
      type="button"
      aria-label={label}
      data-cursor="grow"
      onClick={() => {
        playLogoAnimation(ref.current);
        onActivate?.();
      }}
      className={`logo-hover group inline-flex items-center gap-2.5 rounded-lg ${className}`}
    >
      <LogoMark ref={ref} className={markClassName} />
      {withWordmark ? <Wordmark className={wordmarkClassName} /> : null}
    </button>
  );
}
