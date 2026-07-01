"use client";

import {
  Bookmark,
  Briefcase,
  FileText,
  MessageSquare,
  StickyNote,
  X,
} from "lucide-react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { useToast } from "@/components/providers/toast-provider";
import { FileAttachmentCard } from "@/components/shared/file-attachment-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { RatingDisplay } from "@/components/shared/rating-display";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Textarea } from "@/components/ui/input";
import { getProject } from "@/data/projects";
import { getProposal } from "@/data/proposals";
import { getReviewsForUser } from "@/data/reviews";
import { getUser } from "@/data/users";
import { cn, formatMoney } from "@/lib/utils";

type ModalType = "reject" | "changes" | "hire" | "note" | null;

export default function ProposalDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const { isShortlisted, toggleShortlist } = useDemoState();

  const proposal = getProposal(id);
  if (!proposal) notFound();
  const talent = getUser(proposal.talentId)!;
  const project = getProject(proposal.projectId)!;
  const reviews = getReviewsForUser(talent.id);

  const [modal, setModal] = useState<ModalType>(null);
  const [text, setText] = useState("");
  const shortlisted = isShortlisted(proposal.id) || proposal.shortlisted;

  const close = () => {
    setModal(null);
    setText("");
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Proposal review"
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Proposals", href: "/client/proposals" },
          { label: talent.name },
        ]}
        badge={<StatusBadge status={proposal.status} />}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => toggleShortlist(proposal.id)}
            >
              <Bookmark
                className={cn(
                  "size-4",
                  shortlisted && "fill-current text-accent",
                )}
              />
              {shortlisted ? "Shortlisted" : "Shortlist"}
            </Button>
            <Button variant="secondary" asChild>
              <Link href="/messages">
                <MessageSquare className="size-4" /> Message
              </Link>
            </Button>
            <Button onClick={() => setModal("hire")}>
              <Briefcase className="size-4" /> Hire
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Cover letter">
            <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
              {proposal.coverLetter}
            </p>
          </Section>

          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-4 text-center">
              <MoneyDisplay amount={proposal.amount} size="lg" />
              <p className="mt-1 text-xs text-muted-foreground">
                Proposed {project.type === "hourly" ? "rate" : "amount"}
              </p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-semibold text-foreground">
                {proposal.estimatedDelivery || "—"}
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Estimated delivery
              </p>
            </Card>
            <Card className="p-4 text-center">
              <p className="text-2xl font-semibold text-foreground">
                {proposal.skillMatch}%
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Skill match</p>
            </Card>
          </div>

          {proposal.milestones.length > 0 && (
            <Section title="Suggested milestones">
              <ul className="space-y-2">
                {proposal.milestones.map((m, i) => (
                  <li
                    key={i}
                    className="flex items-center justify-between rounded-lg border border-border bg-surface-muted/40 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {m.title}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {m.duration}
                      </p>
                    </div>
                    <MoneyDisplay amount={m.amount} size="sm" />
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {proposal.answers.length > 0 && (
            <Section title="Screening answers">
              <ul className="space-y-4">
                {proposal.answers.map((a) => {
                  const q = project.screeningQuestions.find(
                    (x) => x.id === a.questionId,
                  );
                  return (
                    <li key={a.questionId}>
                      <p className="text-sm font-medium text-foreground">
                        {q?.question}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {a.answer}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </Section>
          )}

          {proposal.attachments.length > 0 && (
            <Section title="Attachments">
              <div className="grid gap-2 sm:grid-cols-2">
                {proposal.attachments.map((a) => (
                  <FileAttachmentCard key={a.id} attachment={a} />
                ))}
              </div>
            </Section>
          )}

          {reviews.length > 0 && (
            <Section title={`Reviews (${reviews.length})`}>
              <ul className="space-y-4">
                {reviews.map((r) => (
                  <li
                    key={r.id}
                    className="rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium text-foreground">
                        {getUser(r.authorId)?.name}
                      </p>
                      <RatingDisplay rating={r.rating} />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      "{r.public}"
                    </p>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>

        <div className="space-y-6">
          <Section title="Talent">
            <div className="flex flex-col items-center text-center">
              <Avatar
                name={talent.name}
                color={talent.avatarColor}
                size="xl"
                online={talent.online}
              />
              <Link
                href={`/client/talent/${talent.id}`}
                className="mt-3 text-base font-semibold text-foreground hover:text-primary"
              >
                {talent.name}
              </Link>
              <p className="text-sm text-muted-foreground">{talent.title}</p>
              <div className="mt-2">
                <RatingDisplay
                  rating={talent.rating ?? 0}
                  count={talent.reviewCount}
                />
              </div>
            </div>
            <div className="mt-4">
              <DefinitionList
                items={[
                  {
                    label: "Hourly rate",
                    value: `${formatMoney(talent.hourlyRate ?? 0)}/hr`,
                  },
                  {
                    label: "Completed",
                    value: `${talent.completedContracts} contracts`,
                  },
                  { label: "Success rate", value: `${talent.successRate}%` },
                  {
                    label: "Total earned",
                    value: (
                      <MoneyDisplay
                        amount={talent.totalEarned ?? 0}
                        compact
                        size="sm"
                      />
                    ),
                  },
                  { label: "Location", value: talent.location },
                ]}
              />
            </div>
          </Section>

          <Section title="Actions">
            <div className="flex flex-col gap-2">
              <Button onClick={() => setModal("hire")}>
                <Briefcase className="size-4" /> Hire & create contract
              </Button>
              <Button variant="secondary" onClick={() => setModal("changes")}>
                Request changes
              </Button>
              <Button variant="secondary" onClick={() => setModal("note")}>
                <StickyNote className="size-4" /> Add private note
              </Button>
              <Button
                variant="ghost"
                onClick={() => setModal("reject")}
                className="text-danger"
              >
                <X className="size-4" /> Reject proposal
              </Button>
            </div>
          </Section>

          {proposal.clientNote && (
            <Section title="Your private note">
              <p className="rounded-lg bg-warning-soft/40 p-3 text-sm text-foreground">
                {proposal.clientNote}
              </p>
            </Section>
          )}
        </div>
      </div>

      {/* Reject modal */}
      <Dialog
        open={modal === "reject"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Reject proposal"
          description={`Decline ${talent.name}'s proposal. They'll be notified.`}
          onClose={close}
          icon={<X className="size-4.5 text-danger" />}
        />
        <DialogBody>
          <Field
            label="Reason (optional)"
            hint="A short note helps talent improve."
          >
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="Thanks for applying, but we've decided to…"
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              close();
              toast({ title: "Proposal rejected", variant: "info" });
            }}
          >
            Reject proposal
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Request changes modal */}
      <Dialog
        open={modal === "changes"}
        onClose={close}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Request changes"
          description="Ask the talent to revise their proposal."
          onClose={close}
          icon={<FileText className="size-4.5" />}
        />
        <DialogBody>
          <Field label="What would you like changed?" required>
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="Could you break this into 3 milestones and clarify the timeline?"
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              close();
              toast({ title: "Change request sent" });
            }}
          >
            Send request
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Hire modal */}
      <Dialog
        open={modal === "hire"}
        onClose={close}
        mobileFullscreen={false}
        className="sm:max-w-lg"
      >
        <DialogHeader
          title="Hire & create contract"
          description={`Create a contract from ${talent.name}'s proposal.`}
          onClose={close}
          icon={<Briefcase className="size-4.5" />}
        />
        <DialogBody className="space-y-3">
          <div className="rounded-lg border border-border bg-surface-muted/40 p-4">
            <DefinitionList
              items={[
                { label: "Talent", value: talent.name },
                { label: "Project", value: project.title },
                {
                  label: "Total value",
                  value: <MoneyDisplay amount={proposal.amount} size="sm" />,
                },
                {
                  label: "Milestones",
                  value: `${proposal.milestones.length || 1}`,
                },
                { label: "Platform fee", value: "10%" },
              ]}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            A contract will be created in draft and sent to {talent.name} for
            acceptance. You'll fund the first milestone before work begins.
          </p>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              close();
              toast({
                title: "Contract created",
                description: "Sent to talent for acceptance.",
              });
              router.push("/contracts");
            }}
          >
            Create contract
          </Button>
        </DialogFooter>
      </Dialog>

      {/* Note modal */}
      <Dialog open={modal === "note"} onClose={close} mobileFullscreen={false}>
        <DialogHeader
          title="Add private note"
          description="Only you can see this note."
          onClose={close}
          icon={<StickyNote className="size-4.5" />}
        />
        <DialogBody>
          <Field label="Note">
            <Textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={4}
              placeholder="Strong portfolio, follow up about timeline…"
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={close}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              close();
              toast({ title: "Note saved" });
            }}
          >
            Save note
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
