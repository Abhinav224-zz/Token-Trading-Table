export function Skeleton({ className = "h-4 w-full", shimmer = false }: { className?: string; shimmer?: boolean }) {
  if (shimmer) {
    return (
      <div
        className={`relative overflow-hidden rounded-md bg-zinc-800 ${className}`}
      >
        <div className="absolute inset-0 -translate-x-full animate-[shimmer_1.2s_infinite] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <style>{`@keyframes shimmer { 100% { transform: translateX(100%); } }`}</style>
      </div>
    );
  }
  return <div className={`animate-pulse rounded-md bg-zinc-200 dark:bg-zinc-800 ${className}`} />;
}
