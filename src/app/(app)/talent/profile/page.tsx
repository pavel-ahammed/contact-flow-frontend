"use client";

import { Award, Eye, GraduationCap, Pencil, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { MoneyDisplay } from "@/components/shared/money-display";
import { RatingDisplay } from "@/components/shared/rating-display";
import { Section } from "@/components/shared/section";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/checkbox";
import { ChipSelect } from "@/components/ui/chip-select";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Input, Textarea } from "@/components/ui/input";
import { SegmentedControl } from "@/components/ui/tabs";
import { ALL_SKILLS } from "@/data/projects";
import { getUserOrThrow } from "@/data/users";

const TALENT = "tl-1";
type ModalType = "header" | "about" | "skills" | "rate" | "visibility" | null;

export default function TalentProfileManagementPage() {
  const { toast } = useToast();
  const talent = getUserOrThrow(TALENT);
  const [modal, setModal] = useState<ModalType>(null);
  const [skills, setSkills] = useState(talent.skills ?? []);
  const [bio, setBio] = useState(talent.bio ?? "");
  const [rate, setRate] = useState(String(talent.hourlyRate ?? 0));
  const [availability, setAvailability] = useState(
    talent.availability ?? "open",
  );
  const [visibility, setVisibility] = useState({
    profile: true,
    earnings: false,
    location: true,
  });

  const save = (label: string) => {
    setModal(null);
    toast({ title: `${label} updated` });
  };

  const EditButton = ({ onClick }: { onClick: () => void }) => (
    <Button size="sm" variant="ghost" onClick={onClick}>
      <Pencil className="size-3.5" /> Edit
    </Button>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Profile
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage how you appear to clients.
          </p>
        </div>
        <Button variant="secondary" asChild>
          <Link href="/talent/profile/preview">
            <Eye className="size-4" /> Preview public profile
          </Link>
        </Button>
      </div>

      {/* Header card */}
      <Section
        title="Profile header"
        action={<EditButton onClick={() => setModal("header")} />}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <Avatar
            name={talent.name}
            color={talent.avatarColor}
            size="xl"
            online={talent.online}
          />
          <div className="flex-1">
            <p className="text-lg font-semibold text-foreground">
              {talent.name}
            </p>
            <p className="text-sm text-muted-foreground">{talent.title}</p>
            <div className="mt-1.5 flex items-center gap-3">
              <RatingDisplay
                rating={talent.rating ?? 0}
                count={talent.reviewCount}
              />
              <Badge
                tone={availability === "available" ? "success" : "info"}
                dot
              >
                {availability === "available" ? "Available" : "Open to offers"}
              </Badge>
            </div>
          </div>
        </div>
      </Section>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section
            title="About"
            action={<EditButton onClick={() => setModal("about")} />}
          >
            <p className="text-sm leading-relaxed text-foreground">{bio}</p>
          </Section>

          <Section
            title="Skills"
            action={<EditButton onClick={() => setModal("skills")} />}
          >
            <div className="flex flex-wrap gap-1.5">
              {skills.map((s) => (
                <Badge key={s} tone="neutral">
                  {s}
                </Badge>
              ))}
            </div>
          </Section>

          <Section
            title="Portfolio"
            action={
              <Button size="sm" variant="ghost">
                <Plus className="size-3.5" /> Add
              </Button>
            }
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {(talent.portfolio ?? []).map((p) => (
                <div key={p.id} className="rounded-xl border border-border p-4">
                  <Badge tone="primary" className="mb-2">
                    {p.category}
                  </Badge>
                  <p className="text-sm font-medium text-foreground">
                    {p.title}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          <Section
            title="Work history"
            action={
              <Button size="sm" variant="ghost">
                <Plus className="size-3.5" /> Add
              </Button>
            }
          >
            <ul className="space-y-4">
              {(talent.employment ?? []).map((e) => (
                <li
                  key={e.id}
                  className="flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {e.role}
                    </p>
                    <p className="text-xs text-muted-foreground">{e.company}</p>
                  </div>
                  <Button size="icon-sm" variant="ghost" aria-label="Edit role">
                    <Pencil className="size-3.5" />
                  </Button>
                </li>
              ))}
            </ul>
          </Section>

          <div className="grid gap-6 sm:grid-cols-2">
            <Section
              title="Education"
              action={
                <Button size="sm" variant="ghost">
                  <Plus className="size-3.5" />
                </Button>
              }
            >
              <ul className="space-y-3">
                {(talent.education ?? []).map((e) => (
                  <li key={e.id} className="flex gap-2">
                    <GraduationCap className="size-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {e.degree}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {e.school}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
            <Section
              title="Certifications"
              action={
                <Button size="sm" variant="ghost">
                  <Plus className="size-3.5" />
                </Button>
              }
            >
              <ul className="space-y-3">
                {(talent.certifications ?? []).map((c) => (
                  <li key={c.id} className="flex gap-2">
                    <Award className="size-4 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {c.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {c.issuer}
                      </p>
                    </div>
                  </li>
                ))}
                {(talent.certifications ?? []).length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No certifications added.
                  </p>
                )}
              </ul>
            </Section>
          </div>
        </div>

        <div className="space-y-6">
          <Section
            title="Rate & availability"
            action={<EditButton onClick={() => setModal("rate")} />}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Hourly rate</span>
              <MoneyDisplay amount={Number(rate)} size="sm" />
            </div>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                Availability
              </span>
              <Badge
                tone={availability === "available" ? "success" : "info"}
                dot
                className="capitalize"
              >
                {availability}
              </Badge>
            </div>
          </Section>

          <Section
            title="Visibility"
            action={<EditButton onClick={() => setModal("visibility")} />}
          >
            <ul className="space-y-3 text-sm">
              {[
                ["Public profile", visibility.profile],
                ["Show earnings", visibility.earnings],
                ["Show location", visibility.location],
              ].map(([label, on]) => (
                <li
                  key={label as string}
                  className="flex items-center justify-between"
                >
                  <span className="text-foreground">{label}</span>
                  <Badge tone={on ? "success" : "neutral"}>
                    {on ? "On" : "Off"}
                  </Badge>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Languages">
            <ul className="space-y-2">
              {(talent.languages ?? []).map((l) => (
                <li
                  key={l.name}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-foreground">{l.name}</span>
                  <span className="text-muted-foreground">{l.level}</span>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>

      {/* Edit modals */}
      <Dialog
        open={modal === "header"}
        onClose={() => setModal(null)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Edit profile header"
          onClose={() => setModal(null)}
        />
        <DialogBody className="space-y-4">
          <Field label="Full name">
            <Input defaultValue={talent.name} />
          </Field>
          <Field label="Professional title">
            <Input defaultValue={talent.title} />
          </Field>
          <Field label="Location">
            <Input defaultValue={talent.location} />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Cancel
          </Button>
          <Button onClick={() => save("Profile header")}>Save</Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={modal === "about"}
        onClose={() => setModal(null)}
        mobileFullscreen={false}
      >
        <DialogHeader title="Edit about" onClose={() => setModal(null)} />
        <DialogBody>
          <Field label="Bio">
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              rows={6}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Cancel
          </Button>
          <Button onClick={() => save("About")}>Save</Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={modal === "skills"}
        onClose={() => setModal(null)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Edit skills"
          description="Select up to 12 skills."
          onClose={() => setModal(null)}
        />
        <DialogBody>
          <ChipSelect
            options={ALL_SKILLS.slice(0, 22)}
            selected={skills}
            onToggle={(s) =>
              setSkills(
                skills.includes(s)
                  ? skills.filter((x) => x !== s)
                  : [...skills, s],
              )
            }
          />
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Cancel
          </Button>
          <Button onClick={() => save("Skills")}>Save</Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={modal === "rate"}
        onClose={() => setModal(null)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Rate & availability"
          onClose={() => setModal(null)}
        />
        <DialogBody className="space-y-4">
          <Field label="Hourly rate (USD)">
            <div className="relative max-w-40">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                $
              </span>
              <Input
                type="number"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className="pl-7"
              />
            </div>
          </Field>
          <Field label="Availability">
            <SegmentedControl
              value={availability}
              onChange={setAvailability}
              options={[
                { value: "available", label: "Available" },
                { value: "open", label: "Open" },
                { value: "unavailable", label: "Busy" },
              ]}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Cancel
          </Button>
          <Button onClick={() => save("Rate & availability")}>Save</Button>
        </DialogFooter>
      </Dialog>

      <Dialog
        open={modal === "visibility"}
        onClose={() => setModal(null)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title="Visibility settings"
          onClose={() => setModal(null)}
        />
        <DialogBody className="space-y-1">
          {(
            [
              ["profile", "Public profile"],
              ["earnings", "Show earnings"],
              ["location", "Show location"],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <span className="text-foreground">{label}</span>
              <Switch
                checked={visibility[key]}
                onCheckedChange={(v) =>
                  setVisibility({ ...visibility, [key]: v })
                }
                aria-label={label}
              />
            </label>
          ))}
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setModal(null)}>
            Cancel
          </Button>
          <Button onClick={() => save("Visibility")}>Save</Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
