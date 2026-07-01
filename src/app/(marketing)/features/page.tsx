import {
  Banknote,
  BarChart3,
  FileSignature,
  FileText,
  FolderKanban,
  Gavel,
  MessagesSquare,
  Milestone,
  Paperclip,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";
import type { Metadata } from "next";
import { MarketingSection, SectionHeading } from "@/components/marketing/bits";
import { CtaBand } from "@/components/marketing/cta-band";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "Features" };

const sections = [
  {
    icon: FolderKanban,
    title: "Project hiring",
    text: "Post detailed projects with budgets, skills, screening questions, and attachments. Invite specific talent or open it to the marketplace.",
  },
  {
    icon: FileText,
    title: "Proposals",
    text: "Receive structured proposals with pricing, timelines, suggested milestones, and skill-match scoring. Shortlist and compare side by side.",
  },
  {
    icon: FileSignature,
    title: "Contracts",
    text: "Turn an accepted proposal into a contract with clear scope, deliverables, revision policy, and cancellation terms.",
  },
  {
    icon: Milestone,
    title: "Milestones",
    text: "Break work into fundable milestones, each with its own status, due date, attachments, and revision history.",
  },
  {
    icon: Wallet,
    title: "Escrow payment tracking",
    text: "Fund milestones into a protected escrow balance recorded on an immutable, double-entry ledger.",
  },
  {
    icon: MessagesSquare,
    title: "Messaging",
    text: "A real-time workspace per contract with read receipts, typing indicators, replies, and pinned messages.",
  },
  {
    icon: Paperclip,
    title: "File sharing",
    text: "Attach images, PDFs, docs, and design files to messages, milestones, and disputes — all in one shared panel.",
  },
  {
    icon: Gavel,
    title: "Disputes",
    text: "Open evidence-based disputes tied to a contract or milestone, with admin-led resolution and partial releases.",
  },
  {
    icon: Banknote,
    title: "Wallets",
    text: "Separate available, pending, and escrow balances give everyone a precise picture of their money.",
  },
  {
    icon: BarChart3,
    title: "Withdrawals",
    text: "Request payouts to verified bank or mobile accounts with transparent fees and processing timelines.",
  },
  {
    icon: BarChart3,
    title: "Analytics",
    text: "Track spending, earnings, success rates, completion times, and more with clean, focused dashboards.",
  },
  {
    icon: Sparkles,
    title: "AI assistance",
    text: "Requirement analysis, proposal drafting, contract risk checks, and message summaries — assistive, never deciding.",
  },
  {
    icon: ShieldCheck,
    title: "Admin controls",
    text: "Moderate users, projects, payments, withdrawals, and disputes with a complete audit trail.",
  },
];

export default function FeaturesPage() {
  return (
    <>
      <MarketingSection className="!pb-10">
        <SectionHeading
          eyebrow="Features"
          title="Everything the contract lifecycle needs"
          description="ContractFlow covers hiring, agreements, secure payments, collaboration, and resolution — without stitching together five different tools."
        />
      </MarketingSection>
      <MarketingSection className="!pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sections.map((s) => {
            const Icon = s.icon;
            return (
              <Card key={s.title} interactive className="p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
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
      </MarketingSection>
      <CtaBand
        title="See the full workflow in action"
        description="Explore the dashboards for clients, talent, and admins."
      />
    </>
  );
}
