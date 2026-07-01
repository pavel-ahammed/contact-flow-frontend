"use client";

import {
  ArrowLeft,
  Briefcase,
  CornerUpLeft,
  Info,
  Link2,
  Paperclip,
  Pin,
  Send,
  Smile,
  X,
} from "lucide-react";
import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { FileAttachmentCard } from "@/components/shared/file-attachment-card";
import { UserAvatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Drawer } from "@/components/ui/drawer";
import { getContract } from "@/data/contracts";
import { getUser } from "@/data/users";
import { cn, formatDate, formatTime } from "@/lib/utils";
import type { Conversation, Message } from "@/types";

const EMOJIS = ["👍", "🙏", "🎉", "✅", "🔥", "👀", "💡", "❤️", "😄", "🚀"];

export function ChatView({
  conversation,
  currentUserId,
}: {
  conversation: Conversation;
  currentUserId: string;
}) {
  const other = conversation.participantIds.find((p) => p !== currentUserId)!;
  const otherUser = getUser(other)!;
  const contract = conversation.contractId
    ? getContract(conversation.contractId)
    : undefined;

  const [messages, setMessages] = useState<Message[]>(conversation.messages);
  const [draft, setDraft] = useState("");
  const [replyTo, setReplyTo] = useState<Message | null>(null);
  const [emojiOpen, setEmojiOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [typing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const send = () => {
    if (!draft.trim()) return;
    const msg: Message = {
      id: `local-${Date.now()}`,
      conversationId: conversation.id,
      senderId: currentUserId,
      body: draft.trim(),
      createdAt: new Date().toISOString(),
      read: false,
      replyToId: replyTo?.id,
    };
    setMessages((m) => [...m, msg]);
    setDraft("");
    setReplyTo(null);
    requestAnimationFrame(() =>
      scrollRef.current?.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: "smooth",
      }),
    );
  };

  const pinned = messages.filter((m) => m.pinned);
  const sharedFiles = useMemo(
    () => messages.flatMap((m) => m.attachments ?? []),
    [messages],
  );

  // Group messages by date
  const grouped: { date: string; items: Message[] }[] = [];
  for (const m of messages) {
    const date = formatDate(m.createdAt, "long");
    const last = grouped[grouped.length - 1];
    if (last && last.date === date) last.items.push(m);
    else grouped.push({ date, items: [m] });
  }

  return (
    <div className="flex h-full flex-col bg-surface">
      {/* Header */}
      <div className="flex items-center gap-3 border-b border-border px-4 py-3">
        <Button variant="ghost" size="icon-sm" asChild className="lg:hidden">
          <Link href="/messages" aria-label="Back to conversations">
            <ArrowLeft className="size-5" />
          </Link>
        </Button>
        <UserAvatar userId={other} size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-foreground">
            {otherUser.name}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {otherUser.online ? (
              <span className="text-success">● Online</span>
            ) : (
              `Active ${formatDate(otherUser.lastActiveAt, "short")}`
            )}
          </p>
        </div>
        {contract && (
          <Button
            variant="secondary"
            size="sm"
            asChild
            className="hidden sm:flex"
          >
            <Link href={`/contracts/${contract.id}`}>
              <Briefcase className="size-4" /> Contract
            </Link>
          </Button>
        )}
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => setInfoOpen(true)}
          aria-label="Conversation info"
        >
          <Info className="size-5" />
        </Button>
      </div>

      {/* Pinned */}
      {pinned.length > 0 && (
        <div className="flex items-center gap-2 border-b border-border bg-surface-muted/50 px-4 py-2 text-xs text-muted-foreground">
          <Pin className="size-3.5 shrink-0" />
          <span className="truncate">{pinned[0].body}</span>
        </div>
      )}

      {/* Messages */}
      <div
        ref={scrollRef}
        className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
      >
        {grouped.map((group) => (
          <div key={group.date} className="space-y-2">
            <div className="flex justify-center">
              <span className="rounded-full bg-surface-muted px-3 py-1 text-xs text-muted-foreground">
                {group.date}
              </span>
            </div>
            {group.items.map((m) => {
              const mine = m.senderId === currentUserId;
              const repliedTo = m.replyToId
                ? messages.find((x) => x.id === m.replyToId)
                : null;
              return (
                <div
                  key={m.id}
                  className={cn(
                    "group flex gap-2",
                    mine ? "justify-end" : "justify-start",
                  )}
                >
                  {!mine && (
                    <UserAvatar
                      userId={m.senderId}
                      size="xs"
                      showOnline={false}
                      className="mt-auto"
                    />
                  )}
                  <div className={cn("max-w-[78%] sm:max-w-[68%]")}>
                    {repliedTo && (
                      <div
                        className={cn(
                          "mb-1 flex items-center gap-1 rounded-md border-l-2 border-primary bg-surface-muted/60 px-2 py-1 text-xs text-muted-foreground",
                          mine && "justify-end",
                        )}
                      >
                        <CornerUpLeft className="size-3" />{" "}
                        {repliedTo.body.slice(0, 40)}
                      </div>
                    )}
                    <div
                      className={cn(
                        "rounded-2xl px-3.5 py-2",
                        mine
                          ? "rounded-br-sm bg-primary text-primary-foreground"
                          : "rounded-bl-sm bg-surface-muted text-foreground",
                      )}
                    >
                      {(m.contractRef || m.milestoneRef) && (
                        <span
                          className={cn(
                            "mb-1 inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-xs",
                            mine
                              ? "bg-white/20"
                              : "bg-primary-soft text-primary",
                          )}
                        >
                          <Link2 className="size-3" />{" "}
                          {m.contractRef ? "Contract" : "Milestone"} reference
                        </span>
                      )}
                      <p className="whitespace-pre-line text-sm">{m.body}</p>
                      {m.attachments?.map((a, i) => (
                        <div key={i} className="mt-2">
                          <FileAttachmentCard
                            attachment={a}
                            className={mine ? "bg-white/10" : ""}
                          />
                        </div>
                      ))}
                    </div>
                    <div
                      className={cn(
                        "mt-0.5 flex items-center gap-1.5 text-[11px] text-subtle-foreground",
                        mine ? "justify-end" : "justify-start",
                      )}
                    >
                      <span>{formatTime(m.createdAt)}</span>
                      {mine && <span>{m.read ? "Read" : "Sent"}</span>}
                      <button
                        type="button"
                        onClick={() => setReplyTo(m)}
                        aria-label="Reply"
                        className="opacity-0 transition-opacity hover:text-foreground group-hover:opacity-100"
                      >
                        <CornerUpLeft className="size-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        {typing && (
          <p className="text-xs text-muted-foreground">
            {otherUser.name} is typing…
          </p>
        )}
      </div>

      {/* Reply preview */}
      {replyTo && (
        <div className="flex items-center justify-between gap-2 border-t border-border bg-surface-muted/50 px-4 py-2">
          <div className="min-w-0 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">
              Replying to {getUser(replyTo.senderId)?.name}
            </span>
            <p className="truncate">{replyTo.body}</p>
          </div>
          <button
            type="button"
            onClick={() => setReplyTo(null)}
            aria-label="Cancel reply"
          >
            <X className="size-4 text-muted-foreground" />
          </button>
        </div>
      )}

      {/* Composer */}
      <div className="relative border-t border-border p-3">
        {emojiOpen && (
          <div className="absolute bottom-16 left-3 z-10 flex gap-1 rounded-xl border border-border bg-surface p-2 shadow-lg">
            {EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => {
                  setDraft((d) => d + e);
                  setEmojiOpen(false);
                }}
                className="rounded-md p-1 text-lg hover:bg-surface-muted"
              >
                {e}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-end gap-2">
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Attach file"
            onClick={() => setDraft((d) => d)}
          >
            <Paperclip className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Emoji"
            onClick={() => setEmojiOpen((o) => !o)}
          >
            <Smile className="size-5" />
          </Button>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                send();
              }
            }}
            rows={1}
            placeholder="Write a message…"
            className="max-h-32 min-h-9.5 flex-1 resize-none rounded-lg border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-subtle-foreground focus-visible:border-primary focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring/40"
          />
          <Button
            size="icon"
            aria-label="Send message"
            onClick={send}
            disabled={!draft.trim()}
          >
            <Send className="size-4.5" />
          </Button>
        </div>
      </div>

      {/* Info drawer */}
      <Drawer
        open={infoOpen}
        onClose={() => setInfoOpen(false)}
        title="Conversation info"
      >
        <div className="space-y-6 p-5">
          <div className="flex flex-col items-center text-center">
            <UserAvatar userId={other} size="xl" />
            <p className="mt-3 text-base font-semibold text-foreground">
              {otherUser.name}
            </p>
            <p className="text-sm text-muted-foreground">{otherUser.title}</p>
          </div>
          {contract && (
            <div className="rounded-lg border border-border p-3">
              <p className="text-xs text-muted-foreground">Linked contract</p>
              <Link
                href={`/contracts/${contract.id}`}
                className="text-sm font-medium text-primary hover:underline"
              >
                {contract.title}
              </Link>
            </div>
          )}
          {pinned.length > 0 && (
            <div>
              <p className="mb-2 text-sm font-semibold text-foreground">
                Pinned messages
              </p>
              <ul className="space-y-2">
                {pinned.map((m) => (
                  <li
                    key={m.id}
                    className="rounded-lg bg-surface-muted/50 p-2.5 text-sm text-foreground"
                  >
                    {m.body}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div>
            <p className="mb-2 text-sm font-semibold text-foreground">
              Shared files ({sharedFiles.length})
            </p>
            {sharedFiles.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No files shared yet.
              </p>
            ) : (
              <div className="space-y-2">
                {sharedFiles.map((a, i) => (
                  <FileAttachmentCard key={i} attachment={a} />
                ))}
              </div>
            )}
          </div>
        </div>
      </Drawer>
    </div>
  );
}
