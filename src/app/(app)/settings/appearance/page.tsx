"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { type Theme, useTheme } from "@/components/providers/theme-provider";
import { Section } from "@/components/shared/section";
import { RadioCard } from "@/components/ui/checkbox";

export default function AppearanceSettingsPage() {
  const { theme, setTheme, density, setDensity } = useTheme();

  const themes: {
    value: Theme;
    label: string;
    desc: string;
    icon: typeof Sun;
  }[] = [
    { value: "light", label: "Light", desc: "Bright and clean", icon: Sun },
    { value: "dark", label: "Dark", desc: "Easy on the eyes", icon: Moon },
    {
      value: "system",
      label: "System",
      desc: "Match your device",
      icon: Monitor,
    },
  ];

  return (
    <div className="space-y-6">
      <Section title="Theme" description="Choose how ContractFlow looks.">
        <div className="grid gap-3 sm:grid-cols-3">
          {themes.map((t) => (
            <RadioCard
              key={t.value}
              checked={theme === t.value}
              onSelect={() => setTheme(t.value)}
              title={t.label}
              description={t.desc}
              icon={<t.icon className="size-4.5" />}
            />
          ))}
        </div>
      </Section>

      <Section
        title="Density"
        description="Adjust spacing across the interface."
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <RadioCard
            checked={density === "comfortable"}
            onSelect={() => setDensity("comfortable")}
            title="Comfortable"
            description="More breathing room"
          />
          <RadioCard
            checked={density === "compact"}
            onSelect={() => setDensity("compact")}
            title="Compact"
            description="Fit more on screen"
          />
        </div>
      </Section>
    </div>
  );
}
