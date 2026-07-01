"use client";

import { Camera } from "lucide-react";
import { useState } from "react";
import { useSession } from "@/components/providers/session-provider";
import { useToast } from "@/components/providers/toast-provider";
import { Section } from "@/components/shared/section";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Field, Input, Select } from "@/components/ui/input";

export default function ProfileSettingsPage() {
  const { user } = useSession();
  const { toast } = useToast();
  const [form, setForm] = useState({
    name: user.name,
    email: user.email,
    phone: "+1 (415) 555-0148",
    location: user.location,
    timezone: user.timezone,
    language: "English",
  });
  const set = (patch: Partial<typeof form>) => setForm({ ...form, ...patch });

  return (
    <div className="space-y-6">
      <Section title="Profile photo">
        <div className="flex items-center gap-5">
          <button type="button" className="relative">
            <Avatar name={user.name} color={user.avatarColor} size="xl" />
            <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full bg-primary text-primary-foreground ring-2 ring-surface">
              <Camera className="size-3.5" />
            </span>
          </button>
          <div>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => toast({ title: "Photo updated" })}
            >
              Upload new photo
            </Button>
            <p className="mt-2 text-xs text-muted-foreground">
              JPG, PNG or GIF. Max 2MB.
            </p>
          </div>
        </div>
      </Section>

      <Section
        title="Personal information"
        action={
          <Button size="sm" onClick={() => toast({ title: "Profile saved" })}>
            Save changes
          </Button>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name">
            <Input
              value={form.name}
              onChange={(e) => set({ name: e.target.value })}
            />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              value={form.email}
              onChange={(e) => set({ email: e.target.value })}
            />
          </Field>
          <Field label="Phone">
            <Input
              value={form.phone}
              onChange={(e) => set({ phone: e.target.value })}
            />
          </Field>
          <Field label="Location">
            <Input
              value={form.location}
              onChange={(e) => set({ location: e.target.value })}
            />
          </Field>
          <Field label="Time zone">
            <Select
              value={form.timezone}
              onChange={(e) => set({ timezone: e.target.value })}
            >
              {[
                "America/Los_Angeles",
                "America/New_York",
                "Europe/London",
                "Europe/Berlin",
                "Asia/Kolkata",
                "Asia/Tokyo",
              ].map((t) => (
                <option key={t}>{t}</option>
              ))}
            </Select>
          </Field>
          <Field label="Language">
            <Select
              value={form.language}
              onChange={(e) => set({ language: e.target.value })}
            >
              {[
                "English",
                "Spanish",
                "French",
                "German",
                "Portuguese",
                "Japanese",
              ].map((l) => (
                <option key={l}>{l}</option>
              ))}
            </Select>
          </Field>
        </div>
      </Section>
    </div>
  );
}
