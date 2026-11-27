import type { ReactNode } from "react";
import type { IconName } from "@/content/site";

/** Simple custom line icons (24×24, stroke = currentColor). No third-party logos. */
const paths: Record<IconName, ReactNode> = {
  systems: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <path d="M17.5 14v7M14 17.5h7" />
    </>
  ),
  data: (
    <>
      <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
      <path d="M4.5 5.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6" />
      <path d="M4.5 11.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6" />
    </>
  ),
  automation: (
    <>
      <circle cx="5" cy="12" r="2.2" />
      <circle cx="19" cy="5" r="2.2" />
      <circle cx="19" cy="19" r="2.2" />
      <path d="M7 11l10-5M7 13l10 5" />
      <path d="M12 3.5l1 2.2 2.2 1-2.2 1-1 2.2-1-2.2-2.2-1 2.2-1z" />
    </>
  ),
  governance: (
    <>
      <path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6z" />
      <path d="M8.5 12l2.5 2.5 4.5-5" />
    </>
  ),
  process: (
    <>
      <rect x="2.5" y="4" width="6" height="5" rx="1" />
      <rect x="15.5" y="4" width="6" height="5" rx="1" />
      <rect x="9" y="15" width="6" height="5" rx="1" />
      <path d="M8.5 6.5h7M18.5 9v3.5H12V15M5.5 9v3.5H12" />
    </>
  ),
  apps: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 8.5h18M7 13h4M7 16.5h7" />
      <circle cx="16.5" cy="14.5" r="2" />
    </>
  ),
  integration: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="4" cy="5" r="2" />
      <circle cx="20" cy="5" r="2" />
      <circle cx="4" cy="19" r="2" />
      <circle cx="20" cy="19" r="2" />
      <path d="M5.5 6.5l4.3 3.3M18.5 6.5l-4.3 3.3M5.5 17.5l4.3-3.3M18.5 17.5l-4.3-3.3" />
    </>
  ),
  workplace: (
    <>
      <rect x="3" y="4" width="18" height="12" rx="2" />
      <path d="M8 20h8M12 16v4" />
      <path d="M7 8h4v4H7zM13.5 8.5h4M13.5 11.5h3" />
    </>
  ),
  bi: (
    <>
      <path d="M3 20h18" />
      <rect x="5" y="11" width="3" height="7" rx="0.6" />
      <rect x="10.5" y="7" width="3" height="11" rx="0.6" />
      <rect x="16" y="4" width="3" height="14" rx="0.6" />
    </>
  ),
  managed: (
    <>
      <path d="M20 12a8 8 0 1 1-2.4-5.7" />
      <path d="M20 4v4.5h-4.5" />
      <path d="M12 8v4l2.5 2" />
    </>
  ),
  aviation: (
    <path d="M10.5 13.5L3 11l1.5-1.5 8 .5 4.5-5c.8-.8 2.2-.8 3 0s.8 2.2 0 3l-5 4.5.5 8L14 22l-2.5-7.5-3.5 3V20l-1.5 1-1.5-3.5L1.5 16l1-1.5H5z" />
  ),
  logistics: (
    <>
      <path d="M2.5 6h11v10h-11z" />
      <path d="M13.5 9.5H18l3.5 3.5v3h-8z" />
      <circle cx="6.5" cy="17.5" r="1.8" />
      <circle cx="17.5" cy="17.5" r="1.8" />
    </>
  ),
  manpower: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 20c0-3.3 2.5-5.5 5.5-5.5s5.5 2.2 5.5 5.5" />
      <circle cx="17" cy="9" r="2.3" />
      <path d="M15.5 14.2c3 .1 5 2.2 5 5.3" />
    </>
  ),
  facilities: (
    <>
      <path d="M4 21V5l8-2v18M12 8l8 2.5V21M2.5 21h19" />
      <path d="M7 8h2M7 11.5h2M7 15h2M15 13h2M15 16.5h2" />
    </>
  ),
  manufacturing: (
    <>
      <path d="M2.5 21V11l5 3v-3l5 3v-3l5 3V4h4v17z" />
      <path d="M6 18h2M11 18h2M16 18h2" />
    </>
  ),
  sme: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8.5 7V5a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2M3 12.5h18M12 11v3" />
    </>
  ),
  power: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <path d="M9.5 16.5v-9h3.2a2.6 2.6 0 0 1 0 5.2H9.5" />
    </>
  ),
  fabric: (
    <>
      <path d="M12 3l8.5 4.5L12 12 3.5 7.5z" />
      <path d="M3.5 12L12 16.5 20.5 12M3.5 16.5L12 21l8.5-4.5" />
    </>
  ),
  m365: (
    <>
      <path d="M4 7.5L12 3l8 4.5v9L12 21l-8-4.5z" />
      <path d="M12 12l8-4.5M12 12L4 7.5M12 12v9" />
    </>
  ),
  azure: (
    <>
      <path d="M6.5 18.5a4 4 0 0 1-.6-8 6 6 0 0 1 11.6 1.3 3.4 3.4 0 0 1 .5 6.7z" />
      <path d="M9.5 15l2.5-2.5 2.5 2.5" />
    </>
  ),
};

export function Icon({ name, className = "h-6 w-6", strokeWidth = 1.6 }: { name: IconName; className?: string; strokeWidth?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export function Arrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}
