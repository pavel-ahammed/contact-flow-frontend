"use client";

import {
  CreditCard,
  LifeBuoy,
  LogOut,
  Settings,
  User as UserIcon,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Avatar } from "@/components/ui/avatar";
import { Dropdown, MenuItem, MenuSeparator } from "@/components/ui/dropdown";

export function UserMenu() {
  const { user } = useSession();
  const { toast } = useToast();
  const [signOutOpen, setSignOutOpen] = useState(false);

  return (
    <>
      <Dropdown
        align="end"
        width="w-60"
        trigger={
          <button
            type="button"
            aria-label="Account menu"
            className="flex items-center gap-2 rounded-lg p-0.5 transition-colors hover:bg-surface-muted"
          >
            <Avatar name={user.name} color={user.avatarColor} size="sm" />
          </button>
        }
      >
        {(close) => (
          <>
            <div className="flex items-center gap-3 px-2.5 py-2">
              <Avatar name={user.name} color={user.avatarColor} size="md" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-foreground">
                  {user.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {user.email}
                </p>
              </div>
            </div>
            <MenuSeparator />
            <Link href="/settings" onClick={close}>
              <MenuItem icon={<UserIcon className="size-4" />}>
                Profile
              </MenuItem>
            </Link>
            <Link href="/settings" onClick={close}>
              <MenuItem icon={<Settings className="size-4" />}>
                Settings
              </MenuItem>
            </Link>
            <Link href="/settings/billing" onClick={close}>
              <MenuItem icon={<CreditCard className="size-4" />}>
                Billing
              </MenuItem>
            </Link>
            <Link href="/contact" onClick={close}>
              <MenuItem icon={<LifeBuoy className="size-4" />}>
                Support
              </MenuItem>
            </Link>
            <MenuSeparator />
            <MenuItem
              icon={<LogOut className="size-4" />}
              destructive
              onClick={() => {
                close();
                setSignOutOpen(true);
              }}
            >
              Sign out
            </MenuItem>
          </>
        )}
      </Dropdown>

      <ConfirmationDialog
        open={signOutOpen}
        onClose={() => setSignOutOpen(false)}
        onConfirm={() =>
          toast({
            title: "Signed out",
            description: "This is a demo — you stay signed in.",
            variant: "info",
          })
        }
        title="Sign out?"
        description="You'll need to sign in again to access your workspace. In this demo nothing is actually logged out."
        confirmLabel="Sign out"
        variant="danger"
        icon={<LogOut className="size-4.5 text-danger" />}
      />
    </>
  );
}
