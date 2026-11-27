/**
 * Signature logo click animation, built on the Web Animations API
 * so it runs on the compositor and needs no animation library.
 *
 * 1. Ring un-draws and re-draws while rotating 360°
 * 2. Node leaves the gap, orbits once and springs back
 * 3. The "1" pulses with a teal glow
 * 4. Shockwave + burst of connected workflow nodes
 * 5. Broadcasts `os:logo-pulse` so the hero background can react
 */

export const LOGO_PULSE_EVENT = "os:logo-pulse";
export type LogoPulseDetail = { x: number; y: number };

const running = new WeakSet<SVGSVGElement>();

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function playLogoAnimation(svg: SVGSVGElement | null): number {
  if (!svg || running.has(svg)) return 0;
  const rect = svg.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;

  window.dispatchEvent(new CustomEvent<LogoPulseDetail>(LOGO_PULSE_EVENT, { detail: { x: cx, y: cy } }));

  const one = svg.querySelector<SVGGElement>(".lm-one");

  if (prefersReducedMotion()) {
    one?.animate([{ opacity: 1 }, { opacity: 0.4 }, { opacity: 1 }], { duration: 500 });
    return 500;
  }

  running.add(svg);
  const DURATION = 1800;
  const ring = svg.querySelector<SVGPathElement>(".lm-ring");
  const ringG = svg.querySelector<SVGGElement>(".lm-ring-g");
  const orbit = svg.querySelector<SVGGElement>(".lm-orbit");
  const node = svg.querySelector<SVGCircleElement>(".lm-node");

  // 1. Ring: un-draw → re-draw while rotating
  if (ring) {
    ring.style.strokeDasharray = "1 1";
    ring.animate(
      [
        { strokeDashoffset: 0, easing: "cubic-bezier(0.65,0,0.35,1)" },
        { strokeDashoffset: -0.98, offset: 0.45, easing: "cubic-bezier(0.65,0,0.35,1)" },
        { strokeDashoffset: -2 },
      ],
      { duration: DURATION * 0.85 },
    ).onfinish = () => {
      ring.style.strokeDasharray = "";
    };
  }
  ringG?.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], {
    duration: DURATION * 0.85,
    easing: "cubic-bezier(0.65,0,0.35,1)",
  });

  // 2. Node orbits once, then springs back into the gap
  orbit?.animate(
    [
      { transform: "rotate(0deg)" },
      { transform: "rotate(-14deg)", offset: 0.12 },
      { transform: "rotate(372deg)", offset: 0.72, easing: "ease-out" },
      { transform: "rotate(354deg)", offset: 0.84 },
      { transform: "rotate(363deg)", offset: 0.93 },
      { transform: "rotate(360deg)" },
    ],
    { duration: DURATION, easing: "cubic-bezier(0.45,0,0.2,1)" },
  );
  node?.animate(
    [
      { filter: "drop-shadow(0 0 0 #14b8a6)" },
      { filter: "drop-shadow(0 0 8px #5eead4) drop-shadow(0 0 18px #14b8a6)", offset: 0.3 },
      { filter: "drop-shadow(0 0 0 #14b8a6)" },
    ],
    { duration: DURATION },
  );

  // 3. The "1" pulses with a glow
  one?.animate(
    [
      { transform: "scale(1)", filter: "drop-shadow(0 0 0 rgba(20,184,166,0))" },
      { transform: "scale(1.15)", filter: "drop-shadow(0 0 12px rgba(20,184,166,0.95))", offset: 0.35 },
      { transform: "scale(1)", filter: "drop-shadow(0 0 0 rgba(20,184,166,0))" },
    ],
    { duration: 700, delay: 250, easing: "cubic-bezier(0.34,1.56,0.64,1)" },
  );

  // 4. Shockwave and workflow burst
  spawnBurst(cx, cy, Math.max(rect.width, 28));

  window.setTimeout(() => running.delete(svg), DURATION);
  return DURATION;
}

const SVG_NS = "http://www.w3.org/2000/svg";

function el<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, String(v));
  return node;
}

function spawnBurst(x: number, y: number, logoSize: number) {
  const scale = Math.min(Math.max(logoSize / 40, 1), 1.7);
  const R = 150 * scale;
  const size = R * 2 + 60;
  const svg = el("svg", {
    width: size,
    height: size,
    viewBox: `${-size / 2} ${-size / 2} ${size} ${size}`,
    "aria-hidden": "true",
  });
  Object.assign(svg.style, {
    position: "fixed",
    left: `${x - size / 2}px`,
    top: `${y - size / 2}px`,
    pointerEvents: "none",
    zIndex: "90",
    overflow: "visible",
  } satisfies Partial<CSSStyleDeclaration>);

  // Shockwave rings
  for (let i = 0; i < 2; i++) {
    const ring = el("circle", { r: R * 0.9, fill: "none", stroke: "#14B8A6", "stroke-width": 2 / scale + 1 });
    ring.style.transformOrigin = "0 0";
    svg.appendChild(ring);
    ring.animate(
      [
        { transform: "scale(0.12)", opacity: 0.85, strokeWidth: 6 },
        { transform: "scale(1)", opacity: 0, strokeWidth: 0.5 },
      ],
      { duration: 900 + i * 300, delay: i * 140, easing: "cubic-bezier(0.16,1,0.3,1)", fill: "both" },
    );
  }

  // Burst nodes
  const count = 10;
  const pts = Array.from({ length: count }, (_, i) => {
    const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.45;
    const d = R * (0.5 + Math.random() * 0.42);
    return { x: Math.cos(a) * d, y: Math.sin(a) * d };
  });

  const lines = el("g", {});
  svg.appendChild(lines);
  const pairs: [number, number][] = [];
  for (let i = 0; i < count; i++) {
    pairs.push([i, (i + 1) % count]);
    if (i % 3 === 0) pairs.push([i, (i + 4) % count]);
  }
  pairs.forEach(([a, b], idx) => {
    const line = el("line", {
      x1: pts[a].x,
      y1: pts[a].y,
      x2: pts[b].x,
      y2: pts[b].y,
      stroke: "#5EEAD4",
      "stroke-width": 1.2,
      "stroke-opacity": 0.7,
      pathLength: 1,
      "stroke-dasharray": "1 1",
      "stroke-dashoffset": 1,
    });
    lines.appendChild(line);
    line.animate(
      [
        { strokeDashoffset: 1, opacity: 1 },
        { strokeDashoffset: 0, opacity: 1, offset: 0.45 },
        { strokeDashoffset: 0, opacity: 1, offset: 0.75 },
        { strokeDashoffset: 0, opacity: 0 },
      ],
      { duration: 1300, delay: 380 + idx * 22, easing: "ease-out", fill: "both" },
    );
  });

  pts.forEach((p, i) => {
    const dot = el("circle", { r: i % 3 === 0 ? 4.5 : 3, fill: i % 4 === 0 ? "#FFFFFF" : "#14B8A6" });
    svg.appendChild(dot);
    dot.animate(
      [
        { transform: "translate(0px,0px) scale(0.2)", opacity: 0 },
        { transform: `translate(${p.x}px,${p.y}px) scale(1)`, opacity: 1, offset: 0.35 },
        { transform: `translate(${p.x * 1.04}px,${p.y * 1.04}px) scale(1)`, opacity: 1, offset: 0.78 },
        { transform: `translate(${p.x * 1.12}px,${p.y * 1.12}px) scale(0.4)`, opacity: 0 },
      ],
      { duration: 1750, delay: i * 18, easing: "cubic-bezier(0.16,1,0.3,1)", fill: "both" },
    );
  });

  document.body.appendChild(svg);
  window.setTimeout(() => svg.remove(), 2300);
}
