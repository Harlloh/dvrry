"use client";
import { useEffect, useRef } from "react";

/** Tapered line that bends toward the pointer, echoing the stroke in the logo. */
export function Blade() {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);

  useEffect(() => {
    const el = svg.current, p = path.current;
    if (!el || !p) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let by = 70, bx = 500, tby = 70, tbx = 500, active = false, id = 0;

    const draw = () => {
      const th = 1.6 + Math.abs(by - 70) * 0.03;
      p.setAttribute(
        "d",
        `M0 70 Q${bx.toFixed(1)} ${(by - th).toFixed(2)} 1000 70 Q${bx.toFixed(1)} ${(by + th).toFixed(2)} 0 70Z`
      );
    };
    const loop = (ts: number) => {
      if (!active) {
        tby = 70 + Math.sin(ts / 2400) * 4;
        tbx = 500 + Math.sin(ts / 3700) * 140;
      }
      by += (tby - by) * 0.09;
      bx += (tbx - bx) * 0.09;
      draw();
      id = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      active = true;
      tbx = ((e.clientX - r.left) / r.width) * 1000;
      tby = 70 + ((e.clientY - r.top) / r.height - 0.5) * 2 * 120;
    };
    const leave = () => { active = false; };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    if (reduce) draw(); else id = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(id);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <svg ref={svg} className="blade" viewBox="0 0 1000 140" preserveAspectRatio="none" aria-hidden="true">
      <path ref={path} d="M0 70 Q500 68 1000 70 Q500 72 0 70Z" />
    </svg>
  );
}
