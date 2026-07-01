import { cn, formatMoney } from "@/lib/utils";

export function MoneyDisplay({
  amount,
  currency = "USD",
  compact = false,
  sign = false,
  className,
  size = "md",
  tone,
}: {
  amount: number;
  currency?: string;
  compact?: boolean;
  sign?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  tone?: "default" | "success" | "danger" | "muted";
}) {
  const sizes = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-xl",
    xl: "text-2xl sm:text-3xl",
  };
  const tones = {
    default: "text-foreground",
    success: "text-success",
    danger: "text-danger",
    muted: "text-muted-foreground",
  };
  const resolvedTone =
    tone ?? (sign ? (amount >= 0 ? "success" : "danger") : "default");
  return (
    <span
      className={cn(
        "font-semibold tabular-nums tracking-tight",
        sizes[size],
        tones[resolvedTone],
        className,
      )}
    >
      {formatMoney(amount, { currency, compact, sign })}
    </span>
  );
}
