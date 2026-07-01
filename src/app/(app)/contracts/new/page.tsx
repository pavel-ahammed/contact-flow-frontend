"use client";

import { Eye, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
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
import { projects } from "@/data/projects";
import { talents } from "@/data/users";
import { formatMoney } from "@/lib/utils";

interface MilestoneDraft {
  id: number;
  title: string;
  amount: string;
  due: string;
}

export default function CreateContractPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [previewOpen, setPreviewOpen] = useState(false);
  const [form, setForm] = useState({
    talentId: talents[0].id,
    projectId: projects[0].id,
    title: "",
    scope: "",
    startDate: "",
    endDate: "",
    type: "fixed" as "fixed" | "hourly",
    platformFee: "10",
    revisionPolicy: "Up to 2 rounds of revisions per milestone.",
    cancellationPolicy: "Either party may cancel with 7 days notice.",
    terms: "Work is performed remotely. IP transfers on final release.",
  });
  const [deliverables, setDeliverables] = useState<string[]>([]);
  const [milestones, setMilestones] = useState<MilestoneDraft[]>([
    { id: 1, title: "", amount: "", due: "" },
  ]);

  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch });
  const total = milestones.reduce((s, m) => s + (Number(m.amount) || 0), 0);

  const create = (status: "draft" | "send") => {
    if (!form.title.trim()) {
      toast({ title: "Add a contract title", variant: "error" });
      return;
    }
    toast({
      title:
        status === "draft"
          ? "Contract saved as draft"
          : "Contract sent for acceptance",
      description:
        status === "send" ? "The talent will be notified." : undefined,
    });
    router.push("/contracts");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Create a contract"
        description="Define the scope, milestones, and terms of your agreement."
        breadcrumbs={[
          { label: "Contracts", href: "/contracts" },
          { label: "New" },
        ]}
        actions={
          <>
            <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
              <Eye className="size-4" /> Preview
            </Button>
            <Button variant="secondary" onClick={() => create("draft")}>
              Save draft
            </Button>
            <Button onClick={() => create("send")}>Send for acceptance</Button>
          </>
        }
      />

      <div className="mx-auto max-w-3xl space-y-6">
        <Section title="Parties & project">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Talent" required>
              <Select
                value={form.talentId}
                onChange={(e) => set({ talentId: e.target.value })}
              >
                {talents
                  .filter((t) => t.status === "active")
                  .map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
              </Select>
            </Field>
            <Field label="Related project">
              <Select
                value={form.projectId}
                onChange={(e) => set({ projectId: e.target.value })}
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.title}
                  </option>
                ))}
              </Select>
            </Field>
          </div>
        </Section>

        <Section title="Contract details">
          <div className="space-y-4">
            <Field label="Contract title" required>
              <Input
                value={form.title}
                onChange={(e) => set({ title: e.target.value })}
                placeholder="e.g. Treasury Dashboard Redesign"
              />
            </Field>
            <Field label="Scope of work" required>
              <Textarea
                value={form.scope}
                onChange={(e) => set({ scope: e.target.value })}
                rows={4}
                placeholder="Describe what's included in this contract…"
              />
            </Field>
            <Field label="Deliverables">
              <TagInput
                tags={deliverables}
                onChange={setDeliverables}
                placeholder="Add a deliverable and press Enter…"
              />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Start date">
                <Input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => set({ startDate: e.target.value })}
                />
              </Field>
              <Field label="End date">
                <Input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => set({ endDate: e.target.value })}
                />
              </Field>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Payment type">
                <SegmentedControl
                  value={form.type}
                  onChange={(type) => set({ type })}
                  options={[
                    { value: "fixed", label: "Fixed" },
                    { value: "hourly", label: "Hourly" },
                  ]}
                />
              </Field>
              <Field label="Platform fee (%)">
                <Input
                  type="number"
                  value={form.platformFee}
                  onChange={(e) => set({ platformFee: e.target.value })}
                />
              </Field>
            </div>
          </div>
        </Section>

        <Section
          title="Milestones"
          description="Add fundable milestones."
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() =>
                setMilestones([
                  ...milestones,
                  { id: Date.now(), title: "", amount: "", due: "" },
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
                  className="w-36"
                  type="date"
                  value={m.due}
                  onChange={(e) =>
                    setMilestones(
                      milestones.map((x) =>
                        x.id === m.id ? { ...x, due: e.target.value } : x,
                      ),
                    )
                  }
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
                          x.id === m.id ? { ...x, amount: e.target.value } : x,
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
                    aria-label="Remove"
                  >
                    <Trash2 className="size-4" />
                  </Button>
                )}
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-border pt-3 text-sm">
              <span className="text-muted-foreground">
                Total contract value
              </span>
              <MoneyDisplay amount={total} size="sm" />
            </div>
          </div>
        </Section>

        <Section title="Policies & terms">
          <div className="space-y-4">
            <Field label="Revision policy">
              <Textarea
                value={form.revisionPolicy}
                onChange={(e) => set({ revisionPolicy: e.target.value })}
                rows={2}
              />
            </Field>
            <Field label="Cancellation policy">
              <Textarea
                value={form.cancellationPolicy}
                onChange={(e) => set({ cancellationPolicy: e.target.value })}
                rows={2}
              />
            </Field>
            <Field label="Terms & conditions">
              <Textarea
                value={form.terms}
                onChange={(e) => set({ terms: e.target.value })}
                rows={3}
              />
            </Field>
          </div>
        </Section>
      </div>

      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        className="sm:max-w-2xl"
      >
        <DialogHeader
          title="Contract preview"
          onClose={() => setPreviewOpen(false)}
        />
        <DialogBody className="space-y-4">
          <h2 className="text-lg font-semibold text-foreground">
            {form.title || "Untitled contract"}
          </h2>
          <p className="text-sm text-muted-foreground">
            Total value {formatMoney(total)} · {milestones.length} milestone
            {milestones.length > 1 ? "s" : ""} · {form.platformFee}% fee
          </p>
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
              Scope
            </p>
            <p className="text-sm text-foreground">
              {form.scope || "No scope provided."}
            </p>
          </div>
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
              Milestones
            </p>
            <ul className="space-y-1.5">
              {milestones.map((m, i) => (
                <li
                  key={m.id}
                  className="flex justify-between rounded-lg border border-border px-3 py-2 text-sm"
                >
                  <span className="text-foreground">
                    {m.title || `Milestone ${i + 1}`}
                  </span>
                  <span className="font-medium text-foreground">
                    {formatMoney(Number(m.amount) || 0)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setPreviewOpen(false)}>
            Keep editing
          </Button>
          <Button
            onClick={() => {
              setPreviewOpen(false);
              create("send");
            }}
          >
            Send for acceptance
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
