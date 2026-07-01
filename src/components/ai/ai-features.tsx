"use client";

import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Loader2,
  Sparkles,
  Wand2,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import {
  contractRiskAnalysis,
  messageSummary,
  proposalDraft,
  requirementAnalysis,
} from "@/data/ai";
import { cn, formatMoney } from "@/lib/utils";

function AiShell({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-accent/30 bg-accent-soft/30 p-4",
        className,
      )}
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="flex size-7 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <Sparkles className="size-4" />
        </span>
        <h3 className="text-sm font-semibold text-foreground">{title}</h3>
        <Badge tone="accent" className="ml-auto">
          AI
        </Badge>
      </div>
      {children}
    </div>
  );
}

function useGenerate() {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const run = () => {
    setState("loading");
    setTimeout(() => setState("done"), 1100);
  };
  return { state, run, reset: () => setState("idle") };
}

export function RequirementAnalyzer() {
  const { state, run } = useGenerate();
  const a = requirementAnalysis;

  return (
    <AiShell title="Requirement analysis">
      {state !== "done" ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">
            Let AI review your project for missing details, suggested skills and
            milestones, and a recommended budget.
          </p>
          <Button
            size="sm"
            variant="subtle"
            onClick={run}
            disabled={state === "loading"}
          >
            {state === "loading" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Wand2 className="size-4" />
            )}
            {state === "loading" ? "Analyzing…" : "Analyze project"}
          </Button>
        </div>
      ) : (
        <div className="animate-fade-in space-y-3 text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">Complexity</span>
              <span className="font-semibold text-foreground">
                {a.complexityScore}/100
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground">
                Suggested budget
              </span>
              <span className="font-semibold text-foreground">
                {formatMoney(a.recommendedBudget.min, { compact: true })}–
                {formatMoney(a.recommendedBudget.max, { compact: true })}
              </span>
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-foreground">
              Missing requirements
            </p>
            <ul className="space-y-1">
              {a.missingRequirements.map((r) => (
                <li
                  key={r}
                  className="flex items-start gap-1.5 text-xs text-muted-foreground"
                >
                  <AlertTriangle className="mt-0.5 size-3.5 shrink-0 text-warning" />{" "}
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-foreground">
              Suggested skills
            </p>
            <div className="flex flex-wrap gap-1.5">
              {a.suggestedSkills.map((s) => (
                <Badge key={s} tone="neutral">
                  {s}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium text-foreground">
              Suggested milestones
            </p>
            <ul className="space-y-1">
              {a.suggestedMilestones.map((m) => (
                <li
                  key={m.title}
                  className="flex items-start gap-1.5 text-xs text-muted-foreground"
                >
                  <Check className="mt-0.5 size-3.5 shrink-0 text-success" />
                  <span>
                    <span className="font-medium text-foreground">
                      {m.title}
                    </span>{" "}
                    — {m.rationale}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </AiShell>
  );
}

export function ProposalAssistant({
  onInsert,
}: {
  onInsert?: (text: string) => void;
}) {
  const [tone, setTone] = useState("Professional");
  const [notes, setNotes] = useState("");
  const { state, run } = useGenerate();
  const generated = proposalDraft.generated(tone);

  return (
    <AiShell title="Proposal assistant">
      <div className="space-y-3">
        <Textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Add rough points — your experience, approach, timeline…"
          rows={3}
          className="bg-surface"
        />
        <div className="flex flex-wrap items-center gap-2">
          <SegmentedControl
            size="sm"
            value={tone}
            onChange={setTone}
            options={proposalDraft.tones.map((t) => ({ value: t, label: t }))}
          />
          <Button
            size="sm"
            variant="subtle"
            onClick={run}
            disabled={state === "loading"}
            className="ml-auto"
          >
            {state === "loading" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Wand2 className="size-4" />
            )}
            Generate
          </Button>
        </div>
        {state === "done" && (
          <div className="animate-fade-in space-y-2">
            <div className="whitespace-pre-line rounded-lg border border-border bg-surface p-3 text-sm text-foreground">
              {generated}
            </div>
            {onInsert && (
              <Button
                size="sm"
                variant="secondary"
                onClick={() => onInsert(generated)}
              >
                <Check className="size-4" /> Insert into proposal
              </Button>
            )}
          </div>
        )}
      </div>
    </AiShell>
  );
}

const statusIcon = {
  good: <CheckCircle2 className="size-4 text-success" />,
  warning: <AlertTriangle className="size-4 text-warning" />,
  bad: <XCircle className="size-4 text-danger" />,
};

export function ContractRiskAnalysis() {
  const { state, run } = useGenerate();
  const a = contractRiskAnalysis;
  return (
    <AiShell title="Contract risk analysis">
      {state !== "done" ? (
        <div className="flex flex-col items-start gap-3">
          <p className="text-sm text-muted-foreground">
            Check scope clarity, deadline risk, payment balance, and acceptance
            criteria before you commit.
          </p>
          <Button
            size="sm"
            variant="subtle"
            onClick={run}
            disabled={state === "loading"}
          >
            {state === "loading" ? (
              <Loader2 className="size-4 animate-spin" />
            ) : (
              <Wand2 className="size-4" />
            )}
            Run risk check
          </Button>
        </div>
      ) : (
        <div className="animate-fade-in space-y-3">
          <Badge tone={a.overall === "moderate" ? "warning" : "success"}>
            Overall risk: {a.overall}
          </Badge>
          <ul className="space-y-2">
            {a.checks.map((c) => (
              <li key={c.label} className="flex items-start gap-2 text-sm">
                {statusIcon[c.status]}
                <span>
                  <span className="font-medium text-foreground">{c.label}</span>
                  <span className="text-muted-foreground"> — {c.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className="rounded-lg border border-border bg-surface p-3">
            <p className="mb-1 text-xs font-medium text-foreground">
              Recommendations
            </p>
            <ul className="space-y-1">
              {a.recommendations.map((r) => (
                <li key={r} className="text-xs text-muted-foreground">
                  • {r}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </AiShell>
  );
}

export function MessageSummary() {
  const { state, run } = useGenerate();
  const s = messageSummary;
  const groups = [
    { label: "Key decisions", items: s.keyDecisions },
    { label: "Open questions", items: s.openQuestions },
    { label: "Deadline changes", items: s.deadlineChanges },
    { label: "Agreed deliverables", items: s.agreedDeliverables },
    { label: "Next actions", items: s.nextActions },
  ];
  return (
    <AiShell title="Conversation summary">
      {state !== "done" ? (
        <Button
          size="sm"
          variant="subtle"
          onClick={run}
          disabled={state === "loading"}
        >
          {state === "loading" ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Wand2 className="size-4" />
          )}
          Summarize conversation
        </Button>
      ) : (
        <div className="animate-fade-in space-y-3">
          {groups.map((g) => (
            <div key={g.label}>
              <p className="mb-1 text-xs font-medium text-foreground">
                {g.label}
              </p>
              <ul className="space-y-0.5">
                {g.items.map((it) => (
                  <li key={it} className="text-xs text-muted-foreground">
                    • {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </AiShell>
  );
}
