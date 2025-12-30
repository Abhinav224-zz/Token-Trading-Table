"use client";
import { Tabs } from "@/components/ui/tabs";
import { TokenTable } from "@/components/token/TokenTable";
import { Skeleton } from "@/components/ui/skeleton";
import { useTokens } from "@/hooks/useTokens";
import { useAppDispatch, useAppSelector } from "@/store";
import { setActiveCategory } from "@/store/slices/tokens";

function TableSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-zinc-200 bg-white p-3 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-3 h-6 w-40 rounded bg-zinc-100 dark:bg-zinc-900" />
      <div className="space-y-2">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-10 w-full" />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const dispatch = useAppDispatch();
  const active = useAppSelector((s) => s.tokens.activeCategory);
  const { dataByCategory, isLoading, isError, error } = useTokens();

  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-8 md:py-12">
      <header className="mb-6 flex flex-col items-start gap-3 md:flex-row md:items-center md:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight">Token Discovery</h1>
        <Tabs
          value={active}
          onValueChange={(v) => dispatch(setActiveCategory(v as any))}
          items={[
            { value: "new", label: "New pairs" },
            { value: "final", label: "Final Stretch" },
            { value: "migrated", label: "Migrated" },
          ]}
        />
      </header>
      {isLoading && <TableSkeleton />}
      {isError && (
        <div className="rounded-md border border-rose-200 bg-rose-50 p-4 text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
          Failed to load tokens: {(error as Error)?.message}
        </div>
      )}
      {!isLoading && !isError && <TokenTable rows={dataByCategory} />}
    </main>
  );
}
