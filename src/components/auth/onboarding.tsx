"use client";

import { Check, PartyPopper } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function StepIndicator({
  steps,
  current,
}: {
  steps: string[];
  current: number;
}) {
  return (
    <>
      {/* Desktop vertical */}
      <ol className="hidden gap-1 lg:flex lg:flex-col">
        {steps.map((label, i) => {
          const done = i < current;
          const active = i === current;
          return (
            <li key={label} className="flex items-center gap-3 py-2">
              <span
                className={cn(
                  "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold transition-colors",
                  done
                    ? "bg-primary text-primary-foreground"
                    : active
                      ? "bg-primary-soft text-primary ring-2 ring-primary"
                      : "bg-surface-muted text-muted-foreground",
                )}
              >
                {done ? <Check className="size-3.5" /> : i + 1}
              </span>
              <span
                className={cn(
                  "text-sm",
                  active
                    ? "font-medium text-foreground"
                    : "text-muted-foreground",
                )}
              >
                {label}
              </span>
            </li>
          );
        })}
      </ol>
      {/* Mobile progress bar */}
      <div className="lg:hidden">
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-foreground">{steps[current]}</span>
          <span className="text-muted-foreground">
            Step {current + 1} of {steps.length}
          </span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-300"
            style={{ width: `${((current + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </>
  );
}

export function OnboardingNav({
  step,
  total,
  onBack,
  onNext,
  onSkip,
  nextLabel,
  nextLoading,
}: {
  step: number;
  total: number;
  onBack: () => void;
  onNext: () => void;
  onSkip?: () => void;
  nextLabel?: string;
  nextLoading?: boolean;
}) {
  return (
    <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">
      <Button variant="ghost" onClick={onBack} disabled={step === 0}>
        Back
      </Button>
      <div className="flex items-center gap-2">
        {onSkip && step < total - 1 && (
          <Button variant="ghost" onClick={onSkip}>
            Skip
          </Button>
        )}
        <Button onClick={onNext} loading={nextLoading}>
          {nextLabel ?? (step === total - 1 ? "Finish" : "Continue")}
        </Button>
      </div>
    </div>
  );
}

export function OnboardingComplete({ role }: { role: "client" | "talent" }) {
  return (
    <div className="flex flex-col items-center py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-2xl bg-success-soft text-success">
        <PartyPopper className="size-8" />
      </span>
      <h2 className="mt-5 text-2xl font-semibold tracking-tight text-foreground">
        You're all set!
      </h2>
      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        {role === "client"
          ? "Your client workspace is ready. Post your first project and start reviewing proposals."
          : "Your talent profile is ready. Start discovering projects that match your skills."}
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <Button size="lg" asChild>
          <Link href={role === "client" ? "/client" : "/talent"}>
            Go to dashboard
          </Link>
        </Button>
        <Button size="lg" variant="secondary" asChild>
          <Link
            href={
              role === "client" ? "/client/projects/new" : "/talent/find-work"
            }
          >
            {role === "client" ? "Post a project" : "Find work"}
          </Link>
        </Button>
      </div>
    </div>
  );
}

export function OnboardingField({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {hint && <span className="text-xs text-muted-foreground">{hint}</span>}
    </div>
  );
}
