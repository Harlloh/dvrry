"use client";
import { useEffect, useState } from "react";

export type Remaining = { days: number; hours: number; minutes: number; seconds: number };

/** Returns null on the server and first paint, so server and client markup match. */
export function useCountdown(target: string): Remaining | null {
  const [left, setLeft] = useState<Remaining | null>(null);
  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => {
      const d = Math.max(0, end - Date.now());
      setLeft({
        days: Math.floor(d / 864e5),
        hours: Math.floor((d % 864e5) / 36e5),
        minutes: Math.floor((d % 36e5) / 6e4),
        seconds: Math.floor((d % 6e4) / 1e3),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);
  return left;
}
