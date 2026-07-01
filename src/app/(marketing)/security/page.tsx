import {
  Eye,
  FileLock2,
  Fingerprint,
  KeyRound,
  ScrollText,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import type { Metadata } from "next";
import { MarketingSection, SectionHeading } from "@/components/marketing/bits";
import { CtaBand } from "@/components/marketing/cta-band";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Security" };

const items = [
  {
    icon: Fingerprint,
    title: "Account security",
    text: "Two-factor authentication, recovery codes, active session management, and login history keep accounts protected.",
  },
  {
    icon: KeyRound,
    title: "Permission controls",
    text: "Role-based access for clients, talent, and admins ensures people only see and do what their role allows.",
  },
  {
    icon: ScrollText,
    title: "Audit logs",
    text: "Sensitive actions — suspensions, releases, refunds — are recorded in an append-only audit trail.",
  },
  {
    icon: Wallet,
    title: "Payment protection",
    text: "Milestone escrow and a double-entry ledger keep funds accounted for from funding to payout.",
  },
  {
    icon: FileLock2,
    title: "Data protection",
    text: "Privacy controls let members decide what's visible, from earnings to activity and search presence.",
  },
  {
    icon: Eye,
    title: "Dispute evidence",
    text: "Disputes are resolved on documented evidence and message excerpts, not guesswork.",
  },
  {
    icon: ShieldCheck,
    title: "Secure file handling",
    text: "Attachments are scoped to the contract or dispute they belong to and shared only with the right parties.",
  },
];

export default function SecurityPage() {
  return (
    <>
      <MarketingSection className="!pb-10">
        <SectionHeading
          eyebrow="Security & trust"
          title="Designed to protect both sides of every contract"
          description="ContractFlow treats money, identity, and evidence with the seriousness a financial platform demands."
        />
      </MarketingSection>
      <MarketingSection className="!pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => {
            const Icon = s.icon;
            return (
              <Card key={s.title} className="p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-success-soft text-success">
                  <Icon className="size-5.5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {s.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {s.text}
                </p>
              </Card>
            );
          })}
        </div>
        <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-muted-foreground">
          ContractFlow is a portfolio demonstration. This page describes product
          intent and does not claim any specific real-world certification or
          compliance status.
        </p>
      </MarketingSection>
      <CtaBand title="Build on a foundation of trust" />
    </>
  );
}
