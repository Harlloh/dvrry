"use client";
import { useViewer } from "./ViewerProvider";

export function OpenButton({ index, label, children }: { index: number; label: string; children: React.ReactNode }) {
  const { open } = useViewer();
  return (
    <button className="slot-btn" type="button" aria-label={`View ${label} larger`} onClick={() => open(index)}>
      {children}
    </button>
  );
}
