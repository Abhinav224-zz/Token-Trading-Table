import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="mb-6 h-8 w-48 rounded bg-zinc-100 dark:bg-zinc-900" />
      <div className="mb-4 h-10 w-72 rounded bg-zinc-100 dark:bg-zinc-900" />
      <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="space-y-2">
          {Array.from({ length: 10 }).map((_, i) => (
            <Skeleton key={i} className="h-10 w-full" />
          ))}
        </div>
      </div>
    </main>
  );
}
