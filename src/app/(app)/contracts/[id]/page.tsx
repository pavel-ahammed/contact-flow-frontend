"use client";

import {
  Ban,
  CheckCircle2,
  CircleCheck,
  Gavel,
  Pause,
  Play,
  Plus,
} from "lucide-react";
import Link from "next/link";
import { notFound, useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { ContractRiskAnalysis } from "@/components/ai/ai-features";
import { MilestoneCard } from "@/components/contracts/milestone-card";
import { TransactionRow } from "@/components/payments/transaction-row";
import { useSession } from "@/components/providers/session-provider";
import { useToast } from "@/components/providers/toast-provider";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { FileAttachmentCard } from "@/components/shared/file-attachment-card";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/dropdown";
import { Progress } from "@/components/ui/misc";
import { Tabs } from "@/components/ui/tabs";
import { getContract } from "@/data/contracts";
import { conversations } from "@/data/messages";
import { transactions } from "@/data/transactions";
import { getUser } from "@/data/users";
import { formatDate } from "@/lib/utils";

type Confirm =
  | "accept"
  | "reject"
  | "pause"
  | "resume"
  | "cancel"
  | "complete"
  | "dispute"
  | null;

export default function ContractDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { role } = useSession();
  const { toast } = useToast();
  const [tab, setTab] = useState("overview");
  const [confirm, setConfirm] = useState<Confirm>(null);

  const contract = getContract(id);
  if (!contract) notFound();
  const client = getUser(contract.clientId)!;
  const talent = getUser(contract.talentId)!;
  const isClient = role === "client";

  const released = contract.milestones.filter((m) => m.status === "released");
  const progress = contract.milestones.length
    ? (released.length / contract.milestones.length) * 100
    : 0;
  const nextMilestone = contract.milestones.find(
    (m) => !["released", "refunded"].includes(m.status),
  );
  const convo = conversations.find((c) => c.contractId === contract.id);
  const allFiles = [
    ...contract.attachments,
    ...contract.milestones.flatMap((m) => m.attachments),
  ];
  const contractTx = transactions.filter((t) => t.contractId === contract.id);
  const escrowed = contract.milestones
    .filter((m) => ["funded", "in_progress", "submitted"].includes(m.status))
    .reduce((s, m) => s + m.amount, 0);

  const tabs = [
    { value: "overview", label: "Overview" },
    {
      value: "milestones",
      label: "Milestones",
      count: contract.milestones.length,
    },
    { value: "messages", label: "Messages" },
    { value: "files", label: "Files", count: allFiles.length },
    { value: "activity", label: "Activity" },
    { value: "payments", label: "Payments", count: contractTx.length },
    { value: "terms", label: "Terms" },
  ];

  const confirmMap: Record<
    NonNullable<Confirm>,
    {
      title: string;
      description: string;
      label: string;
      variant: "primary" | "danger" | "success";
      toast: string;
    }
  > = {
    accept: {
      title: "Accept this contract?",
      description:
        "By accepting you agree to the scope, milestones, and terms.",
      label: "Accept contract",
      variant: "success",
      toast: "Contract accepted",
    },
    reject: {
      title: "Reject this contract?",
      description: "The other party will be notified that you declined.",
      label: "Reject",
      variant: "danger",
      toast: "Contract rejected",
    },
    pause: {
      title: "Pause this contract?",
      description: "Work and milestones are paused until resumed.",
      label: "Pause contract",
      variant: "primary",
      toast: "Contract paused",
    },
    resume: {
      title: "Resume this contract?",
      description: "Work can continue from where it left off.",
      label: "Resume",
      variant: "success",
      toast: "Contract resumed",
    },
    cancel: {
      title: "Cancel this contract?",
      description:
        "Unreleased funded milestones are refunded pro-rata per the cancellation policy.",
      label: "Cancel contract",
      variant: "danger",
      toast: "Contract cancelled",
    },
    complete: {
      title: "Mark contract as complete?",
      description:
        "This closes the contract. Make sure all milestones are released.",
      label: "Complete contract",
      variant: "success",
      toast: "Contract completed",
    },
    dispute: {
      title: "Open a dispute?",
      description:
        "Open a dispute if you can't resolve an issue directly. An admin will review the evidence.",
      label: "Continue to dispute",
      variant: "danger",
      toast: "Opening dispute…",
    },
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={contract.title}
        breadcrumbs={[
          { label: "Contracts", href: "/contracts" },
          { label: contract.title },
        ]}
        badge={<StatusBadge status={contract.status} />}
        actions={
          <>
            {contract.status === "awaiting_acceptance" && !isClient && (
              <>
                <Button
                  variant="secondary"
                  onClick={() => setConfirm("reject")}
                >
                  Reject
                </Button>
                <Button onClick={() => setConfirm("accept")}>
                  <CheckCircle2 className="size-4" /> Accept
                </Button>
              </>
            )}
            <Button variant="secondary" asChild>
              <Link href={convo ? `/messages/${convo.id}` : "/messages"}>
                Message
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
                  {contract.status === "active" && (
                    <MenuItem
                      icon={<Pause className="size-4" />}
                      onClick={() => {
                        close();
                        setConfirm("pause");
                      }}
                    >
                      Pause contract
                    </MenuItem>
                  )}
                  {contract.status === "paused" && (
                    <MenuItem
                      icon={<Play className="size-4" />}
                      onClick={() => {
                        close();
                        setConfirm("resume");
                      }}
                    >
                      Resume contract
                    </MenuItem>
                  )}
                  {contract.status === "active" && (
                    <MenuItem
                      icon={<CircleCheck className="size-4" />}
                      onClick={() => {
                        close();
                        setConfirm("complete");
                      }}
                    >
                      Mark complete
                    </MenuItem>
                  )}
                  <MenuItem
                    icon={<Gavel className="size-4" />}
                    onClick={() => {
                      close();
                      setConfirm("dispute");
                    }}
                  >
                    Open dispute
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem
                    icon={<Ban className="size-4" />}
                    destructive
                    onClick={() => {
                      close();
                      setConfirm("cancel");
                    }}
                  >
                    Cancel contract
                  </MenuItem>
                </>
              )}
            </Dropdown>
          </>
        }
      />

      {/* Header summary */}
      <Card className="p-5">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs text-muted-foreground">Client</p>
            <div className="mt-1 flex items-center gap-2">
              <UserAvatar userId={client.id} size="sm" showOnline={false} />
              <span className="text-sm font-medium text-foreground">
                {client.name}
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Talent</p>
            <div className="mt-1 flex items-center gap-2">
              <UserAvatar userId={talent.id} size="sm" showOnline={false} />
              <span className="text-sm font-medium text-foreground">
                {talent.name}
              </span>
            </div>
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Total value</p>
            <MoneyDisplay
              amount={contract.totalAmount}
              size="md"
              className="mt-1 block"
            />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Timeline</p>
            <p className="mt-1 text-sm font-medium text-foreground">
              {formatDate(contract.startDate, "short")} –{" "}
              {formatDate(contract.endDate, "short")}
            </p>
          </div>
        </div>
        <div className="mt-4 border-t border-border pt-4">
          <div className="mb-1.5 flex justify-between text-xs text-muted-foreground">
            <span>
              Progress · {released.length}/{contract.milestones.length}{" "}
              milestones released
            </span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} />
        </div>
      </Card>

      <Tabs tabs={tabs} value={tab} onChange={setTab} />

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Section title="Scope of work">
              <p className="text-sm leading-relaxed text-foreground">
                {contract.scope}
              </p>
            </Section>
            <Section title="Deliverables">
              <ul className="space-y-2">
                {contract.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2.5 text-sm text-foreground"
                  >
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-success" />{" "}
                    {d}
                  </li>
                ))}
              </ul>
            </Section>
            {nextMilestone && (
              <Section title="Next milestone">
                <MilestoneCard
                  milestone={nextMilestone}
                  contract={contract}
                  role={role}
                  index={contract.milestones.indexOf(nextMilestone)}
                />
              </Section>
            )}
            <Section title="Recent activity">
              <ActivityTimeline items={contract.activity.slice(0, 5)} />
            </Section>
          </div>
          <div className="space-y-6">
            <Section title="Financial summary">
              <DefinitionList
                items={[
                  {
                    label: "Total value",
                    value: (
                      <MoneyDisplay amount={contract.totalAmount} size="sm" />
                    ),
                  },
                  {
                    label: "Released",
                    value: (
                      <MoneyDisplay
                        amount={released.reduce((s, m) => s + m.amount, 0)}
                        size="sm"
                        tone="success"
                      />
                    ),
                  },
                  {
                    label: "In escrow",
                    value: (
                      <MoneyDisplay amount={escrowed} size="sm" tone="muted" />
                    ),
                  },
                  {
                    label: "Platform fee",
                    value: `${contract.platformFeePct}%`,
                  },
                  {
                    label: "Type",
                    value:
                      contract.type === "hourly" ? "Hourly" : "Fixed price",
                  },
                ]}
              />
            </Section>
            <Section title="Important dates">
              <DefinitionList
                items={[
                  { label: "Created", value: formatDate(contract.createdAt) },
                  { label: "Start", value: formatDate(contract.startDate) },
                  { label: "End", value: formatDate(contract.endDate) },
                ]}
              />
            </Section>
          </div>
        </div>
      )}

      {tab === "milestones" && (
        <div className="space-y-4">
          {isClient && (
            <div className="flex justify-end">
              <Button
                variant="secondary"
                onClick={() =>
                  toast({
                    title: "Add milestone",
                    description: "Milestone editor would open here.",
                  })
                }
              >
                <Plus className="size-4" /> Add milestone
              </Button>
            </div>
          )}
          {contract.milestones.map((m, i) => (
            <MilestoneCard
              key={m.id}
              milestone={m}
              contract={contract}
              role={role}
              index={i}
            />
          ))}
        </div>
      )}

      {tab === "messages" && (
        <Section noPadding>
          {convo ? (
            <div className="p-5">
              <p className="text-sm text-muted-foreground">
                This contract has an active conversation.
              </p>
              <Button className="mt-3" asChild>
                <Link href={`/messages/${convo.id}`}>Open conversation</Link>
              </Button>
            </div>
          ) : (
            <EmptyState
              compact
              title="No messages yet"
              description="Start a conversation with the other party."
              action={
                <Button asChild>
                  <Link href="/messages">Open messages</Link>
                </Button>
              }
            />
          )}
        </Section>
      )}

      {tab === "files" && (
        <Section title="Shared files">
          {allFiles.length === 0 ? (
            <EmptyState
              compact
              title="No files"
              description="Files shared in this contract will appear here."
            />
          ) : (
            <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {allFiles.map((a) => (
                <FileAttachmentCard key={a.id} attachment={a} />
              ))}
            </div>
          )}
        </Section>
      )}

      {tab === "activity" && (
        <Section title="Contract activity">
          <ActivityTimeline
            items={[
              ...contract.activity,
              ...contract.milestones.flatMap((m) => m.activity),
            ].sort((a, b) => +new Date(b.timestamp) - +new Date(a.timestamp))}
          />
        </Section>
      )}

      {tab === "payments" && (
        <Section title="Payments" noPadding>
          {contractTx.length === 0 ? (
            <EmptyState
              compact
              title="No payments yet"
              description="Escrow funding and releases will appear here."
            />
          ) : (
            <ul className="divide-y divide-border">
              {contractTx.map((t) => (
                <TransactionRow key={t.id} transaction={t} />
              ))}
            </ul>
          )}
        </Section>
      )}

      {tab === "terms" && (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Section title="Terms & conditions">
              <p className="text-sm leading-relaxed text-foreground">
                {contract.terms}
              </p>
            </Section>
            <Section title="Revision policy">
              <p className="text-sm text-foreground">
                {contract.revisionPolicy}
              </p>
            </Section>
            <Section title="Cancellation policy">
              <p className="text-sm text-foreground">
                {contract.cancellationPolicy}
              </p>
            </Section>
          </div>
          <div>
            <ContractRiskAnalysis />
          </div>
        </div>
      )}

      {confirm && (
        <ConfirmationDialog
          open={!!confirm}
          onClose={() => setConfirm(null)}
          onConfirm={() => {
            const c = confirmMap[confirm];
            toast({
              title: c.toast,
              variant: c.variant === "danger" ? "info" : "success",
            });
            if (confirm === "dispute") router.push("/disputes/new");
          }}
          title={confirmMap[confirm].title}
          description={confirmMap[confirm].description}
          confirmLabel={confirmMap[confirm].label}
          variant={confirmMap[confirm].variant}
        />
      )}
    </div>
  );
}
