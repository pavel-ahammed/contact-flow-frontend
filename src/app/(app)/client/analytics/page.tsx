"use client";

import { Clock, FolderKanban, Target, TrendingUp, Wallet } from "lucide-react";
import { useState } from "react";
import { AreaChart, DonutChart } from "@/components/charts/charts";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Select } from "@/components/ui/input";
import { clientAnalytics as a } from "@/data/analytics";

export default function ClientAnalyticsPage() {
  const [range, setRange] = useState("6m");

  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Insights into your spending, contracts, and hiring performance."
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Analytics" },
        ]}
        actions={
          <Select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="w-auto"
          >
            <option value="30d">Last 30 days</option>
            <option value="3m">Last 3 months</option>
            <option value="6m">Last 6 months</option>
            <option value="12m">Last 12 months</option>
          </Select>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Total spending"
          value={<MoneyDisplay amount={a.totalSpending} compact size="lg" />}
          icon={<Wallet className="size-4" />}
          tone="primary"
          delta={{ value: 12, positive: true }}
        />
        <MetricCard
          label="Avg contract value"
          value={<MoneyDisplay amount={a.avgContractValue} compact size="lg" />}
          icon={<TrendingUp className="size-4" />}
          tone="info"
        />
        <MetricCard
          label="Completion rate"
          value={`${a.completionRate}%`}
          icon={<Target className="size-4" />}
          tone="success"
        />
        <MetricCard
          label="Avg hiring time"
          value={`${a.avgHiringTime}d`}
          icon={<Clock className="size-4" />}
          tone="warning"
          hint="−1.1d vs last quarter"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section
          title="Monthly spending"
          description="Last 6 months"
          className="lg:col-span-2"
        >
          <AreaChart data={a.spendingTrend} />
        </Section>
        <Section title="Spending by category">
          <DonutChart
            data={a.spendingByCategory}
            centerLabel="Total"
            centervalue="$249K"
          />
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Contract status distribution">
          <DonutChart
            data={a.contractStatus}
            centerLabel="Contracts"
            centervalue={String(
              a.contractStatus.reduce((s, d) => s + d.value, 0),
            )}
          />
        </Section>
        <Section title="Talent by category">
          <DonutChart
            data={a.talentCategories}
            centerLabel="Hires"
            centervalue={String(
              a.talentCategories.reduce((s, d) => s + d.value, 0),
            )}
          />
        </Section>
      </div>

      <Section title="Performance insights">
        <ul className="space-y-2">
          {a.insights.map((i) => (
            <li
              key={i}
              className="flex items-start gap-2.5 text-sm text-foreground"
            >
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />{" "}
              {i}
            </li>
          ))}
        </ul>
      </Section>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Active contracts"
          value={a.activeContracts}
          icon={<FolderKanban className="size-4" />}
        />
        <MetricCard
          label="Monthly spend"
          value={<MoneyDisplay amount={a.monthlySpending} compact size="lg" />}
        />
        <MetricCard
          label="Milestone approval"
          value={`${a.milestoneApprovalTime}d`}
          hint="Avg time to approve"
        />
        <MetricCard label="Categories used" value={a.talentCategories.length} />
      </div>
    </div>
  );
}
