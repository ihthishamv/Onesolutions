"use client";

import { useEffect, useRef } from "react";
import { LOGO_PULSE_EVENT, type LogoPulseDetail } from "@/components/logo/playLogoAnimation";

type P = { x: number; y: number; vx: number; vy: number; ox: number; oy: number; r: number };
type Pulse = { x: number; y: number; t: number };

/**
 * Lightweight 2D canvas workflow network. Nodes drift, connect when close,
 * lean toward the mouse and ripple outward when the logo is clicked.
 * Pauses when off-screen or when the tab is hidden.
 */
export default function NetworkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Phones/tablets: fewer nodes, lower pixel density and shorter links keep it well above 60fps.
    const touch = !window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    let w = 0,
      h = 0,
      dpr = 1,
      pts: P[] = [],
      raf = 0,
      running = true,
      last = performance.now();
    const mouse = { x: -9999, y: -9999, active: false };
    const pulses: Pulse[] = [];
    const LINK = touch ? 105 : 130;
    let lastW = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      // Mobile browsers resize the viewport height when the address bar shows/hides while scrolling.
      // Ignore height-only changes so the network does not reset (that looked like a blink).
      if (touch && lastW && Math.abs(rect.width - lastW) < 2 && pts.length) return;
      lastW = rect.width;
      dpr = Math.min(window.devicePixelRatio || 1, touch ? 1.5 : 2);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round(Math.min(touch ? 42 : 90, Math.max(24, (w * h) / (touch ? 17000 : 15000))));
      pts = Array.from({ length: count }, () => {
        const x = Math.random() * w;
        const y = Math.random() * h;
        return { x, y, ox: x, oy: y, vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.18, r: Math.random() * 1.6 + 0.8 };
      });
    };

    const draw = (now: number) => {
      const dt = Math.min(now - last, 50) / 16.67;
      last = now;
      ctx.clearRect(0, 0, w, h);

      for (let i = pulses.length - 1; i >= 0; i--) {
        pulses[i].t += dt * 14;
        if (pulses[i].t > Math.max(w, h) * 1.2) pulses.splice(i, 1);
      }

      for (const p of pts) {
        if (!reduce) {
          p.ox += p.vx * dt;
          p.oy += p.vy * dt;
          if (p.ox < -20) p.ox = w + 20;
          if (p.ox > w + 20) p.ox = -20;
          if (p.oy < -20) p.oy = h + 20;
          if (p.oy > h + 20) p.oy = -20;
        }
        let tx = p.ox,
          ty = p.oy;
        if (mouse.active) {
          const dx = mouse.x - p.ox,
            dy = mouse.y - p.oy;
          const d = Math.hypot(dx, dy);
          if (d < 200) {
            const f = (1 - d / 200) * 26;
            tx += (dx / (d || 1)) * f;
            ty += (dy / (d || 1)) * f;
          }
        }
        for (const pu of pulses) {
          const dx = p.ox - pu.x,
            dy = p.oy - pu.y;
          const d = Math.hypot(dx, dy);
          const band = Math.abs(d - pu.t);
          if (band < 70) {
            const f = (1 - band / 70) * 22 * Math.max(0, 1 - pu.t / (Math.max(w, h) * 1.2));
            tx += (dx / (d || 1)) * f;
            ty += (dy / (d || 1)) * f;
          }
        }
        p.x += (tx - p.x) * 0.12 * dt;
        p.y += (ty - p.y) * 0.12 * dt;
      }

      // links
      ctx.lineWidth = 1;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j];
          const dx = a.x - b.x,
            dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < LINK * LINK) {
            const alpha = (1 - Math.sqrt(d2) / LINK) * 0.32;
            ctx.strokeStyle = `rgba(20,184,166,${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // nodes
      for (const p of pts) {
        let glow = 0;
        if (mouse.active) glow = Math.max(0, 1 - Math.hypot(mouse.x - p.x, mouse.y - p.y) / 180);
        for (const pu of pulses) {
          const band = Math.abs(Math.hypot(p.x - pu.x, p.y - pu.y) - pu.t);
          if (band < 60) glow = Math.max(glow, 1 - band / 60);
        }
        ctx.fillStyle = glow > 0.05 ? `rgba(94,234,212,${0.45 + glow * 0.55})` : "rgba(148,180,200,0.45)";
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r + glow * 1.6, 0, Math.PI * 2);
        ctx.fill();
      }

      // pulse rings
      for (const pu of pulses) {
        const life = Math.max(0, 1 - pu.t / (Math.max(w, h) * 1.2));
        ctx.strokeStyle = `rgba(20,184,166,${life * 0.35})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(pu.x, pu.y, pu.t, 0, Math.PI * 2);
        ctx.stroke();
      }

      if (running) raf = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running && raf) return;
      running = true;
      last = performance.now();
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.y > 0 && mouse.y < r.height;
    };
    const onLeave = () => (mouse.active = false);
    const onPulse = (e: Event) => {
      const { x, y } = (e as CustomEvent<LogoPulseDetail>).detail;
      const r = canvas.getBoundingClientRect();
      if (y < r.top - 200 || y > r.bottom + 200) return;
      pulses.push({ x: x - r.left, y: y - r.top, t: 0 });
      start();
    };

    resize();
    raf = requestAnimationFrame(draw);

    const io = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()));
    io.observe(canvas);
    const onVis = () => (document.hidden ? stop() : start());
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener(LOGO_PULSE_EVENT, onPulse);

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener(LOGO_PULSE_EVENT, onPulse);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full" />;
}
