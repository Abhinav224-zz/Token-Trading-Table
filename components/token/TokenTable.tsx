"use client";
import { useState, useMemo, memo } from "react";
import { useAppDispatch, useAppSelector } from "@/store";
import { setSort, SortKey, TokenRow } from "@/store/slices/tokens";
import { Tooltip } from "@/components/ui/tooltip";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import Image from "next/image";
import { Sparkline } from "@/components/charts/Sparkline";
import { Chip } from "@/components/ui/chip";
import { Popover } from "@/components/ui/popover";
import { formatCurrency, formatInt, formatPct } from "@/lib/format";

function HeaderCell({ label, k }: { label: string; k: SortKey }) {
  const sortKey = useAppSelector((s) => s.tokens.sortKey);
  const sortDir = useAppSelector((s) => s.tokens.sortDir);
  const dispatch = useAppDispatch();
  const active = sortKey === k;
  const arrow = active ? (sortDir === "asc" ? "▲" : "▼") : "";
  return (
    <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide text-zinc-400">
      <button
        className="inline-flex items-center gap-1 hover:text-zinc-200"
        onClick={() => dispatch(setSort({ key: k }))}
        aria-label={`Sort by ${label}`}
      >
        <Tooltip content={`Sort by ${label}`}>{label}</Tooltip>
        <span className="text-[10px] opacity-70">{arrow}</span>
      </button>
    </th>
  );
}

const Row = memo(function Row({ t }: { t: TokenRow }) {
  const [open, setOpen] = useState(false);
  const [pulse, setPulse] = useState(false);

  // pulse on each price change to smooth color transition
  // This simplistic approach can be enhanced via a previous price ref
  // but we keep it performant and GC-free
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  useMemo(() => {
    setPulse(true);
    const id = setTimeout(() => setPulse(false), 500);
    return () => clearTimeout(id);
  }, [t.price]);

  const changeClass = t.changePct >= 0 ? "text-emerald-400" : "text-rose-400";
  const pulseClass = pulse ? (t.changePct >= 0 ? "bg-emerald-950/20" : "bg-rose-950/20") : "";

  return (
    <tr className={cn("table-row border-b border-zinc-800/80 transition-colors", pulseClass)}>
      <td className="px-3 py-2 text-sm text-zinc-100">
        <div className="flex items-center gap-3">
          <div className="relative h-8 w-8 overflow-hidden rounded-md">
            {t.thumbnailUrl ? (
              <Image src={t.thumbnailUrl} alt={t.name} fill className="object-cover" />
            ) : (
              <div className="h-full w-full rounded-md bg-zinc-700" />
            )}
          </div>
          <div>
            <button className="font-medium hover:underline" onClick={() => setOpen(true)}>{t.name}</button>
            <div className="text-xs text-zinc-500">{t.symbol}</div>
          </div>
        </div>
      </td>
      <td className="px-3 py-2 text-sm">
        <div className="flex items-center gap-3">
          <Sparkline data={t.sparkline ?? [t.price]} width={100} height={28} stroke={t.changePct >= 0 ? "#22c55e" : "#ef4444"} />
          <div className="min-w-20 text-right">
            <div className="tabular-nums text-zinc-200">{formatCurrency(t.marketCap)}</div>
            <div className="text-[11px] tabular-nums text-zinc-500">{formatPct(t.changePct)}</div>
          </div>
        </div>
      </td>
      <td className="px-3 py-2 text-sm tabular-nums text-zinc-300">{formatCurrency(t.liquidity)}</td>
      <td className="px-3 py-2 text-sm tabular-nums text-zinc-300">{formatCurrency(t.volume24h)}</td>
      <td className="px-3 py-2 text-sm tabular-nums text-zinc-300">
        <div className="text-right">{formatInt(t.txns24h)}</div>
        {t.txnsBuySell && (
          <div className="text-[11px]">
            <span className="text-emerald-400">{formatInt(t.txnsBuySell.buy)}</span>
            <span className="mx-1 text-zinc-600">/</span>
            <span className="text-rose-400">{formatInt(t.txnsBuySell.sell)}</span>
          </div>
        )}
      </td>
      <td className="px-3 py-2 text-sm text-zinc-300">
        <div className="flex flex-wrap items-center justify-end gap-1">
          {t.tokenInfo?.up !== undefined && (
            <Chip tone="success">▲ {t.tokenInfo.up}</Chip>
          )}
          {t.tokenInfo?.down !== undefined && (
            <Chip tone="danger">▼ {t.tokenInfo.down}</Chip>
          )}
          {t.tokenInfo?.win !== undefined && (
            <Chip tone="success">↑ {t.tokenInfo.win}%</Chip>
          )}
          {t.tokenInfo?.loss !== undefined && (
            <Chip tone="danger">↓ {t.tokenInfo.loss}%</Chip>
          )}
        </div>
      </td>
      <td className="px-3 py-2 text-right">
        <div className="inline-flex items-center gap-2">
          <Button variant="primary" size="xs">Buy</Button>
          <Popover
            trigger={<Button variant="ghost" size="xs">•••</Button>}
            content={
              <div className="w-40 text-sm">
                <button className="block w-full rounded px-2 py-1 text-left hover:bg-zinc-800/60">View</button>
                <button className="block w-full rounded px-2 py-1 text-left hover:bg-zinc-800/60">Add to watchlist</button>
                <button className="block w-full rounded px-2 py-1 text-left hover:bg-zinc-800/60">Share</button>
              </div>
            }
          />
        </div>
      </td>

      <Dialog open={open} onClose={() => setOpen(false)} title={`${t.name} (${t.symbol})`}>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>Price</span><span className="tabular-nums">${t.price.toFixed(6)}</span></div>
          <div className="flex justify-between"><span>24h Change</span><span className={changeClass}>{t.changePct.toFixed(2)}%</span></div>
          <div className="flex justify-between"><span>24h Volume</span><span className="tabular-nums">{t.volume24h.toLocaleString()}</span></div>
          <div className="pt-2 text-zinc-500">This is a mock modal for interaction demo.</div>
        </div>
      </Dialog>
    </tr>
  );
});

export function TokenTable({ rows }: { rows: TokenRow[] }) {
  const sortKey = useAppSelector((s) => s.tokens.sortKey);
  const sortDir = useAppSelector((s) => s.tokens.sortDir);

  const sorted = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const dir = sortDir === "asc" ? 1 : -1;
      switch (sortKey) {
        case "name":
          return a.name.localeCompare(b.name) * dir;
        case "price":
          return (a.price - b.price) * dir;
        case "change":
          return (a.changePct - b.changePct) * dir;
        case "volume":
        default:
          return (a.volume24h - b.volume24h) * dir;
      }
    });
    return copy;
  }, [rows, sortKey, sortDir]);

  return (
    <div className="card overflow-hidden rounded-xl shadow-sm">
      <table className="min-w-full">
        <thead>
          <tr className="table-header text-zinc-300">
            <th className="px-3 py-2 text-left text-[11px] font-semibold uppercase tracking-wide">Pair Info</th>
            <HeaderCell label="Market Cap" k="price" />
            <HeaderCell label="Liquidity" k="price" />
            <HeaderCell label="Volume" k="volume" />
            <HeaderCell label="TXNs" k="volume" />
            <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wide">Token info</th>
            <th className="px-3 py-2 text-right text-[11px] font-semibold uppercase tracking-wide">Action</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((t) => (
            <Row key={t.id} t={t} />
          ))}
        </tbody>
      </table>
    </div>
  );
}
