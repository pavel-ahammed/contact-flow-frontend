"use client";

import {
  ArrowRight,
  Briefcase,
  CalendarClock,
  CheckSquare,
  FolderKanban,
  Gavel,
  MessageSquare,
  Plus,
  Search,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import { AreaChart, DonutChart } from "@/components/charts/charts";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { RatingDisplay } from "@/components/shared/rating-display";
import { Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar, UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { clientAnalytics } from "@/data/analytics";
import { contracts } from "@/data/contracts";
import { disputes } from "@/data/disputes";
import { conversations } from "@/data/messages";
import { projects } from "@/data/projects";
import { talents } from "@/data/users";
import { formatDate, relativeTime } from "@/lib/utils";

const CLIENT = "cl-1";

const quickActions = [
  { label: "Post a project", href: "/client/projects/new", icon: Plus },
  { label: "Find talent", href: "/client/talent", icon: Search },
  { label: "Review milestones", href: "/contracts", icon: CheckSquare },
  { label: "Open messages", href: "/messages", icon: MessageSquare },
];

export default function ClientOverviewPage() {
  const myProjects = projects.filter((p) => p.clientId === CLIENT);
  const myContracts = contracts.filter((c) => c.clientId === CLIENT);
  const activeProjects = myProjects.filter((p) =>
    ["open", "in_progress", "in_review"].includes(p.status),
  );
  const activeContracts = myContracts.filter((c) => c.status === "active");
  const pendingApprovals = myContracts.flatMap((c) =>
    c.milestones
      .filter((m) => m.status === "submitted")
      .map((m) => ({ contract: c, milestone: m })),
  );
  const openDisputes = disputes.filter(
    (d) => d.clientId === CLIENT && !["resolved", "closed"].includes(d.status),
  );
  const recentMessages = conversations
    .filter((c) => c.participantIds.includes(CLIENT))
    .slice(0, 3);
  const deadlines = myContracts
    .flatMap((c) =>
      c.milestones
        .filter((m) => !["released", "refunded"].includes(m.status))
        .map((m) => ({ c, m })),
    )
    .sort((a, b) => +new Date(a.m.dueDate) - +new Date(b.m.dueDate))
    .slice(0, 4);
  const recommended = talents.filter((t) => t.status === "active").slice(0, 3);
  const activity = myContracts
    .flatMap((c) => c.activity)
    .sort((a, b) => +new Date(b.timestamp) - +new Date(a.timestamp))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome back, Marcus"
        description="Here's what's happening across your projects and contracts today."
        actions={
          <Button asChild>
            <Link href="/client/projects/new">
              <Plus className="size-4" /> Post a project
            </Link>
          </Button>
        }
      />

      {/* Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Active projects"
          value={activeProjects.length}
          icon={<FolderKanban className="size-4" />}
          tone="primary"
          hint={`${myProjects.length} total`}
        />
        <MetricCard
          label="Active contracts"
          value={activeContracts.length}
          icon={<Briefcase className="size-4" />}
          tone="info"
        />
        <MetricCard
          label="Pending approvals"
          value={pendingApprovals.length}
          icon={<CheckSquare className="size-4" />}
          tone="warning"
          hint="Milestones to review"
        />
        <MetricCard
          label="Total spent"
          value={
            <MoneyDisplay
              amount={clientAnalytics.totalSpending}
              compact
              size="lg"
            />
          }
          icon={<Wallet className="size-4" />}
          tone="success"
          delta={{ value: 12, positive: true }}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left column */}
        <div className="space-y-6 lg:col-span-2">
          {/* Quick actions */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {quickActions.map((a) => {
              const Icon = a.icon;
              return (
                <Link
                  key={a.label}
                  href={a.href}
                  className="flex flex-col items-start gap-3 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong hover:bg-surface-muted"
                >
                  <span className="flex size-9 items-center justify-center rounded-lg bg-primary-soft text-primary">
                    <Icon className="size-4.5" />
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {a.label}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Spending chart */}
          <Section
            title="Spending overview"
            description="Last 6 months"
            action={
              <Button variant="ghost" size="sm" asChild>
                <Link href="/client/analytics">
                  Details <ArrowRight className="size-3.5" />
                </Link>
              </Button>
            }
          >
            <AreaChart data={clientAnalytics.spendingTrend} />
          </Section>

          {/* Pending approvals */}
          <Section
            title="Pending milestone approvals"
            action={<Badge tone="warning">{pendingApprovals.length}</Badge>}
            noPadding
          >
            {pendingApprovals.length === 0 ? (
              <p className="px-5 py-8 text-center text-sm text-muted-foreground">
                No milestones awaiting your review.
              </p>
            ) : (
              <ul className="divide-y divide-border">
                {pendingApprovals.map(({ contract, milestone }) => (
                  <li key={milestone.id}>
                    <Link
                      href={`/contracts/${contract.id}`}
                      className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-surface-muted"
                    >
                      <span className="flex size-10 items-center justify-center rounded-lg bg-warning-soft text-sm font-semibold text-warning">
                        {milestone.title.slice(0, 1)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">
                          {milestone.title}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {contract.title}
                        </p>
                      </div>
                      <div className="text-right">
                        <MoneyDisplay amount={milestone.amount} size="sm" />
                        <p className="text-xs text-muted-foreground">
                          Submitted{" "}
                          {relativeTime(
                            milestone.submittedAt ?? milestone.dueDate,
                          )}
                        </p>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </Section>

          {/* Recent activity */}
          <Section title="Recent activity">
            <ActivityTimeline items={activity} />
          </Section>
        </div>

        {/* Right column */}
        <div className="space-y-6">
          {/* Contract status */}
          <Section title="Contract status">
            <DonutChart
              data={clientAnalytics.contractStatus}
              centerLabel="Total"
              centervalue={String(
                clientAnalytics.contractStatus.reduce((s, d) => s + d.value, 0),
              )}
            />
          </Section>

          {/* Upcoming deadlines */}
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
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {formatDate(m.dueDate, "short")}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          {/* Open disputes */}
          {openDisputes.length > 0 && (
            <Section title="Open disputes" noPadding>
              <ul className="divide-y divide-border">
                {openDisputes.map((d) => (
                  <li key={d.id}>
                    <Link
                      href={`/disputes/${d.id}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-surface-muted"
                    >
                      <span className="flex size-9 items-center justify-center rounded-lg bg-danger-soft text-danger">
                        <Gavel className="size-4" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">
                          {d.reference}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {d.reason}
                        </p>
                      </div>
                      <StatusBadge status={d.status} dot={false} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {/* Recent messages */}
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
                const other = c.participantIds.find((p) => p !== CLIENT)!;
                const last = c.messages[c.messages.length - 1];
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
                          {last.body}
                        </p>
                      </div>
                      {c.unread > 0 && (
                        <span className="size-2 shrink-0 rounded-full bg-primary" />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Section>

          {/* Recommended talent */}
          <Section title="Recommended talent" noPadding>
            <ul className="divide-y divide-border">
              {recommended.map((t) => (
                <li key={t.id}>
                  <Link
                    href={`/client/talent/${t.id}`}
                    className="flex items-center gap-3 px-5 py-3 hover:bg-surface-muted"
                  >
                    <Avatar
                      name={t.name}
                      color={t.avatarColor}
                      size="sm"
                      online={t.online}
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">
                        {t.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {t.title}
                      </p>
                    </div>
                    <RatingDisplay rating={t.rating ?? 0} />
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </div>
  );
}
