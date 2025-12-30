"use client";
import { memo, useMemo } from "react";

export const Sparkline = memo(function Sparkline({
  data,
  width = 120,
  height = 32,
  stroke = "#6ee7b7",
}: {
  data: number[];
  width?: number;
  height?: number;
  stroke?: string;
}) {
  const path = useMemo(() => {
    if (!data || data.length === 0) return "";
    const w = width;
    const h = height;
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const step = w / (data.length - 1);
    const pts = data.map((v, i) => {
      const x = i * step;
      const y = h - ((v - min) / range) * h;
      return `${i === 0 ? "M" : "L"}${x.toFixed(2)},${y.toFixed(2)}`;
    });
    return pts.join(" ");
  }, [data, width, height]);

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path d={path} fill="none" stroke={stroke} strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
});
