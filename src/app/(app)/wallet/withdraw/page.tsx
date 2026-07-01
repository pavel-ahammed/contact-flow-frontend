"use client";

import { ArrowLeft, CheckCircle2, Clock } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, Input, Select } from "@/components/ui/input";
import { getPaymentMethods } from "@/data/transactions";
import { formatMoney } from "@/lib/utils";

const AVAILABLE = 12420;

export default function WithdrawPage() {
  const { user } = useSession();
  const methods = (
    getPaymentMethods(user.id).length
      ? getPaymentMethods(user.id)
      : getPaymentMethods("tl-1")
  ).filter((m) => m.type !== "card");
  const [step, setStep] = useState<"form" | "confirm" | "done">("form");
  const [amount, setAmount] = useState("5000");
  const [methodId, setMethodId] = useState(methods[0]?.id ?? "");
  const [error, setError] = useState("");

  const value = Number(amount) || 0;
  const fee = Math.max(2, Math.round(value * 0.005));
  const net = value - fee;
  const method = methods.find((m) => m.id === methodId);

  const next = () => {
    if (value < 50) {
      setError("Minimum withdrawal is $50.");
      return;
    }
    if (value > AVAILABLE) {
      setError("Amount exceeds your available balance.");
      return;
    }
    setError("");
    setStep("confirm");
  };

  if (step === "done") {
    return (
      <div className="mx-auto max-w-md py-10 text-center">
        <span className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-success-soft text-success">
          <CheckCircle2 className="size-8" />
        </span>
        <h1 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
          Withdrawal requested
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          {formatMoney(net)} is on its way to {method?.label} ••••{" "}
          {method?.last4}. It's under review and typically completes in 1–3
          business days.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href="/wallet/withdrawals">View withdrawals</Link>
          </Button>
          <Button variant="secondary" asChild>
            <Link href="/wallet">Back to wallet</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Request a withdrawal"
        description="Move your available balance to a verified account."
        breadcrumbs={[
          { label: "Wallet", href: "/wallet" },
          { label: "Withdraw" },
        ]}
      />

      <div className="mx-auto max-w-lg space-y-6">
        <Card className="bg-gradient-to-br from-success/90 to-success p-5 text-white">
          <p className="text-sm text-white/80">Available to withdraw</p>
          <MoneyDisplay
            amount={AVAILABLE}
            className="mt-1 block text-white"
            size="xl"
          />
        </Card>

        {step === "form" ? (
          <Section title="Withdrawal details">
            <div className="space-y-4">
              <Field label="Amount" required error={error}>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-7"
                    aria-invalid={!!error}
                  />
                </div>
                <div className="mt-2 flex gap-2">
                  {[1000, 5000, AVAILABLE].map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setAmount(String(v))}
                      className="rounded-md border border-border px-2.5 py-1 text-xs text-muted-foreground hover:border-primary hover:text-foreground"
                    >
                      {v === AVAILABLE
                        ? "Max"
                        : formatMoney(v, { compact: true })}
                    </button>
                  ))}
                </div>
              </Field>
              <Field label="Withdraw to">
                <Select
                  value={methodId}
                  onChange={(e) => setMethodId(e.target.value)}
                >
                  {methods.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label} •••• {m.last4}
                    </option>
                  ))}
                </Select>
              </Field>

              <div className="rounded-lg border border-border bg-surface-muted/40 p-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <MoneyDisplay amount={value} size="sm" />
                </div>
                <div className="mt-1.5 flex justify-between">
                  <span className="text-muted-foreground">Processing fee</span>
                  <span className="text-foreground">−{formatMoney(fee)}</span>
                </div>
                <div className="mt-1.5 flex justify-between border-t border-border pt-1.5">
                  <span className="font-medium text-foreground">
                    You'll receive
                  </span>
                  <MoneyDisplay amount={net} size="sm" tone="success" />
                </div>
                <p className="mt-2 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Clock className="size-3.5" /> Estimated 1–3 business days
                </p>
              </div>

              <Button className="w-full" size="lg" onClick={next}>
                Continue
              </Button>
            </div>
          </Section>
        ) : (
          <Section title="Confirm withdrawal">
            <div className="space-y-4">
              <div className="rounded-lg border border-border p-4 text-sm">
                <div className="flex justify-between py-1">
                  <span className="text-muted-foreground">Amount</span>
                  <MoneyDisplay amount={value} size="sm" />
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-muted-foreground">Fee</span>
                  <span>−{formatMoney(fee)}</span>
                </div>
                <div className="flex justify-between border-t border-border py-1 pt-2 font-medium">
                  <span className="text-foreground">You'll receive</span>
                  <MoneyDisplay amount={net} size="sm" tone="success" />
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-muted-foreground">Destination</span>
                  <span className="text-foreground">
                    {method?.label} •••• {method?.last4}
                  </span>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                By confirming, you request a withdrawal. It will be reviewed by
                the platform team before processing.
              </p>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={() => setStep("form")}>
                  <ArrowLeft className="size-4" /> Back
                </Button>
                <Button className="flex-1" onClick={() => setStep("done")}>
                  Confirm withdrawal
                </Button>
              </div>
            </div>
          </Section>
        )}
      </div>
    </div>
  );
}
