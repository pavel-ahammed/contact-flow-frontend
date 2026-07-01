"use client";

import { Check, ChevronsUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "@/components/providers/session-provider";
import {
  Dropdown,
  MenuItem,
  MenuLabel,
  MenuSeparator,
} from "@/components/ui/dropdown";
import { roleMeta } from "@/config/nav";
import { cn } from "@/lib/utils";
import type { Role } from "@/types";

const roleHome: Record<Role, string> = {
  client: "/client",
  talent: "/talent",
  admin: "/admin",
};

export function RoleSwitcher({ collapsed }: { collapsed?: boolean }) {
  const { role, setRole } = useSession();
  const router = useRouter();
  const meta = roleMeta[role];
  const Icon = meta.icon;

  const handleSelect = (next: Role, close: () => void) => {
    setRole(next);
    close();
    router.push(roleHome[next]);
  };

  return (
    <Dropdown
      align="start"
      width="w-60"
      trigger={
        <button
          type="button"
          className={cn(
            "flex w-full items-center gap-2.5 rounded-lg border border-border bg-surface p-2 text-left transition-colors hover:bg-surface-muted",
            collapsed && "justify-center",
          )}
        >
          <span
            className="flex size-8 shrink-0 items-center justify-center rounded-lg text-white"
            style={{ background: meta.color }}
          >
            <Icon className="size-4.5" />
          </span>
          {!collapsed && (
            <>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-foreground">
                  {meta.label}
                </span>
                <span className="block text-xs text-muted-foreground">
                  Demo workspace
                </span>
              </span>
              <ChevronsUpDown className="size-4 shrink-0 text-subtle-foreground" />
            </>
          )}
        </button>
      }
    >
      {(close) => (
        <>
          <MenuLabel>Switch role (demo)</MenuLabel>
          {(Object.keys(roleMeta) as Role[]).map((r) => {
            const m = roleMeta[r];
            const RIcon = m.icon;
            return (
              <MenuItem
                key={r}
                icon={<RIcon className="size-4" />}
                onClick={() => handleSelect(r, close)}
              >
                <span className="flex items-center justify-between">
                  {m.label}
                  {role === r && <Check className="size-4 text-primary" />}
                </span>
              </MenuItem>
            );
          })}
          <MenuSeparator />
          <p className="px-2.5 py-1 text-xs text-subtle-foreground">
            Switching changes the entire workspace and navigation.
          </p>
        </>
      )}
    </Dropdown>
  );
}
