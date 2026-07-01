"use client";

import { Check, Download } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { MoneyDisplay } from "@/components/shared/money-display";
import { Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RadioCard } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { formatDate } from "@/lib/utils";

const invoices = [
  { id: "INV-2026-06", date: "2026-06-01", amount: 49, status: "completed" },
  { id: "INV-2026-05", date: "2026-05-01", amount: 49, status: "completed" },
  { id: "INV-2026-04", date: "2026-04-01", amount: 49, status: "completed" },
];

export default function BillingSettingsPage() {
  const { toast } = useToast();
  const [upgradeOpen, setUpgradeOpen] = useState(false);
  const [cancelOpen, setCancelOpen] = useState(false);
  const [plan, setPlan] = useState("business");

  return (
    <div className="space-y-6">
      <Section title="Current plan">
        <Card className="flex flex-col gap-4 border-primary/30 bg-primary-soft/20 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <p className="text-lg font-semibold text-foreground">Business</p>
              <Badge tone="primary">Active</Badge>
            </div>
            <p className="mt-1 text-sm text-muted-foreground">
              $49 / seat / month · renews {formatDate("2026-07-01")}
            </p>
          </div>
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setUpgradeOpen(true)}>
              Change plan
            </Button>
            <Button
              variant="ghost"
              onClick={() => setCancelOpen(true)}
              className="text-danger"
            >
              Cancel
            </Button>
          </div>
        </Card>
      </Section>

      <Section title="Payment method">
        <div className="flex items-center justify-between rounded-lg border border-border p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-12 items-center justify-center rounded bg-surface-muted text-xs font-semibold text-foreground">
              VISA
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">
                Visa •••• 4242
              </p>
              <p className="text-xs text-muted-foreground">Expires 09/27</p>
            </div>
          </div>
          <Button
            variant="secondary"
            size="sm"
            onClick={() => toast({ title: "Update payment method" })}
          >
            Update
          </Button>
        </div>
      </Section>

      <Section title="Invoice history" noPadding>
        <ul className="divide-y divide-border">
          {invoices.map((inv) => (
            <li
              key={inv.id}
              className="flex items-center justify-between px-5 py-3.5"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{inv.id}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDate(inv.date)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <MoneyDisplay amount={inv.amount} size="sm" />
                <StatusBadge status={inv.status} dot={false} />
                <Button
                  variant="ghost"
                  size="icon-sm"
                  aria-label="Download invoice"
                  onClick={() => toast({ title: "Invoice downloaded" })}
                >
                  <Download className="size-4" />
                </Button>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Dialog
        open={upgradeOpen}
        onClose={() => setUpgradeOpen(false)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Change plan"
          onClose={() => setUpgradeOpen(false)}
        />
        <DialogBody className="space-y-3">
          {[
            { id: "free", title: "Free", desc: "10% fee, no subscription" },
            {
              id: "business",
              title: "Business — $49/seat",
              desc: "7% fee, team features",
            },
            {
              id: "enterprise",
              title: "Enterprise",
              desc: "Custom pricing & SLA",
            },
          ].map((p) => (
            <RadioCard
              key={p.id}
              checked={plan === p.id}
              onSelect={() => setPlan(p.id)}
              title={p.title}
              description={p.desc}
              icon={plan === p.id ? <Check className="size-4.5" /> : undefined}
            />
          ))}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setUpgradeOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setUpgradeOpen(false);
              toast({ title: "Plan updated" });
            }}
          >
            Confirm change
          </Button>
        </DialogFooter>
      </Dialog>

      <ConfirmationDialog
        open={cancelOpen}
        onClose={() => setCancelOpen(false)}
        onConfirm={() =>
          toast({ title: "Subscription cancelled", variant: "info" })
        }
        title="Cancel subscription?"
        description="You'll keep Business features until the end of your billing period, then move to the Free plan."
        confirmLabel="Cancel subscription"
        variant="danger"
      />
    </div>
  );
}
