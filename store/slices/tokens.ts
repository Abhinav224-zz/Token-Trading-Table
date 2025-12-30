import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type TokenCategory = "new" | "final" | "migrated";
export type SortKey = "price" | "change" | "volume" | "name";
export type SortDir = "asc" | "desc";

export interface TokenRow {
  id: string;
  name: string;
  symbol: string;
  price: number;
  changePct: number;
  volume24h: number;
  category: TokenCategory;
  // Optional extended fields for richer UI
  marketCap?: number;
  liquidity?: number;
  txns24h?: number;
  txnsBuySell?: { buy: number; sell: number };
  tokenInfo?: { up?: number; down?: number; win?: number; loss?: number };
  thumbnailUrl?: string;
  sparkline?: number[]; // small series for inline chart
}

interface TokensState {
  activeCategory: TokenCategory;
  sortKey: SortKey;
  sortDir: SortDir;
  byId: Record<string, TokenRow>;
  ids: string[];
}

const initialState: TokensState = {
  activeCategory: "new",
  sortKey: "volume",
  sortDir: "desc",
  byId: {},
  ids: [],
};

const tokensSlice = createSlice({
  name: "tokens",
  initialState,
  reducers: {
    setActiveCategory(state, action: PayloadAction<TokenCategory>) {
      state.activeCategory = action.payload;
    },
    setSort(state, action: PayloadAction<{ key: SortKey; dir?: SortDir }>) {
      const { key, dir } = action.payload;
      if (state.sortKey === key && !dir) {
        state.sortDir = state.sortDir === "asc" ? "desc" : "asc";
      } else {
        state.sortKey = key;
        state.sortDir = dir ?? "desc";
      }
    },
    upsertTokens(state, action: PayloadAction<TokenRow[]>) {
      for (const t of action.payload) {
        state.byId[t.id] = t;
        if (!state.ids.includes(t.id)) state.ids.push(t.id);
      }
    },
  },
});

export const { setActiveCategory, setSort, upsertTokens } = tokensSlice.actions;
export default tokensSlice.reducer;
