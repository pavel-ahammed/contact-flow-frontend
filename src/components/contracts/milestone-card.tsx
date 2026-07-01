"use client";

import {
  CalendarClock,
  CheckCircle2,
  CircleDollarSign,
  Eye,
  FileUp,
  Play,
  Receipt,
  RotateCcw,
  Send,
} from "lucide-react";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { FileAttachmentCard } from "@/components/shared/file-attachment-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Textarea } from "@/components/ui/input";
import { cn, formatDate, formatMoney, relativeTime } from "@/lib/utils";
import type { Contract, Milestone, Role } from "@/types";

type Action =
  | "fund"
  | "start"
  | "submit"
  | "revision"
  | "approve"
  | "release"
  | "refund"
  | "view-submission"
  | "breakdown"
  | null;

export function MilestoneCard({
  milestone,
  contract,
  role,
  index,
}: {
  milestone: Milestone;
  contract: Contract;
  role: Role;
  index: number;
}) {
  const { toast } = useToast();
  const [action, setAction] = useState<Action>(null);
  const [expanded, setExpanded] = useState(false);
  const [text, setText] = useState("");
  const isClient = role === "client";
  const fee = milestone.amount * (contract.platformFeePct / 100);

  const close = () => {
    setAction(null);
    setText("");
  };
  const act = (
    label: string,
    variant: "success" | "info" | "error" = "success",
  ) => {
    close();
    toast({ title: label, variant });
  };

  // Determine action buttons by status + role
  const buttons: React.ReactNode[] = [];
  const btn = (
    key: Action,
    label: string,
    icon: React.ReactNode,
    primary = false,
  ) => (
    <Button
      key={label}
      size="sm"
      variant={primary ? "primary" : "secondary"}
      onClick={() => setAction(key)}
    >
      {icon}
      {label}
    </Button>
  );

  if (milestone.status === "awaiting_funding" && isClient)
    buttons.push(
      btn(
        "fund",
        "Fund milestone",
        <CircleDollarSign className="size-4" />,
        true,
      ),
    );
  if (milestone.status === "funded" && !isClient)
    buttons.push(btn("start", "Start work", <Play className="size-4" />, true));
  if (milestone.status === "in_progress" && !isClient)
    buttons.push(
      btn("submit", "Submit work", <FileUp className="size-4" />, true),
    );
  if (milestone.status === "revision_requested" && !isClient)
    buttons.push(
      btn("submit", "Resubmit work", <FileUp className="size-4" />, true),
    );
  if (milestone.status === "submitted") {
    buttons.push(
      btn("view-submission", "View submission", <Eye className="size-4" />),
    );
    if (isClient) {
      buttons.push(
        btn("revision", "Request revision", <RotateCcw className="size-4" />),
      );
      buttons.push(
        btn("approve", "Approve", <CheckCircle2 className="size-4" />, true),
      );
    }
  }
  if (milestone.status === "approved" && isClient)
    buttons.push(
      btn("release", "Release payment", <Send className="size-4" />, true),
    );
  if (milestone.status === "released")
    buttons.push(
      btn("breakdown", "Payment breakdown", <Receipt className="size-4" />),
    );

  return (
    <div className="rounded-xl border border-border bg-surface">
      <div className="flex flex-col gap-3 p-4 sm:flex-row sm:items-start">
        <span
          className={cn(
            "flex size-9 shrink-0 items-center justify-center rounded-lg text-sm font-semibold",
            milestone.status === "released"
              ? "bg-success-soft text-success"
              : milestone.status === "submitted"
                ? "bg-warning-soft text-warning"
                : "bg-primary-soft text-primary",
          )}
        >
          M{index + 1}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="text-sm font-semibold text-foreground">
              {milestone.title}
            </h4>
            <StatusBadge status={milestone.status} />
            {milestone.revisionCount > 0 && (
              <Badge tone="neutral">
                {milestone.revisionCount} revision
                {milestone.revisionCount > 1 ? "s" : ""}
              </Badge>
            )}
          </div>
          <p className="mt-1 text-sm text-muted-foreground">
            {milestone.description}
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1">
              <CalendarClock className="size-3.5" /> Due{" "}
              {formatDate(milestone.dueDate)}
            </span>
            {milestone.submittedAt && (
              <span>Submitted {relativeTime(milestone.submittedAt)}</span>
            )}
            {milestone.attachments.length > 0 && (
              <span>
                {milestone.attachments.length} file
                {milestone.attachments.length > 1 ? "s" : ""}
              </span>
            )}
          </div>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-2">
          <MoneyDisplay amount={milestone.amount} size="md" />
          <div className="flex flex-wrap justify-end gap-2">{buttons}</div>
        </div>
      </div>
      {(milestone.activity.length > 0 || milestone.attachments.length > 0) && (
        <div className="border-t border-border px-4 py-2">
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="text-xs font-medium text-primary hover:underline"
          >
            {expanded ? "Hide" : "Show"} history & files
          </button>
          {expanded && (
            <div className="mt-3 space-y-4 pb-2">
              {milestone.attachments.length > 0 && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {milestone.attachments.map((a) => (
                    <FileAttachmentCard key={a.id} attachment={a} />
                  ))}
                </div>
              )}
              {milestone.activity.length > 0 && (
                <ActivityTimeline items={milestone.activity} />
              )}
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      <Dialog open={action === "fund"} onClose={close} mobileFullscreen={false}>
        <DialogHeader
          title="Fund milestone"
          description="Move funds into escrow so work can begin."
          onClose={close}
          icon={<CircleDollarSign className="size-4.5" />}
        />
        <DialogBody>
          <div className="rounded-lg border border-border bg-surface-muted/40 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Milestone</span>
              <span className="font-medium text-foreground">
                {milestone.title}
              </span>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span className="text-muted-foreground">Amount to escrow</span>
              <span className="font-medium text-foreground">
                {formatMoney(milestone.amount)}
              </span>
            </div>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Funds are held in escrow and only released when you approve the
            work.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={() => act("Milestone funded")}>
            Fund {formatMoney(milestone.amount, { compact: true })}
          </Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={action === "start"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Start this milestone?"
          description="Mark the milestone as in progress."
          onClose={close}
          icon={<Play className="size-4.5" />}
        />
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={() => act("Milestone started")}>Start work</Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={action === "submit"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Submit work"
          description="Submit your deliverables for client review."
          onClose={close}
          icon={<FileUp className="size-4.5" />}
        />
        <DialogBody className="space-y-4">
          <Field label="Submission note" required>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="Here's what I completed for this milestone…"
            />
          </Field>
          <button
            type="button"
            className="flex w-full flex-col items-center gap-1.5 rounded-xl border border-dashed border-border-strong py-6 text-sm text-muted-foreground hover:border-primary hover:bg-surface-muted"
          >
            <FileUp className="size-5" /> Attach deliverables
          </button>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={() => act("Work submitted")}>
            Submit for review
          </Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={action === "revision"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Request revision"
          description="Tell the talent what needs to change."
          onClose={close}
          icon={<RotateCcw className="size-4.5" />}
        />
        <DialogBody>
          <Field label="What needs revising?" required>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="The reconciliation table feels dense — could we…"
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={() => act("Revision requested", "info")}>
            Request revision
          </Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={action === "approve"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Approve milestone?"
          description="Approving confirms the work meets your requirements."
          onClose={close}
          icon={<CheckCircle2 className="size-4.5 text-success" />}
        />
        <DialogBody>
          <p className="text-sm text-muted-foreground">
            After approval you can release the {formatMoney(milestone.amount)}{" "}
            held in escrow to the talent.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button variant="success" onClick={() => act("Milestone approved")}>
            Approve
          </Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={action === "release"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Release payment"
          description="Release escrow funds to the talent."
          onClose={close}
          icon={<Send className="size-4.5" />}
        />
        <DialogBody>
          <div className="rounded-lg border border-border bg-surface-muted/40 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Milestone amount</span>
              <span className="font-medium text-foreground">
                {formatMoney(milestone.amount)}
              </span>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span className="text-muted-foreground">
                Platform fee ({contract.platformFeePct}%)
              </span>
              <span className="text-foreground">−{formatMoney(fee)}</span>
            </div>
            <div className="mt-1.5 flex justify-between border-t border-border pt-1.5">
              <span className="font-medium text-foreground">
                Talent receives
              </span>
              <span className="font-semibold text-success">
                {formatMoney(milestone.amount - fee)}
              </span>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button variant="success" onClick={() => act("Payment released")}>
            Release {formatMoney(milestone.amount - fee, { compact: true })}
          </Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={action === "view-submission"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Submitted work"
          description={milestone.title}
          onClose={close}
          icon={<Eye className="size-4.5" />}
        />
        <DialogBody className="space-y-3">
          <p className="text-sm text-foreground">
            {milestone.submissionNote ?? "No note provided."}
          </p>
          {milestone.attachments.map((a) => (
            <FileAttachmentCard key={a.id} attachment={a} />
          ))}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Close
          </Button>
          {isClient && (
            <Button variant="success" onClick={() => act("Milestone approved")}>
              Approve
            </Button>
          )}
        </DialogFooter>
      </Dialog>

      <Dialog
        open={action === "breakdown"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Payment breakdown"
          description={milestone.title}
          onClose={close}
          icon={<Receipt className="size-4.5" />}
        />
        <DialogBody>
          <div className="rounded-lg border border-border bg-surface-muted/40 p-4 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Gross amount</span>
              <span className="font-medium text-foreground">
                {formatMoney(milestone.amount)}
              </span>
            </div>
            <div className="mt-1.5 flex justify-between">
              <span className="text-muted-foreground">
                Platform fee ({contract.platformFeePct}%)
              </span>
              <span className="text-foreground">−{formatMoney(fee)}</span>
            </div>
            <div className="mt-1.5 flex justify-between border-t border-border pt-1.5">
              <span className="font-medium text-foreground">Net released</span>
              <span className="font-semibold text-success">
                {formatMoney(milestone.amount - fee)}
              </span>
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Close
          </Button>
          <Button onClick={close}>Download receipt</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
