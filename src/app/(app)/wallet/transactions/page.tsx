"use client";

import { Download, Receipt } from "lucide-react";
import { useMemo, useState } from "react";
import { TransactionRow } from "@/components/payments/transaction-row";
import { useSession } from "@/components/providers/session-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { Select } from "@/components/ui/input";
import { getContract } from "@/data/contracts";
import { getTransactionsByUser } from "@/data/transactions";
import { transactionTypeLabels } from "@/lib/status";
import { formatDateTime } from "@/lib/utils";
import type { Transaction } from "@/types";

export default function TransactionsPage() {
  const { user } = useSession();
  const [query, setQuery] = useState("");
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<Transaction | null>(null);

  const all = useMemo(() => getTransactionsByUser(user.id), [user.id]);
  const filtered = all.filter(
    (t) =>
      (type === "all" || t.type === type) &&
      (status === "all" || t.status === status) &&
      (query === "" ||
        t.reference.toLowerCase().includes(query.toLowerCase()) ||
        t.description.toLowerCase().includes(query.toLowerCase())),
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Transactions"
        description="A complete record of money moving in and out of your wallet."
        breadcrumbs={[
          { label: "Wallet", href: "/wallet" },
          { label: "Transactions" },
        ]}
        actions={
          <Button variant="secondary">
            <Download className="size-4" /> Download statement
          </Button>
        }
      />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search by reference…"
          className="lg:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <Select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-auto"
          >
            <option value="all">All types</option>
            {Object.entries(transactionTypeLabels).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </Select>
          <Select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="w-auto"
          >
            {[
              "all",
              "pending",
              "processing",
              "completed",
              "failed",
              "refunded",
              "cancelled",
            ].map((s) => (
              <option key={s} value={s}>
                {s === "all" ? "All statuses" : s}
              </option>
            ))}
          </Select>
        </div>
      </div>

      {filtered.length === 0 ? (
        <Section>
          <EmptyState
            icon={<Receipt className="size-7" />}
            title="No transactions"
            description="No transactions match your filters."
          />
        </Section>
      ) : (
        <Section noPadding>
          <ul className="divide-y divide-border">
            {filtered.map((t) => (
              <li key={t.id}>
                <TransactionRow
                  transaction={t}
                  onClick={() => setSelected(t)}
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Transaction details"
      >
        {selected && (
          <div className="space-y-5 p-5">
            <div className="text-center">
              <MoneyDisplay amount={selected.net} size="xl" />
              <div className="mt-2 flex justify-center">
                <StatusBadge status={selected.status} />
              </div>
            </div>
            <DefinitionList
              items={[
                {
                  label: "Reference",
                  value: (
                    <span className="font-mono text-xs">
                      {selected.reference}
                    </span>
                  ),
                },
                { label: "Type", value: transactionTypeLabels[selected.type] },
                {
                  label: "Amount",
                  value: <MoneyDisplay amount={selected.amount} size="sm" />,
                },
                {
                  label: "Fee",
                  value: <MoneyDisplay amount={selected.fee} size="sm" />,
                },
                {
                  label: "Net",
                  value: <MoneyDisplay amount={selected.net} size="sm" />,
                },
                { label: "Date", value: formatDateTime(selected.createdAt) },
                ...(selected.method
                  ? [{ label: "Method", value: selected.method }]
                  : []),
                ...(selected.contractId
                  ? [
                      {
                        label: "Contract",
                        value: getContract(selected.contractId)?.title ?? "—",
                      },
                    ]
                  : []),
              ]}
            />
            <div>
              <p className="mb-2 text-sm font-semibold text-foreground">
                Timeline
              </p>
              <ul className="space-y-3">
                {selected.timeline.map((step, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span
                      className={`mt-0.5 size-2.5 shrink-0 rounded-full ${step.done ? "bg-success" : "bg-danger"}`}
                    />
                    <div>
                      <p className="text-sm text-foreground">{step.label}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(step.timestamp)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Button variant="secondary" className="w-full">
              <Download className="size-4" /> Download receipt
            </Button>
          </div>
        )}
      </Drawer>
    </div>
  );
}
