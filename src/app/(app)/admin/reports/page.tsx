"use client";

import {
  FileWarning,
  FolderKanban,
  MessageSquare,
  ShieldAlert,
  User,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { PageHeader } from "@/components/shared/page-header";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs } from "@/components/ui/tabs";
import { reports } from "@/data/admin";
import { getUser } from "@/data/users";
import { relativeTime } from "@/lib/utils";
import type { DisputePriority } from "@/types";

const typeIcon = { user: User, project: FolderKanban, message: MessageSquare };
const priorityTone: Record<DisputePriority, "neutral" | "warning" | "danger"> =
  { low: "neutral", medium: "warning", high: "danger", urgent: "danger" };

export default function AdminReportsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("all");

  const list = useMemo(
    () => reports.filter((r) => tab === "all" || r.type === tab),
    [tab],
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports & moderation"
        description="Review reported users, projects, and messages."
      />

      <Tabs
        tabs={[
          { value: "all", label: "All", count: reports.length },
          {
            value: "user",
            label: "Users",
            count: reports.filter((r) => r.type === "user").length,
          },
          {
            value: "project",
            label: "Projects",
            count: reports.filter((r) => r.type === "project").length,
          },
          {
            value: "message",
            label: "Messages",
            count: reports.filter((r) => r.type === "message").length,
          },
        ]}
        value={tab}
        onChange={setTab}
      />

      {list.length === 0 ? (
        <EmptyState
          icon={<ShieldAlert className="size-7" />}
          title="No reports"
          description="There are no reports in this category."
        />
      ) : (
        <div className="space-y-3">
          {list.map((r) => {
            const Icon = typeIcon[r.type];
            const reporter = getUser(r.reportedBy);
            return (
              <Card key={r.id} className="p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-danger-soft text-danger">
                      <Icon className="size-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-foreground">
                          {r.targetLabel}
                        </p>
                        <Badge
                          tone={priorityTone[r.priority]}
                          className="capitalize"
                        >
                          {r.priority}
                        </Badge>
                        <Badge tone="neutral">{r.category}</Badge>
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {r.reason}
                      </p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-subtle-foreground">
                        <Avatar
                          name={reporter?.name ?? ""}
                          color={reporter?.avatarColor}
                          size="xs"
                        />{" "}
                        Reported by {reporter?.name} ·{" "}
                        {relativeTime(r.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <StatusBadge status={r.status} dot={false} />
                    {r.status === "new" || r.status === "reviewing" ? (
                      <>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() =>
                            toast({
                              title: "Report dismissed",
                              variant: "info",
                            })
                          }
                        >
                          Dismiss
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => toast({ title: "Action taken" })}
                        >
                          Take action
                        </Button>
                      </>
                    ) : (
                      <Button size="sm" variant="ghost" disabled>
                        Resolved
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Card className="flex items-center gap-3 p-4 text-sm text-muted-foreground">
        <FileWarning className="size-5 shrink-0 text-muted-foreground" />
        Moderation actions are recorded in the audit log and may notify the
        reported party.
      </Card>
    </div>
  );
}
