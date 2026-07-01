"use client";

import {
  CheckCircle2,
  FileText,
  Gavel,
  MessageSquarePlus,
  Scale,
  Send,
  StickyNote,
  Upload,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { FileAttachmentCard } from "@/components/shared/file-attachment-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar, UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Input, Textarea } from "@/components/ui/input";
import { getContract } from "@/data/contracts";
import { getUser } from "@/data/users";
import { formatDate, relativeTime } from "@/lib/utils";
import type { Dispute, Role } from "@/types";

type Modal =
  | "evidence"
  | "statement"
  | "accept"
  | "reject"
  | "request"
  | "note"
  | "propose"
  | "release"
  | "partial"
  | "refund"
  | "close"
  | null;

const priorityTone = {
  low: "neutral",
  medium: "warning",
  high: "danger",
  urgent: "danger",
} as const;

export function DisputeDetail({
  dispute,
  role,
}: {
  dispute: Dispute;
  role: Role;
}) {
  const { toast } = useToast();
  const [modal, setModal] = useState<Modal>(null);
  const [text, setText] = useState("");
  const contract = getContract(dispute.contractId);
  const client = getUser(dispute.clientId)!;
  const talent = getUser(dispute.talentId)!;
  const isAdmin = role === "admin";
  const close = () => {
    setModal(null);
    setText("");
  };
  const act = (label: string) => {
    close();
    toast({ title: label });
  };

  return (
    <div className="space-y-6">
      <Card className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="flex size-11 items-center justify-center rounded-xl bg-danger-soft text-danger">
              <Gavel className="size-5.5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-semibold text-foreground">
                  {dispute.reference}
                </h2>
                <Badge
                  tone={priorityTone[dispute.priority]}
                  className="capitalize"
                >
                  {dispute.priority}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">{dispute.reason}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <MoneyDisplay amount={dispute.amount} size="md" />
              <p className="text-xs text-muted-foreground">under dispute</p>
            </div>
            <StatusBadge status={dispute.status} />
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Description">
            <p className="text-sm leading-relaxed text-foreground">
              {dispute.description}
            </p>
            <div className="mt-4 rounded-lg border border-border bg-surface-muted/40 p-4">
              <p className="text-xs font-medium uppercase tracking-wide text-subtle-foreground">
                Requested resolution
              </p>
              <p className="mt-1 text-sm text-foreground">
                {dispute.requestedResolution}
              </p>
            </div>
          </Section>

          <Section title={`Evidence (${dispute.evidence.length})`}>
            {dispute.evidence.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No evidence submitted yet.
              </p>
            ) : (
              <ul className="space-y-4">
                {dispute.evidence.map((e) => (
                  <li
                    key={e.id}
                    className="rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center gap-2">
                      <Avatar
                        name={getUser(e.submittedBy)?.name ?? ""}
                        color={getUser(e.submittedBy)?.avatarColor}
                        size="xs"
                      />
                      <p className="text-sm font-medium text-foreground">
                        {getUser(e.submittedBy)?.name}
                      </p>
                      <span className="text-xs text-muted-foreground">
                        · {relativeTime(e.createdAt)}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {e.description}
                    </p>
                    {e.attachments.length > 0 && (
                      <div className="mt-3 grid gap-2 sm:grid-cols-2">
                        {e.attachments.map((a) => (
                          <FileAttachmentCard key={a.id} attachment={a} />
                        ))}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </Section>

          {(dispute.proposedResolution || dispute.finalResolution) && (
            <Section title="Resolution">
              {dispute.proposedResolution && (
                <div className="rounded-lg border border-info/30 bg-info-soft/30 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-info">
                    Proposed resolution
                  </p>
                  <p className="mt-1 text-sm text-foreground">
                    {dispute.proposedResolution}
                  </p>
                </div>
              )}
              {dispute.finalResolution && (
                <div className="mt-3 rounded-lg border border-success/30 bg-success-soft/30 p-4">
                  <p className="text-xs font-medium uppercase tracking-wide text-success">
                    Final resolution
                  </p>
                  <p className="mt-1 text-sm text-foreground">
                    {dispute.finalResolution}
                  </p>
                </div>
              )}
            </Section>
          )}

          <Section title="Dispute timeline">
            <ActivityTimeline items={dispute.timeline} />
          </Section>
        </div>

        <div className="space-y-6">
          <Section title="Parties">
            <div className="space-y-3">
              {[client, talent].map((u) => (
                <div key={u.id} className="flex items-center gap-3">
                  <UserAvatar userId={u.id} size="sm" showOnline={false} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">
                      {u.name}
                    </p>
                    <p className="truncate text-xs text-muted-foreground">
                      {u.id === dispute.raisedBy
                        ? "Raised the dispute"
                        : u.role === "client"
                          ? "Client"
                          : "Talent"}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Details">
            <DefinitionList
              items={[
                {
                  label: "Contract",
                  value: (
                    <Link
                      href={`/contracts/${dispute.contractId}`}
                      className="text-primary hover:underline"
                    >
                      {contract?.title}
                    </Link>
                  ),
                },
                {
                  label: "Amount",
                  value: <MoneyDisplay amount={dispute.amount} size="sm" />,
                },
                { label: "Opened", value: formatDate(dispute.createdAt) },
                {
                  label: "Assigned",
                  value: dispute.assignedAdminId
                    ? getUser(dispute.assignedAdminId)?.name
                    : "Unassigned",
                },
              ]}
            />
          </Section>

          <Section title="Actions">
            <div className="flex flex-col gap-2">
              {isAdmin ? (
                <>
                  <Button onClick={() => setModal("propose")}>
                    <Scale className="size-4" /> Propose resolution
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setModal("release")}
                  >
                    Release full payment
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setModal("partial")}
                  >
                    Release partial
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setModal("refund")}
                  >
                    Issue refund
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setModal("request")}
                  >
                    <FileText className="size-4" /> Request evidence
                  </Button>
                  <Button variant="secondary" onClick={() => setModal("note")}>
                    <StickyNote className="size-4" /> Internal note
                  </Button>
                  <Button
                    variant="ghost"
                    onClick={() => setModal("close")}
                    className="text-danger"
                  >
                    <X className="size-4" /> Close dispute
                  </Button>
                </>
              ) : (
                <>
                  <Button onClick={() => setModal("evidence")}>
                    <Upload className="size-4" /> Submit evidence
                  </Button>
                  <Button
                    variant="secondary"
                    onClick={() => setModal("statement")}
                  >
                    <MessageSquarePlus className="size-4" /> Add statement
                  </Button>
                  {dispute.status === "resolution_proposed" && (
                    <>
                      <Button
                        variant="success"
                        onClick={() => setModal("accept")}
                      >
                        <CheckCircle2 className="size-4" /> Accept resolution
                      </Button>
                      <Button
                        variant="outline"
                        onClick={() => setModal("reject")}
                      >
                        Reject resolution
                      </Button>
                    </>
                  )}
                </>
              )}
            </div>
          </Section>
        </div>
      </div>

      {/* Text modals */}
      {(
        [
          [
            "evidence",
            "Submit evidence",
            "Add context and attach supporting files.",
            "Submit",
          ],
          [
            "statement",
            "Add statement",
            "Add a statement to the dispute record.",
            "Add statement",
          ],
          [
            "request",
            "Request evidence",
            "Ask both parties for additional evidence.",
            "Send request",
          ],
          [
            "note",
            "Internal note",
            "Visible only to the admin team.",
            "Save note",
          ],
          [
            "propose",
            "Propose resolution",
            "Describe the resolution you're proposing.",
            "Propose",
          ],
        ] as const
      ).map(([key, title, desc, label]) => (
        <Dialog
          key={key}
          open={modal === key}
          onClose={close}
          mobileFullscreen={false}
        >
          <DialogHeader title={title} description={desc} onClose={close} />
          <DialogBody>
            <Field label="Details" required>
              <Textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                rows={4}
              />
            </Field>
          </DialogBody>
          <DialogFooter>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button onClick={() => act(`${title} submitted`)}>{label}</Button>
          </DialogFooter>
        </Dialog>
      ))}

      {/* Partial release modal */}
      <Dialog
        open={modal === "partial"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Release partial payment"
          description="Split the disputed amount between the parties."
          onClose={close}
          icon={<Scale className="size-4.5" />}
        />
        <DialogBody className="space-y-4">
          <Field label="Amount to release to talent">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                $
              </span>
              <Input
                type="number"
                defaultValue={Math.round(dispute.amount * 0.6)}
                className="pl-7"
              />
            </div>
          </Field>
          <p className="text-xs text-muted-foreground">
            The remainder is refunded to the client. Both parties will be
            notified.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button onClick={() => act("Partial payment released")}>
            Release
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Simple confirm modals */}
      {(
        [
          [
            "accept",
            "Accept resolution?",
            "You agree to the proposed resolution. This closes the dispute.",
            "Accept",
            "success",
          ],
          [
            "reject",
            "Reject resolution?",
            "The dispute returns to review for a new resolution.",
            "Reject",
            "danger",
          ],
          [
            "release",
            "Release full payment?",
            "Release the full disputed amount to the talent and close the dispute.",
            "Release full",
            "success",
          ],
          [
            "refund",
            "Issue full refund?",
            "Refund the disputed amount to the client and close the dispute.",
            "Issue refund",
            "danger",
          ],
          [
            "close",
            "Close this dispute?",
            "Closing finalises the dispute. This cannot be undone.",
            "Close dispute",
            "danger",
          ],
        ] as const
      ).map(([key, title, desc, label, variant]) => (
        <Dialog
          key={key}
          open={modal === key}
          onClose={close}
          mobileFullscreen={false}
        >
          <DialogHeader
            title={title}
            description={desc}
            onClose={close}
            icon={<Send className="size-4.5" />}
          />
          <DialogFooter>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button variant={variant} onClick={() => act(`${label} done`)}>
              {label}
            </Button>
          </DialogFooter>
        </Dialog>
      ))}
    </div>
  );
}
