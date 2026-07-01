"use client";

import { FileText } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { DefinitionList } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Drawer } from "@/components/ui/drawer";
import { Tabs } from "@/components/ui/tabs";
import { getProject } from "@/data/projects";
import { getProposalsByTalent } from "@/data/proposals";
import { getUser } from "@/data/users";
import { formatDate, relativeTime } from "@/lib/utils";
import type { Proposal } from "@/types";

const TALENT = "tl-1";

const tabDefs = [
  { value: "all", label: "All" },
  { value: "active", label: "Active" },
  { value: "draft", label: "Drafts" },
  { value: "accepted", label: "Accepted" },
  { value: "rejected", label: "Closed" },
];

export default function MyProposalsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("all");
  const [selected, setSelected] = useState<Proposal | null>(null);
  const [withdrawId, setWithdrawId] = useState<string | null>(null);

  const all = useMemo(() => getProposalsByTalent(TALENT), []);

  const filtered = useMemo(() => {
    if (tab === "all") return all;
    if (tab === "active")
      return all.filter((p) =>
        ["submitted", "viewed", "shortlisted", "interviewing"].includes(
          p.status,
        ),
      );
    if (tab === "rejected")
      return all.filter((p) => ["rejected", "withdrawn"].includes(p.status));
    return all.filter((p) => p.status === tab);
  }, [all, tab]);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My proposals"
        description="Track the status of every proposal you've submitted."
        breadcrumbs={[
          { label: "Talent", href: "/talent" },
          { label: "My Proposals" },
        ]}
        actions={
          <Button asChild>
            <Link href="/talent/find-work">Find more work</Link>
          </Button>
        }
      />

      <Tabs
        tabs={tabDefs.map((t) => ({
          ...t,
          count: t.value === "all" ? all.length : undefined,
        }))}
        value={tab}
        onChange={setTab}
      />

      {filtered.length === 0 ? (
        <EmptyState
          icon={<FileText className="size-7" />}
          title="No proposals here"
          description="Proposals you submit will show up in this list."
          action={
            <Button asChild>
              <Link href="/talent/find-work">Browse projects</Link>
            </Button>
          }
        />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((p) => {
            const project = getProject(p.projectId);
            const client = getUser(p.clientId);
            return (
              <Card key={p.id} interactive className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <StatusBadge status={p.status} />
                  <span className="text-xs text-muted-foreground">
                    {relativeTime(p.createdAt)}
                  </span>
                </div>
                <p className="mt-2 line-clamp-1 text-sm font-semibold text-foreground">
                  {project?.title}
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Avatar
                    name={client?.name ?? ""}
                    color={client?.avatarColor}
                    size="xs"
                  />
                  <span className="text-xs text-muted-foreground">
                    {client?.company ?? client?.name}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                  <MoneyDisplay amount={p.amount} size="sm" />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => setSelected(p)}
                    >
                      Details
                    </Button>
                    {[
                      "submitted",
                      "viewed",
                      "shortlisted",
                      "interviewing",
                    ].includes(p.status) && (
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setWithdrawId(p.id)}
                      >
                        Withdraw
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* Details drawer */}
      <Drawer
        open={!!selected}
        onClose={() => setSelected(null)}
        title="Proposal details"
      >
        {selected && (
          <div className="space-y-5 p-5">
            <div>
              <StatusBadge status={selected.status} />
              <h3 className="mt-2 text-base font-semibold text-foreground">
                {getProject(selected.projectId)?.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {getUser(selected.clientId)?.company}
              </p>
            </div>
            <DefinitionList
              items={[
                {
                  label: "Your bid",
                  value: <MoneyDisplay amount={selected.amount} size="sm" />,
                },
                { label: "Delivery", value: selected.estimatedDelivery || "—" },
                { label: "Skill match", value: `${selected.skillMatch}%` },
                { label: "Submitted", value: formatDate(selected.createdAt) },
              ]}
            />
            <div>
              <p className="mb-1.5 text-sm font-medium text-foreground">
                Cover letter
              </p>
              <p className="whitespace-pre-line text-sm text-muted-foreground">
                {selected.coverLetter}
              </p>
            </div>
            {selected.milestones.length > 0 && (
              <div>
                <p className="mb-1.5 text-sm font-medium text-foreground">
                  Milestones
                </p>
                <ul className="space-y-2">
                  {selected.milestones.map((m, i) => (
                    <li
                      key={i}
                      className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm"
                    >
                      <span className="text-foreground">{m.title}</span>
                      <MoneyDisplay amount={m.amount} size="sm" />
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="flex gap-2">
              {selected.status === "draft" && (
                <Button asChild className="flex-1">
                  <Link href={`/talent/find-work/${selected.projectId}/apply`}>
                    Continue editing
                  </Link>
                </Button>
              )}
              {["submitted", "viewed", "shortlisted", "interviewing"].includes(
                selected.status,
              ) && (
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => {
                    setWithdrawId(selected.id);
                    setSelected(null);
                  }}
                >
                  Withdraw proposal
                </Button>
              )}
            </div>
          </div>
        )}
      </Drawer>

      <ConfirmationDialog
        open={!!withdrawId}
        onClose={() => setWithdrawId(null)}
        onConfirm={() =>
          toast({ title: "Proposal withdrawn", variant: "info" })
        }
        title="Withdraw this proposal?"
        description="The client will no longer see your proposal. You can re-apply later if the project is still open."
        confirmLabel="Withdraw proposal"
        variant="danger"
      />
    </div>
  );
}
