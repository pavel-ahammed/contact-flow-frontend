"use client";

import { Eye, Paperclip, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { useToast } from "@/components/providers/toast-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Input, Select, Textarea } from "@/components/ui/input";
import { contracts } from "@/data/contracts";
import { DISPUTE_REASONS } from "@/data/disputes";

export default function OpenDisputePage() {
  const router = useRouter();
  const { user } = useSession();
  const { toast } = useToast();
  const myContracts = contracts.filter(
    (c) => c.clientId === user.id || c.talentId === user.id,
  );

  const [form, setForm] = useState({
    contractId: myContracts[0]?.id ?? "",
    milestoneId: "",
    reason: DISPUTE_REASONS[0],
    description: "",
    requestedResolution: "",
    amount: "",
  });
  const [agree, setAgree] = useState(false);
  const [files, setFiles] = useState<string[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [previewOpen, setPreviewOpen] = useState(false);

  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch });
  const selectedContract = contracts.find((c) => c.id === form.contractId);

  const submit = () => {
    const next: Record<string, string> = {};
    if (form.description.trim().length < 20)
      next.description = "Please describe the issue (20+ characters).";
    if (!form.requestedResolution.trim())
      next.requestedResolution = "Describe the resolution you're seeking.";
    if (!agree) next.agree = "You must confirm the information is accurate.";
    setErrors(next);
    if (Object.keys(next).length) return;
    toast({
      title: "Dispute opened",
      description: "An admin will review your case shortly.",
    });
    router.push("/disputes");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Open a dispute"
        description="Disputes are reviewed by our team based on the evidence both parties provide."
        breadcrumbs={[
          { label: "Disputes", href: "/disputes" },
          { label: "New" },
        ]}
        actions={
          <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
            <Eye className="size-4" /> Preview
          </Button>
        }
      />

      <div className="mx-auto max-w-2xl space-y-6">
        <Section title="What's the dispute about?">
          <div className="space-y-4">
            <Field label="Related contract" required>
              <Select
                value={form.contractId}
                onChange={(e) =>
                  set({ contractId: e.target.value, milestoneId: "" })
                }
              >
                {myContracts.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Related milestone (optional)">
              <Select
                value={form.milestoneId}
                onChange={(e) => set({ milestoneId: e.target.value })}
              >
                <option value="">No specific milestone</option>
                {selectedContract?.milestones.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Reason" required>
              <Select
                value={form.reason}
                onChange={(e) => set({ reason: e.target.value })}
              >
                {DISPUTE_REASONS.map((r) => (
                  <option key={r}>{r}</option>
                ))}
              </Select>
            </Field>
            <Field label="Amount under dispute (optional)">
              <div className="relative max-w-44">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                  $
                </span>
                <Input
                  type="number"
                  value={form.amount}
                  onChange={(e) => set({ amount: e.target.value })}
                  className="pl-7"
                />
              </div>
            </Field>
          </div>
        </Section>

        <Section title="Explain the situation">
          <div className="space-y-4">
            <Field label="Description" required error={errors.description}>
              <Textarea
                value={form.description}
                onChange={(e) => set({ description: e.target.value })}
                rows={5}
                aria-invalid={!!errors.description}
                placeholder="Describe what happened, in your own words…"
              />
            </Field>
            <Field
              label="Requested resolution"
              required
              error={errors.requestedResolution}
            >
              <Textarea
                value={form.requestedResolution}
                onChange={(e) => set({ requestedResolution: e.target.value })}
                rows={3}
                aria-invalid={!!errors.requestedResolution}
                placeholder="e.g. Full release of the milestone, or a 70/30 split…"
              />
            </Field>
          </div>
        </Section>

        <Section title="Evidence">
          <button
            type="button"
            onClick={() =>
              setFiles([...files, `evidence-${files.length + 1}.pdf`])
            }
            className="flex w-full flex-col items-center gap-2 rounded-xl border border-dashed border-border-strong py-8 text-center text-muted-foreground hover:border-primary hover:bg-surface-muted"
          >
            <Paperclip className="size-5" />
            <span className="text-sm font-medium text-foreground">
              Attach evidence
            </span>
            <span className="text-xs">
              Screenshots, files, or message exports
            </span>
          </button>
          {files.length > 0 && (
            <ul className="mt-3 space-y-2">
              {files.map((f) => (
                <li
                  key={f}
                  className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                >
                  <span className="text-foreground">{f}</span>
                  <button
                    type="button"
                    onClick={() => setFiles(files.filter((x) => x !== f))}
                    aria-label={`Remove ${f}`}
                  >
                    <Trash2 className="size-4 text-muted-foreground" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Section>

        <Section title="Confirm">
          <Checkbox
            checked={agree}
            onCheckedChange={setAgree}
            label="I confirm the information provided is accurate and submitted in good faith."
          />
          {errors.agree && (
            <p className="mt-1.5 text-xs text-danger">{errors.agree}</p>
          )}
          <div className="mt-4 flex gap-2">
            <Button variant="secondary" onClick={() => setPreviewOpen(true)}>
              Preview
            </Button>
            <Button onClick={submit}>Submit dispute</Button>
          </div>
        </Section>
      </div>

      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Dispute preview"
          onClose={() => setPreviewOpen(false)}
        />
        <DialogBody className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Contract</span>
            <span className="font-medium text-foreground">
              {selectedContract?.title}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Reason</span>
            <span className="font-medium text-foreground">{form.reason}</span>
          </div>
          <div>
            <p className="text-muted-foreground">Description</p>
            <p className="mt-1 text-foreground">{form.description || "—"}</p>
          </div>
          <div>
            <p className="text-muted-foreground">Requested resolution</p>
            <p className="mt-1 text-foreground">
              {form.requestedResolution || "—"}
            </p>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setPreviewOpen(false)}>
            Keep editing
          </Button>
          <Button
            onClick={() => {
              setPreviewOpen(false);
              submit();
            }}
          >
            Submit dispute
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
