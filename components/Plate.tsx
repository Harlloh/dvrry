/** Generated placeholder art: tapered strokes on dark. Deterministic per seed. */
export function Plate({ seed: s0, w, h }: { seed: number; w: number; h: number }) {
  let seed = ((s0 + 3) * 9301) % 233280;
  const r = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const n = 2 + (s0 % 3);
  const strokes = Array.from({ length: n }, () => {
    const x0 = r() * w * 0.2, y0 = h * (0.2 + r() * 0.6);
    const x1 = w - r() * w * 0.2, y1 = h * (0.2 + r() * 0.6);
    const cx = w * (0.2 + r() * 0.6), cy = h * r();
    const th = 2 + r() * 7;
    const o = 0.55 + r() * 0.45;
    return {
      d: `M${x0} ${y0} Q${cx} ${cy - th} ${x1} ${y1} Q${cx} ${cy + th} ${x0} ${y0}Z`,
      o: o.toFixed(2),
    };
  });
  const ring = { cx: w * (0.3 + r() * 0.4), cy: h * (0.3 + r() * 0.4), r: w * (0.12 + r() * 0.18) };
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width={w} height={h} fill="#0d0d0b" />
      <circle {...ring} fill="none" stroke="#ebe8e0" strokeWidth="1.5" opacity=".5" />
      {strokes.map((p, i) => (
        <path key={i} d={p.d} fill="#ebe8e0" opacity={p.o} />
      ))}
    </svg>
  );
}
