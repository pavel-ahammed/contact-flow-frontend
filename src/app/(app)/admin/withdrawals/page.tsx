"use client";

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
import { Tabs } from "@/components/ui/tabs";
import { getUser } from "@/data/users";
import { withdrawals } from "@/data/withdrawals";
import { formatDate } from "@/lib/utils";
import type { Withdrawal } from "@/types";

const riskTone = { low: "success", medium: "warning", high: "danger" } as const;

const tabFilter: Record<string, (w: Withdrawal) => boolean> = {
  pending: (w) => ["pending", "under_review"].includes(w.status),
  approved: (w) => ["approved", "processing"].includes(w.status),
  completed: (w) => w.status === "completed",
  rejected: (w) => ["rejected", "cancelled"].includes(w.status),
  all: () => true,
};

export default function AdminWithdrawalsPage() {
  const [tab, setTab] = useState("pending");
  const [query, setQuery] = useState("");
  const [risk, setRisk] = useState("all");

  const list = useMemo(
    () =>
      withdrawals.filter(
        (w) =>
          tabFilter[tab](w) &&
          (risk === "all" || w.riskScore === risk) &&
          (query === "" ||
            w.reference.toLowerCase().includes(query.toLowerCase()) ||
            getUser(w.userId)
              ?.name.toLowerCase()
              .includes(query.toLowerCase())),
      ),
    [tab, risk, query],
  );

  const pendingTotal = withdrawals
    .filter((w) => ["pending", "under_review"].includes(w.status))
    .reduce((s, w) => s + w.net, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Withdrawal management"
        description="Review and process withdrawal requests."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Pending"
          value={
            withdrawals.filter((w) =>
              ["pending", "under_review"].includes(w.status),
            ).length
          }
          tone="warning"
        />
        <MetricCard
          label="Pending value"
          value={<MoneyDisplay amount={pendingTotal} compact size="lg" />}
        />
        <MetricCard
          label="Flagged"
          value={withdrawals.filter((w) => w.riskScore !== "low").length}
          tone="danger"
        />
        <MetricCard
          label="Completed"
          value={withdrawals.filter((w) => w.status === "completed").length}
          tone="success"
        />
      </div>

      <Tabs
        tabs={[
          { value: "pending", label: "Pending" },
          { value: "approved", label: "In progress" },
          { value: "completed", label: "Completed" },
          { value: "rejected", label: "Closed" },
          { value: "all", label: "All" },
        ]}
        value={tab}
        onChange={setTab}
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by reference or user…"
          className="lg:max-w-xs"
        />
        <Select
          value={risk}
          onChange={(e) => setRisk(e.target.value)}
          className="w-auto"
        >
          {["all", "low", "medium", "high"].map((r) => (
            <option key={r} value={r}>
              {r === "all" ? "All risk levels" : `${r} risk`}
            </option>
          ))}
        </Select>
      </div>

      {list.length === 0 ? (
        <EmptyState
          title="No withdrawals"
          description="No withdrawal requests match these filters."
        />
      ) : (
        <div className="space-y-3">
          {list.map((w) => {
            const user = getUser(w.userId);
            return (
              <Card key={w.id} className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={user?.name ?? ""}
                      color={user?.avatarColor}
                      size="md"
                    />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {user?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {w.reference} · {formatDate(w.requestedAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge
                      tone={riskTone[w.riskScore]}
                      dot
                      className="capitalize"
                    >
                      {w.riskScore} risk
                    </Badge>
                    <div className="text-right">
                      <MoneyDisplay amount={w.net} size="sm" />
                      <p className="text-xs text-muted-foreground">
                        {w.methodLabel}
                      </p>
                    </div>
                    <StatusBadge status={w.status} dot={false} />
                    <Button size="sm" variant="secondary" asChild>
                      <Link href={`/admin/withdrawals/${w.id}`}>Review</Link>
                    </Button>
                  </div>
                </div>
                {w.note && (
                  <p className="mt-2 rounded-lg bg-warning-soft/40 px-3 py-2 text-xs text-warning">
                    {w.note}
                  </p>
                )}
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
