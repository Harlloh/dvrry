"use client";
import { useRef, useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const link = useRef<HTMLAnchorElement>(null);
  const [msg, setMsg] = useState("");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMsg("Copied");
      setTimeout(() => setMsg(""), 2000);
    } catch {
      if (link.current) {
        const range = document.createRange();
        range.selectNodeContents(link.current);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      setMsg("Selected. Press copy to finish");
    }
  };

  return (
    <>
      <a ref={link} className="mail" href={`mailto:${email}`}>{email}</a>
      <div className="copy">
        <button type="button" onClick={copy}>Copy address</button>
        <output aria-live="polite">{msg}</output>
      </div>
    </>
  );
}
