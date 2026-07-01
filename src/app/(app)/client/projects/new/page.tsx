"use client";

import { Eye, Paperclip, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { RequirementAnalyzer } from "@/components/ai/ai-features";
import { useToast } from "@/components/providers/toast-provider";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TagInput } from "@/components/ui/chip-select";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { ALL_SKILLS, PROJECT_CATEGORIES } from "@/data/projects";
import { formatMoney } from "@/lib/utils";

interface MilestoneDraft {
  id: number;
  title: string;
  amount: string;
}

export default function CreateProjectPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [preview, setPreview] = useState(false);
  const [form, setForm] = useState({
    title: "",
    category: PROJECT_CATEGORIES[0],
    description: "",
    skills: [] as string[],
    level: "expert" as "entry" | "intermediate" | "expert",
    type: "fixed" as "fixed" | "hourly",
    budgetMin: "8000",
    budgetMax: "14000",
    duration: "1–3 months",
    deadline: "",
    visibility: "public" as "public" | "invite_only",
  });
  const [questions, setQuestions] = useState<{ id: number; text: string }[]>([
    { id: 1, text: "" },
  ]);
  const [milestones, setMilestones] = useState<MilestoneDraft[]>([
    { id: 1, title: "Discovery & planning", amount: "3000" },
  ]);
  const [attachments, setAttachments] = useState<string[]>([]);

  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch });

  const publish = (status: "draft" | "open") => {
    if (!form.title.trim()) {
      toast({ title: "Add a project title", variant: "error" });
      return;
    }
    toast({
      title: status === "draft" ? "Draft saved" : "Project published",
      description:
        status === "draft"
          ? "Find it under Projects → Draft."
          : "Talent can now submit proposals.",
    });
    router.push("/client/projects");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create a project"
        description="Describe your project and start receiving proposals from verified talent."
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Projects", href: "/client/projects" },
          { label: "New" },
        ]}
        actions={
          <div className="flex gap-2">
            <Button variant="secondary" onClick={() => setPreview(true)}>
              <Eye className="size-4" /> Preview
            </Button>
            <Button variant="secondary" onClick={() => publish("draft")}>
              Save draft
            </Button>
            <Button onClick={() => publish("open")}>Publish project</Button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Project basics">
            <div className="space-y-4">
              <Field label="Project title" required>
                <Input
                  value={form.title}
                  onChange={(e) => set({ title: e.target.value })}
                  placeholder="e.g. Treasury dashboard redesign"
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Category">
                  <Select
                    value={form.category}
                    onChange={(e) => set({ category: e.target.value })}
                  >
                    {PROJECT_CATEGORIES.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </Select>
                </Field>
                <Field label="Experience level">
                  <Select
                    value={form.level}
                    onChange={(e) =>
                      set({ level: e.target.value as typeof form.level })
                    }
                  >
                    <option value="entry">Entry</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="expert">Expert</option>
                  </Select>
                </Field>
              </div>
              <Field
                label="Description"
                hint="Describe the work, goals, and what success looks like."
              >
                <Textarea
                  value={form.description}
                  onChange={(e) => set({ description: e.target.value })}
                  rows={6}
                  placeholder="We're rebuilding the treasury module and need…"
                />
              </Field>
              <Field label="Required skills">
                <TagInput
                  tags={form.skills}
                  onChange={(skills) => set({ skills })}
                  suggestions={ALL_SKILLS}
                  placeholder="Add a skill…"
                />
              </Field>
            </div>
          </Section>

          <Section title="Budget & timeline">
            <div className="space-y-4">
              <Field label="Project type">
                <SegmentedControl
                  value={form.type}
                  onChange={(type) => set({ type })}
                  options={[
                    { value: "fixed", label: "Fixed price" },
                    { value: "hourly", label: "Hourly rate" },
                  ]}
                />
              </Field>
              <div className="grid gap-4 sm:grid-cols-3">
                <Field
                  label={
                    form.type === "hourly"
                      ? "Min rate ($/hr)"
                      : "Min budget ($)"
                  }
                >
                  <Input
                    type="number"
                    value={form.budgetMin}
                    onChange={(e) => set({ budgetMin: e.target.value })}
                  />
                </Field>
                <Field
                  label={
                    form.type === "hourly"
                      ? "Max rate ($/hr)"
                      : "Max budget ($)"
                  }
                >
                  <Input
                    type="number"
                    value={form.budgetMax}
                    onChange={(e) => set({ budgetMax: e.target.value })}
                  />
                </Field>
                <Field label="Deadline">
                  <Input
                    type="date"
                    value={form.deadline}
                    onChange={(e) => set({ deadline: e.target.value })}
                  />
                </Field>
              </div>
              <Field label="Expected duration">
                <Select
                  value={form.duration}
                  onChange={(e) => set({ duration: e.target.value })}
                >
                  {[
                    "Less than 1 week",
                    "1–4 weeks",
                    "1–3 months",
                    "3–6 months",
                    "6+ months",
                  ].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </Select>
              </Field>
            </div>
          </Section>

          {/* Milestones */}
          <Section
            title="Suggested milestones"
            description="Break the work into fundable milestones (optional)."
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setMilestones([
                    ...milestones,
                    { id: Date.now(), title: "", amount: "" },
                  ])
                }
              >
                <Plus className="size-4" /> Add
              </Button>
            }
          >
            <div className="space-y-3">
              {milestones.map((m, i) => (
                <div key={m.id} className="flex gap-2">
                  <Input
                    value={m.title}
                    onChange={(e) =>
                      setMilestones(
                        milestones.map((x) =>
                          x.id === m.id ? { ...x, title: e.target.value } : x,
                        ),
                      )
                    }
                    placeholder={`Milestone ${i + 1} title`}
                  />
                  <div className="relative w-36 shrink-0">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      $
                    </span>
                    <Input
                      type="number"
                      value={m.amount}
                      onChange={(e) =>
                        setMilestones(
                          milestones.map((x) =>
                            x.id === m.id
                              ? { ...x, amount: e.target.value }
                              : x,
                          ),
                        )
                      }
                      placeholder="0"
                      className="pl-7"
                    />
                  </div>
                  {milestones.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setMilestones(milestones.filter((x) => x.id !== m.id))
                      }
                      aria-label="Remove milestone"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  )}
                </div>
              ))}
              <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
                <span className="text-muted-foreground">
                  Total milestone value
                </span>
                <MoneyDisplay
                  amount={milestones.reduce(
                    (s, m) => s + (Number(m.amount) || 0),
                    0,
                  )}
                  size="sm"
                />
              </div>
            </div>
          </Section>

          {/* Screening questions */}
          <Section
            title="Screening questions"
            description="Ask applicants targeted questions (optional)."
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setQuestions([...questions, { id: Date.now(), text: "" }])
                }
              >
                <Plus className="size-4" /> Add
              </Button>
            }
          >
            <div className="space-y-3">
              {questions.map((q, i) => (
                <div key={q.id} className="flex gap-2">
                  <Input
                    value={q.text}
                    onChange={(e) =>
                      setQuestions(
                        questions.map((x) =>
                          x.id === q.id ? { ...x, text: e.target.value } : x,
                        ),
                      )
                    }
                    placeholder={`Question ${i + 1}`}
                  />
                  {questions.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        setQuestions(questions.filter((x) => x.id !== q.id))
                      }
                      aria-label="Remove question"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </Section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <RequirementAnalyzer />

          <Section title="Visibility">
            <Field label="Who can see this project?">
              <Select
                value={form.visibility}
                onChange={(e) =>
                  set({ visibility: e.target.value as typeof form.visibility })
                }
              >
                <option value="public">Public — anyone can apply</option>
                <option value="invite_only">Invite only</option>
              </Select>
            </Field>
          </Section>

          <Section title="Attachments">
            <button
              type="button"
              onClick={() =>
                setAttachments([
                  ...attachments,
                  `brief-${attachments.length + 1}.pdf`,
                ])
              }
              className="flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-border-strong px-4 py-8 text-center transition-colors hover:border-primary hover:bg-surface-muted"
            >
              <Paperclip className="size-5 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">
                Add a file
              </span>
              <span className="text-xs text-muted-foreground">
                PDF, DOC, or design files
              </span>
            </button>
            {attachments.length > 0 && (
              <ul className="mt-3 space-y-2">
                {attachments.map((a) => (
                  <li
                    key={a}
                    className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                  >
                    <span className="text-foreground">{a}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setAttachments(attachments.filter((x) => x !== a))
                      }
                      aria-label={`Remove ${a}`}
                    >
                      <Trash2 className="size-4 text-muted-foreground" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </Section>
        </div>
      </div>

      {/* Preview modal */}
      <Dialog
        open={preview}
        onClose={() => setPreview(false)}
        className="sm:max-w-2xl"
      >
        <DialogHeader
          title="Project preview"
          description="This is how talent will see your project."
          onClose={() => setPreview(false)}
        />
        <DialogBody className="space-y-4">
          <div className="flex items-center gap-2">
            <StatusBadge status="open" />
            <Badge tone="neutral">
              {form.type === "hourly" ? "Hourly" : "Fixed"}
            </Badge>
          </div>
          <h2 className="text-xl font-semibold text-foreground">
            {form.title || "Untitled project"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {form.category} · {form.duration} · Budget{" "}
            {formatMoney(Number(form.budgetMin) || 0, { compact: true })}–
            {formatMoney(Number(form.budgetMax) || 0, { compact: true })}
          </p>
          <p className="whitespace-pre-line text-sm text-foreground">
            {form.description || "No description provided yet."}
          </p>
          {form.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {form.skills.map((s) => (
                <Badge key={s} tone="neutral">
                  {s}
                </Badge>
              ))}
            </div>
          )}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setPreview(false)}>
            Keep editing
          </Button>
          <Button
            onClick={() => {
              setPreview(false);
              publish("open");
            }}
          >
            Publish project
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
