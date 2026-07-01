import { Compass, Heart, Scale, Shield, Target, Zap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { MarketingSection, SectionHeading } from "@/components/marketing/bits";
import { CtaBand } from "@/components/marketing/cta-band";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const metadata: Metadata = { title: "About" };

const values = [
  {
    icon: Scale,
    title: "Fairness first",
    text: "Both sides deserve clarity and protection. Our defaults always favour a fair outcome.",
  },
  {
    icon: Shield,
    title: "Trust by design",
    text: "We engineer trust into the product — verification, escrow, and audit trails, not fine print.",
  },
  {
    icon: Zap,
    title: "Momentum",
    text: "Great work shouldn't stall on admin. We remove friction so people can focus on the work.",
  },
  {
    icon: Heart,
    title: "Respect for craft",
    text: "We build for serious professionals and treat their time and reputation with care.",
  },
];

const principles = [
  "Money should always be accounted for, never ambiguous.",
  "Automation assists people; it never makes the final call on payments or disputes.",
  "Every important action should be reversible, explainable, or auditable.",
  "Clarity beats cleverness in anything involving someone's livelihood.",
];

const team = [
  { name: "Marisol Vega", role: "Co-founder & CEO", color: "#4f46e5" },
  { name: "Idris Bello", role: "Co-founder & CTO", color: "#0891b2" },
  { name: "Hana Kobayashi", role: "Head of Design", color: "#db2777" },
  { name: "Lukas Brandt", role: "Head of Payments", color: "#059669" },
  { name: "Sofia Andrade", role: "Head of Trust & Safety", color: "#d97706" },
  { name: "Theo Laurent", role: "Head of Product", color: "#7c3aed" },
];

export default function AboutPage() {
  return (
    <>
      <MarketingSection className="!pb-10">
        <SectionHeading
          eyebrow="About"
          title="We're building the trust layer for independent work"
          description="ContractFlow exists to make hiring, contracting, and paying feel as professional and protected as working with a great in-house team."
        />
      </MarketingSection>

      <MarketingSection className="!pt-0">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-7">
            <Target className="size-6 text-primary" />
            <h2 className="mt-3 text-lg font-semibold text-foreground">
              Our mission
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Independent work is the future, but the tools around it are
              fragmented and fragile. Payments are uncertain, contracts are
              informal, and disputes are stressful. We bring the whole lifecycle
              into one trustworthy place so clients and talent can do their best
              work with confidence.
            </p>
          </Card>
          <Card className="p-7">
            <Compass className="size-6 text-accent" />
            <h2 className="mt-3 text-lg font-semibold text-foreground">
              Our story
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              After years of freelancing and hiring freelancers, our founders
              kept hitting the same walls: chasing invoices, vague scopes, and
              no safety net when things went wrong. ContractFlow is the platform
              they wished existed — escrow-backed contracts with a real
              workspace and a fair resolution process.
            </p>
          </Card>
        </div>
      </MarketingSection>

      <MarketingSection className="border-t border-border bg-surface/40">
        <SectionHeading eyebrow="Values" title="What we stand for" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => {
            const Icon = v.icon;
            return (
              <Card key={v.title} className="p-6">
                <span className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Icon className="size-5.5" />
                </span>
                <h3 className="mt-4 text-base font-semibold text-foreground">
                  {v.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{v.text}</p>
              </Card>
            );
          })}
        </div>
      </MarketingSection>

      <MarketingSection>
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            center={false}
            eyebrow="Principles"
            title="The product principles we won't compromise on"
          />
          <ul className="space-y-4">
            {principles.map((p, i) => (
              <li key={p} className="flex gap-4">
                <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface text-sm font-semibold text-primary ring-1 ring-border">
                  {i + 1}
                </span>
                <p className="pt-1 text-sm text-foreground">{p}</p>
              </li>
            ))}
          </ul>
        </div>
      </MarketingSection>

      <MarketingSection className="border-t border-border bg-surface/40">
        <SectionHeading eyebrow="Team" title="The people behind ContractFlow" />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <Card key={m.name} className="flex items-center gap-4 p-5">
              <Avatar name={m.name} color={m.color} size="lg" />
              <div>
                <p className="text-base font-semibold text-foreground">
                  {m.name}
                </p>
                <p className="text-sm text-muted-foreground">{m.role}</p>
              </div>
            </Card>
          ))}
        </div>
      </MarketingSection>

      <MarketingSection id="careers" className="!pt-0">
        <Card className="flex flex-col items-center gap-4 p-10 text-center">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            Want to help build the trust layer for work?
          </h2>
          <p className="max-w-xl text-sm text-muted-foreground">
            We're always looking for thoughtful engineers, designers, and
            operators. Tell us what you'd want to work on.
          </p>
          <Button asChild>
            <Link href="/contact">View open roles</Link>
          </Button>
        </Card>
      </MarketingSection>

      <CtaBand />
    </>
  );
}
