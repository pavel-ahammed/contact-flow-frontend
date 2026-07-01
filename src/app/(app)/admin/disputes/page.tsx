"use client";

import { Gavel } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { getContract } from "@/data/contracts";
import { disputes } from "@/data/disputes";
import { getUser } from "@/data/users";
import { NOW, relativeTime } from "@/lib/utils";
import type { DisputePriority } from "@/types";

const priorityTone: Record<DisputePriority, "neutral" | "warning" | "danger"> =
  {
    low: "neutral",
    medium: "warning",
    high: "danger",
    urgent: "danger",
  };

function ageDays(iso: string) {
  return Math.round((NOW.getTime() - new Date(iso).getTime()) / 86_400_000);
}

export default function AdminDisputesPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");

  const list = useMemo(
    () =>
      disputes
        .filter(
          (d) =>
            (status === "all" || d.status === status) &&
            (priority === "all" || d.priority === priority) &&
            (query === "" ||
              d.reference.toLowerCase().includes(query.toLowerCase()) ||
              d.reason.toLowerCase().includes(query.toLowerCase())),
        )
        .sort((a, b) => {
          const order = { urgent: 0, high: 1, medium: 2, low: 3 };
          return order[a.priority] - order[b.priority];
        }),
    [status, priority, query],
  );

  const open = disputes.filter(
    (d) => !["resolved", "closed"].includes(d.status),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dispute queue"
        description="Review and resolve disputes across the platform."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard label="Open disputes" value={open.length} tone="danger" />
        <MetricCard
          label="Urgent"
          value={disputes.filter((d) => d.priority === "urgent").length}
          tone="danger"
        />
        <MetricCard
          label="Under review"
          value={disputes.filter((d) => d.status === "under_review").length}
          tone="warning"
        />
        <MetricCard
          label="Resolved"
          value={
            disputes.filter((d) => ["resolved", "closed"].includes(d.status))
              .length
          }
          tone="success"
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search disputes…"
          className="lg:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-auto"
          >
            {[
              "all",
              "open",
              "evidence_requested",
              "under_review",
              "resolution_proposed",
              "resolved",
              "closed",
            ].map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : s.replace(/_/g, " ")}
              </option>
            ))}
          </Select>
          <Select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="w-auto"
          >
            {["all", "urgent", "high", "medium", "low"].map((p) => (
              <option key={p} value={p}>
                {p === "all" ? "All priorities" : p}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {list.length === 0 ? (
        <EmptyState
          icon={<Gavel className="size-7" />}
          title="No disputes"
          description="No disputes match these filters."
        />
      ) : (
        <div className="space-y-3">
          {list.map((d) => {
            const contract = getContract(d.contractId);
            const admin = d.assignedAdminId ? getUser(d.assignedAdminId) : null;
            return (
              <Card key={d.id} className="p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <Link
                        href={`/admin/disputes/${d.id}`}
                        className="text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {d.reference}
                      </Link>
                      <Badge
                        tone={priorityTone[d.priority]}
                        className="capitalize"
                      >
                        {d.priority}
                      </Badge>
                      <StatusBadge status={d.status} />
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">
                      {d.reason} · {contract?.title}
                    </p>
                    <p className="mt-1 text-xs text-subtle-foreground">
                      Opened {relativeTime(d.createdAt)} ·{" "}
                      {ageDays(d.createdAt)} days old
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    {admin && (
                      <div className="hidden items-center gap-2 sm:flex">
                        <Avatar
                          name={admin.name}
                          color={admin.avatarColor}
                          size="xs"
                        />
                        <span className="text-xs text-muted-foreground">
                          {admin.name}
                        </span>
                      </div>
                    )}
                    <MoneyDisplay amount={d.amount} size="sm" />
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={`/admin/disputes/${d.id}`}>Review</Link>
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
