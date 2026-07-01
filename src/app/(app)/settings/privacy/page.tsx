"use client";

import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { Section } from "@/components/shared/section";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/checkbox";
import { Select } from "@/components/ui/input";
import { getUser } from "@/data/users";

const toggles = [
  {
    key: "showEarnings",
    label: "Show earnings on profile",
    desc: "Display your total earned to clients.",
  },
  {
    key: "showLocation",
    label: "Show location",
    desc: "Display your city and country.",
  },
  {
    key: "searchable",
    label: "Appear in search",
    desc: "Let clients find you in talent discovery.",
  },
  {
    key: "activity",
    label: "Show activity status",
    desc: "Show when you were last active.",
  },
] as const;

export default function PrivacySettingsPage() {
  const { toast } = useToast();
  const [state, setState] = useState({
    showEarnings: false,
    showLocation: true,
    searchable: true,
    activity: true,
  });
  const [visibility, setVisibility] = useState("public");
  const blocked = ["tl-9"];

  return (
    <div className="space-y-6">
      <Section
        title="Profile visibility"
        action={
          <Button
            size="sm"
            onClick={() => toast({ title: "Privacy settings saved" })}
          >
            Save
          </Button>
        }
      >
        <div className="max-w-sm">
          <Select
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
          >
            <option value="public">Public — anyone can view</option>
            <option value="clients">Clients only</option>
            <option value="private">Private — hidden</option>
          </Select>
        </div>
      </Section>

      <Section title="What others can see">
        <ul className="divide-y divide-border">
          {toggles.map((t) => (
            <li
              key={t.key}
              className="flex items-center justify-between py-3 first:pt-0"
            >
              <div>
                <p className="text-sm font-medium text-foreground">{t.label}</p>
                <p className="text-xs text-muted-foreground">{t.desc}</p>
              </div>
              <Switch
                checked={state[t.key]}
                onCheckedChange={(v) => setState({ ...state, [t.key]: v })}
                aria-label={t.label}
              />
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Blocked users">
        {blocked.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            You haven't blocked anyone.
          </p>
        ) : (
          <ul className="space-y-2">
            {blocked.map((id) => {
              const u = getUser(id);
              return (
                <li
                  key={id}
                  className="flex items-center justify-between rounded-lg border border-border p-3"
                >
                  <div className="flex items-center gap-3">
                    <Avatar
                      name={u?.name ?? ""}
                      color={u?.avatarColor}
                      size="sm"
                    />
                    <span className="text-sm font-medium text-foreground">
                      {u?.name}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toast({ title: "User unblocked" })}
                  >
                    Unblock
                  </Button>
                </li>
              );
            })}
          </ul>
        )}
      </Section>
    </div>
  );
}
