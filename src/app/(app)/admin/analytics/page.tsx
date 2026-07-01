"use client";

import { DollarSign, Gavel, TrendingUp, Users } from "lucide-react";
import { useState } from "react";
import {
  AreaChart,
  BarChart,
  DonutChart,
  FunnelChart,
} from "@/components/charts/charts";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Select } from "@/components/ui/input";
import { adminAnalytics as a } from "@/data/analytics";

export default function AdminAnalyticsPage() {
  const [range, setRange] = useState("6m");
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform analytics"
        description="Growth, revenue, and marketplace health."
        actions={
          <Select
            value={range}
            onChange={(e) => setRange(e.target.value)}
            className="w-auto"
          >
            <option value="3m">Last 3 months</option>
            <option value="6m">Last 6 months</option>
            <option value="12m">Last 12 months</option>
          </Select>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Monthly active users"
          value={a.monthlyActiveUsers.toLocaleString()}
          icon={<Users className="size-4" />}
          tone="primary"
          delta={{ value: 5, positive: true }}
        />
        <MetricCard
          label="Gross volume"
          value={<MoneyDisplay amount={a.grossVolume} compact size="lg" />}
          icon={<DollarSign className="size-4" />}
          tone="success"
          delta={{ value: 13, positive: true }}
        />
        <MetricCard
          label="Platform fees"
          value={<MoneyDisplay amount={a.platformRevenue} compact size="lg" />}
          icon={<TrendingUp className="size-4" />}
          tone="info"
        />
        <MetricCard
          label="Dispute rate"
          value={`${a.disputeRate}%`}
          icon={<Gavel className="size-4" />}
          tone="warning"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section title="User growth & MAU" className="lg:col-span-2">
          <BarChart data={a.userGrowth} format="number" />
        </Section>
        <Section title="Geographic distribution">
          <DonutChart
            data={a.geoDistribution}
            centerLabel="Regions"
            centervalue="5"
          />
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Section title="Revenue trend" className="lg:col-span-2">
          <AreaChart data={a.revenueTrend} />
        </Section>
        <Section title="Conversion funnel">
          <FunnelChart stages={a.conversionFunnel} />
        </Section>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Section title="Top categories by volume">
          <DonutChart
            data={a.topCategories}
            centerLabel="Categories"
            centervalue={String(a.topCategories.length)}
          />
        </Section>
        <Section title="Contract status">
          <DonutChart
            data={a.contractStatus}
            centerLabel="Contracts"
            centervalue={`${(
              a.contractStatus.reduce((s, d) => s + d.value, 0) / 1000
            ).toFixed(1)}K`}
          />
        </Section>
      </div>

      <Section title="Insights">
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
    </div>
  );
}
