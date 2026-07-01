"use client";

import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { PageHeader } from "@/components/shared/page-header";
import { Section } from "@/components/shared/section";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/checkbox";
import { TagInput } from "@/components/ui/chip-select";
import { Field, Input } from "@/components/ui/input";
import { Tabs } from "@/components/ui/tabs";
import { platformSettings } from "@/data/admin";
import { admins } from "@/data/users";

export default function AdminSettingsPage() {
  const { toast } = useToast();
  const [tab, setTab] = useState("general");
  const [settings, setSettings] = useState(platformSettings);
  const [flags, setFlags] = useState(platformSettings.featureFlags);
  const [maintenance, setMaintenance] = useState(false);

  const toggleFlag = (id: string) =>
    setFlags((f) =>
      f.map((x) => (x.id === id ? { ...x, enabled: !x.enabled } : x)),
    );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform settings"
        description="Configure fees, limits, categories, and features."
        actions={
          <Button onClick={() => toast({ title: "Settings saved" })}>
            Save changes
          </Button>
        }
      />

      <Tabs
        tabs={[
          { value: "general", label: "General" },
          { value: "features", label: "Feature flags" },
          { value: "catalog", label: "Catalog" },
          { value: "admins", label: "Admin users" },
        ]}
        value={tab}
        onChange={setTab}
      />

      {tab === "general" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Section title="Fees & limits">
            <div className="space-y-4">
              <Field label="Platform fee (%)">
                <Input
                  type="number"
                  value={settings.platformFeePct}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      platformFeePct: Number(e.target.value),
                    })
                  }
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Min withdrawal ($)">
                  <Input
                    type="number"
                    value={settings.minWithdrawal}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        minWithdrawal: Number(e.target.value),
                      })
                    }
                  />
                </Field>
                <Field label="Max withdrawal ($)">
                  <Input
                    type="number"
                    value={settings.maxWithdrawal}
                    onChange={(e) =>
                      setSettings({
                        ...settings,
                        maxWithdrawal: Number(e.target.value),
                      })
                    }
                  />
                </Field>
              </div>
              <Field label="Withdrawal hold period (days)">
                <Input
                  type="number"
                  value={settings.withdrawalHoldDays}
                  onChange={(e) =>
                    setSettings({
                      ...settings,
                      withdrawalHoldDays: Number(e.target.value),
                    })
                  }
                />
              </Field>
            </div>
          </Section>
          <Section title="Maintenance mode">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">
                  Enable maintenance mode
                </p>
                <p className="text-xs text-muted-foreground">
                  Temporarily takes the platform offline for users.
                </p>
              </div>
              <Switch
                checked={maintenance}
                onCheckedChange={(v) => {
                  setMaintenance(v);
                  toast({
                    title: v ? "Maintenance mode on" : "Maintenance mode off",
                    variant: v ? "info" : "success",
                  });
                }}
                aria-label="Maintenance mode"
              />
            </div>
            {maintenance && (
              <div className="mt-3 rounded-lg bg-warning-soft/40 px-3 py-2 text-xs text-warning">
                Users currently see a maintenance page.
              </div>
            )}
          </Section>
        </div>
      )}

      {tab === "features" && (
        <Section title="Feature flags" noPadding>
          <ul className="divide-y divide-border">
            {flags.map((f) => (
              <li
                key={f.id}
                className="flex items-center justify-between px-5 py-4"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {f.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {f.description}
                  </p>
                </div>
                <Switch
                  checked={f.enabled}
                  onCheckedChange={() => toggleFlag(f.id)}
                  aria-label={f.name}
                />
              </li>
            ))}
          </ul>
        </Section>
      )}

      {tab === "catalog" && (
        <div className="grid gap-6 lg:grid-cols-2">
          <Section title="Project categories">
            <TagInput
              tags={settings.categories}
              onChange={(categories) =>
                setSettings({ ...settings, categories })
              }
              placeholder="Add a category…"
            />
          </Section>
          <Section title="Supported currencies">
            <TagInput
              tags={settings.currencies}
              onChange={(currencies) =>
                setSettings({ ...settings, currencies })
              }
              placeholder="Add a currency…"
            />
          </Section>
          <Section title="Dispute reasons" className="lg:col-span-2">
            <TagInput
              tags={[
                "Work not as described",
                "Delayed delivery",
                "Disagreement over revision scope",
                "Quality below expectations",
                "Scope creep",
              ]}
              onChange={() => {}}
              placeholder="Add a reason…"
            />
          </Section>
        </div>
      )}

      {tab === "admins" && (
        <Section
          title="Admin users"
          action={
            <Button
              size="sm"
              variant="secondary"
              onClick={() => toast({ title: "Invite sent" })}
            >
              Invite admin
            </Button>
          }
          noPadding
        >
          <ul className="divide-y divide-border">
            {admins.map((u) => (
              <li
                key={u.id}
                className="flex items-center justify-between px-5 py-4"
              >
                <div className="flex items-center gap-3">
                  <Avatar
                    name={u.name}
                    color={u.avatarColor}
                    size="sm"
                    online={u.online}
                  />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {u.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{u.title}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone="accent">Admin</Badge>
                  <StatusBadge status={u.status} dot={false} />
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}
    </div>
  );
}
