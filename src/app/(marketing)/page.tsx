import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileSignature,
  Gavel,
  Lock,
  MessagesSquare,
  ScrollText,
  ShieldCheck,
  Sparkles,
  Star,
  Target,
  Users,
  Wallet,
} from "lucide-react";
import Link from "next/link";
import {
  Eyebrow,
  MarketingSection,
  SectionHeading,
} from "@/components/marketing/bits";
import { CtaBand } from "@/components/marketing/cta-band";
import { Faq } from "@/components/marketing/faq";
import { HeroMock } from "@/components/marketing/hero-mock";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const stats = [
  { value: "$14.2M", label: "Processed through escrow" },
  { value: "18,400+", label: "Verified members" },
  { value: "98.2%", label: "Milestones released on time" },
  { value: "1.8%", label: "Dispute rate" },
];

const trustedBy = [
  "Northwind",
  "BrightLedger",
  "Kintaro",
  "Aurelia",
  "Gridcove",
  "Helio",
];

const clientSteps = [
  {
    icon: FileSignature,
    title: "Post a project",
    text: "Describe the work, budget, and required skills. AI flags anything missing.",
  },
  {
    icon: Users,
    title: "Compare proposals",
    text: "Review, shortlist, and message candidates side by side.",
  },
  {
    icon: Wallet,
    title: "Fund a milestone",
    text: "Money is held safely in escrow — talent starts with confidence.",
  },
  {
    icon: CheckCircle2,
    title: "Approve & release",
    text: "Review the work and release payment in one click.",
  },
];

const talentSteps = [
  {
    icon: Target,
    title: "Find the right work",
    text: "Filter projects by skills, budget, and client quality.",
  },
  {
    icon: ScrollText,
    title: "Send a strong proposal",
    text: "Draft faster with the AI proposal assistant.",
  },
  {
    icon: MessagesSquare,
    title: "Deliver in a workspace",
    text: "Chat, share files, and submit milestones in one place.",
  },
  {
    icon: BarChart3,
    title: "Get paid & grow",
    text: "Track earnings, withdraw to your bank, build your reputation.",
  },
];

const features = [
  {
    icon: Wallet,
    title: "Milestone escrow",
    text: "Funds are held in an auditable escrow ledger and released only on approval.",
  },
  {
    icon: ScrollText,
    title: "Structured contracts",
    text: "Scope, deliverables, revision policy, and milestones — agreed up front.",
  },
  {
    icon: MessagesSquare,
    title: "Real-time workspace",
    text: "Threaded messaging, file sharing, and contract context in one view.",
  },
  {
    icon: Gavel,
    title: "Fair dispute resolution",
    text: "Evidence-based reviews with partial releases and refunds when needed.",
  },
  {
    icon: BarChart3,
    title: "Actionable analytics",
    text: "Spending, earnings, success rates, and on-time performance at a glance.",
  },
  {
    icon: ShieldCheck,
    title: "Verified members",
    text: "Identity and payment verification keeps the marketplace trustworthy.",
  },
];

const aiFeatures = [
  {
    title: "Requirement analyzer",
    text: "Catches missing details, suggests skills and milestones, and recommends a budget range.",
  },
  {
    title: "Proposal assistant",
    text: "Turns rough notes into a polished, on-brand proposal you can edit and send.",
  },
  {
    title: "Contract risk analysis",
    text: "Flags vague scope, tight deadlines, and missing acceptance criteria before you sign.",
  },
  {
    title: "Message summaries",
    text: "Distills long threads into decisions, open questions, and next actions.",
  },
];

const testimonials = [
  {
    name: "Marcus Bellweather",
    role: "VP Product, Northwind Labs",
    color: "#4f46e5",
    quote:
      "We replaced three tools with ContractFlow. Funding milestones and approving work is genuinely one click, and the audit trail is immaculate.",
  },
  {
    name: "Priya Raghunathan",
    role: "Senior Product Designer",
    color: "#db2777",
    quote:
      "I always know exactly where my money is. Escrow funding before I start removes all the awkwardness — I just focus on the work.",
  },
  {
    name: "Eitan Rosenfeld",
    role: "Platform Engineer",
    color: "#059669",
    quote:
      "The contract structure and dispute process are the most professional I've used on any marketplace. It feels built for serious work.",
  },
];

const faqs = [
  {
    question: "How does milestone escrow work?",
    answer:
      "Clients fund a milestone before work begins. The money sits in a dedicated escrow balance recorded on an immutable ledger. When the client approves the submitted work, funds are released to the talent's wallet — never before.",
  },
  {
    question: "What happens if there's a disagreement?",
    answer:
      "Either party can open a dispute tied to a specific contract or milestone. Both sides submit evidence, and an admin can request more information, propose a resolution, or issue full or partial releases and refunds.",
  },
  {
    question: "How do payouts and withdrawals work?",
    answer:
      "Released funds clear from your pending balance to your available balance, then you can withdraw to a verified bank or mobile account. Withdrawals are reviewed and processed by the platform team.",
  },
  {
    question: "Is ContractFlow a real payment service?",
    answer:
      "No — this is a portfolio demonstration. All data is mock data and no real payments are processed. It's built to showcase a complete, production-quality product experience.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 -z-10 bg-grid [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-8 lg:py-24 lg:px-8">
          <div>
            <Eyebrow>
              <Sparkles className="size-3.5 text-primary" /> Now with
              AI-assisted contracts
            </Eyebrow>
            <h1 className="mt-5 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Hire, contract, and pay — with escrow built in.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted-foreground">
              ContractFlow brings projects, milestone contracts, secure escrow
              payments, messaging, and dispute resolution into one professional
              workspace for clients and independent talent.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild>
                <Link href="/sign-up">
                  Start for free <ArrowRight className="size-4" />
                </Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/how-it-works">See how it works</Link>
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-success" /> No card
                required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-success" /> Escrow
                protection
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="size-4 text-success" /> Cancel anytime
              </span>
            </div>
          </div>
          <HeroMock />
        </div>
      </section>

      {/* Trusted by */}
      <div className="border-b border-border bg-surface/50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-muted-foreground">
            Trusted by modern teams and independent professionals
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
            {trustedBy.map((name) => (
              <span
                key={name}
                className="text-lg font-semibold tracking-tight text-subtle-foreground"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <MarketingSection className="!py-14">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {s.value}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </MarketingSection>

      {/* How it works */}
      <MarketingSection className="border-t border-border bg-surface/40">
        <SectionHeading
          eyebrow="How it works"
          title="A clear path from brief to payment"
          description="Two roles, one workflow. Everyone always knows the next step and where the money is."
        />
        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          {[
            {
              label: "For clients",
              steps: clientSteps,
              tone: "primary" as const,
            },
            {
              label: "For talent",
              steps: talentSteps,
              tone: "accent" as const,
            },
          ].map((group) => (
            <div key={group.label}>
              <Badge tone={group.tone} className="mb-5">
                {group.label}
              </Badge>
              <ol className="space-y-5">
                {group.steps.map((step, i) => {
                  const Icon = step.icon;
                  return (
                    <li key={step.title} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <span className="flex size-10 items-center justify-center rounded-xl bg-surface text-primary ring-1 ring-border">
                          <Icon className="size-5" />
                        </span>
                        {i < group.steps.length - 1 && (
                          <span className="mt-1 h-full w-px flex-1 bg-border" />
                        )}
                      </div>
                      <div className="pb-2">
                        <h3 className="text-base font-semibold text-foreground">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          ))}
        </div>
      </MarketingSection>

      {/* Escrow explainer */}
      <MarketingSection>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              center={false}
              eyebrow="Escrow & milestones"
              title="Money moves only when work is approved"
              description="Every milestone is funded into a dedicated escrow balance and recorded on an immutable, double-entry ledger. Talent starts knowing the money is there; clients release only when satisfied."
            />
            <ul className="mt-6 space-y-3">
              {[
                "Fund milestones into protected escrow",
                "Submit work and request revisions in-thread",
                "Release full or partial payments on approval",
                "Reconcile every cent with a clear transaction trail",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2 className="mt-0.5 size-4.5 shrink-0 text-success" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <Card className="p-6">
            <div className="space-y-3">
              {[
                {
                  label: "Escrow funding",
                  amount: "+$6,000",
                  tone: "text-info",
                },
                {
                  label: "Work submitted",
                  amount: "Milestone 2",
                  tone: "text-muted-foreground",
                },
                {
                  label: "Client approval",
                  amount: "Approved",
                  tone: "text-success",
                },
                {
                  label: "Payment released",
                  amount: "+$5,400 net",
                  tone: "text-success",
                },
                {
                  label: "Platform fee",
                  amount: "−$600",
                  tone: "text-muted-foreground",
                },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-border bg-surface px-4 py-3"
                >
                  <span className="text-sm text-foreground">{row.label}</span>
                  <span
                    className={`text-sm font-semibold tabular-nums ${row.tone}`}
                  >
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </MarketingSection>

      {/* Features grid */}
      <MarketingSection className="border-t border-border bg-surface/40">
        <SectionHeading
          eyebrow="Everything you need"
          title="Built for the entire contract lifecycle"
          description="From the first proposal to the final payout, every step is structured, transparent, and professional."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => {
            const Icon = f.icon;
            return (
              <Card key={f.title} interactive className="p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="size-5.5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>
              </Card>
            );
          })}
        </div>
      </MarketingSection>

      {/* AI features */}
      <MarketingSection>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              center={false}
              eyebrow="AI assistance"
              title="Smart help, human decisions"
              description="AI speeds up the busywork around contracts. Every financial, contractual, and dispute decision stays firmly in human hands."
            />
            <Link
              href="/features"
              className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
            >
              Explore all AI features <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {aiFeatures.map((f) => (
              <Card key={f.title} className="p-5">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent-soft text-accent">
                  <Sparkles className="size-4.5" />
                </span>
                <h3 className="mt-3 text-sm font-semibold text-foreground">
                  {f.title}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{f.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </MarketingSection>

      {/* Security strip */}
      <MarketingSection className="!py-12">
        <Card className="flex flex-col items-center gap-6 p-8 text-center sm:flex-row sm:text-left">
          <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-success-soft text-success">
            <Lock className="size-7" />
          </span>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground">
              Security and trust at the core
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Identity verification, permission controls, audit logs, and
              evidence-based dispute resolution protect both sides of every
              contract.
            </p>
          </div>
          <Button variant="secondary" asChild>
            <Link href="/security">Learn about security</Link>
          </Button>
        </Card>
      </MarketingSection>

      {/* Testimonials */}
      <MarketingSection className="border-t border-border bg-surface/40">
        <SectionHeading
          eyebrow="Loved by both sides"
          title="Professionals trust ContractFlow"
        />
        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {testimonials.map((t) => (
            <Card key={t.name} className="flex flex-col p-6">
              <div className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    className="size-4 fill-amber-400 text-amber-400"
                  />
                ))}
              </div>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-foreground">
                “{t.quote}”
              </p>
              <div className="mt-5 flex items-center gap-3">
                <Avatar name={t.name} color={t.color} size="sm" />
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </MarketingSection>

      {/* Pricing preview */}
      <MarketingSection>
        <SectionHeading
          eyebrow="Simple pricing"
          title="Only pay when work gets done"
          description="No subscriptions to start. A flat platform fee applies when milestones are released."
        />
        <div className="mt-12 flex justify-center">
          <Card className="w-full max-w-md p-8 text-center">
            <p className="text-sm font-medium text-primary">Standard</p>
            <p className="mt-3 text-5xl font-semibold tracking-tight text-foreground">
              10%
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              platform fee on released milestones
            </p>
            <ul className="mt-6 space-y-2.5 text-left">
              {[
                "Unlimited projects and proposals",
                "Milestone escrow & ledger",
                "Real-time workspace & files",
                "Dispute resolution",
                "Analytics & withdrawals",
              ].map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2 className="size-4.5 shrink-0 text-success" />{" "}
                  {t}
                </li>
              ))}
            </ul>
            <Button size="lg" className="mt-7 w-full" asChild>
              <Link href="/pricing">Compare plans</Link>
            </Button>
          </Card>
        </div>
      </MarketingSection>

      {/* FAQ */}
      <MarketingSection className="border-t border-border bg-surface/40 !pb-20">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mx-auto mt-12 max-w-3xl">
          <Faq items={faqs} />
        </div>
      </MarketingSection>

      <CtaBand />
    </>
  );
}
