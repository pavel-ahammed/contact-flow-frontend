"use client";

import { Download, Link2, Power, Trash2 } from "lucide-react";
import { useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { useToast } from "@/components/providers/toast-provider";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";
import { Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { roleMeta } from "@/config/nav";

export default function AccountSettingsPage() {
  const { user, role } = useSession();
  const { toast } = useToast();
  const [deactivateOpen, setDeactivateOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  return (
    <div className="space-y-6">
      <Section title="Account">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Account role</span>
            <Badge tone="primary">{roleMeta[role].label}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">
              Account status
            </span>
            <StatusBadge status={user.status} />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Verification</span>
            <StatusBadge status={user.verification} />
          </div>
        </div>
      </Section>

      <Section title="Connected accounts">
        <ul className="space-y-3">
          {[
            { name: "Google", connected: true, detail: user.email },
            { name: "GitHub", connected: false, detail: "Not connected" },
          ].map((acc) => (
            <li
              key={acc.name}
              className="flex items-center justify-between rounded-lg border border-border p-3"
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-surface-muted">
                  <Link2 className="size-4.5 text-foreground" />
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {acc.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{acc.detail}</p>
                </div>
              </div>
              <Button
                variant={acc.connected ? "secondary" : "primary"}
                size="sm"
                onClick={() =>
                  toast({
                    title: acc.connected
                      ? `${acc.name} disconnected`
                      : `${acc.name} connected`,
                  })
                }
              >
                {acc.connected ? "Disconnect" : "Connect"}
              </Button>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Data & privacy">
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button
            variant="secondary"
            onClick={() =>
              toast({
                title: "Export started",
                description: "We'll email you a download link.",
              })
            }
          >
            <Download className="size-4" /> Export account data
          </Button>
        </div>
      </Section>

      <Section title="Danger zone" className="border-danger/30">
        <div className="space-y-4">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Deactivate account
              </p>
              <p className="text-xs text-muted-foreground">
                Temporarily disable your account. You can reactivate anytime.
              </p>
            </div>
            <Button variant="outline" onClick={() => setDeactivateOpen(true)}>
              <Power className="size-4" /> Deactivate
            </Button>
          </div>
          <div className="flex flex-col gap-2 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Delete account
              </p>
              <p className="text-xs text-muted-foreground">
                Permanently delete your account and all data.
              </p>
            </div>
            <Button variant="danger" onClick={() => setDeleteOpen(true)}>
              <Trash2 className="size-4" /> Delete account
            </Button>
          </div>
        </div>
      </Section>

      <ConfirmationDialog
        open={deactivateOpen}
        onClose={() => setDeactivateOpen(false)}
        onConfirm={() =>
          toast({ title: "Account deactivated", variant: "info" })
        }
        title="Deactivate your account?"
        description="Your profile will be hidden and you'll be signed out. You can reactivate by signing back in."
        confirmLabel="Deactivate"
        variant="danger"
      />
      <ConfirmationDialog
        open={deleteOpen}
        onClose={() => setDeleteOpen(false)}
        onConfirm={() =>
          toast({ title: "Deletion scheduled", variant: "info" })
        }
        title="Delete your account?"
        description="This permanently deletes your account, contracts history, and data after a 30-day grace period. This cannot be undone."
        confirmLabel="Delete account"
        variant="danger"
      />
    </div>
  );
}
