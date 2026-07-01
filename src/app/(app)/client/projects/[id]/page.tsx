"use client";

import { MessageSquare, Pause, Pencil, Trash2, Users, X } from "lucide-react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { ProposalCard } from "@/components/proposals/proposal-card";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { useToast } from "@/components/providers/toast-provider";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { FileAttachmentCard } from "@/components/shared/file-attachment-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar, UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/dropdown";
import { Tabs } from "@/components/ui/tabs";
import { conversations } from "@/data/messages";
import { getProject } from "@/data/projects";
import { getProposalsByProject } from "@/data/proposals";
import { getUser } from "@/data/users";
import { formatDate, formatMoney } from "@/lib/utils";

export default function ProjectDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const { isShortlisted, toggleShortlist } = useDemoState();
  const [tab, setTab] = useState("overview");
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [pauseOpen, setPauseOpen] = useState(false);
  const [closeOpen, setCloseOpen] = useState(false);

  const project = getProject(id);
  const proposals = useMemo(
    () => (project ? getProposalsByProject(project.id) : []),
    [project],
  );
  if (!project) notFound();

  const invited = project.invitedTalentIds.map(getUser).filter(Boolean);
  const projectConvos = conversations.filter((c) => c.projectId === project.id);

  const tabs = [
    { value: "overview", label: "Overview" },
    { value: "proposals", label: "Proposals", count: proposals.length },
    { value: "invited", label: "Invited", count: invited.length },
    { value: "messages", label: "Messages", count: projectConvos.length },
    { value: "activity", label: "Activity" },
    { value: "settings", label: "Settings" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={project.title}
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Projects", href: "/client/projects" },
          { label: project.title },
        ]}
        badge={<StatusBadge status={project.status} />}
        actions={
          <>
            <Button variant="secondary" asChild>
              <Link href={`/client/projects/${project.id}/edit`}>
                <Pencil className="size-4" /> Edit
              </Link>
            </Button>
            <Dropdown
              align="end"
              trigger={
                <Button
                  variant="secondary"
                  size="icon"
                  aria-label="More actions"
                >
                  <span className="text-lg leading-none">⋯</span>
                </Button>
              }
            >
              {(close) => (
                <>
                  <MenuItem
                    icon={<Pause className="size-4" />}
                    onClick={() => {
                      close();
                      setPauseOpen(true);
                    }}
                  >
                    Pause project
                  </MenuItem>
                  <MenuItem
                    icon={<X className="size-4" />}
                    onClick={() => {
                      close();
                      setCloseOpen(true);
                    }}
                  >
                    Close project
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem
                    icon={<Trash2 className="size-4" />}
                    destructive
                    onClick={() => {
                      close();
                      setDeleteOpen(true);
                    }}
                  >
                    Delete project
                  </MenuItem>
                </>
              )}
            </Dropdown>
          </>
        }
      />

      {/* Stat strip */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {[
          {
            label: "Budget",
            value: (
              <MoneyDisplay amount={project.budgetMax} compact size="md" />
            ),
          },
          { label: "Proposals", value: project.proposalCount },
          { label: "Views", value: project.views },
          { label: "Deadline", value: formatDate(project.deadline, "short") },
        ].map((s) => (
          <Card key={s.label} className="p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="mt-1 text-lg font-semibold text-foreground">
              {s.value}
            </p>
          </Card>
        ))}
      </div>

      <Tabs tabs={tabs} value={tab} onChange={setTab} />

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Section title="Project overview">
              <p className="whitespace-pre-line text-sm leading-relaxed text-foreground">
                {project.description}
              </p>
              <div className="mt-5">
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
                  Required skills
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
              <Section title="Screening questions">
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
          </div>
          <div className="space-y-6">
            <Section title="Details">
              <DefinitionList
                items={[
                  { label: "Category", value: project.category },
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
                  {
                    label: "Visibility",
                    value:
                      project.visibility === "public"
                        ? "Public"
                        : "Invite only",
                  },
                  {
                    label: "Budget",
                    value: `${formatMoney(project.budgetMin, { compact: true })}–${formatMoney(project.budgetMax, { compact: true })}`,
                  },
                  { label: "Posted", value: formatDate(project.createdAt) },
                ]}
              />
            </Section>
          </div>
        </div>
      )}

      {tab === "proposals" && (
        <div>
          {proposals.length === 0 ? (
            <EmptyState
              icon={<Users className="size-7" />}
              title="No proposals yet"
              description="Once talent applies, their proposals will appear here."
            />
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {proposals.map((p) => (
                <ProposalCard
                  key={p.id}
                  proposal={p}
                  shortlisted={isShortlisted(p.id)}
                  onToggleShortlist={() => toggleShortlist(p.id)}
                  onHire={() =>
                    toast({
                      title: "Hire flow started",
                      description: `Creating a contract from ${getUser(p.talentId)?.name}'s proposal.`,
                    })
                  }
                  onReject={() =>
                    toast({ title: "Proposal rejected", variant: "info" })
                  }
                />
              ))}
            </div>
          )}
        </div>
      )}

      {tab === "invited" && (
        <div>
          {invited.length === 0 ? (
            <EmptyState
              icon={<Users className="size-7" />}
              title="No invited talent"
              description="Invite specific talent to this project from the Find Talent page."
              action={
                <Button asChild>
                  <Link href="/client/talent">Find talent</Link>
                </Button>
              }
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {invited.map(
                (t) =>
                  t && (
                    <Card key={t.id} className="flex items-center gap-3 p-4">
                      <Avatar
                        name={t.name}
                        color={t.avatarColor}
                        size="md"
                        online={t.online}
                      />
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/client/talent/${t.id}`}
                          className="block truncate text-sm font-semibold text-foreground hover:text-primary"
                        >
                          {t.name}
                        </Link>
                        <p className="truncate text-xs text-muted-foreground">
                          {t.title}
                        </p>
                      </div>
                      <Badge tone="info">Invited</Badge>
                    </Card>
                  ),
              )}
            </div>
          )}
        </div>
      )}

      {tab === "messages" && (
        <div>
          {projectConvos.length === 0 ? (
            <EmptyState
              icon={<MessageSquare className="size-7" />}
              title="No messages"
              description="Conversations about this project will appear here."
            />
          ) : (
            <Section noPadding>
              <ul className="divide-y divide-border">
                {projectConvos.map((c) => {
                  const other = c.participantIds.find(
                    (p) => p !== project.clientId,
                  )!;
                  return (
                    <li key={c.id}>
                      <Link
                        href={`/messages/${c.id}`}
                        className="flex items-center gap-3 px-5 py-4 hover:bg-surface-muted"
                      >
                        <UserAvatar userId={other} size="sm" />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-medium text-foreground">
                            {getUser(other)?.name}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {c.messages[c.messages.length - 1].body}
                          </p>
                        </div>
                        {c.unread > 0 && (
                          <span className="size-2 rounded-full bg-primary" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </Section>
          )}
        </div>
      )}

      {tab === "activity" && (
        <Section title="Project activity">
          <ActivityTimeline
            items={[
              {
                id: "a1",
                actorId: project.clientId,
                action: "Published project",
                timestamp: project.createdAt,
                type: "system" as const,
              },
              ...proposals.map((p) => ({
                id: `pa-${p.id}`,
                actorId: p.talentId,
                action: "Submitted a proposal",
                timestamp: p.createdAt,
                type: "message" as const,
              })),
            ].sort((a, b) => +new Date(b.timestamp) - +new Date(a.timestamp))}
          />
        </Section>
      )}

      {tab === "settings" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Section title="Project settings">
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Visibility</span>
                <Badge tone="neutral">
                  {project.visibility === "public" ? "Public" : "Invite only"}
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Status</span>
                <StatusBadge status={project.status} />
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Button variant="secondary" asChild>
                <Link href={`/client/projects/${project.id}/edit`}>
                  <Pencil className="size-4" /> Edit project
                </Link>
              </Button>
              <Button variant="secondary" onClick={() => setPauseOpen(true)}>
                <Pause className="size-4" /> Pause
              </Button>
            </div>
          </Section>
          <Section title="Danger zone" className="border-danger/30">
            <p className="text-sm text-muted-foreground">
              Closing or deleting a project cannot be undone.
            </p>
            <div className="mt-4 flex gap-2">
              <Button variant="outline" onClick={() => setCloseOpen(true)}>
                <X className="size-4" /> Close project
              </Button>
              <Button variant="danger" onClick={() => setDeleteOpen(true)}>
                <Trash2 className="size-4" /> Delete
              </Button>
            </div>
          </Section>
        </div>
      )}

      <ConfirmationDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() => {
          toast({ title: "Project deleted", variant: "info" });
          router.push("/client/projects");
        }}
        title="Delete this project?"
        description="This permanently removes the project and its proposals. This action cannot be undone."
        confirmLabel="Delete project"
        variant="danger"
      />
      <ConfirmationDialog
        open={pauseOpen}
        onClose={() => setPauseOpen(false)}
        onConfirm={() =>
          toast({
            title: "Project paused",
            description: "New proposals are temporarily disabled.",
            variant: "info",
          })
        }
        title="Pause this project?"
        description="Talent won't be able to submit new proposals while paused. You can resume anytime."
        confirmLabel="Pause project"
      />
      <ConfirmationDialog
        open={closeOpen}
        onClose={() => setCloseOpen(false)}
        onConfirm={() => toast({ title: "Project closed", variant: "info" })}
        title="Close this project?"
        description="Closing marks the project as finished. Existing contracts are unaffected."
        confirmLabel="Close project"
      />
    </div>
  );
}
