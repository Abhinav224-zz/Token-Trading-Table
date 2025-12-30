import { NextResponse } from "next/server";

// Mock seed tokens across categories
const names = [
  { name: "Axiom", symbol: "AXM" },
  { name: "Nova", symbol: "NOVA" },
  { name: "Quark", symbol: "QRK" },
  { name: "Vortex", symbol: "VTX" },
  { name: "Flux", symbol: "FLX" },
  { name: "Helix", symbol: "HLX" },
  { name: "Pulse", symbol: "PLS" },
  { name: "Orbit", symbol: "ORB" },
  { name: "Photon", symbol: "PHN" },
  { name: "Vector", symbol: "VEC" },
];

function makeId(idx: number, cat: string) {
  return `${cat}-${idx}`;
}

export function GET() {
  const cats: Array<"new" | "final" | "migrated"> = ["new", "final", "migrated"];
  const data = cats.flatMap((cat, ci) =>
    names.map((n, i) => {
      const base = 1 + (i + 1) * (ci + 1) * 0.1;
      const price = +(base + Math.random()).toFixed(4);
      const changePct = +((Math.random() - 0.5) * 10).toFixed(2);
      const volume24h = Math.floor(100000 * Math.random() * (ci + 1));
      const marketCap = Math.floor(200000 + Math.random() * 900000) / (ci + 1);
      const liquidity = Math.floor(10000 + Math.random() * 90000);
      const txnsBuy = Math.floor(50 + Math.random() * 1000);
      const txnsSell = Math.floor(20 + Math.random() * 900);
      const txns24h = txnsBuy + txnsSell;
      const up = Math.floor(Math.random() * 30);
      const down = Math.floor(Math.random() * 30);
      const win = Math.floor(Math.random() * 50);
      const loss = Math.floor(Math.random() * 50);
      const sparkline = Array.from({ length: 24 }, () => +(base + (Math.random() - 0.5) * 0.5).toFixed(3));
      const thumbnailUrl = `https://api.dicebear.com/8.x/shapes/svg?seed=${encodeURIComponent(n.name)}&backgroundType=gradientLinear&radius=50`;

      return {
        id: makeId(i, cat),
        name: n.name,
        symbol: n.symbol,
        price,
        changePct,
        volume24h,
        category: cat,
        marketCap,
        liquidity,
        txns24h,
        txnsBuySell: { buy: txnsBuy, sell: txnsSell },
        tokenInfo: { up, down, win, loss },
        sparkline,
        thumbnailUrl,
      };
    })
  );
  return NextResponse.json({ data }, { headers: { "cache-control": "no-store" } });
}
