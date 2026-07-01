"use client";

import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  Search,
  Target,
  TrendingUp,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { AreaChart, DonutChart } from "@/components/charts/charts";
import { TalentProjectCard } from "@/components/projects/project-card";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/misc";
import { talentAnalytics } from "@/data/analytics";
import { contracts } from "@/data/contracts";
import { conversations } from "@/data/messages";
import { projects } from "@/data/projects";
import { getProposalsByTalent } from "@/data/proposals";
import { formatDate } from "@/lib/utils";

const TALENT = "tl-1";

export default function TalentOverviewPage() {
  const myContracts = contracts.filter((c) => c.talentId === TALENT);
  const activeContracts = myContracts.filter((c) => c.status === "active");
  const myProposals = getProposalsByTalent(TALENT);
  const submitted = myProposals.filter(
    (p) => !["draft", "withdrawn"].includes(p.status),
  );
  const recommended = projects
    .filter((p) => ["open", "in_review"].includes(p.status))
    .slice(0, 2);
  const deadlines = myContracts
    .flatMap((c) =>
      c.milestones
        .filter((m) =>
          ["in_progress", "submitted", "funded"].includes(m.status),
        )
        .map((m) => ({ c, m })),
    )
    .slice(0, 3);
  const recentMessages = conversations
    .filter((c) => c.participantIds.includes(TALENT))
    .slice(0, 3);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome back, Priya"
        description="Your work, proposals, and earnings at a glance."
        actions={
          <Button asChild>
            <Link href="/talent/find-work">
              <Search className="size-4" /> Find work
            </Link>
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Available balance"
          value={<MoneyDisplay amount={12420} compact size="lg" />}
          icon={<Wallet className="size-4" />}
          tone="success"
        />
        <MetricCard
          label="Pending balance"
          value={<MoneyDisplay amount={6000} compact size="lg" />}
          icon={<TrendingUp className="size-4" />}
          tone="warning"
          hint="Clears in 5 days"
        />
        <MetricCard
          label="Active contracts"
          value={activeContracts.length}
          icon={<Briefcase className="size-4" />}
          tone="primary"
        />
        <MetricCard
          label="Success rate"
          value={`${talentAnalytics.proposalSuccessRate}%`}
          icon={<Target className="size-4" />}
          tone="info"
          delta={{ value: 4, positive: true }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section
            title="Earnings overview"
            description="Last 6 months"
            action={
              <Button variant="ghost" size="sm" asChild>
                <Link href="/talent/analytics">
                  Details <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            }
          >
            <AreaChart data={talentAnalytics.earningsTrend} />
          </Section>

          <Section
            title="Recommended for you"
            description="Projects that match your skills"
            noPadding
          >
            <div className="grid gap-4 p-5 sm:grid-cols-2">
              {recommended.map((p) => (
                <TalentProjectCard key={p.id} project={p} />
              ))}
            </div>
          </Section>

          <Section title="Active contracts" noPadding>
            {activeContracts.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                No active contracts.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {activeContracts.map((c) => {
                  const next = c.milestones.find(
                    (m) =>
                      !["released", "refunded", "approved"].includes(m.status),
                  );
                  return (
                    <li key={c.id}>
                      <Link
                        href={`/contracts/${c.id}`}
                        className="flex items-center gap-4 px-5 py-4 hover:bg-surface-muted"
                      >
                        <UserAvatar userId={c.clientId} size="md" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-foreground">
                            {c.title}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            Next: {next?.title ?? "—"}
                          </p>
                        </div>
                        <div className="text-right">
                          <MoneyDisplay amount={c.totalAmount} size="sm" />
                          <StatusBadge
                            status={c.status}
                            dot={false}
                            className="mt-1"
                          />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </Section>
        </div>

        <div className="space-y-6">
          <Section title="Profile completion">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                85% complete
              </span>
              <Badge tone="success" dot>
                Available
              </Badge>
            </div>
            <Progress value={85} className="mt-2" />
            <ul className="mt-4 space-y-2 text-sm">
              {[
                ["Add 2 more portfolio items", false],
                ["Verify your identity", true],
                ["Add certifications", true],
              ].map(([label, done]) => (
                <li key={label as string} className="flex items-center gap-2">
                  <span
                    className={`size-2 rounded-full ${done ? "bg-success" : "bg-border-strong"}`}
                  />
                  <span
                    className={
                      done
                        ? "text-muted-foreground line-through"
                        : "text-foreground"
                    }
                  >
                    {label}
                  </span>
                </li>
              ))}
            </ul>
            <Button
              variant="secondary"
              size="sm"
              className="mt-4 w-full"
              asChild
            >
              <Link href="/talent/profile">Complete profile</Link>
            </Button>
          </Section>

          <Section title="Proposal status">
            <DonutChart
              data={talentAnalytics.proposalStatus}
              centerLabel="Sent"
              centervalue={String(submitted.length + 130)}
            />
          </Section>

          <Section title="Upcoming deadlines" noPadding>
            <ul className="divide-y divide-border">
              {deadlines.map(({ c, m }) => (
                <li key={m.id} className="flex items-center gap-3 px-5 py-3">
                  <CalendarClock className="size-4 shrink-0 text-muted-foreground" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {m.title}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {c.title}
                    </p>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {formatDate(m.dueDate, "short")}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <Section
            title="Recent messages"
            action={
              <Button variant="ghost" size="sm" asChild>
                <Link href="/messages">All</Link>
              </Button>
            }
            noPadding
          >
            <ul className="divide-y divide-border">
              {recentMessages.map((c) => {
                const other = c.participantIds.find((p) => p !== TALENT)!;
                return (
                  <li key={c.id}>
                    <Link
                      href={`/messages/${c.id}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-surface-muted"
                    >
                      <UserAvatar userId={other} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">
                          {c.subject}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {c.messages[c.messages.length - 1].body}
                        </p>
                      </div>
                      {c.unread > 0 && (
                        <span className="size-2 rounded-full bg-primary" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}
