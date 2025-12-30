"use client";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="mx-auto min-h-screen w-full max-w-6xl px-4 py-8 md:py-12">
      <div className="rounded-md border border-rose-200 bg-rose-50 p-4 text-rose-700 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300">
        <div className="text-lg font-semibold">Something went wrong</div>
        <div className="mt-2 text-sm opacity-90">{error.message}</div>
        <button onClick={reset} className="mt-4 rounded bg-zinc-900 px-3 py-1.5 text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-white">
          Try again
        </button>
      </div>
    </main>
  );
}
