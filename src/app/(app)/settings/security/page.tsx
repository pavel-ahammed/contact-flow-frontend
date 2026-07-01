"use client";

import { Laptop, Monitor, Shield, Smartphone } from "lucide-react";
import { useState } from "react";
import { PasswordInput, PasswordStrength } from "@/components/auth/auth-bits";
import { useToast } from "@/components/providers/toast-provider";
import { Section } from "@/components/shared/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/input";
import { formatDate } from "@/lib/utils";

const sessions = [
  {
    id: "s1",
    device: "MacBook Pro · Chrome",
    location: "San Francisco, US",
    current: true,
    icon: Laptop,
    last: "2026-06-30T10:00:00Z",
  },
  {
    id: "s2",
    device: "iPhone 15 · Safari",
    location: "San Francisco, US",
    current: false,
    icon: Smartphone,
    last: "2026-06-29T18:00:00Z",
  },
  {
    id: "s3",
    device: "Windows · Edge",
    location: "New York, US",
    current: false,
    icon: Monitor,
    last: "2026-06-25T09:00:00Z",
  },
];

const loginHistory = [
  {
    id: "l1",
    event: "Successful sign-in",
    location: "San Francisco, US",
    time: "2026-06-30T08:40:00Z",
  },
  {
    id: "l2",
    event: "Password changed",
    location: "San Francisco, US",
    time: "2026-06-12T14:00:00Z",
  },
  {
    id: "l3",
    event: "Successful sign-in",
    location: "San Francisco, US",
    time: "2026-06-10T09:15:00Z",
  },
];

export default function SecuritySettingsPage() {
  const { toast } = useToast();
  const [twoFa, setTwoFa] = useState(true);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });

  return (
    <div className="space-y-6">
      <Section
        title="Change password"
        action={
          <Button
            size="sm"
            onClick={() => {
              toast({ title: "Password updated" });
              setPw({ current: "", next: "", confirm: "" });
            }}
          >
            Update
          </Button>
        }
      >
        <div className="grid max-w-md gap-4">
          <Field label="Current password">
            <PasswordInput
              value={pw.current}
              onChange={(v) => setPw({ ...pw, current: v })}
              autoComplete="current-password"
            />
          </Field>
          <Field label="New password">
            <PasswordInput
              value={pw.next}
              onChange={(v) => setPw({ ...pw, next: v })}
              autoComplete="new-password"
            />
            <div className="mt-2">
              <PasswordStrength value={pw.next} />
            </div>
          </Field>
          <Field label="Confirm new password">
            <PasswordInput
              value={pw.confirm}
              onChange={(v) => setPw({ ...pw, confirm: v })}
              autoComplete="new-password"
            />
          </Field>
        </div>
      </Section>

      <Section title="Two-factor authentication">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-xl bg-success-soft text-success">
              <Shield className="size-5" />
            </span>
            <div>
              <p className="text-sm font-medium text-foreground">
                Authenticator app
              </p>
              <p className="text-xs text-muted-foreground">
                {twoFa
                  ? "Enabled — required at sign-in"
                  : "Add an extra layer of security"}
              </p>
            </div>
          </div>
          <Switch
            checked={twoFa}
            onCheckedChange={(v) => {
              setTwoFa(v);
              toast({ title: v ? "2FA enabled" : "2FA disabled" });
            }}
            aria-label="Toggle two-factor authentication"
          />
        </div>
        {twoFa && (
          <div className="mt-4 flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => toast({ title: "Recovery codes generated" })}
            >
              View recovery codes
            </Button>
          </div>
        )}
      </Section>

      <Section title="Active sessions">
        <ul className="space-y-3">
          {sessions.map((s) => {
            const Icon = s.icon;
            return (
              <li
                key={s.id}
                className="flex items-center justify-between rounded-lg border border-border p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground">
                    <Icon className="size-4.5" />
                  </span>
                  <div>
                    <p className="flex items-center gap-2 text-sm font-medium text-foreground">
                      {s.device}{" "}
                      {s.current && <Badge tone="success">This device</Badge>}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {s.location} · {formatDate(s.last, "short")}
                    </p>
                  </div>
                </div>
                {!s.current && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() =>
                      toast({ title: "Session revoked", variant: "info" })
                    }
                  >
                    Revoke
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Login history">
        <ul className="divide-y divide-border">
          {loginHistory.map((l) => (
            <li
              key={l.id}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <div>
                <p className="text-foreground">{l.event}</p>
                <p className="text-xs text-muted-foreground">{l.location}</p>
              </div>
              <span className="text-xs text-muted-foreground">
                {formatDate(l.time)}
              </span>
            </li>
          ))}
        </ul>
      </Section>
    </div>
  );
}
