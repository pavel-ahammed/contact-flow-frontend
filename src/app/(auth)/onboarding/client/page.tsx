"use client";

import { Camera } from "lucide-react";
import { useState } from "react";
import {
  OnboardingComplete,
  OnboardingField,
  OnboardingNav,
  StepIndicator,
} from "@/components/auth/onboarding";
import { Avatar } from "@/components/ui/avatar";
import { ChipSelect } from "@/components/ui/chip-select";
import { Input, Select, Textarea } from "@/components/ui/input";
import { ALL_SKILLS } from "@/data/projects";

const steps = [
  "Your details",
  "Company",
  "Hiring goals",
  "Preferences",
  "Review",
];

export default function ClientOnboardingPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState({
    name: "",
    title: "",
    company: "",
    companySize: "11–50",
    industry: "",
    goal: "Hire for a specific project",
    budget: "$5,000 – $15,000",
    skills: [] as string[],
    bio: "",
  });

  const set = (patch: Partial<typeof data>) => setData({ ...data, ...patch });
  const next = () =>
    step === steps.length - 1 ? setDone(true) : setStep(step + 1);

  if (done) return <OnboardingComplete role="client" />;

  return (
    <div className="grid w-full max-w-4xl gap-8 lg:grid-cols-[200px_1fr]">
      <div className="lg:border-r lg:border-border lg:pr-6">
        <p className="mb-4 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
          Client setup
        </p>
        <StepIndicator steps={steps} current={step} />
      </div>

      <div className="min-w-0">
        {step === 0 && (
          <Section
            title="Tell us about you"
            subtitle="This helps talent know who they're working with."
          >
            <OnboardingField label="Full name">
              <Input
                value={data.name}
                onChange={(e) => set({ name: e.target.value })}
                placeholder="Jordan Avery"
              />
            </OnboardingField>
            <OnboardingField label="Your role / title">
              <Input
                value={data.title}
                onChange={(e) => set({ title: e.target.value })}
                placeholder="Head of Product"
              />
            </OnboardingField>
          </Section>
        )}

        {step === 1 && (
          <Section
            title="About your company"
            subtitle="A little context builds trust with candidates."
          >
            <OnboardingField label="Company name">
              <Input
                value={data.company}
                onChange={(e) => set({ company: e.target.value })}
                placeholder="Northwind Labs"
              />
            </OnboardingField>
            <div className="grid gap-4 sm:grid-cols-2">
              <OnboardingField label="Company size">
                <Select
                  value={data.companySize}
                  onChange={(e) => set({ companySize: e.target.value })}
                >
                  {[
                    "1 (just me)",
                    "2–10",
                    "11–50",
                    "51–200",
                    "201–500",
                    "500+",
                  ].map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </Select>
              </OnboardingField>
              <OnboardingField label="Industry">
                <Input
                  value={data.industry}
                  onChange={(e) => set({ industry: e.target.value })}
                  placeholder="B2B SaaS"
                />
              </OnboardingField>
            </div>
          </Section>
        )}

        {step === 2 && (
          <Section
            title="What are you hiring for?"
            subtitle="We'll tailor recommendations to your goals."
          >
            <OnboardingField label="Primary hiring goal">
              <Select
                value={data.goal}
                onChange={(e) => set({ goal: e.target.value })}
              >
                {[
                  "Hire for a specific project",
                  "Build an ongoing team",
                  "Fill a short-term gap",
                  "Explore the marketplace",
                ].map((g) => (
                  <option key={g}>{g}</option>
                ))}
              </Select>
            </OnboardingField>
            <OnboardingField label="Typical project budget">
              <Select
                value={data.budget}
                onChange={(e) => set({ budget: e.target.value })}
              >
                {[
                  "Under $5,000",
                  "$5,000 – $15,000",
                  "$15,000 – $50,000",
                  "$50,000+",
                ].map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </Select>
            </OnboardingField>
          </Section>
        )}

        {step === 3 && (
          <Section
            title="Skills you hire for"
            subtitle="Pick the skills most relevant to your work."
          >
            <ChipSelect
              options={ALL_SKILLS.slice(0, 22)}
              selected={data.skills}
              onToggle={(s) =>
                set({
                  skills: data.skills.includes(s)
                    ? data.skills.filter((x) => x !== s)
                    : [...data.skills, s],
                })
              }
            />
            <OnboardingField label="Anything else? (optional)">
              <Textarea
                value={data.bio}
                onChange={(e) => set({ bio: e.target.value })}
                placeholder="Tell talent what kind of work you typically need…"
                rows={3}
              />
            </OnboardingField>
          </Section>
        )}

        {step === 4 && (
          <Section
            title="Review your profile"
            subtitle="You can change all of this later in settings."
          >
            <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4">
              <button type="button" className="relative">
                <Avatar
                  name={data.name || "New Client"}
                  color="#4f46e5"
                  size="lg"
                />
                <span className="absolute -bottom-1 -right-1 flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-surface">
                  <Camera className="size-3" />
                </span>
              </button>
              <div>
                <p className="font-semibold text-foreground">
                  {data.name || "Your name"}
                </p>
                <p className="text-sm text-muted-foreground">
                  {data.title || "Role"} · {data.company || "Company"}
                </p>
              </div>
            </div>
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface px-4">
              {[
                ["Company size", data.companySize],
                ["Industry", data.industry || "—"],
                ["Hiring goal", data.goal],
                ["Typical budget", data.budget],
                ["Skills", data.skills.length ? data.skills.join(", ") : "—"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium text-foreground">
                    {v}
                  </dd>
                </div>
              ))}
            </dl>
          </Section>
        )}

        <OnboardingNav
          step={step}
          total={steps.length}
          onBack={() => setStep(step - 1)}
          onNext={next}
          onSkip={() => setStep(step + 1)}
        />
      </div>
    </div>
  );
}

function Section({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
}) {
  return (
    <div className="animate-fade-in">
      <h1 className="text-xl font-semibold tracking-tight text-foreground">
        {title}
      </h1>
      <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
      <div className="mt-6 space-y-4">{children}</div>
    </div>
  );
}
