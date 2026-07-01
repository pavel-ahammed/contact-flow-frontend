"use client";

import { Clock, Eye, Star, Target, TrendingUp, Wallet } from "lucide-react";
import { useState } from "react";
import { AreaChart, DonutChart, FunnelChart } from "@/components/charts/charts";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Select } from "@/components/ui/input";
import { talentAnalytics as a } from "@/data/analytics";

export default function TalentAnalyticsPage() {
  const [range, setRange] = useState("6m");
  return (
    <div className="space-y-6">
      <PageHeader
        title="Analytics"
        description="Track your earnings, proposals, and performance."
        breadcrumbs={[
          { label: "Talent", href: "/talent" },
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
          label="Total earnings"
          value={<MoneyDisplay amount={a.totalEarnings} compact size="lg" />}
          icon={<Wallet className="size-4" />}
          tone="success"
          delta={{ value: 9, positive: true }}
        />
        <MetricCard
          label="Proposal success"
          value={`${a.proposalSuccessRate}%`}
          icon={<Target className="size-4" />}
          tone="primary"
          delta={{ value: 4, positive: true }}
        />
        <MetricCard
          label="Avg rating"
          value={a.avgRating}
          icon={<Star className="size-4" />}
          tone="warning"
        />
        <MetricCard
          label="Profile views"
          value={a.profileViews.toLocaleString()}
          icon={<Eye className="size-4" />}
          tone="info"
          delta={{ value: 22, positive: true }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section
          title="Monthly earnings"
          description="Last 6 months"
          className="lg:col-span-2"
        >
          <AreaChart data={a.earningsTrend} color="var(--success)" />
        </Section>
        <Section title="Earnings by category">
          <DonutChart
            data={a.earningsByCategory}
            centerLabel="Total"
            centervalue="$412K"
          />
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Proposal funnel">
          <FunnelChart stages={a.proposalFunnel} />
        </Section>
        <Section title="Proposal outcomes">
          <DonutChart
            data={a.proposalStatus}
            centerLabel="Proposals"
            centervalue={String(
              a.proposalStatus.reduce((s, d) => s + d.value, 0),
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
              <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-success" />{" "}
              {i}
            </li>
          ))}
        </ul>
      </Section>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="On-time rate"
          value={`${a.onTimeRate}%`}
          icon={<Clock className="size-4" />}
        />
        <MetricCard
          label="Avg contract"
          value={<MoneyDisplay amount={a.avgContractValue} compact size="lg" />}
          icon={<TrendingUp className="size-4" />}
        />
        <MetricCard
          label="Client return rate"
          value={`${a.clientReturnRate}%`}
        />
        <MetricCard
          label="Monthly earnings"
          value={<MoneyDisplay amount={a.monthlyEarnings} compact size="lg" />}
        />
      </div>
    </div>
  );
}
