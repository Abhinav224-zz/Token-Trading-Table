"use client";
import { ReactNode, useEffect, useRef, useState } from "react";

export function Popover({ trigger, content, align = "start" }: { trigger: ReactNode; content: ReactNode; align?: "start" | "center" | "end" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current) return;
      if (!ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onDoc);
    return () => document.removeEventListener("click", onDoc);
  }, []);

  const alignClass = align === "center" ? "left-1/2 -translate-x-1/2" : align === "end" ? "right-0" : "left-0";

  return (
    <div ref={ref} className="relative inline-block">
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div className={`absolute z-50 mt-2 min-w-40 ${alignClass} rounded-md border border-zinc-200 bg-white p-2 text-sm shadow-md dark:border-zinc-700 dark:bg-zinc-900`}>{content}</div>
      )}
    </div>
  );
}
