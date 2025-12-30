export const formatInt = (n: number | undefined, fallback = "0") =>
  typeof n === "number" ? n.toLocaleString() : fallback;

export const formatCurrency = (n: number | undefined, currency = "$", fallback = "—") =>
  typeof n === "number" ? `${currency}${n.toLocaleString()}` : fallback;

export const formatPct = (n: number | undefined, digits = 2, fallback = "—") =>
  typeof n === "number" ? `${n.toFixed(digits)}%` : fallback;
