"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { SearchInput } from "@/components/shared/search-input";
import { UserAvatar } from "@/components/ui/avatar";
import { SegmentedControl } from "@/components/ui/tabs";
import { getConversationsByUser } from "@/data/messages";
import { getUser } from "@/data/users";
import { cn, relativeTime, truncate } from "@/lib/utils";

export function ConversationList({ currentUserId }: { currentUserId: string }) {
  const params = useParams<{ id?: string }>();
  const activeId = params?.id;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const conversations = getConversationsByUser(currentUserId)
    .filter((c) => filter === "all" || c.unread > 0)
    .filter((c) => c.subject.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => +new Date(b.lastMessageAt) - +new Date(a.lastMessageAt));

  return (
    <div className="flex h-full flex-col">
      <div className="border-b border-border p-4">
        <h1 className="mb-3 text-lg font-semibold text-foreground">Messages</h1>
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Search conversations…"
        />
        <div className="mt-3">
          <SegmentedControl
            size="sm"
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: "All" },
              { value: "unread", label: "Unread" },
            ]}
          />
        </div>
      </div>
      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <p className="px-4 py-10 text-center text-sm text-muted-foreground">
            No conversations found.
          </p>
        ) : (
          <ul>
            {conversations.map((c) => {
              const other = c.participantIds.find((p) => p !== currentUserId)!;
              const user = getUser(other);
              const last = c.messages[c.messages.length - 1];
              const active = activeId === c.id;
              return (
                <li key={c.id}>
                  <Link
                    href={`/messages/${c.id}`}
                    className={cn(
                      "flex gap-3 border-b border-border px-4 py-3.5 transition-colors hover:bg-surface-muted",
                      active && "bg-primary-soft/40",
                    )}
                  >
                    <UserAvatar userId={other} size="md" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-sm font-medium text-foreground">
                          {user?.name}
                        </p>
                        <span className="shrink-0 text-xs text-subtle-foreground">
                          {relativeTime(c.lastMessageAt)}
                        </span>
                      </div>
                      <p className="truncate text-xs text-muted-foreground">
                        {c.subject}
                      </p>
                      <div className="mt-0.5 flex items-center justify-between gap-2">
                        <p
                          className={cn(
                            "truncate text-xs",
                            c.unread > 0
                              ? "font-medium text-foreground"
                              : "text-muted-foreground",
                          )}
                        >
                          {last.senderId === currentUserId && "You: "}
                          {truncate(last.body, 38)}
                        </p>
                        {c.unread > 0 && (
                          <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-semibold text-primary-foreground">
                            {c.unread}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
