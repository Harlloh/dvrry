"use client";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { exhibition, site } from "@/content/site";

const ROMAN = ["I", "II", "III", "IV", "V"];

/** Every piece in display order. The index here is what the rest of the page passes to open(). */
export const flatPieces = exhibition.works.flatMap((wk) =>
  wk.pieces.map((p, pi) => ({ wk, p, pi }))
);

const Ctx = createContext<{ open: (i: number) => void }>({ open: () => {} });
export const useViewer = () => useContext(Ctx);

export function ViewerProvider({ children }: { children: React.ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(0);
  const n = flatPieces.length;

  const open = useCallback((i: number) => {
    // Commit the selected artwork before the native dialog becomes visible.
    flushSync(() => setCur(((i % n) + n) % n));
    if (dlg.current && !dlg.current.open) dlg.current.showModal();
  }, [n]);

  const go = (d: number) => setCur((c) => (c + d + n) % n);
  const { wk, p, pi } = flatPieces[cur];
  const multi = wk.pieces.length > 1;

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <dialog
        ref={dlg}
        className="viewer"
        aria-label="Artwork viewer"
        onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
      >
        <div className="viewer-grid">
          <div className="viewer-img">
            {flatPieces.map(({ p: piece }, index) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={piece.src}
                src={piece.src}
                alt={piece.alt}
                hidden={index !== cur}
                loading="eager"
                fetchPriority="low"
                width={1200}
                height={1607}
              />
            ))}
          </div>
          <div className="viewer-info">
            <div>
              <span className="label">
                {wk.name}{multi ? `, ${ROMAN[pi]} of ${ROMAN[wk.pieces.length - 1]}` : ""}
              </span>
              <h3>{p.title}</h3>
              <dl className="specs">
                {wk.details.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
              </dl>
              <a className="viewer-enquiry" href={site.whatsapp} target="_blank" rel="noopener noreferrer">Ask about {p.title} on WhatsApp</a>
            </div>
            <div className="viewer-nav">
              <button type="button" onClick={() => go(-1)}>Previous</button>
              <button type="button" onClick={() => go(1)}>Next</button>
              <button type="button" onClick={() => dlg.current?.close()}>Close</button>
              <span className="count-note">{cur + 1} of {n}</span>
            </div>
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
