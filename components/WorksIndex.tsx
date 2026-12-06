"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import type { Work } from "@/content/site";
import { useViewer } from "./ViewerProvider";

export function WorksIndex({ works }: { works: Work[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const { open } = useViewer();
  const float = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = float.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let tx = 0, ty = 0, cx = 0, cy = 0, id = 0;
    const place = () => {
      el.style.transform = `translate(${cx + 28}px, ${cy - 150}px) rotate(${((tx - cx) * 0.04).toFixed(2)}deg)`;
    };
    const loop = () => {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      place();
      id = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (reduce) { cx = tx; cy = ty; place(); }
    };
    window.addEventListener("pointermove", move);
    if (!reduce) id = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(id); window.removeEventListener("pointermove", move); };
  }, []);

  const active = hover === null ? null : works[hover];

  return (
    <>
      <ul className="index">
        {works.map((w, i) => (
          <li key={w.title}>
            <a
              className="row"
              href="#works"
              aria-label={`${w.title}, ${w.meta}`}
              onPointerMove={(e) => { if (e.pointerType !== "touch") setHover(i); }}
              onPointerLeave={() => setHover(null)}
              onBlur={() => setHover(null)}
              onClick={(e) => {
                e.preventDefault();
                setHover(null);
                open(i);
              }}
            >
              <Image className="row-thumb" src={w.src} alt="" width={64} height={80} />
              <span className="t">{w.title}</span>
              <span className="m">{w.meta}</span>
            </a>
          </li>
        ))}
      </ul>
      <div ref={float} className={`plate-float${active ? " show" : ""}`} aria-hidden="true">
        {active && <Image src={active.src} alt="" fill sizes="240px" style={{ objectFit: "cover" }} />}
      </div>
    </>
  );
}
