"use client";

import { Check, Flag, Pause, Trash2, X } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { MoneyDisplay } from "@/components/shared/money-display";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/dropdown";
import { Tabs } from "@/components/ui/tabs";
import { reports } from "@/data/admin";
import { projects } from "@/data/projects";
import { getUser } from "@/data/users";
import { formatDate } from "@/lib/utils";

const flaggedIds = reports
  .filter((r) => r.type === "project")
  .map((r) => r.targetId);

export default function AdminProjectsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("all");
  const [query, setQuery] = useState("");
  const [confirm, setConfirm] = useState<{ id: string; action: string } | null>(
    null,
  );

  const filtered = useMemo(
    () =>
      projects.filter(
        (p) =>
          (tab === "all" || (tab === "flagged" && flaggedIds.includes(p.id))) &&
          (query === "" || p.title.toLowerCase().includes(query.toLowerCase())),
      ),
    [tab, query],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Project moderation"
        description="Review and moderate projects across the platform."
      />

      <Tabs
        tabs={[
          { value: "all", label: "All projects", count: projects.length },
          { value: "flagged", label: "Flagged", count: flaggedIds.length },
        ]}
        value={tab}
        onChange={setTab}
      />

      <SearchInput
        value={query}
        onChange={setQuery}
        placeholder="Search projects…"
        className="lg:max-w-xs"
      />

      <div className="space-y-3">
        {filtered.map((p) => {
          const client = getUser(p.clientId);
          const flagged = flaggedIds.includes(p.id);
          return (
            <Card key={p.id} className="p-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/client/projects/${p.id}`}
                      className="text-sm font-semibold text-foreground hover:text-primary"
                    >
                      {p.title}
                    </Link>
                    <StatusBadge status={p.status} />
                    {flagged && (
                      <Badge tone="danger" dot>
                        <Flag className="size-3" /> Flagged
                      </Badge>
                    )}
                  </div>
                  <p className="mt-1 line-clamp-2 text-sm text-muted-foreground">
                    {p.description}
                  </p>
                  <div className="mt-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Avatar
                      name={client?.name ?? ""}
                      color={client?.avatarColor}
                      size="xs"
                    />
                    {client?.name} · {p.category} · {p.proposalCount} proposals
                    · {formatDate(p.createdAt, "short")}
                  </div>
                  {flagged && (
                    <div className="mt-2 rounded-lg bg-danger-soft/40 px-3 py-2 text-xs text-danger">
                      {reports.find((r) => r.targetId === p.id)?.reason}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <MoneyDisplay amount={p.budgetMax} compact size="sm" />
                  <Dropdown
                    align="end"
                    trigger={
                      <Button
                        variant="secondary"
                        size="icon-sm"
                        aria-label="Moderation actions"
                      >
                        <span className="text-lg leading-none">⋯</span>
                      </Button>
                    }
                  >
                    {(close) => (
                      <>
                        <MenuItem
                          icon={<Check className="size-4" />}
                          onClick={() => {
                            close();
                            setConfirm({ id: p.id, action: "approve" });
                          }}
                        >
                          Approve
                        </MenuItem>
                        <MenuItem
                          icon={<Pause className="size-4" />}
                          onClick={() => {
                            close();
                            setConfirm({ id: p.id, action: "pause" });
                          }}
                        >
                          Pause
                        </MenuItem>
                        <MenuItem
                          icon={<X className="size-4" />}
                          onClick={() => {
                            close();
                            setConfirm({ id: p.id, action: "reject" });
                          }}
                        >
                          Reject
                        </MenuItem>
                        <MenuItem
                          onClick={() => {
                            close();
                            toast({ title: "Moderation note added" });
                          }}
                        >
                          Add note
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem
                          icon={<Trash2 className="size-4" />}
                          destructive
                          onClick={() => {
                            close();
                            setConfirm({ id: p.id, action: "remove" });
                          }}
                        >
                          Remove
                        </MenuItem>
                      </>
                    )}
                  </Dropdown>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <ConfirmationDialog
        open={!!confirm}
        onClose={() => setConfirm(null)}
        onConfirm={() =>
          toast({
            title: `Project ${confirm?.action}d`,
            variant: confirm?.action === "approve" ? "success" : "info",
          })
        }
        title={`${confirm?.action === "approve" ? "Approve" : confirm?.action === "remove" ? "Remove" : confirm?.action === "reject" ? "Reject" : "Pause"} this project?`}
        description="This moderation action will be recorded in the audit log."
        confirmLabel="Confirm"
        variant={
          confirm?.action === "remove" || confirm?.action === "reject"
            ? "danger"
            : "primary"
        }
      />
    </div>
  );
}
