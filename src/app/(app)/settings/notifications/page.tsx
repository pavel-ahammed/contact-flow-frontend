"use client";

import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/checkbox";

const categories = [
  "Messages",
  "Project invitations",
  "Proposals",
  "Contracts",
  "Milestones",
  "Payments",
  "Withdrawals",
  "Disputes",
  "Marketing",
];
const channels = ["Email", "In-app", "Push"] as const;

type Matrix = Record<string, Record<string, boolean>>;

function defaults(): Matrix {
  const m: Matrix = {};
  for (const c of categories) {
    m[c] = {
      Email: c !== "Marketing",
      "In-app": true,
      Push: ["Messages", "Milestones", "Payments", "Disputes"].includes(c),
    };
  }
  return m;
}

export default function NotificationSettingsPage() {
  const { toast } = useToast();
  const [matrix, setMatrix] = useState<Matrix>(defaults);

  const toggle = (cat: string, ch: string) =>
    setMatrix((m) => ({ ...m, [cat]: { ...m[cat], [ch]: !m[cat][ch] } }));

  return (
    <Section
      title="Notification preferences"
      description="Choose how you want to be notified for each type of activity."
      action={
        <Button size="sm" onClick={() => toast({ title: "Preferences saved" })}>
          Save
        </Button>
      }
      noPadding
    >
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wide text-subtle-foreground">
                Category
              </th>
              {channels.map((ch) => (
                <th
                  key={ch}
                  className="px-5 py-3 text-center text-xs font-medium uppercase tracking-wide text-subtle-foreground"
                >
                  {ch}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {categories.map((cat) => (
              <tr key={cat} className="border-b border-border last:border-0">
                <td className="px-5 py-3 font-medium text-foreground">{cat}</td>
                {channels.map((ch) => (
                  <td key={ch} className="px-5 py-3">
                    <div className="flex justify-center">
                      <Switch
                        checked={matrix[cat][ch]}
                        onCheckedChange={() => toggle(cat, ch)}
                        aria-label={`${cat} ${ch}`}
                      />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
