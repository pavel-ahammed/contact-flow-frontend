"use client";

import { Check, Minus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { MarketingSection, SectionHeading } from "@/components/marketing/bits";
import { CtaBand } from "@/components/marketing/cta-band";
import { Faq } from "@/components/marketing/faq";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Freelancer",
    tagline: "For independent professionals",
    monthly: 0,
    yearly: 0,
    note: "Free · 10% on released milestones",
    highlight: false,
    features: [
      "Unlimited proposals",
      "Milestone escrow",
      "Real-time workspace",
      "Wallet & withdrawals",
      "Basic analytics",
    ],
    cta: "Start earning",
  },
  {
    name: "Client",
    tagline: "For teams hiring talent",
    monthly: 0,
    yearly: 0,
    note: "Free · 10% platform fee",
    highlight: true,
    features: [
      "Unlimited projects",
      "Proposal comparison",
      "Milestone escrow",
      "AI requirement analyzer",
      "Spending analytics",
      "Priority support",
    ],
    cta: "Start hiring",
  },
  {
    name: "Business",
    tagline: "For scaling organisations",
    monthly: 49,
    yearly: 39,
    note: "per seat / month",
    highlight: false,
    features: [
      "Everything in Client",
      "Reduced 7% fee",
      "Team roles & permissions",
      "Advanced analytics",
      "Audit log export",
      "Dedicated manager",
    ],
    cta: "Contact sales",
  },
];

const comparison = [
  { label: "Milestone escrow", values: [true, true, true] },
  { label: "Real-time workspace", values: [true, true, true] },
  { label: "AI proposal assistant", values: [true, false, true] },
  { label: "AI requirement analyzer", values: [false, true, true] },
  {
    label: "Spending / earnings analytics",
    values: ["Basic", "Standard", "Advanced"],
  },
  { label: "Team roles & permissions", values: [false, false, true] },
  { label: "Audit log export", values: [false, false, true] },
  { label: "Platform fee", values: ["10%", "10%", "7%"] },
  { label: "Support", values: ["Standard", "Priority", "Dedicated"] },
];

const faqs = [
  {
    question: "Do I pay to join?",
    answer:
      "No. Freelancer and Client plans are free to use. A flat 10% platform fee applies only when a milestone is released. The Business plan adds a per-seat subscription with a reduced fee.",
  },
  {
    question: "Can I switch plans later?",
    answer:
      "Yes. You can upgrade or downgrade at any time. Changes apply at the start of your next billing cycle for paid plans.",
  },
  {
    question: "Are there withdrawal fees?",
    answer:
      "Withdrawals carry a small, transparent processing fee shown before you confirm. There are no hidden charges.",
  },
  {
    question: "Is this real billing?",
    answer:
      "No — ContractFlow is a portfolio demo. Plans, prices, and invoices are illustrative and no real charges occur.",
  },
];

export default function PricingPage() {
  const [cycle, setCycle] = useState<"monthly" | "yearly">("monthly");

  return (
    <>
      <MarketingSection className="!pb-10">
        <SectionHeading
          eyebrow="Pricing"
          title="Pricing that rewards getting work done"
          description="Start free. Pay a flat platform fee only when milestones are released."
        />
        <div className="mt-8 flex justify-center">
          <SegmentedControl
            value={cycle}
            onChange={setCycle}
            options={[
              { value: "monthly", label: "Monthly" },
              { value: "yearly", label: "Yearly · save 20%" },
            ]}
          />
        </div>
      </MarketingSection>

      <MarketingSection className="!pt-0">
        <div className="grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => {
            const price = cycle === "monthly" ? plan.monthly : plan.yearly;
            return (
              <Card
                key={plan.name}
                className={cn(
                  "relative flex flex-col p-7",
                  plan.highlight && "ring-2 ring-primary",
                )}
              >
                {plan.highlight && (
                  <Badge tone="primary" className="absolute right-6 top-6">
                    Most popular
                  </Badge>
                )}
                <h3 className="text-lg font-semibold text-foreground">
                  {plan.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">
                  {plan.tagline}
                </p>
                <div className="mt-5 flex items-end gap-1">
                  <span className="text-4xl font-semibold tracking-tight text-foreground">
                    {price === 0 ? "Free" : `$${price}`}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted-foreground">
                  {plan.note}
                </p>
                <ul className="mt-6 flex-1 space-y-2.5">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <Check className="mt-0.5 size-4.5 shrink-0 text-success" />{" "}
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  className="mt-7 w-full"
                  variant={plan.highlight ? "primary" : "secondary"}
                  asChild
                >
                  <Link
                    href={plan.name === "Business" ? "/contact" : "/sign-up"}
                  >
                    {plan.cta}
                  </Link>
                </Button>
              </Card>
            );
          })}
        </div>
      </MarketingSection>

      {/* Comparison table */}
      <MarketingSection className="border-t border-border bg-surface/40 !py-16">
        <SectionHeading title="Compare plans" />
        <div className="mx-auto mt-10 max-w-4xl overflow-x-auto rounded-2xl border border-border bg-surface">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="px-5 py-4 text-left font-medium text-muted-foreground">
                  Feature
                </th>
                {plans.map((p) => (
                  <th
                    key={p.name}
                    className="px-5 py-4 text-center font-semibold text-foreground"
                  >
                    {p.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr
                  key={row.label}
                  className="border-b border-border last:border-0"
                >
                  <td className="px-5 py-3.5 text-foreground">{row.label}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className="px-5 py-3.5 text-center">
                      {v === true ? (
                        <Check className="mx-auto size-4.5 text-success" />
                      ) : v === false ? (
                        <Minus className="mx-auto size-4.5 text-subtle-foreground" />
                      ) : (
                        <span className="text-muted-foreground">{v}</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </MarketingSection>

      <MarketingSection className="!py-16">
        <SectionHeading eyebrow="FAQ" title="Pricing questions" />
        <div className="mx-auto mt-10 max-w-3xl">
          <Faq items={faqs} />
        </div>
      </MarketingSection>

      <CtaBand
        title="Ready to get started?"
        description="Create your free account and run your first milestone contract today."
      />
    </>
  );
}
