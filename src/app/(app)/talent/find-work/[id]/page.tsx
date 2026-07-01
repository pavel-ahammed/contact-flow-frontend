"use client";

import { Bookmark, CheckCircle2, Flag, MapPin, Send } from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { TalentProjectCard } from "@/components/projects/project-card";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { FileAttachmentCard } from "@/components/shared/file-attachment-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { RatingDisplay } from "@/components/shared/rating-display";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getProject, projects } from "@/data/projects";
import { getUser } from "@/data/users";
import { cn, formatDate, formatMoney } from "@/lib/utils";

export default function TalentProjectDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const { isSavedProject, toggleSavedProject } = useDemoState();
  const [reportOpen, setReportOpen] = useState(false);

  const project = getProject(id);
  if (!project) notFound();
  const client = getUser(project.clientId)!;
  const similar = projects
    .filter(
      (p) =>
        p.id !== project.id &&
        p.category === project.category &&
        ["open", "in_review"].includes(p.status),
    )
    .slice(0, 2);
  const saved = isSavedProject(project.id);

  return (
    <div className="space-y-6">
      <PageHeader
        title={project.title}
        breadcrumbs={[
          { label: "Talent", href: "/talent" },
          { label: "Find Work", href: "/talent/find-work" },
          { label: project.title },
        ]}
        badge={<StatusBadge status={project.status} />}
        actions={
          <>
            <Button
              variant="secondary"
              onClick={() => toggleSavedProject(project.id)}
            >
              <Bookmark
                className={cn("size-4", saved && "fill-current text-primary")}
              />{" "}
              {saved ? "Saved" : "Save"}
            </Button>
            <Button variant="ghost" onClick={() => setReportOpen(true)}>
              <Flag className="size-4" /> Report
            </Button>
            <Button asChild>
              <Link href={`/talent/find-work/${project.id}/apply`}>
                <Send className="size-4" /> Submit proposal
              </Link>
            </Button>
          </>
        }
      />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="Project description">
            <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
              {project.description}
            </p>
            <div className="mt-5">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
                Skills required
              </p>
              <div className="flex flex-wrap gap-1.5">
                {project.skills.map((s) => (
                  <Badge key={s} tone="neutral">
                    {s}
                  </Badge>
                ))}
              </div>
            </div>
          </Section>

          {project.screeningQuestions.length > 0 && (
            <Section
              title="Screening questions"
              description="You'll answer these in your proposal"
            >
              <ol className="space-y-2 text-sm text-foreground">
                {project.screeningQuestions.map((q, i) => (
                  <li key={q.id} className="flex gap-2">
                    <span className="text-muted-foreground">{i + 1}.</span>{" "}
                    {q.question}
                  </li>
                ))}
              </ol>
            </Section>
          )}

          {project.attachments.length > 0 && (
            <Section title="Attachments">
              <div className="grid gap-2 sm:grid-cols-2">
                {project.attachments.map((a) => (
                  <FileAttachmentCard key={a.id} attachment={a} />
                ))}
              </div>
            </Section>
          )}

          {similar.length > 0 && (
            <Section title="Similar projects" noPadding>
              <div className="grid gap-4 p-5 sm:grid-cols-2">
                {similar.map((p) => (
                  <TalentProjectCard
                    key={p.id}
                    project={p}
                    saved={isSavedProject(p.id)}
                    onToggleSave={() => toggleSavedProject(p.id)}
                  />
                ))}
              </div>
            </Section>
          )}
        </div>

        <div className="space-y-6">
          <Section title="Project details">
            <DefinitionList
              items={[
                {
                  label: "Budget",
                  value: `${formatMoney(project.budgetMin, { compact: true })}–${formatMoney(project.budgetMax, { compact: true })}`,
                },
                {
                  label: "Type",
                  value: project.type === "hourly" ? "Hourly" : "Fixed price",
                },
                {
                  label: "Experience",
                  value: (
                    <span className="capitalize">
                      {project.experienceLevel}
                    </span>
                  ),
                },
                { label: "Duration", value: project.duration },
                { label: "Deadline", value: formatDate(project.deadline) },
                { label: "Proposals", value: String(project.proposalCount) },
                { label: "Posted", value: formatDate(project.createdAt) },
              ]}
            />
            <Button className="mt-4 w-full" asChild>
              <Link href={`/talent/find-work/${project.id}/apply`}>
                Submit a proposal
              </Link>
            </Button>
          </Section>

          <Section title="About the client">
            <div className="flex items-center gap-3">
              <Avatar name={client.name} color={client.avatarColor} size="lg" />
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="text-sm font-semibold text-foreground">
                    {client.company ?? client.name}
                  </p>
                  {client.paymentVerified && (
                    <CheckCircle2 className="size-3.5 text-success" />
                  )}
                </div>
                <p className="flex items-center gap-1 text-xs text-muted-foreground">
                  <MapPin className="size-3" /> {client.location}
                </p>
              </div>
            </div>
            <div className="mt-4">
              <DefinitionList
                items={[
                  {
                    label: "Rating",
                    value: (
                      <RatingDisplay
                        rating={client.rating ?? 0}
                        count={client.reviewCount}
                      />
                    ),
                  },
                  {
                    label: "Total spent",
                    value: (
                      <MoneyDisplay
                        amount={client.totalSpent ?? 0}
                        compact
                        size="sm"
                      />
                    ),
                  },
                  { label: "Hires", value: String(client.hireCount) },
                  {
                    label: "Payment",
                    value: client.paymentVerified ? (
                      <Badge tone="success">Verified</Badge>
                    ) : (
                      <Badge tone="neutral">Unverified</Badge>
                    ),
                  },
                  {
                    label: "Member since",
                    value: formatDate(client.joinedAt, "long"),
                  },
                ]}
              />
            </div>
          </Section>
        </div>
      </div>

      <ConfirmationDialog
        open={reportOpen}
        onClose={() => setReportOpen(false)}
        onConfirm={() =>
          toast({
            title: "Project reported",
            description: "Our team will review it shortly.",
            variant: "info",
          })
        }
        title="Report this project?"
        description="Report projects that look misleading, fraudulent, or violate our terms. Our trust & safety team will review."
        confirmLabel="Report project"
        variant="danger"
        icon={<Flag className="size-4.5 text-danger" />}
      />
    </div>
  );
}
