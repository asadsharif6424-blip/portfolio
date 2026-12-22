"use client";
import { useEffect, useRef } from "react";

export function Network() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current, g = c?.getContext("2d");
    if (!c || !g) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, frame = 0;
    const mouse = { x: -999, y: -999 };
    const dots = Array.from({ length: 55 }, () => ({ x: Math.random(), y: Math.random(), dx: (Math.random() - .5) * .0006, dy: (Math.random() - .5) * .0006 }));
    const draw = () => {
      g.clearRect(0, 0, w, h);
      dots.forEach((a, i) => {
        if (!still) { a.x = (a.x + a.dx + 1) % 1; a.y = (a.y + a.dy + 1) % 1; }
        g.fillStyle = "#60a5fa99"; g.fillRect(a.x * w, a.y * h, 2, 2);
        for (const b of [...dots.slice(i + 1).map((d) => ({ x: d.x * w, y: d.y * h })), mouse]) {
          const d = Math.hypot(a.x * w - b.x, a.y * h - b.y);
          if (d < 130) { g.strokeStyle = `rgba(139,92,246,${(1 - d / 130) * .35})`; g.beginPath(); g.moveTo(a.x * w, a.y * h); g.lineTo(b.x, b.y); g.stroke(); }
        }
      });
      if (!still) frame = requestAnimationFrame(draw);
    };
    const size = () => { w = c.width = c.offsetWidth; h = c.height = c.offsetHeight; if (still) draw(); };
    const move = (e: PointerEvent) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    size(); if (!still) draw();
    addEventListener("resize", size); addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", size); removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
