"use client";

import { Bell, BellOff, Check } from "lucide-react";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { useSession } from "@/components/providers/session-provider";
import { EmptyState } from "@/components/shared/empty-state";
import { notificationIcon } from "@/components/shared/notification-icon";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Select } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { getNotificationsByUser } from "@/data/notifications";
import { notificationTypeLabels } from "@/lib/status";
import { cn, relativeTime } from "@/lib/utils";

export default function NotificationsPage() {
  const { user } = useSession();
  const { isRead, markRead, markAllRead } = useDemoState();
  const [filter, setFilter] = useState<"all" | "unread">("all");
  const [type, setType] = useState("all");

  const all = useMemo(() => getNotificationsByUser(user.id), [user.id]);

  const filtered = all.filter((n) => {
    const read = n.read || isRead(n.id);
    if (filter === "unread" && read) return false;
    if (type !== "all" && n.type !== type) return false;
    return true;
  });

  const types = Array.from(new Set(all.map((n) => n.type)));

  return (
    <div className="space-y-6">
      <PageHeader
        title="Notifications"
        description="Stay on top of activity across your workspace."
        actions={
          <Button
            variant="secondary"
            onClick={() => markAllRead(all.map((n) => n.id))}
          >
            <Check className="size-4" /> Mark all read
          </Button>
        }
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <SegmentedControl
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: "All" },
            { value: "unread", label: "Unread" },
          ]}
        />
        <Select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="w-auto"
        >
          <option value="all">All types</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {notificationTypeLabels[t]}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Section>
          <EmptyState
            icon={
              filter === "unread" ? (
                <BellOff className="size-7" />
              ) : (
                <Bell className="size-7" />
              )
            }
            title={
              filter === "unread" ? "You're all caught up" : "No notifications"
            }
            description={
              filter === "unread"
                ? "No unread notifications right now."
                : "Notifications will appear here as things happen."
            }
          />
        </Section>
      ) : (
        <Section noPadding>
          <ul className="divide-y divide-border">
            {filtered.map((n) => {
              const read = n.read || isRead(n.id);
              const inner = (
                <div
                  className={cn(
                    "flex gap-3 px-5 py-4 transition-colors hover:bg-surface-muted",
                    !read && "bg-primary-soft/20",
                  )}
                >
                  {notificationIcon(n.type)}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-foreground">
                        {n.title}
                      </p>
                      <span className="shrink-0 text-xs text-subtle-foreground">
                        {relativeTime(n.createdAt)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {n.body}
                    </p>
                  </div>
                  {!read && (
                    <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                  )}
                </div>
              );
              return (
                <li key={n.id} onClick={() => markRead(n.id)}>
                  {n.href ? (
                    <Link href={n.href}>{inner}</Link>
                  ) : (
                    <div role="button" tabIndex={0}>
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </Section>
      )}
    </div>
  );
}
