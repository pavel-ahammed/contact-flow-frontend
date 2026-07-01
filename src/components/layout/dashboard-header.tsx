"use client";

import { Menu, MessageSquare, PanelLeftOpen, Search } from "lucide-react";
import Link from "next/link";
import { useCommandPalette } from "@/components/shared/command-palette";
import { useBadgeCounts } from "@/hooks/use-badge-counts";
import { cn } from "@/lib/utils";
import { NotificationDropdown } from "./notification-dropdown";
import { ThemeToggleButton } from "./theme-switcher";
import { UserMenu } from "./user-menu";

export function DashboardHeader({
  onMenu,
  onExpand,
  sidebarCollapsed,
}: {
  onMenu: () => void;
  onExpand?: () => void;
  sidebarCollapsed?: boolean;
}) {
  const { setOpen } = useCommandPalette();
  const badges = useBadgeCounts();

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-border bg-surface/80 px-4 backdrop-blur-md sm:px-6">
      <button
        type="button"
        aria-label="Open menu"
        onClick={onMenu}
        className="flex size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-surface-muted lg:hidden"
      >
        <Menu className="size-4.5" />
      </button>

      {sidebarCollapsed && onExpand && (
        <button
          type="button"
          aria-label="Expand sidebar"
          onClick={onExpand}
          className="hidden size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-surface-muted lg:flex"
        >
          <PanelLeftOpen className="size-4.5" />
        </button>
      )}

      {/* Search trigger */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex h-9 max-w-md flex-1 items-center gap-2.5 rounded-lg border border-border bg-surface px-3 text-sm text-subtle-foreground transition-colors hover:bg-surface-muted"
      >
        <Search className="size-4" />
        <span className="hidden sm:inline">
          Search projects, contracts, people…
        </span>
        <span className="sm:hidden">Search…</span>
        <kbd className="ml-auto hidden items-center gap-0.5 rounded border border-border bg-surface-muted px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:inline-flex">
          ⌘K
        </kbd>
      </button>

      <div className="ml-auto flex items-center gap-2">
        <Link
          href="/messages"
          aria-label={`Messages${badges.messages ? `, ${badges.messages} unread` : ""}`}
          className="relative hidden size-9 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground sm:flex"
        >
          <MessageSquare className="size-4.5" />
          {badges.messages > 0 && (
            <span
              className={cn(
                "absolute -right-1 -top-1 flex min-w-4.5 items-center justify-center rounded-full bg-danger px-1 text-[10px] font-semibold text-white",
              )}
            >
              {badges.messages}
            </span>
          )}
        </Link>
        <NotificationDropdown />
        <ThemeToggleButton className="hidden sm:flex" />
        <UserMenu />
      </div>
    </header>
  );
}
