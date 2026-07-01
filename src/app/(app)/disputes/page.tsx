"use client";

import { Gavel, Plus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { getContract } from "@/data/contracts";
import { disputes as allDisputes } from "@/data/disputes";
import { getUser } from "@/data/users";
import { relativeTime } from "@/lib/utils";
import type { DisputePriority } from "@/types";

const priorityTone: Record<DisputePriority, "neutral" | "warning" | "danger"> =
  {
    low: "neutral",
    medium: "warning",
    high: "danger",
    urgent: "danger",
  };

export default function DisputesPage() {
  const { user } = useSession();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");

  const mine = useMemo(
    () =>
      allDisputes.filter(
        (d) => d.clientId === user.id || d.talentId === user.id,
      ),
    [user.id],
  );

  const filtered = useMemo(
    () =>
      mine.filter(
        (d) =>
          (status === "all" || d.status === status) &&
          (priority === "all" || d.priority === priority) &&
          (query === "" ||
            d.reference.toLowerCase().includes(query.toLowerCase()) ||
            d.reason.toLowerCase().includes(query.toLowerCase())),
      ),
    [mine, status, priority, query],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Disputes"
        description="Track and resolve disputes on your contracts."
        actions={
          <Button asChild>
            <Link href="/disputes/new">
              <Plus className="size-4" /> Open dispute
            </Link>
          </Button>
        }
      />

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
            {["all", "low", "medium", "high", "urgent"].map((p) => (
              <option key={p} value={p}>
                {p === "all" ? "All priorities" : p}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Gavel className="size-7" />}
          title="No disputes"
          description="You don't have any disputes. That's a good thing."
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((d) => {
            const contract = getContract(d.contractId);
            const other = getUser(
              d.clientId === user.id ? d.talentId : d.clientId,
            );
            return (
              <Card key={d.id} interactive className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex size-9 items-center justify-center rounded-lg bg-danger-soft text-danger">
                      <Gavel className="size-4.5" />
                    </span>
                    <div>
                      <Link
                        href={`/disputes/${d.id}`}
                        className="text-sm font-semibold text-foreground hover:text-primary"
                      >
                        {d.reference}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {relativeTime(d.createdAt)}
                      </p>
                    </div>
                  </div>
                  <Badge tone={priorityTone[d.priority]} className="capitalize">
                    {d.priority}
                  </Badge>
                </div>
                <p className="mt-3 text-sm font-medium text-foreground">
                  {d.reason}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {d.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-border pt-3">
                  <div className="text-xs text-muted-foreground">
                    <p>{contract?.title}</p>
                    <p>with {other?.name}</p>
                  </div>
                  <div className="text-right">
                    <MoneyDisplay amount={d.amount} size="sm" />
                    <StatusBadge
                      status={d.status}
                      dot={false}
                      className="mt-1"
                    />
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
