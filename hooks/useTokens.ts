"use client";
import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { useAppDispatch, useAppSelector } from "@/store";
import { TokenRow, upsertTokens } from "@/store/slices/tokens";
import { mockPriceFeed } from "@/lib/mockFeed";

async function fetchTokens(): Promise<TokenRow[]> {
  const res = await fetch("/api/tokens", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch tokens");
  const json = await res.json();
  return json.data as TokenRow[];
}

export function useTokens() {
  const dispatch = useAppDispatch();
  const activeCategory = useAppSelector((s) => s.tokens.activeCategory);

  const query = useQuery({
    queryKey: ["tokens"],
    queryFn: fetchTokens,
  });

  useEffect(() => {
    if (query.data) {
      dispatch(upsertTokens(query.data));
      const seed = query.data.map((t) => ({ id: t.id, price: t.price, changePct: t.changePct, volume24h: t.volume24h }));
      mockPriceFeed.start(seed);
      const unsub = mockPriceFeed.subscribe((msg) => {
        if (msg.type === "price") {
          const updated = msg.payload.map((p) => {
            const base = query.data!.find((t) => t.id === p.id)!;
            return { ...base, ...p } as TokenRow;
          });
          dispatch(upsertTokens(updated));
        }
      });
      return () => {
        unsub();
        mockPriceFeed.stop();
      };
    }
  }, [dispatch, query.data]);

  const dataByCategory = useAppSelector((s) => {
    const all = s.tokens.ids.map((id) => s.tokens.byId[id]);
    return all.filter((t) => t.category === activeCategory);
  });

  return useMemo(
    () => ({ ...query, dataByCategory, activeCategory }),
    [query.data, query.isLoading, query.isError, dataByCategory, activeCategory]
  );
}
