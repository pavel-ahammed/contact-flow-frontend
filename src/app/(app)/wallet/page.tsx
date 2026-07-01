"use client";

import {
  ArrowDownToLine,
  ArrowRight,
  CreditCard,
  Plus,
  TrendingUp,
  Wallet as WalletIcon,
} from "lucide-react";
import Link from "next/link";
import { BarChart } from "@/components/charts/charts";
import { TransactionRow } from "@/components/payments/transaction-row";
import { useSession } from "@/components/providers/session-provider";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getTransactionsByUser } from "@/data/transactions";

const earnTrend = [
  { label: "Jan", value: 9200 },
  { label: "Feb", value: 11400 },
  { label: "Mar", value: 13800 },
  { label: "Apr", value: 10600 },
  { label: "May", value: 16200 },
  { label: "Jun", value: 14800 },
];
const spendTrend = [
  { label: "Jan", value: 28000 },
  { label: "Feb", value: 31500 },
  { label: "Mar", value: 36000 },
  { label: "Apr", value: 29800 },
  { label: "May", value: 42000 },
  { label: "Jun", value: 38200 },
];

export default function WalletPage() {
  const { user, role } = useSession();
  const isClient = role === "client";
  const tx = getTransactionsByUser(user.id).slice(0, 6);

  const balances = isClient
    ? { available: 31200, pending: 0, escrow: 9000, total: 248600 }
    : { available: 12420, pending: 6000, escrow: 0, total: 412000 };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Wallet"
        description={
          isClient
            ? "Manage your balance, escrow, and payment methods."
            : "Track your earnings, balances, and withdrawals."
        }
        actions={
          isClient ? (
            <Button asChild>
              <Link href="/wallet/methods">
                <Plus className="size-4" /> Add funds
              </Link>
            </Button>
          ) : (
            <Button asChild>
              <Link href="/wallet/withdraw">
                <ArrowDownToLine className="size-4" /> Withdraw
              </Link>
            </Button>
          )
        }
      />

      {/* Balance hero */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="bg-gradient-to-br from-primary to-accent p-6 text-white lg:col-span-1">
          <p className="text-sm text-white/80">Available balance</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight">
            <MoneyDisplay
              amount={balances.available}
              className="text-white"
              size="xl"
            />
          </p>
          <div className="mt-5 flex gap-2">
            {isClient ? (
              <Button
                size="sm"
                className="bg-white/15 text-white hover:bg-white/25"
                asChild
              >
                <Link href="/wallet/methods">Add funds</Link>
              </Button>
            ) : (
              <Button
                size="sm"
                className="bg-white/15 text-white hover:bg-white/25"
                asChild
              >
                <Link href="/wallet/withdraw">Withdraw</Link>
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              className="text-white hover:bg-white/10"
              asChild
            >
              <Link href="/wallet/transactions">History</Link>
            </Button>
          </div>
        </Card>
        <div className="grid grid-cols-2 gap-4 lg:col-span-2">
          <MetricCard
            label="Pending balance"
            value={<MoneyDisplay amount={balances.pending} compact size="lg" />}
            icon={<TrendingUp className="size-4" />}
            tone="warning"
            hint={isClient ? undefined : "Clears in 5 days"}
          />
          <MetricCard
            label={isClient ? "In escrow" : "Escrow held"}
            value={<MoneyDisplay amount={balances.escrow} compact size="lg" />}
            icon={<WalletIcon className="size-4" />}
            tone="info"
          />
          <MetricCard
            label={isClient ? "Total spent" : "Total earned"}
            value={<MoneyDisplay amount={balances.total} compact size="lg" />}
            icon={<CreditCard className="size-4" />}
            tone="success"
          />
          <MetricCard
            label="This month"
            value={
              <MoneyDisplay
                amount={isClient ? 38200 : 14800}
                compact
                size="lg"
              />
            }
            delta={{ value: isClient ? 12 : 9, positive: true }}
          />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section
          title={isClient ? "Monthly spending" : "Monthly earnings"}
          className="lg:col-span-2"
        >
          <BarChart
            data={isClient ? spendTrend : earnTrend}
            format="money"
            color={isClient ? "var(--primary)" : "var(--success)"}
          />
        </Section>
        <div className="space-y-4">
          <Section title="Quick actions">
            <div className="grid grid-cols-2 gap-3">
              {(isClient
                ? [
                    ["Add funds", "/wallet/methods"],
                    ["Payment methods", "/wallet/methods"],
                    ["Transactions", "/wallet/transactions"],
                    ["Statements", "/wallet/transactions"],
                  ]
                : [
                    ["Withdraw", "/wallet/withdraw"],
                    ["Withdrawal methods", "/wallet/withdrawal-methods"],
                    ["History", "/wallet/withdrawals"],
                    ["Transactions", "/wallet/transactions"],
                  ]
              ).map(([label, href]) => (
                <Link
                  key={label}
                  href={href}
                  className="rounded-lg border border-border p-3 text-center text-sm font-medium text-foreground transition-colors hover:bg-surface-muted"
                >
                  {label}
                </Link>
              ))}
            </div>
          </Section>
        </div>
      </div>

      <Section
        title="Recent transactions"
        action={
          <Button variant="ghost" size="sm" asChild>
            <Link href="/wallet/transactions">
              View all <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        }
        noPadding
      >
        <ul className="divide-y divide-border">
          {tx.map((t) => (
            <li key={t.id}>
              <TransactionRow transaction={t} />
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
