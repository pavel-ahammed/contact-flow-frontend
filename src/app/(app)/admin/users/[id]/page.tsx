"use client";

import {
  AlertOctagon,
  Ban,
  ShieldCheck,
  ShieldX,
  StickyNote,
  TriangleAlert,
} from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ActivityTimeline } from "@/components/shared/activity-timeline";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { RatingDisplay } from "@/components/shared/rating-display";
import { DefinitionList, Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/dropdown";
import { Field, Select, Textarea } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { userAdminNotes } from "@/data/admin";
import { contracts } from "@/data/contracts";
import { disputes } from "@/data/disputes";
import { getProjectsByClient } from "@/data/projects";
import { getProposalsByTalent } from "@/data/proposals";
import { getUser } from "@/data/users";
import { formatDate } from "@/lib/utils";

type Modal =
  | "suspend"
  | "restrict"
  | "verify"
  | "reset"
  | "note"
  | "warn"
  | "deactivate"
  | null;

export default function AdminUserDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const [tab, setTab] = useState("overview");
  const [modal, setModal] = useState<Modal>(null);
  const [text, setText] = useState("");

  const user = getUser(id);
  if (!user) notFound();

  const notes = userAdminNotes[user.id] ?? [];
  const userProjects =
    user.role === "client" ? getProjectsByClient(user.id) : [];
  const userProposals =
    user.role === "talent" ? getProposalsByTalent(user.id) : [];
  const userContracts = contracts.filter(
    (c) => c.clientId === user.id || c.talentId === user.id,
  );
  const userDisputes = disputes.filter(
    (d) => d.clientId === user.id || d.talentId === user.id,
  );

  const close = () => {
    setModal(null);
    setText("");
  };
  const act = (label: string) => {
    close();
    toast({ title: label });
  };

  const tabs = [
    { value: "overview", label: "Overview" },
    ...(user.role === "client"
      ? [{ value: "projects", label: "Projects", count: userProjects.length }]
      : []),
    ...(user.role === "talent"
      ? [
          {
            value: "proposals",
            label: "Proposals",
            count: userProposals.length,
          },
        ]
      : []),
    { value: "contracts", label: "Contracts", count: userContracts.length },
    { value: "disputes", label: "Disputes", count: userDisputes.length },
    { value: "notes", label: "Admin notes", count: notes.length },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title={user.name}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Users", href: "/admin/users" },
          { label: user.name },
        ]}
        badge={<StatusBadge status={user.status} />}
        actions={
          <>
            {user.verification !== "verified" && (
              <Button onClick={() => setModal("verify")}>
                <ShieldCheck className="size-4" /> Verify
              </Button>
            )}
            <Button variant="secondary" onClick={() => setModal("note")}>
              <StickyNote className="size-4" /> Add note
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
              {(c) => (
                <>
                  <MenuItem
                    icon={<TriangleAlert className="size-4" />}
                    onClick={() => {
                      c();
                      setModal("warn");
                    }}
                  >
                    Send warning
                  </MenuItem>
                  <MenuItem
                    icon={<ShieldX className="size-4" />}
                    onClick={() => {
                      c();
                      setModal("restrict");
                    }}
                  >
                    Restrict user
                  </MenuItem>
                  <MenuItem
                    icon={<AlertOctagon className="size-4" />}
                    onClick={() => {
                      c();
                      setModal("reset");
                    }}
                  >
                    Reset verification
                  </MenuItem>
                  <MenuSeparator />
                  <MenuItem
                    icon={<Ban className="size-4" />}
                    destructive
                    onClick={() => {
                      c();
                      setModal("suspend");
                    }}
                  >
                    Suspend user
                  </MenuItem>
                  <MenuItem
                    icon={<Ban className="size-4" />}
                    destructive
                    onClick={() => {
                      c();
                      setModal("deactivate");
                    }}
                  >
                    Deactivate
                  </MenuItem>
                </>
              )}
            </Dropdown>
          </>
        }
      />

      {/* Profile summary */}
      <Card className="p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar
            name={user.name}
            color={user.avatarColor}
            size="xl"
            online={user.online}
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-semibold text-foreground">
                {user.name}
              </h2>
              <Badge tone="neutral" className="capitalize">
                {user.role}
              </Badge>
              <StatusBadge status={user.verification} dot={false} />
            </div>
            <p className="text-sm text-muted-foreground">
              {user.title ?? user.email}
            </p>
            <p className="text-xs text-muted-foreground">
              {user.location} · Joined {formatDate(user.joinedAt, "long")}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            {user.role === "talent" && (
              <>
                <Stat
                  label="Rating"
                  value={<RatingDisplay rating={user.rating ?? 0} />}
                />
                <Stat
                  label="Earned"
                  value={
                    <MoneyDisplay
                      amount={user.totalEarned ?? 0}
                      compact
                      size="sm"
                    />
                  }
                />
                <Stat
                  label="Contracts"
                  value={String(user.completedContracts ?? 0)}
                />
              </>
            )}
            {user.role === "client" && (
              <>
                <Stat
                  label="Spent"
                  value={
                    <MoneyDisplay
                      amount={user.totalSpent ?? 0}
                      compact
                      size="sm"
                    />
                  }
                />
                <Stat label="Hires" value={String(user.hireCount ?? 0)} />
                <Stat
                  label="Rating"
                  value={<RatingDisplay rating={user.rating ?? 0} />}
                />
              </>
            )}
          </div>
        </div>
      </Card>

      <Tabs tabs={tabs} value={tab} onChange={setTab} />

      {tab === "overview" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Section title="Account details">
            <DefinitionList
              items={[
                { label: "Email", value: user.email },
                {
                  label: "Role",
                  value: <span className="capitalize">{user.role}</span>,
                },
                {
                  label: "Status",
                  value: <StatusBadge status={user.status} />,
                },
                {
                  label: "Verification",
                  value: <StatusBadge status={user.verification} dot={false} />,
                },
                { label: "Location", value: user.location },
                { label: "Timezone", value: user.timezone },
                { label: "Joined", value: formatDate(user.joinedAt, "long") },
                { label: "Last active", value: formatDate(user.lastActiveAt) },
              ]}
            />
          </Section>
          <Section title="Login activity">
            <ActivityTimeline
              items={[
                {
                  id: "la1",
                  actorId: user.id,
                  action: "Signed in",
                  timestamp: user.lastActiveAt,
                  type: "system",
                },
                {
                  id: "la2",
                  actorId: user.id,
                  action: "Updated profile",
                  timestamp: "2026-06-12T14:00:00Z",
                  type: "system",
                },
                {
                  id: "la3",
                  actorId: user.id,
                  action: "Joined ContractFlow",
                  timestamp: user.joinedAt,
                  type: "system",
                },
              ]}
            />
          </Section>
        </div>
      )}

      {tab === "projects" && (
        <Section noPadding>
          <ul className="divide-y divide-border">
            {userProjects.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/client/projects/${p.id}`}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-surface-muted"
                >
                  <span className="text-sm font-medium text-foreground">
                    {p.title}
                  </span>
                  <StatusBadge status={p.status} />
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {tab === "proposals" && (
        <Section noPadding>
          <ul className="divide-y divide-border">
            {userProposals.map((p) => (
              <li
                key={p.id}
                className="flex items-center justify-between px-5 py-3.5"
              >
                <span className="text-sm text-foreground">
                  Proposal · {p.id}
                </span>
                <StatusBadge status={p.status} />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {tab === "contracts" && (
        <Section noPadding>
          <ul className="divide-y divide-border">
            {userContracts.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/contracts/${c.id}`}
                  className="flex items-center justify-between px-5 py-3.5 hover:bg-surface-muted"
                >
                  <span className="text-sm font-medium text-foreground">
                    {c.title}
                  </span>
                  <div className="flex items-center gap-3">
                    <MoneyDisplay amount={c.totalAmount} compact size="sm" />
                    <StatusBadge status={c.status} />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {tab === "disputes" && (
        <Section noPadding>
          {userDisputes.length === 0 ? (
            <p className="px-5 py-8 text-center text-sm text-muted-foreground">
              No disputes.
            </p>
          ) : (
            <ul className="divide-y divide-border">
              {userDisputes.map((d) => (
                <li key={d.id}>
                  <Link
                    href={`/admin/disputes/${d.id}`}
                    className="flex items-center justify-between px-5 py-3.5 hover:bg-surface-muted"
                  >
                    <span className="text-sm font-medium text-foreground">
                      {d.reference} · {d.reason}
                    </span>
                    <StatusBadge status={d.status} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Section>
      )}

      {tab === "notes" && (
        <Section
          title="Admin notes"
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => setModal("note")}
            >
              Add note
            </Button>
          }
        >
          {notes.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No admin notes for this user.
            </p>
          ) : (
            <ul className="space-y-3">
              {notes.map((n) => (
                <li key={n.id} className="rounded-lg border border-border p-3">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground">
                      {getUser(n.authorId)?.name}
                    </p>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(n.createdAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{n.body}</p>
                </li>
              ))}
            </ul>
          )}
        </Section>
      )}

      {/* Modals */}
      {(
        [
          [
            "verify",
            "Verify this user?",
            "Mark the user as identity-verified.",
            "Verify user",
            "success",
          ],
          [
            "reset",
            "Reset verification?",
            "Set the user's verification status back to unverified.",
            "Reset",
            "danger",
          ],
          [
            "restrict",
            "Restrict this user?",
            "Restricted users have limited platform access.",
            "Restrict user",
            "danger",
          ],
          [
            "suspend",
            "Suspend this user?",
            "Suspended users cannot sign in or transact.",
            "Suspend user",
            "danger",
          ],
          [
            "deactivate",
            "Deactivate this user?",
            "Deactivation hides the account and ends active sessions.",
            "Deactivate",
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
          <DialogHeader title={title} description={desc} onClose={close} />
          {(key === "suspend" || key === "restrict") && (
            <DialogBody>
              <Field label="Reason">
                <Select defaultValue="policy">
                  <option value="policy">Policy violation</option>
                  <option value="fraud">Suspected fraud</option>
                  <option value="quality">Repeated quality issues</option>
                  <option value="other">Other</option>
                </Select>
              </Field>
            </DialogBody>
          )}
          <DialogFooter>
            <Button variant="secondary" onClick={close}>
              Cancel
            </Button>
            <Button
              variant={variant}
              onClick={() =>
                act(`${label.replace(/ user| /g, " ").trim()} applied`)
              }
            >
              {label}
            </Button>
          </DialogFooter>
        </Dialog>
      ))}

      {(
        [
          ["note", "Add admin note", "Internal note, visible only to admins."],
          [
            "warn",
            "Send a warning",
            "The user will receive a formal warning notification.",
          ],
        ] as const
      ).map(([key, title, desc]) => (
        <Dialog
          key={key}
          open={modal === key}
          onClose={close}
          mobileFullscreen={false}
        >
          <DialogHeader title={title} description={desc} onClose={close} />
          <DialogBody>
            <Field label={key === "note" ? "Note" : "Warning message"} required>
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
            <Button
              onClick={() =>
                act(key === "note" ? "Note added" : "Warning sent")
              }
            >
              {key === "note" ? "Save note" : "Send warning"}
            </Button>
          </DialogFooter>
        </Dialog>
      ))}
    </div>
  );
}

function Stat({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="mt-0.5 text-sm font-semibold text-foreground">
        {value}
      </div>
    </div>
  );
}
