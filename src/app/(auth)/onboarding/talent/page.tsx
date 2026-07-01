"use client";

import { Camera, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import {
  OnboardingComplete,
  OnboardingField,
  OnboardingNav,
  StepIndicator,
} from "@/components/auth/onboarding";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ChipSelect, TagInput } from "@/components/ui/chip-select";
import { Input, Select, Textarea } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { ALL_SKILLS } from "@/data/projects";

const steps = [
  "Title & bio",
  "Skills",
  "Rate",
  "Location",
  "Portfolio",
  "Review",
];

interface PortfolioDraft {
  id: number;
  title: string;
  category: string;
}

export default function TalentOnboardingPage() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [data, setData] = useState({
    name: "",
    title: "",
    bio: "",
    skills: [] as string[],
    level: "intermediate" as "entry" | "intermediate" | "expert",
    rate: "75",
    availability: "available",
    location: "",
    languages: ["English"] as string[],
  });
  const [portfolio, setPortfolio] = useState<PortfolioDraft[]>([
    { id: 1, title: "", category: "" },
  ]);

  const set = (patch: Partial<typeof data>) => setData({ ...data, ...patch });
  const next = () =>
    step === steps.length - 1 ? setDone(true) : setStep(step + 1);

  if (done) return <OnboardingComplete role="talent" />;

  return (
    <div className="grid w-full max-w-4xl gap-8 lg:grid-cols-[200px_1fr]">
      <div className="lg:border-r lg:border-border lg:pr-6">
        <p className="mb-4 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
          Talent setup
        </p>
        <StepIndicator steps={steps} current={step} />
      </div>

      <div className="min-w-0">
        {step === 0 && (
          <Section
            title="Your professional identity"
            subtitle="This is the first thing clients see."
          >
            <OnboardingField label="Full name">
              <Input
                value={data.name}
                onChange={(e) => set({ name: e.target.value })}
                placeholder="Jordan Avery"
              />
            </OnboardingField>
            <OnboardingField label="Professional title">
              <Input
                value={data.title}
                onChange={(e) => set({ title: e.target.value })}
                placeholder="Senior Product Designer"
              />
            </OnboardingField>
            <OnboardingField
              label="Bio"
              hint="A short summary of your experience and focus."
            >
              <Textarea
                value={data.bio}
                onChange={(e) => set({ bio: e.target.value })}
                rows={4}
                placeholder="I'm a product designer with 9 years…"
              />
            </OnboardingField>
          </Section>
        )}

        {step === 1 && (
          <Section
            title="Your skills & experience"
            subtitle="Pick the skills that win you work."
          >
            <OnboardingField label="Skills">
              <ChipSelect
                options={ALL_SKILLS.slice(0, 24)}
                selected={data.skills}
                onToggle={(s) =>
                  set({
                    skills: data.skills.includes(s)
                      ? data.skills.filter((x) => x !== s)
                      : [...data.skills, s],
                  })
                }
              />
            </OnboardingField>
            <OnboardingField label="Experience level">
              <SegmentedControl
                value={data.level}
                onChange={(level) => set({ level })}
                options={[
                  { value: "entry", label: "Entry" },
                  { value: "intermediate", label: "Intermediate" },
                  { value: "expert", label: "Expert" },
                ]}
              />
            </OnboardingField>
          </Section>
        )}

        {step === 2 && (
          <Section
            title="Your rate & availability"
            subtitle="You can adjust these per contract later."
          >
            <OnboardingField label="Hourly rate (USD)">
              <div className="relative max-w-40">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  $
                </span>
                <Input
                  type="number"
                  value={data.rate}
                  onChange={(e) => set({ rate: e.target.value })}
                  className="pl-7"
                />
              </div>
            </OnboardingField>
            <OnboardingField label="Availability">
              <SegmentedControl
                value={data.availability}
                onChange={(availability) => set({ availability })}
                options={[
                  { value: "available", label: "Available now" },
                  { value: "open", label: "Open to offers" },
                  { value: "unavailable", label: "Not available" },
                ]}
              />
            </OnboardingField>
          </Section>
        )}

        {step === 3 && (
          <Section
            title="Where are you based?"
            subtitle="Helps with time-zone matching."
          >
            <OnboardingField label="Location">
              <Input
                value={data.location}
                onChange={(e) => set({ location: e.target.value })}
                placeholder="Bengaluru, India"
              />
            </OnboardingField>
            <OnboardingField label="Languages">
              <TagInput
                tags={data.languages}
                onChange={(languages) => set({ languages })}
                suggestions={[
                  "English",
                  "Spanish",
                  "French",
                  "German",
                  "Hindi",
                  "Portuguese",
                  "Arabic",
                  "Japanese",
                ]}
                placeholder="Add a language…"
              />
            </OnboardingField>
          </Section>
        )}

        {step === 4 && (
          <Section
            title="Showcase your work"
            subtitle="Add a few portfolio highlights (optional)."
          >
            <div className="space-y-3">
              {portfolio.map((item, i) => (
                <div key={item.id} className="flex gap-2">
                  <Input
                    value={item.title}
                    onChange={(e) =>
                      setPortfolio(
                        portfolio.map((p) =>
                          p.id === item.id
                            ? { ...p, title: e.target.value }
                            : p,
                        ),
                      )
                    }
                    placeholder="Project title"
                  />
                  <Select
                    value={item.category}
                    onChange={(e) =>
                      setPortfolio(
                        portfolio.map((p) =>
                          p.id === item.id
                            ? { ...p, category: e.target.value }
                            : p,
                        ),
                      )
                    }
                    className="max-w-44"
                  >
                    <option value="">Category…</option>
                    {[
                      "Design",
                      "Frontend",
                      "Backend",
                      "Mobile",
                      "Data",
                      "Content",
                      "Motion",
                    ].map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                  {portfolio.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setPortfolio(portfolio.filter((p) => p.id !== item.id))
                      }
                      aria-label={`Remove portfolio item ${i + 1}`}
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  )}
                </div>
              ))}
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  setPortfolio([
                    ...portfolio,
                    { id: Date.now(), title: "", category: "" },
                  ])
                }
              >
                <Plus className="size-4" /> Add another
              </Button>
            </div>
          </Section>
        )}

        {step === 5 && (
          <Section
            title="Review your profile"
            subtitle="Looks good? You can edit everything later."
          >
            <div className="flex items-center gap-4 rounded-xl border border-border bg-surface p-4">
              <button type="button" className="relative">
                <Avatar
                  name={data.name || "New Talent"}
                  color="#db2777"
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
                  {data.title || "Professional title"}
                </p>
              </div>
            </div>
            <dl className="divide-y divide-border rounded-xl border border-border bg-surface px-4">
              {[
                ["Experience", data.level],
                ["Hourly rate", `$${data.rate}/hr`],
                ["Availability", data.availability],
                ["Location", data.location || "—"],
                ["Languages", data.languages.join(", ")],
                ["Skills", data.skills.length ? data.skills.join(", ") : "—"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between gap-4 py-3 text-sm"
                >
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium text-foreground capitalize">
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
      <div className="mt-6 space-y-5">{children}</div>
    </div>
  );
}
