"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function RatingDisplay({
  rating,
  count,
  size = "sm",
  className,
}: {
  rating: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const star = size === "sm" ? "size-3.5" : "size-4";
  return (
    <span className={cn("inline-flex items-center gap-1.5", className)}>
      <span className="inline-flex items-center gap-0.5">
        {[0, 1, 2, 3, 4].map((i) => (
          <Star
            key={i}
            className={cn(
              star,
              i < Math.round(rating)
                ? "fill-amber-400 text-amber-400"
                : "fill-transparent text-border-strong",
            )}
          />
        ))}
      </span>
      <span
        className={cn(
          "font-medium text-foreground",
          size === "sm" ? "text-sm" : "text-base",
        )}
      >
        {rating.toFixed(2)}
      </span>
      {count != null && (
        <span className="text-sm text-muted-foreground">({count})</span>
      )}
    </span>
  );
}

export function StarInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (value: number) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          aria-label={`${i} star${i > 1 ? "s" : ""}`}
          onClick={() => onChange(i)}
          className="rounded p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <Star
            className={cn(
              "size-7",
              i <= value
                ? "fill-amber-400 text-amber-400"
                : "fill-transparent text-border-strong",
            )}
          />
        </button>
      ))}
    </div>
  );
}
