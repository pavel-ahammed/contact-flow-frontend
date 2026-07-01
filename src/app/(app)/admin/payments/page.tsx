"use client";

import { useMemo, useState } from "react";
import { TransactionRow } from "@/components/payments/transaction-row";
import { useToast } from "@/components/providers/toast-provider";
import { MetricCard } from "@/components/shared/metric-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Input, Select } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { adminAnalytics } from "@/data/analytics";
import { transactions } from "@/data/transactions";
import { formatDateTime } from "@/lib/utils";
import type { Transaction } from "@/types";

export default function AdminPaymentsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("all");
  const [selected, setSelected] = useState<Transaction | null>(null);
  const [adjustOpen, setAdjustOpen] = useState(false);

  const list = useMemo(() => {
    if (tab === "failures")
      return transactions.filter((t) => t.status === "failed");
    if (tab === "escrow")
      return transactions.filter((t) => t.type === "escrow_funding");
    if (tab === "refunds")
      return transactions.filter(
        (t) => t.type === "refund" || t.status === "refunded",
      );
    return transactions;
  }, [tab]);

  const escrowBalance = transactions
    .filter((t) => t.type === "escrow_funding" && t.status === "completed")
    .reduce((s, t) => s + t.net, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment management"
        description="Monitor transactions, escrow, and adjustments."
        actions={
          <Button onClick={() => setAdjustOpen(true)}>Add adjustment</Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard
          label="Gross volume"
          value={
            <MoneyDisplay
              amount={adminAnalytics.grossVolume}
              compact
              size="lg"
            />
          }
          tone="success"
        />
        <MetricCard
          label="Platform revenue"
          value={
            <MoneyDisplay
              amount={adminAnalytics.platformRevenue}
              compact
              size="lg"
            />
          }
          tone="primary"
        />
        <MetricCard
          label="In escrow"
          value={<MoneyDisplay amount={escrowBalance} compact size="lg" />}
          tone="info"
        />
        <MetricCard
          label="Failed (24h)"
          value={transactions.filter((t) => t.status === "failed").length}
          tone="danger"
        />
      </div>

      <Tabs
        tabs={[
          { value: "all", label: "All transactions" },
          { value: "escrow", label: "Escrow" },
          { value: "failures", label: "Failures" },
          { value: "refunds", label: "Refunds" },
        ]}
        value={tab}
        onChange={setTab}
      />

      <Section noPadding>
        <ul className="divide-y divide-border">
          {list.map((t) => (
            <li key={t.id}>
              <TransactionRow transaction={t} onClick={() => setSelected(t)} />
            </li>
          ))}
        </ul>
      </Section>

      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        mobileFullscreen={false}
      >
        {selected && (
          <>
            <DialogHeader
              title="Transaction details"
              description={selected.reference}
              onClose={() => setSelected(null)}
            />
            <DialogBody>
              <DefinitionList
                items={[
                  { label: "Type", value: selected.type.replace(/_/g, " ") },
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
                  {
                    label: "Status",
                    value: <StatusBadge status={selected.status} />,
                  },
                  { label: "Date", value: formatDateTime(selected.createdAt) },
                ]}
              />
            </DialogBody>
            <DialogFooter>
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Close
              </Button>
              {selected.status === "failed" && (
                <Button
                  onClick={() => {
                    setSelected(null);
                    toast({ title: "Retry triggered" });
                  }}
                >
                  Retry
                </Button>
              )}
            </DialogFooter>
          </>
        )}
      </Dialog>

      <Dialog
        open={adjustOpen}
        onClose={() => setAdjustOpen(false)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Add financial adjustment"
          description="Manually credit or debit a user's balance."
          onClose={() => setAdjustOpen(false)}
        />
        <DialogBody className="space-y-4">
          <Field label="User ID">
            <Input placeholder="tl-1" />
          </Field>
          <Field label="Type">
            <Select>
              <option>Credit</option>
              <option>Debit</option>
            </Select>
          </Field>
          <Field label="Amount">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                $
              </span>
              <Input type="number" className="pl-7" placeholder="0.00" />
            </div>
          </Field>
          <Field label="Reason">
            <Input placeholder="Goodwill credit — delayed payout" />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setAdjustOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setAdjustOpen(false);
              toast({ title: "Adjustment applied" });
            }}
          >
            Apply adjustment
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
