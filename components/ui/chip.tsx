import { cn } from "@/lib/cn";

export function Chip({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "success" | "danger";
  className?: string;
}) {
  const tones = {
    neutral: "bg-zinc-800 text-zinc-300 border border-zinc-700",
    success: "bg-emerald-900/30 text-emerald-300 border border-emerald-800/60",
    danger: "bg-rose-900/30 text-rose-300 border border-rose-800/60",
  } as const;
  return (
    <span className={cn("inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px]", tones[tone], className)}>
      {children}
    </span>
  );
}
