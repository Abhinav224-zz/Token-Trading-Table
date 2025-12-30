"use client";
import { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tabs({ value, onValueChange, items, className }: { value: string; onValueChange: (v: string) => void; items: { value: string; label: ReactNode }[]; className?: string }) {
  return (
    <div className={cn("flex gap-1 rounded-md border border-zinc-200 p-1 dark:border-zinc-800", className)}>
      {items.map((it) => (
        <button
          key={it.value}
          onClick={() => onValueChange(it.value)}
          className={cn(
            "rounded-sm px-3 py-1.5 text-sm font-medium transition-colors",
            value === it.value
              ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
              : "text-zinc-600 hover:bg-zinc-100 dark:text-zinc-300 dark:hover:bg-zinc-800"
          )}
        >
          {it.label}
        </button>
      ))}
    </div>
  );
}
