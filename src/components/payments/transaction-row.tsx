"use client";

import {
  ArrowDownLeft,
  ArrowUpRight,
  Banknote,
  CircleDollarSign,
  Receipt,
  RotateCcw,
  Settings2,
} from "lucide-react";
import { MoneyDisplay } from "@/components/shared/money-display";
import { StatusBadge } from "@/components/shared/status-badge";
import { transactionTypeLabels } from "@/lib/status";
import { formatDate } from "@/lib/utils";
import type { Transaction, TransactionType } from "@/types";

const icons: Record<TransactionType, { icon: typeof Receipt; tone: string }> = {
  deposit: { icon: ArrowDownLeft, tone: "bg-info-soft text-info" },
  escrow_funding: {
    icon: CircleDollarSign,
    tone: "bg-warning-soft text-warning",
  },
  milestone_release: {
    icon: ArrowUpRight,
    tone: "bg-success-soft text-success",
  },
  refund: { icon: RotateCcw, tone: "bg-info-soft text-info" },
  platform_fee: {
    icon: Receipt,
    tone: "bg-surface-muted text-muted-foreground",
  },
  withdrawal: { icon: Banknote, tone: "bg-primary-soft text-primary" },
  adjustment: {
    icon: Settings2,
    tone: "bg-surface-muted text-muted-foreground",
  },
};

/** Positive direction for the signed amount, from the perspective of the viewer. */
function signed(t: Transaction): number {
  const outflow = ["withdrawal", "platform_fee", "escrow_funding"].includes(
    t.type,
  );
  return outflow ? -t.net : t.net;
}

export function TransactionRow({
  transaction,
  onClick,
}: {
  transaction: Transaction;
  onClick?: () => void;
}) {
  const { icon: Icon, tone } = icons[transaction.type];
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      {...(onClick ? { type: "button", onClick } : {})}
      className="flex w-full items-center gap-3 px-5 py-3.5 text-left transition-colors hover:bg-surface-muted"
    >
      <span
        className={`flex size-9 shrink-0 items-center justify-center rounded-lg ${tone}`}
      >
        <Icon className="size-4.5" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-medium text-foreground">
          {transaction.description}
        </p>
        <p className="truncate text-xs text-muted-foreground">
          {transactionTypeLabels[transaction.type]} · {transaction.reference} ·{" "}
          {formatDate(transaction.createdAt, "short")}
        </p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <MoneyDisplay amount={signed(transaction)} sign size="sm" />
        <StatusBadge status={transaction.status} dot={false} />
      </div>
    </Comp>
  );
}
