"use client";

import { Bell, Check, Settings2 } from "lucide-react";
import Link from "next/link";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { useSession } from "@/components/providers/session-provider";
import { notificationIcon } from "@/components/shared/notification-icon";
import { Dropdown } from "@/components/ui/dropdown";
import { getNotificationsByUser } from "@/data/notifications";
import { cn, relativeTime } from "@/lib/utils";

export function NotificationDropdown() {
  const { user, mounted } = useSession();
  const { isRead, markRead, markAllRead } = useDemoState();

  const all = getNotificationsByUser(user.id);
  const unreadCount = mounted
    ? all.filter((n) => !n.read && !isRead(n.id)).length
    : 0;

  return (
    <Dropdown
      align="end"
      width="w-[22rem]"
      trigger={
        <button
          type="button"
          aria-label={`Notifications${unreadCount ? `, ${unreadCount} unread` : ""}`}
          className="relative flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground"
        >
          <Bell className="size-4.5" />
          {unreadCount > 0 && (
            <span className="absolute -right-1 -top-1 flex min-w-4.5 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white">
              {unreadCount}
            </span>
          )}
        </button>
      }
    >
      {(close) => (
        <div className="-m-1">
          <div className="flex items-center justify-between border-b border-border px-3 py-2.5">
            <p className="text-sm font-semibold text-foreground">
              Notifications
            </p>
            <button
              type="button"
              onClick={() => markAllRead(all.map((n) => n.id))}
              className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
            >
              <Check className="size-3.5" /> Mark all read
            </button>
          </div>
          <div className="max-h-80 overflow-y-auto py-1">
            {all.length === 0 ? (
              <p className="px-3 py-8 text-center text-sm text-muted-foreground">
                You're all caught up.
              </p>
            ) : (
              all.slice(0, 8).map((n) => {
                const read = n.read || isRead(n.id);
                // biome-ignore lint/correctness/useJsxKeyInIterable: keys are set on the returned Link/button
                const body = (
                  <div
                    className={cn(
                      "flex gap-3 px-3 py-2.5 transition-colors hover:bg-surface-muted",
                      !read && "bg-primary-soft/30",
                    )}
                  >
                    {notificationIcon(n.type)}
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-medium text-foreground">
                        {n.title}
                      </p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">
                        {n.body}
                      </p>
                      <p className="mt-1 text-xs text-subtle-foreground">
                        {relativeTime(n.createdAt)}
                      </p>
                    </div>
                    {!read && (
                      <span className="mt-1.5 size-2 shrink-0 rounded-full bg-primary" />
                    )}
                  </div>
                );
                return n.href ? (
                  <Link
                    key={n.id}
                    href={n.href}
                    onClick={() => {
                      markRead(n.id);
                      close();
                    }}
                  >
                    {body}
                  </Link>
                ) : (
                  <button
                    key={n.id}
                    type="button"
                    className="w-full text-left"
                    onClick={() => markRead(n.id)}
                  >
                    {body}
                  </button>
                );
              })
            )}
          </div>
          <Link
            href="/notifications"
            onClick={close}
            className="flex items-center justify-center gap-1.5 border-t border-border px-3 py-2.5 text-sm font-medium text-primary hover:bg-surface-muted"
          >
            <Settings2 className="size-3.5" /> View all notifications
          </Link>
        </div>
      )}
    </Dropdown>
  );
}
