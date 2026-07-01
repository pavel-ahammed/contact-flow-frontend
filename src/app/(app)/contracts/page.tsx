"use client";

import { Briefcase, LayoutGrid, List, Plus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { DataTable } from "@/components/shared/data-table";
import { EmptyState } from "@/components/shared/empty-state";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { Progress } from "@/components/ui/misc";
import { SegmentedControl } from "@/components/ui/tabs";
import { contracts as allContracts } from "@/data/contracts";
import { getUser } from "@/data/users";
import { formatDate } from "@/lib/utils";
import type { Contract } from "@/types";

function progressOf(c: Contract) {
  const released = c.milestones.filter((m) => m.status === "released").length;
  return c.milestones.length ? (released / c.milestones.length) * 100 : 0;
}

export default function ContractsPage() {
  const { user, role } = useSession();
  const [view, setView] = useState<"grid" | "table">("table");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("recent");

  const mine = useMemo(
    () =>
      allContracts.filter(
        (c) => c.clientId === user.id || c.talentId === user.id,
      ),
    [user.id],
  );

  const filtered = useMemo(() => {
    const list = mine.filter(
      (c) =>
        (status === "all" || c.status === status) &&
        (query === "" || c.title.toLowerCase().includes(query.toLowerCase())),
    );
    return [...list].sort((a, b) => {
      if (sort === "amount") return b.totalAmount - a.totalAmount;
      return +new Date(b.createdAt) - +new Date(a.createdAt);
    });
  }, [mine, status, query, sort]);

  const active = mine.filter((c) => c.status === "active").length;
  const totalValue = mine.reduce((s, c) => s + c.totalAmount, 0);
  const inEscrow = mine
    .flatMap((c) => c.milestones)
    .filter((m) => ["funded", "in_progress", "submitted"].includes(m.status))
    .reduce((s, m) => s + m.amount, 0);

  const otherParty = (c: Contract) =>
    c.clientId === user.id ? c.talentId : c.clientId;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contracts"
        description="Manage your active and past contracts."
        actions={
          role === "client" ? (
            <Button asChild>
              <Link href="/contracts/new">
                <Plus className="size-4" /> New contract
              </Link>
            </Button>
          ) : undefined
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Active"
          value={active}
          icon={<Briefcase className="size-4" />}
          tone="primary"
        />
        <MetricCard label="Total contracts" value={mine.length} />
        <MetricCard
          label="Total value"
          value={<MoneyDisplay amount={totalValue} compact size="lg" />}
          tone="success"
        />
        <MetricCard
          label="In escrow"
          value={<MoneyDisplay amount={inEscrow} compact size="lg" />}
          tone="warning"
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search contracts…"
          className="lg:max-w-xs"
        />
        <div className="flex flex-wrap items-center gap-2">
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-auto"
          >
            {[
              "all",
              "awaiting_acceptance",
              "awaiting_funding",
              "active",
              "paused",
              "completed",
              "cancelled",
              "disputed",
            ].map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : s.replace(/_/g, " ")}
              </option>
            ))}
          </Select>
          <Select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-auto"
          >
            <option value="recent">Most recent</option>
            <option value="amount">Highest value</option>
          </Select>
        </div>
        <div className="lg:ml-auto">
          <SegmentedControl
            value={view}
            onChange={setView}
            options={[
              { value: "table", label: <List className="size-4" /> },
              { value: "grid", label: <LayoutGrid className="size-4" /> },
            ]}
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          icon={<Briefcase className="size-7" />}
          title="No contracts found"
          description="Contracts you're part of will appear here."
        />
      ) : view === "table" ? (
        <DataTable
          data={filtered}
          keyFn={(c) => c.id}
          columns={[
            {
              key: "title",
              header: "Contract",
              cell: (c) => (
                <Link
                  href={`/contracts/${c.id}`}
                  className="font-medium text-foreground hover:text-primary"
                >
                  {c.title}
                </Link>
              ),
            },
            {
              key: "party",
              header: role === "client" ? "Talent" : "Client",
              cell: (c) => {
                const u = getUser(otherParty(c));
                return (
                  <div className="flex items-center gap-2">
                    <UserAvatar
                      userId={u?.id ?? ""}
                      size="xs"
                      showOnline={false}
                    />
                    <span className="text-muted-foreground">{u?.name}</span>
                  </div>
                );
              },
            },
            {
              key: "status",
              header: "Status",
              cell: (c) => <StatusBadge status={c.status} />,
            },
            {
              key: "progress",
              header: "Progress",
              cell: (c) => (
                <div className="w-24">
                  <Progress value={progressOf(c)} size="sm" />
                </div>
              ),
            },
            {
              key: "value",
              header: "Value",
              align: "right",
              cell: (c) => (
                <MoneyDisplay amount={c.totalAmount} compact size="sm" />
              ),
            },
            {
              key: "date",
              header: "Started",
              align: "right",
              cell: (c) => (
                <span className="text-muted-foreground">
                  {formatDate(c.startDate, "short")}
                </span>
              ),
            },
          ]}
          mobileCard={(c) => (
            <Card className="p-4">
              <div className="flex items-center justify-between gap-2">
                <StatusBadge status={c.status} />
                <MoneyDisplay amount={c.totalAmount} compact size="sm" />
              </div>
              <Link
                href={`/contracts/${c.id}`}
                className="mt-2 block font-medium text-foreground"
              >
                {c.title}
              </Link>
              <p className="mt-1 text-xs text-muted-foreground">
                {getUser(otherParty(c))?.name}
              </p>
              <Progress value={progressOf(c)} size="sm" className="mt-3" />
            </Card>
          )}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Card key={c.id} interactive className="p-5">
              <div className="flex items-start justify-between gap-2">
                <StatusBadge status={c.status} />
                <MoneyDisplay amount={c.totalAmount} compact size="sm" />
              </div>
              <Link
                href={`/contracts/${c.id}`}
                className="mt-3 block text-base font-semibold text-foreground hover:text-primary"
              >
                {c.title}
              </Link>
              <div className="mt-3 flex items-center gap-2">
                <UserAvatar
                  userId={otherParty(c)}
                  size="sm"
                  showOnline={false}
                />
                <span className="text-sm text-muted-foreground">
                  {getUser(otherParty(c))?.name}
                </span>
              </div>
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                  <span>Progress</span>
                  <span>{Math.round(progressOf(c))}%</span>
                </div>
                <Progress value={progressOf(c)} size="sm" />
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                Started {formatDate(c.startDate, "short")}
              </p>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
