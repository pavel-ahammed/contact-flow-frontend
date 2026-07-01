"use client";

import { Eye, Plus, Send, Trash2 } from "lucide-react";
import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ProposalAssistant } from "@/components/ai/ai-features";
import { useToast } from "@/components/providers/toast-provider";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { getProject } from "@/data/projects";
import { formatMoney } from "@/lib/utils";

interface MilestoneDraft {
  id: number;
  title: string;
  amount: string;
  duration: string;
}

export default function SubmitProposalPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const project = getProject(id);
  if (!project) notFound();

  const [coverLetter, setCoverLetter] = useState("");
  const [amount, setAmount] = useState(String(project.budgetMin));
  const [delivery, setDelivery] = useState("4 weeks");
  const [milestones, setMilestones] = useState<MilestoneDraft[]>([
    { id: 1, title: "", amount: "", duration: "" },
  ]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);

  const fee = Math.round(Number(amount) * 0.1);
  const net = Number(amount) - fee;

  const submit = () => {
    setConfirmOpen(false);
    toast({
      title: "Proposal submitted",
      description: "The client has been notified.",
    });
    router.push("/talent/proposals");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Submit a proposal"
        description={project.title}
        breadcrumbs={[
          { label: "Talent", href: "/talent" },
          { label: "Find Work", href: "/talent/find-work" },
          { label: project.title, href: `/talent/find-work/${project.id}` },
          { label: "Apply" },
        ]}
        actions={
          <>
            <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
              <Eye className="size-4" /> Preview
            </Button>
            <Button
              variant="secondary"
              onClick={() => toast({ title: "Draft saved" })}
            >
              Save draft
            </Button>
            <Button onClick={() => setConfirmOpen(true)}>
              <Send className="size-4" /> Submit
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section
            title="Cover letter"
            description="Introduce yourself and your approach."
          >
            <Textarea
              value={coverLetter}
              onChange={(e) => setCoverLetter(e.target.value)}
              rows={8}
              placeholder="Hi! I'm excited about this project because…"
            />
            <p className="mt-2 text-xs text-muted-foreground">
              {coverLetter.length} characters
            </p>
          </Section>

          <Section title="Pricing & timeline">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label={
                  project.type === "hourly"
                    ? "Hourly rate ($)"
                    : "Total bid ($)"
                }
                required
              >
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                    $
                  </span>
                  <Input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="pl-7"
                  />
                </div>
              </Field>
              <Field label="Estimated delivery" required>
                <Select
                  value={delivery}
                  onChange={(e) => setDelivery(e.target.value)}
                >
                  {[
                    "1 week",
                    "2 weeks",
                    "3 weeks",
                    "4 weeks",
                    "6 weeks",
                    "8 weeks",
                    "12 weeks",
                  ].map((d) => (
                    <option key={d}>{d}</option>
                  ))}
                </Select>
              </Field>
            </div>
            <div className="mt-4 rounded-lg border border-border bg-surface-muted/40 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Your bid</span>
                <MoneyDisplay amount={Number(amount) || 0} size="sm" />
              </div>
              <div className="mt-1.5 flex items-center justify-between text-sm">
                <span className="text-muted-foreground">
                  Platform fee (10%)
                </span>
                <MoneyDisplay amount={-fee} size="sm" tone="muted" />
              </div>
              <div className="mt-1.5 flex items-center justify-between border-t border-border pt-1.5 text-sm">
                <span className="font-medium text-foreground">
                  You'll receive
                </span>
                <MoneyDisplay amount={net || 0} size="sm" tone="success" />
              </div>
            </div>
          </Section>

          <Section
            title="Proposed milestones"
            description="Break the work into milestones (optional)."
            action={
              <Button
                size="sm"
                variant="secondary"
                onClick={() =>
                  setMilestones([
                    ...milestones,
                    { id: Date.now(), title: "", amount: "", duration: "" },
                  ])
                }
              >
                <Plus className="size-4" /> Add
              </Button>
            }
          >
            <div className="space-y-3">
              {milestones.map((m, i) => (
                <div key={m.id} className="flex flex-wrap gap-2">
                  <Input
                    className="min-w-40 flex-1"
                    value={m.title}
                    onChange={(e) =>
                      setMilestones(
                        milestones.map((x) =>
                          x.id === m.id ? { ...x, title: e.target.value } : x,
                        ),
                      )
                    }
                    placeholder={`Milestone ${i + 1}`}
                  />
                  <Input
                    className="w-28"
                    value={m.duration}
                    onChange={(e) =>
                      setMilestones(
                        milestones.map((x) =>
                          x.id === m.id
                            ? { ...x, duration: e.target.value }
                            : x,
                        ),
                      )
                    }
                    placeholder="Duration"
                  />
                  <div className="relative w-32">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                      $
                    </span>
                    <Input
                      type="number"
                      className="pl-7"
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
            </div>
          </Section>

          {project.screeningQuestions.length > 0 && (
            <Section
              title="Screening questions"
              description="The client asked you to answer these."
            >
              <div className="space-y-4">
                {project.screeningQuestions.map((q, i) => (
                  <Field key={q.id} label={`${i + 1}. ${q.question}`}>
                    <Textarea
                      value={answers[q.id] ?? ""}
                      onChange={(e) =>
                        setAnswers({ ...answers, [q.id]: e.target.value })
                      }
                      rows={2}
                    />
                  </Field>
                ))}
              </div>
            </Section>
          )}
        </div>

        <div className="space-y-6">
          <ProposalAssistant onInsert={(text) => setCoverLetter(text)} />
          <Section title="Tips for a strong proposal">
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>• Address the client's specific problem.</li>
              <li>• Show relevant, recent work.</li>
              <li>• Be clear about scope and timeline.</li>
              <li>• Keep it concise and confident.</li>
            </ul>
          </Section>
        </div>
      </div>

      {/* Preview */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        className="sm:max-w-xl"
      >
        <DialogHeader
          title="Proposal preview"
          onClose={() => setPreviewOpen(false)}
        />
        <DialogBody className="space-y-4">
          <p className="whitespace-pre-line text-sm text-foreground">
            {coverLetter || "No cover letter yet."}
          </p>
          <div className="rounded-lg border border-border bg-surface-muted/40 p-3 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Bid</span>
              <MoneyDisplay amount={Number(amount) || 0} size="sm" />
            </div>
            <div className="mt-1 flex justify-between">
              <span className="text-muted-foreground">Delivery</span>
              <span className="font-medium text-foreground">{delivery}</span>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setPreviewOpen(false)}>
            Keep editing
          </Button>
          <Button
            onClick={() => {
              setPreviewOpen(false);
              setConfirmOpen(true);
            }}
          >
            Submit proposal
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Confirm */}
      <Dialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Submit this proposal?"
          description="Once submitted, the client will be able to review it. You can withdraw it later if needed."
          onClose={() => setConfirmOpen(false)}
          icon={<Send className="size-4.5" />}
        />
        <DialogBody>
          <div className="rounded-lg border border-border bg-surface-muted/40 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Project</span>
              <span className="font-medium text-foreground">
                {project.title}
              </span>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span className="text-muted-foreground">Your bid</span>
              <span className="font-medium text-foreground">
                {formatMoney(Number(amount) || 0)}
              </span>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span className="text-muted-foreground">You'll receive</span>
              <span className="font-medium text-success">
                {formatMoney(net || 0)}
              </span>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setConfirmOpen(false)}>
            Cancel
          </Button>
          <Button onClick={submit}>Submit proposal</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
