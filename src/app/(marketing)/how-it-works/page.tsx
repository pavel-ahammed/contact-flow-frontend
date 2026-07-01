import type { Metadata } from "next";
import { MarketingSection, SectionHeading } from "@/components/marketing/bits";
import { CtaBand } from "@/components/marketing/cta-band";
import { Badge } from "@/components/ui/badge";

export const metadata: Metadata = { title: "How it works" };

const clientFlow = [
  {
    title: "Create a project",
    text: "Describe the work, set a budget, and add required skills. The AI requirement analyzer flags anything unclear before you publish.",
  },
  {
    title: "Review proposals",
    text: "Compare candidates by price, timeline, skill match, and reviews. Shortlist your favourites and message them directly.",
  },
  {
    title: "Agree on a contract",
    text: "Convert a proposal into a contract with scope, deliverables, and milestones. Both parties confirm the terms.",
  },
  {
    title: "Fund a milestone",
    text: "Money moves into a protected escrow balance, so your talent can start with full confidence.",
  },
  {
    title: "Review the work",
    text: "Receive submissions in the workspace, request revisions, or approve when you're satisfied.",
  },
  {
    title: "Release payment",
    text: "Approving a milestone releases the funds instantly. Leave a verified review to close the loop.",
  },
];

const talentFlow = [
  {
    title: "Find the right work",
    text: "Search and filter projects by skills, budget, client quality, and more. Save the ones worth a closer look.",
  },
  {
    title: "Submit a proposal",
    text: "Draft a strong proposal — faster with the AI assistant — including pricing, timeline, and suggested milestones.",
  },
  {
    title: "Sign the contract",
    text: "Review the scope and milestones, then accept. Run a contract risk check before you commit.",
  },
  {
    title: "Do the work",
    text: "Collaborate in the workspace: chat, share files, and submit each milestone for review.",
  },
  {
    title: "Get paid",
    text: "Approved milestones release funds to your wallet. Watch them clear from pending to available.",
  },
  {
    title: "Withdraw & grow",
    text: "Withdraw to your bank, track your analytics, and build a reputation that wins more work.",
  },
];

function Timeline({
  steps,
  tone,
}: {
  steps: typeof clientFlow;
  tone: "primary" | "accent";
}) {
  return (
    <ol className="relative space-y-8">
      {steps.map((step, i) => (
        <li key={step.title} className="relative flex gap-5 pl-2">
          <div className="flex flex-col items-center">
            <span
              className={`flex size-10 shrink-0 items-center justify-center rounded-full text-sm font-semibold text-white ${tone === "primary" ? "bg-primary" : "bg-accent"}`}
            >
              {i + 1}
            </span>
            {i < steps.length - 1 && (
              <span className="mt-1 h-full w-px flex-1 bg-border" />
            )}
          </div>
          <div className="pb-2">
            <h3 className="text-base font-semibold text-foreground">
              {step.title}
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {step.text}
            </p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function HowItWorksPage() {
  return (
    <>
      <MarketingSection className="!pb-10">
        <SectionHeading
          eyebrow="How it works"
          title="From first brief to final payout"
          description="ContractFlow keeps both sides aligned at every step — with the money always accounted for."
        />
      </MarketingSection>
      <MarketingSection className="!pt-0">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Badge tone="primary" className="mb-6">
              For clients
            </Badge>
            <Timeline steps={clientFlow} tone="primary" />
          </div>
          <div>
            <Badge tone="accent" className="mb-6">
              For talent
            </Badge>
            <Timeline steps={talentFlow} tone="accent" />
          </div>
        </div>
      </MarketingSection>
      <CtaBand />
    </>
  );
}
