"use client";

import { PanelLeftClose, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/components/providers/session-provider";
import { Logo, LogoMark } from "@/components/shared/logo";
import { Tooltip } from "@/components/ui/misc";
import { navByRole } from "@/config/nav";
import { useBadgeCounts } from "@/hooks/use-badge-counts";
import { cn } from "@/lib/utils";
import { RoleSwitcher } from "./role-switcher";

function isActive(pathname: string, href: string) {
  if (href === "/client" || href === "/talent" || href === "/admin") {
    return pathname === href;
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar({
  collapsed,
  onCollapse,
  onNavigate,
}: {
  collapsed: boolean;
  onCollapse?: () => void;
  onNavigate?: () => void;
}) {
  const { role } = useSession();
  const pathname = usePathname();
  const badges = useBadgeCounts();
  const sections = navByRole[role];

  return (
    <div className="flex h-full flex-col bg-surface">
      <div
        className={cn(
          "flex h-16 items-center border-b border-border px-4",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        {collapsed ? (
          <Link href="/" aria-label="ContractFlow home">
            <LogoMark />
          </Link>
        ) : (
          <Logo />
        )}
        {!collapsed && onCollapse && (
          <button
            type="button"
            aria-label="Collapse sidebar"
            onClick={onCollapse}
            className="hidden rounded-md p-1.5 text-subtle-foreground transition-colors hover:bg-surface-muted hover:text-foreground lg:block"
          >
            <PanelLeftClose className="size-4.5" />
          </button>
        )}
      </div>

      <div className={cn("p-3", collapsed && "px-2")}>
        <RoleSwitcher collapsed={collapsed} />
      </div>

      <nav className="flex-1 space-y-5 overflow-y-auto px-3 pb-4">
        {sections.map((section, si) => (
          <div key={si}>
            {section.title && !collapsed && (
              <p className="mb-1.5 px-2.5 text-xs font-medium uppercase tracking-wide text-subtle-foreground">
                {section.title}
              </p>
            )}
            <ul className="space-y-0.5">
              {section.items.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                const badge = item.badgeKey ? badges[item.badgeKey] : 0;
                const link = (
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className={cn(
                      "group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                      collapsed && "justify-center px-0",
                      active
                        ? "bg-primary-soft text-primary"
                        : "text-muted-foreground hover:bg-surface-muted hover:text-foreground",
                    )}
                  >
                    <Icon
                      className={cn(
                        "size-4.5 shrink-0",
                        active
                          ? "text-primary"
                          : "text-muted-foreground group-hover:text-foreground",
                      )}
                    />
                    {!collapsed && (
                      <span className="flex-1 truncate">{item.label}</span>
                    )}
                    {!collapsed && badge > 0 && (
                      <span className="rounded-full bg-danger px-1.5 py-0.5 text-[10px] font-semibold text-white">
                        {badge}
                      </span>
                    )}
                    {collapsed && badge > 0 && (
                      <span className="absolute right-1.5 top-1.5 size-2 rounded-full bg-danger" />
                    )}
                  </Link>
                );
                return (
                  <li key={item.href} className="relative">
                    {collapsed ? (
                      <Tooltip label={item.label} side="right">
                        {link}
                      </Tooltip>
                    ) : (
                      link
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className={cn("border-t border-border p-3", collapsed && "px-2")}>
        <Link
          href="/settings"
          onClick={onNavigate}
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-surface-muted hover:text-foreground",
            collapsed && "justify-center px-0",
            isActive(pathname, "/settings") && "bg-primary-soft text-primary",
          )}
        >
          <Settings className="size-4.5 shrink-0" />
          {!collapsed && "Settings"}
        </Link>
      </div>
    </div>
  );
}
