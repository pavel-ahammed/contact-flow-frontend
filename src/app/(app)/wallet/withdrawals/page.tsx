"use client";

import { ArrowDownToLine, Plus } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { DefinitionList } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Tabs } from "@/components/ui/tabs";
import { getWithdrawalsByUser } from "@/data/withdrawals";
import { formatDate } from "@/lib/utils";
import type { Withdrawal } from "@/types";

const tabFilter: Record<string, (w: Withdrawal) => boolean> = {
  all: () => true,
  pending: (w) =>
    ["pending", "under_review", "approved", "processing"].includes(w.status),
  completed: (w) => w.status === "completed",
  rejected: (w) => ["rejected", "cancelled"].includes(w.status),
};

export default function WithdrawalsPage() {
  const { user } = useSession();
  const [tab, setTab] = useState("all");
  const [selected, setSelected] = useState<Withdrawal | null>(null);

  const all = useMemo(() => getWithdrawalsByUser(user.id), [user.id]);
  const list = all.filter(tabFilter[tab]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Withdrawal history"
        description="Track the status of your withdrawal requests."
        breadcrumbs={[
          { label: "Wallet", href: "/wallet" },
          { label: "Withdrawals" },
        ]}
        actions={
          <Button asChild>
            <Link href="/wallet/withdraw">
              <Plus className="size-4" /> New withdrawal
            </Link>
          </Button>
        }
      />

      <Tabs
        tabs={[
          { value: "all", label: "All", count: all.length },
          { value: "pending", label: "In progress" },
          { value: "completed", label: "Completed" },
          { value: "rejected", label: "Closed" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {list.length === 0 ? (
        <EmptyState
          icon={<ArrowDownToLine className="size-7" />}
          title="No withdrawals"
          description="Your withdrawal requests will appear here."
          action={
            <Button asChild>
              <Link href="/wallet/withdraw">Request a withdrawal</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((w) => (
            <Card
              key={w.id}
              interactive
              className="cursor-pointer p-5"
              onClick={() => setSelected(w)}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="font-mono text-xs text-muted-foreground">
                  {w.reference}
                </span>
                <StatusBadge status={w.status} dot={false} />
              </div>
              <MoneyDisplay amount={w.net} size="lg" className="mt-3 block" />
              <p className="mt-1 text-xs text-muted-foreground">
                to {w.methodLabel}
              </p>
              <p className="mt-3 text-xs text-muted-foreground">
                Requested {formatDate(w.requestedAt)}
              </p>
            </Card>
          ))}
        </div>
      )}

      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        mobileFullscreen={false}
      >
        {selected && (
          <>
            <DialogHeader
              title={`Withdrawal ${selected.reference}`}
              onClose={() => setSelected(null)}
            />
            <DialogBody>
              <div className="mb-4 text-center">
                <MoneyDisplay amount={selected.net} size="xl" />
                <div className="mt-2 flex justify-center">
                  <StatusBadge status={selected.status} />
                </div>
              </div>
              <DefinitionList
                items={[
                  {
                    label: "Gross amount",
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
                  { label: "Destination", value: selected.methodLabel },
                  {
                    label: "Requested",
                    value: formatDate(selected.requestedAt),
                  },
                  ...(selected.processedAt
                    ? [
                        {
                          label: "Processed",
                          value: formatDate(selected.processedAt),
                        },
                      ]
                    : []),
                ]}
              />
              {selected.note && (
                <p className="mt-3 rounded-lg bg-surface-muted/50 p-3 text-sm text-muted-foreground">
                  {selected.note}
                </p>
              )}
            </DialogBody>
            <DialogFooter>
              <Button variant="secondary" onClick={() => setSelected(null)}>
                Close
              </Button>
            </DialogFooter>
          </>
        )}
      </Dialog>
    </div>
  );
}
