"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { DataTable } from "@/components/shared/data-table";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/input";
import { contracts } from "@/data/contracts";
import { getUser } from "@/data/users";

export default function AdminContractsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");

  const filtered = useMemo(
    () =>
      contracts.filter(
        (c) =>
          (status === "all" || c.status === status) &&
          (query === "" || c.title.toLowerCase().includes(query.toLowerCase())),
      ),
    [status, query],
  );

  const totalValue = contracts.reduce((s, c) => s + c.totalAmount, 0);
  const disputed = contracts.filter((c) => c.status === "disputed").length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contract management"
        description="Oversee all contracts on the platform."
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard label="Total contracts" value={contracts.length} />
        <MetricCard
          label="Active"
          value={contracts.filter((c) => c.status === "active").length}
          tone="primary"
        />
        <MetricCard label="Disputed" value={disputed} tone="danger" />
        <MetricCard
          label="Total value"
          value={<MoneyDisplay amount={totalValue} compact size="lg" />}
          tone="success"
        />
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search contracts…"
          className="lg:max-w-xs"
        />
        <Select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="w-auto"
        >
          {[
            "all",
            "active",
            "paused",
            "completed",
            "cancelled",
            "disputed",
            "awaiting_acceptance",
          ].map((s) => (
            <option key={s} value={s}>
              {s === "all" ? "All statuses" : s.replace(/_/g, " ")}
            </option>
          ))}
        </Select>
      </div>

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
            key: "client",
            header: "Client",
            cell: (c) => (
              <span className="text-muted-foreground">
                {getUser(c.clientId)?.name}
              </span>
            ),
          },
          {
            key: "talent",
            header: "Talent",
            cell: (c) => (
              <span className="text-muted-foreground">
                {getUser(c.talentId)?.name}
              </span>
            ),
          },
          {
            key: "status",
            header: "Status",
            cell: (c) => <StatusBadge status={c.status} />,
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
            key: "act",
            header: "",
            align: "right",
            cell: (c) => (
              <Button size="sm" variant="secondary" asChild>
                <Link href={`/contracts/${c.id}`}>View</Link>
              </Button>
            ),
          },
        ]}
        mobileCard={(c) => (
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <StatusBadge status={c.status} />
              <MoneyDisplay amount={c.totalAmount} compact size="sm" />
            </div>
            <Link
              href={`/contracts/${c.id}`}
              className="mt-2 block font-medium text-foreground"
            >
              {c.title}
            </Link>
            <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
              <Avatar
                name={getUser(c.clientId)?.name ?? ""}
                color={getUser(c.clientId)?.avatarColor}
                size="xs"
              />
              {getUser(c.clientId)?.name} → {getUser(c.talentId)?.name}
            </div>
          </Card>
        )}
      />
    </div>
  );
}
