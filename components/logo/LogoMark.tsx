import { forwardRef, type SVGProps } from "react";

/**
 * The One Solutions mark: the "1" inside a continuous workflow loop,
 * with a node in the gap for each automated step.
 * Layered in groups so each part can be animated independently.
 */
export const LogoMark = forwardRef<SVGSVGElement, SVGProps<SVGSVGElement> & { title?: string }>(
  function LogoMark({ className = "", title, ...props }, ref) {
    return (
      <svg
        ref={ref}
        viewBox="0 0 200 200"
        className={`logo-mark overflow-visible ${className}`}
        role={title ? "img" : undefined}
        aria-hidden={title ? undefined : true}
        focusable="false"
        {...props}
      >
        {title ? <title>{title}</title> : null}
        <g className="lm-spin">
          <g className="lm-ring-g">
            <path
              className="lm-ring"
              d="M135 39.4 A70 70 0 1 1 87.8 31.1"
              fill="none"
              stroke="#14B8A6"
              strokeWidth="14"
              strokeLinecap="round"
              pathLength={1}
            />
          </g>
          <g className="lm-orbit">
            <circle className="lm-node" cx="112.2" cy="31.1" r="8" fill="#FFFFFF" />
          </g>
        </g>
        <g className="lm-one">
          <path d="M96 62 H112 V138 H96 V80 L82 87 V71 Z" fill="#FFFFFF" />
        </g>
      </svg>
    );
  },
);

/** Static SVG string of the mark, used for icons and OG images. */
export const logoMarkSvg = (bg?: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">${
    bg ? `<rect width="200" height="200" rx="44" fill="${bg}"/>` : ""
  }<path d="M135 39.4 A70 70 0 1 1 87.8 31.1" fill="none" stroke="#14B8A6" stroke-width="14" stroke-linecap="round"/><circle cx="112.2" cy="31.1" r="8" fill="#FFFFFF"/><path d="M96 62 H112 V138 H96 V80 L82 87 V71 Z" fill="#FFFFFF"/></svg>`;
