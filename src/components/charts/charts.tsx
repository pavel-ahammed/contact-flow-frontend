"use client";

import { useId } from "react";
import { cn, formatMoney, formatNumber } from "@/lib/utils";
import type { CategorySlice, FunnelStage, TimeSeriesPoint } from "@/types";

// ---------------------------------------------------------------------------
// Area / line chart
// ---------------------------------------------------------------------------
export function AreaChart({
  data,
  height = 220,
  format = "money",
  color = "var(--primary)",
  className,
}: {
  data: TimeSeriesPoint[];
  height?: number;
  format?: "money" | "number";
  color?: string;
  className?: string;
}) {
  const gradId = useId();
  const width = 600;
  const pad = { top: 16, right: 8, bottom: 28, left: 8 };
  const max = Math.max(...data.map((d) => d.value)) * 1.15 || 1;
  const innerW = width - pad.left - pad.right;
  const innerH = height - pad.top - pad.bottom;
  const x = (i: number) => pad.left + (i / (data.length - 1)) * innerW;
  const y = (v: number) => pad.top + innerH - (v / max) * innerH;

  const line = data.map((d, i) => `${x(i)},${y(d.value)}`).join(" ");
  const area = `${pad.left},${pad.top + innerH} ${line} ${pad.left + innerW},${pad.top + innerH}`;
  const fmt = (v: number) =>
    format === "money"
      ? formatMoney(v, { compact: true })
      : formatNumber(v, true);

  return (
    <div className={cn("w-full", className)}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full"
        preserveAspectRatio="none"
        style={{ height }}
        role="img"
        aria-label="Trend chart"
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.22" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75, 1].map((t) => (
          <line
            key={t}
            x1={pad.left}
            x2={pad.left + innerW}
            y1={pad.top + innerH * t}
            y2={pad.top + innerH * t}
            stroke="var(--border)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />
        ))}
        <polygon points={area} fill={`url(#${gradId})`} />
        <polyline
          points={line}
          fill="none"
          stroke={color}
          strokeWidth="2.5"
          strokeLinejoin="round"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {data.map((d, i) => (
          <circle key={i} cx={x(i)} cy={y(d.value)} r="3" fill={color} />
        ))}
      </svg>
      <div className="mt-1 flex justify-between px-1 text-xs text-subtle-foreground">
        {data.map((d, i) => (
          <span key={i} className="tabular-nums">
            {d.label}
          </span>
        ))}
      </div>
      <div className="sr-only">
        {data.map((d) => `${d.label}: ${fmt(d.value)}`).join(", ")}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Bar chart (single or paired series)
// ---------------------------------------------------------------------------
export function BarChart({
  data,
  height = 220,
  format = "number",
  color = "var(--primary)",
  secondaryColor = "var(--accent)",
  className,
}: {
  data: TimeSeriesPoint[];
  height?: number;
  format?: "money" | "number";
  color?: string;
  secondaryColor?: string;
  className?: string;
}) {
  const max =
    Math.max(...data.flatMap((d) => [d.value, d.secondary ?? 0])) * 1.1 || 1;
  const hasSecondary = data.some((d) => d.secondary != null);
  const fmt = (v: number) =>
    format === "money"
      ? formatMoney(v, { compact: true })
      : formatNumber(v, true);

  return (
    <div className={cn("w-full", className)}>
      <div className="flex items-end gap-2" style={{ height }}>
        {data.map((d, i) => (
          <div
            key={i}
            className="flex flex-1 flex-col items-center justify-end gap-1"
          >
            <div
              className="flex w-full items-end justify-center gap-1"
              style={{ height: height - 24 }}
            >
              <div
                className="w-full max-w-7 rounded-t-md transition-all duration-500"
                style={{
                  height: `${(d.value / max) * 100}%`,
                  background: color,
                }}
                title={fmt(d.value)}
              />
              {hasSecondary && (
                <div
                  className="w-full max-w-7 rounded-t-md transition-all duration-500"
                  style={{
                    height: `${((d.secondary ?? 0) / max) * 100}%`,
                    background: secondaryColor,
                  }}
                  title={fmt(d.secondary ?? 0)}
                />
              )}
            </div>
            <span className="text-xs text-subtle-foreground">{d.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Donut chart
// ---------------------------------------------------------------------------
export function DonutChart({
  data,
  size = 180,
  thickness = 22,
  centerLabel,
  centervalue,
  className,
}: {
  data: CategorySlice[];
  size?: number;
  thickness?: number;
  centerLabel?: string;
  centervalue?: string;
  className?: string;
}) {
  const total = data.reduce((s, d) => s + d.value, 0) || 1;
  const radius = (size - thickness) / 2;
  const circ = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className={cn("flex items-center gap-6", className)}>
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
          role="img"
          aria-label="Distribution"
        >
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="var(--surface-muted)"
            strokeWidth={thickness}
          />
          {data.map((d, i) => {
            const len = (d.value / total) * circ;
            const seg = (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={d.color}
                strokeWidth={thickness}
                strokeDasharray={`${len} ${circ - len}`}
                strokeDashoffset={-offset}
                strokeLinecap="butt"
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
              />
            );
            offset += len;
            return seg;
          })}
        </svg>
        {(centerLabel || centervalue) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            {centervalue && (
              <span className="text-lg font-semibold text-foreground">
                {centervalue}
              </span>
            )}
            {centerLabel && (
              <span className="text-xs text-muted-foreground">
                {centerLabel}
              </span>
            )}
          </div>
        )}
      </div>
      <ul className="flex min-w-0 flex-1 flex-col gap-2">
        {data.map((d, i) => (
          <li key={i} className="flex items-center gap-2 text-sm">
            <span
              className="size-2.5 shrink-0 rounded-sm"
              style={{ background: d.color }}
            />
            <span className="flex-1 truncate text-muted-foreground">
              {d.label}
            </span>
            <span className="font-medium tabular-nums text-foreground">
              {Math.round((d.value / total) * 100)}%
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Funnel
// ---------------------------------------------------------------------------
export function FunnelChart({
  stages,
  className,
}: {
  stages: FunnelStage[];
  className?: string;
}) {
  const max = Math.max(...stages.map((s) => s.value)) || 1;
  return (
    <ul className={cn("flex flex-col gap-2.5", className)}>
      {stages.map((s, i) => {
        const pct = (s.value / max) * 100;
        const conv =
          i === 0 ? 100 : Math.round((s.value / stages[0].value) * 100);
        return (
          <li key={s.label} className="flex items-center gap-3">
            <span className="w-28 shrink-0 text-sm text-muted-foreground">
              {s.label}
            </span>
            <div className="h-8 flex-1 overflow-hidden rounded-md bg-surface-muted">
              <div
                className="flex h-full items-center justify-end rounded-md bg-gradient-to-r from-primary to-accent px-2.5 text-xs font-medium text-white transition-all duration-500"
                style={{ width: `${Math.max(pct, 12)}%` }}
              >
                {formatNumber(s.value, true)}
              </div>
            </div>
            <span className="w-10 shrink-0 text-right text-xs text-subtle-foreground tabular-nums">
              {conv}%
            </span>
          </li>
        );
      })}
    </ul>
  );
}

// ---------------------------------------------------------------------------
// Sparkline
// ---------------------------------------------------------------------------
export function Sparkline({
  values,
  color = "var(--primary)",
  width = 96,
  height = 28,
  className,
}: {
  values: number[];
  color?: string;
  width?: number;
  height?: number;
  className?: string;
}) {
  const max = Math.max(...values) || 1;
  const min = Math.min(...values);
  const range = max - min || 1;
  const points = values
    .map((v, i) => {
      const x = (i / (values.length - 1)) * width;
      const y = height - ((v - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");
  return (
    <svg width={width} height={height} className={className} aria-hidden>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
