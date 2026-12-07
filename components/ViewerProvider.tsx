"use client";
import { createContext, useCallback, useContext, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { otherWorks } from "@/content/site";
import { WorkEnquiry } from "@/components/WorkEnquiry";

const Ctx = createContext<{ open: (i: number) => void }>({ open: () => {} });
export const useViewer = () => useContext(Ctx);

export function ViewerProvider({ children }: { children: React.ReactNode }) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [cur, setCur] = useState(0);
  const n = otherWorks.length;

  const open = useCallback((i: number) => {
    // Commit the selected artwork before the native dialog becomes visible.
    flushSync(() => setCur(((i % n) + n) % n));
    const dialog = dlg.current;
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }, [n]);

  const go = (d: number) => {
    flushSync(() => setCur((c) => (c + d + n) % n));
    if (dlg.current) dlg.current.scrollTop = 0;
  };
  const p = otherWorks[cur];

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <dialog
        ref={dlg}
        className="viewer"
        aria-label="Artwork viewer"
        autoFocus
        onClick={(e) => { if (e.target === dlg.current) dlg.current?.close(); }}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(-1);
          if (e.key === "ArrowRight") go(1);
        }}
      >
        <button
          className="viewer-close"
          type="button"
          aria-label="Close artwork viewer"
          onClick={() => dlg.current?.close()}
        >
          <span aria-hidden="true">×</span>
        </button>
        <div className="viewer-grid">
          <div className="viewer-img">
            {otherWorks.map((piece, index) => (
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
              <h3>{p.title}</h3>
              <dl className="specs">
                <div><dt>Medium</dt><dd>{p.medium}</dd></div>
                <div><dt>Year</dt><dd>{p.year}</dd></div>
                {p.dimensions && <div><dt>Dimensions</dt><dd>{p.dimensions}</dd></div>}
                {p.price && <div><dt>Price</dt><dd>{p.price}</dd></div>}
              </dl>
              <WorkEnquiry title={p.title} />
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
