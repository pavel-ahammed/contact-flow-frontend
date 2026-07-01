"use client";

import {
  Briefcase,
  FolderKanban,
  Gavel,
  MessageSquare,
  Receipt,
  Search,
  Users,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { contracts } from "@/data/contracts";
import { disputes } from "@/data/disputes";
import { conversations } from "@/data/messages";
import { projects } from "@/data/projects";
import { transactions } from "@/data/transactions";
import { users } from "@/data/users";
import { SearchInput } from "./search-input";

interface Result {
  id: string;
  group: string;
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  href: string;
}

interface CommandPaletteValue {
  open: boolean;
  setOpen: (open: boolean) => void;
}

const CommandPaletteContext = createContext<CommandPaletteValue | null>(null);

export function CommandPaletteProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <CommandPaletteContext.Provider value={{ open, setOpen }}>
      {children}
      {open && <CommandPalette onClose={() => setOpen(false)} />}
    </CommandPaletteContext.Provider>
  );
}

export function useCommandPalette() {
  const ctx = useContext(CommandPaletteContext);
  if (!ctx) throw new Error("useCommandPalette must be used within provider");
  return ctx;
}

function buildIndex(): Result[] {
  const results: Result[] = [];
  for (const p of projects) {
    results.push({
      id: p.id,
      group: "Projects",
      icon: <FolderKanban className="size-4" />,
      title: p.title,
      subtitle: `${p.category} · ${p.status.replace(/_/g, " ")}`,
      href: `/client/projects/${p.id}`,
    });
  }
  for (const c of contracts) {
    results.push({
      id: c.id,
      group: "Contracts",
      icon: <Briefcase className="size-4" />,
      title: c.title,
      subtitle: `Contract · ${c.status.replace(/_/g, " ")}`,
      href: `/contracts/${c.id}`,
    });
  }
  for (const u of users) {
    results.push({
      id: u.id,
      group: "People",
      icon: <Users className="size-4" />,
      title: u.name,
      subtitle: u.title ?? u.role,
      href:
        u.role === "talent" ? `/client/talent/${u.id}` : `/admin/users/${u.id}`,
    });
  }
  for (const cv of conversations) {
    results.push({
      id: cv.id,
      group: "Messages",
      icon: <MessageSquare className="size-4" />,
      title: cv.subject,
      subtitle: "Conversation",
      href: `/messages/${cv.id}`,
    });
  }
  for (const d of disputes) {
    results.push({
      id: d.id,
      group: "Disputes",
      icon: <Gavel className="size-4" />,
      title: `${d.reference} · ${d.reason}`,
      subtitle: `Dispute · ${d.status.replace(/_/g, " ")}`,
      href: `/disputes/${d.id}`,
    });
  }
  for (const t of transactions.slice(0, 8)) {
    results.push({
      id: t.id,
      group: "Transactions",
      icon: <Receipt className="size-4" />,
      title: `${t.reference} · ${t.description}`,
      subtitle: `Transaction · ${t.status}`,
      href: `/wallet/transactions`,
    });
  }
  return results;
}

function CommandPalette({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const index = useMemo(buildIndex, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = q
      ? index.filter(
          (r) =>
            r.title.toLowerCase().includes(q) ||
            r.subtitle.toLowerCase().includes(q),
        )
      : index.slice(0, 8);
    const groups: Record<string, Result[]> = {};
    for (const r of items.slice(0, 18)) {
      const bucket = groups[r.group] ?? [];
      bucket.push(r);
      groups[r.group] = bucket;
    }
    return groups;
  }, [query, index]);

  const go = (href: string) => {
    router.push(href);
    onClose();
  };

  const hasResults = Object.keys(filtered).length > 0;

  return (
    <div className="fixed inset-0 z-[90] flex items-start justify-center p-4 pt-[12vh]">
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="animate-fade-in absolute inset-0 bg-black/50 backdrop-blur-[2px]"
      />
      <div className="animate-scale-in relative z-10 flex max-h-[70vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl">
        <div className="border-b border-border p-3">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search projects, contracts, people…"
            autoFocus
          />
        </div>
        <div className="flex-1 overflow-y-auto p-2">
          {!hasResults && (
            <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
              <Search className="size-6 text-subtle-foreground" />
              <p className="text-sm text-muted-foreground">
                No results for “{query}”
              </p>
            </div>
          )}
          {Object.entries(filtered).map(([group, items]) => (
            <div key={group} className="mb-1">
              <p className="px-2.5 py-1.5 text-xs font-medium text-subtle-foreground">
                {group}
              </p>
              {items.map((r) => (
                <button
                  key={`${r.group}-${r.id}`}
                  type="button"
                  onClick={() => go(r.href)}
                  className="flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-surface-muted"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground">
                    {r.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">
                      {r.title}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {r.subtitle}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-border px-3 py-2 text-xs text-subtle-foreground">
          <span>Search across the platform</span>
          <kbd className="rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono">
            Esc
          </kbd>
        </div>
      </div>
    </div>
  );
}
