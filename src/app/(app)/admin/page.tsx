"use client";

import {
  AlertTriangle,
  ArrowRight,
  Briefcase,
  DollarSign,
  FolderKanban,
  Gavel,
  TrendingUp,
  Users,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { AreaChart, BarChart, DonutChart } from "@/components/charts/charts";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { UserAvatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { adminQuickStats, auditLog, highPriorityAlerts } from "@/data/admin";
import { adminAnalytics as a } from "@/data/analytics";
import { cn, relativeTime } from "@/lib/utils";

const alertTone = {
  danger: "border-danger/30 bg-danger-soft/40",
  warning: "border-warning/30 bg-warning-soft/40",
};

export default function AdminOverviewPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform overview"
        description="Health and activity across ContractFlow."
      />

      {/* High priority alerts */}
      {highPriorityAlerts.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-3">
          {highPriorityAlerts.map((al) => (
            <Link
              key={al.id}
              href={al.href}
              className={cn(
                "rounded-xl border p-4 transition-opacity hover:opacity-90",
                alertTone[al.level],
              )}
            >
              <div className="flex items-start gap-2.5">
                <AlertTriangle
                  className={cn(
                    "mt-0.5 size-4.5 shrink-0",
                    al.level === "danger" ? "text-danger" : "text-warning",
                  )}
                />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {al.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {al.detail}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Total users"
          value={a.totalUsers.toLocaleString()}
          icon={<Users className="size-4" />}
          tone="primary"
          delta={{ value: 6, positive: true }}
        />
        <MetricCard
          label="Gross volume"
          value={<MoneyDisplay amount={a.grossVolume} compact size="lg" />}
          icon={<DollarSign className="size-4" />}
          tone="success"
          delta={{ value: 13, positive: true }}
        />
        <MetricCard
          label="Platform revenue"
          value={<MoneyDisplay amount={a.platformRevenue} compact size="lg" />}
          icon={<TrendingUp className="size-4" />}
          tone="info"
        />
        <MetricCard
          label="Open disputes"
          value={a.openDisputes}
          icon={<Gavel className="size-4" />}
          tone="danger"
        />
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Active clients"
          value={a.activeClients.toLocaleString()}
          icon={<Briefcase className="size-4" />}
        />
        <MetricCard
          label="Active talent"
          value={a.activeTalent.toLocaleString()}
          icon={<Users className="size-4" />}
        />
        <MetricCard
          label="Active contracts"
          value={a.activeContracts.toLocaleString()}
          icon={<FolderKanban className="size-4" />}
        />
        <MetricCard
          label="Pending withdrawals"
          value={a.pendingWithdrawals}
          icon={<Wallet className="size-4" />}
          tone="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section
          title="User growth"
          description="Total users & MAU"
          className="lg:col-span-2"
        >
          <BarChart data={a.userGrowth} format="number" />
        </Section>
        <Section title="Contract status">
          <DonutChart
            data={a.contractStatus}
            centerLabel="Total"
            centervalue={`${(
              a.contractStatus.reduce((s, d) => s + d.value, 0) / 1000
            ).toFixed(1)}K`}
          />
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section
          title="Revenue"
          description="Monthly platform revenue"
          className="lg:col-span-2"
        >
          <AreaChart data={a.revenueTrend} />
        </Section>
        <div className="grid grid-cols-2 gap-4 self-start">
          {adminQuickStats.map((s) => (
            <div
              key={s.label}
              className="rounded-xl border border-border bg-surface p-4"
            >
              <p className="text-2xl font-semibold text-foreground">
                {s.value}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <Section
        title="Recent admin activity"
        action={
          <Button variant="ghost" size="sm" asChild>
            <Link href="/admin/users">
              All <ArrowRight className="size-3.5" />
            </Link>
          </Button>
        }
        noPadding
      >
        <ul className="divide-y divide-border">
          {auditLog.map((e) => (
            <li key={e.id} className="flex items-center gap-3 px-5 py-3">
              <UserAvatar userId={e.actorId} size="sm" showOnline={false} />
              <div className="min-w-0 flex-1">
                <p className="text-sm text-foreground">
                  <span className="font-medium">{e.action}</span> · {e.target}
                </p>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {relativeTime(e.timestamp)}
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
