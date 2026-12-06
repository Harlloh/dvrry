import { expedition } from "@/content/site";

export function Ticker() {
  const items = [...expedition.works.map((w) => w.name), expedition.title];
  // Two copies so the loop is seamless at -50%.
  const run = [...items, ...items];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {run.map((t, i) => <span key={i}>{t}</span>)}
      </div>
    </div>
  );
}
