import { exhibition } from "@/content/site";

export function Ticker() {
  const items = [...exhibition.works.map((w) => w.name), exhibition.title];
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
