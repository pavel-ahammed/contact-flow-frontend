"use client";

import {
  Award,
  Bookmark,
  Briefcase,
  CheckCircle2,
  GraduationCap,
  Languages,
  MapPin,
  MessageSquare,
  Send,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useToast } from "@/components/providers/toast-provider";
import { MoneyDisplay } from "@/components/shared/money-display";
import { RatingDisplay } from "@/components/shared/rating-display";
import { DefinitionList, Section } from "@/components/shared/section";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from "@/components/ui/dialog";
import { Field, Select, Textarea } from "@/components/ui/input";
import { getProjectsByClient } from "@/data/projects";
import { getReviewsForUser } from "@/data/reviews";
import { getUser, talents } from "@/data/users";
import { cn, formatDate } from "@/lib/utils";
import type { User } from "@/types";

const availabilityTone = {
  available: "success",
  open: "info",
  unavailable: "neutral",
} as const;

export function TalentProfile({
  talent,
  preview = false,
  saved,
  onToggleSave,
}: {
  talent: User;
  preview?: boolean;
  saved?: boolean;
  onToggleSave?: () => void;
}) {
  const { toast } = useToast();
  const [inviteOpen, setInviteOpen] = useState(false);
  const reviews = getReviewsForUser(talent.id);
  const similar = talents
    .filter((t) => t.id !== talent.id && t.status === "active")
    .slice(0, 3);
  const clientProjects = getProjectsByClient("cl-1").filter((p) =>
    ["open", "draft"].includes(p.status),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="overflow-hidden">
        <div className="h-24 bg-gradient-to-r from-primary/15 to-accent/15" />
        <div className="px-6 pb-6">
          <div className="-mt-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex items-end gap-4">
              <Avatar
                name={talent.name}
                color={talent.avatarColor}
                size="xl"
                className="ring-4 ring-surface"
                online={talent.online}
              />
              <div className="pb-1">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl font-semibold text-foreground">
                    {talent.name}
                  </h1>
                  {talent.verification === "verified" && (
                    <CheckCircle2 className="size-4.5 text-info" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">{talent.title}</p>
              </div>
            </div>
            {!preview && (
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" onClick={onToggleSave}>
                  <Bookmark
                    className={cn(
                      "size-4",
                      saved && "fill-current text-primary",
                    )}
                  />{" "}
                  {saved ? "Saved" : "Save"}
                </Button>
                <Button variant="secondary" asChild>
                  <Link href="/messages">
                    <MessageSquare className="size-4" /> Message
                  </Link>
                </Button>
                <Button onClick={() => setInviteOpen(true)}>
                  <Send className="size-4" /> Invite to project
                </Button>
              </div>
            )}
            {preview && (
              <Badge tone="info">
                Preview mode — this is how clients see you
              </Badge>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
            <RatingDisplay
              rating={talent.rating ?? 0}
              count={talent.reviewCount}
            />
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="size-4" /> {talent.location}
            </span>
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <Briefcase className="size-4" /> {talent.completedContracts}{" "}
              contracts
            </span>
            <Badge tone={availabilityTone[talent.availability ?? "open"]} dot>
              {talent.availability === "available"
                ? "Available now"
                : talent.availability === "open"
                  ? "Open to offers"
                  : "Not available"}
            </Badge>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Section title="About">
            <p className="text-sm leading-relaxed text-foreground">
              {talent.bio}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {(talent.skills ?? []).map((s) => (
                <Badge key={s} tone="neutral">
                  {s}
                </Badge>
              ))}
            </div>
          </Section>

          {talent.portfolio && talent.portfolio.length > 0 && (
            <Section title="Portfolio">
              <div className="grid gap-3 sm:grid-cols-2">
                {talent.portfolio.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl border border-border p-4"
                  >
                    <Badge tone="primary" className="mb-2">
                      {p.category}
                    </Badge>
                    <p className="text-sm font-medium text-foreground">
                      {p.title}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {p.description}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {p.tags.map((t) => (
                        <span
                          key={t}
                          className="text-xs text-subtle-foreground"
                        >
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </Section>
          )}

          {talent.employment && talent.employment.length > 0 && (
            <Section title="Work history">
              <ul className="space-y-4">
                {talent.employment.map((e) => (
                  <li key={e.id} className="flex gap-3">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-surface-muted text-muted-foreground">
                      <Briefcase className="size-4.5" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {e.role}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {e.company} · {formatDate(e.start)} –{" "}
                        {e.end ? formatDate(e.end) : "Present"}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {e.summary}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {reviews.length > 0 && (
            <Section title={`Reviews (${reviews.length})`}>
              <ul className="space-y-4">
                {reviews.map((r) => (
                  <li
                    key={r.id}
                    className="rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Avatar
                          name={getUser(r.authorId)?.name ?? ""}
                          color={getUser(r.authorId)?.avatarColor}
                          size="xs"
                        />
                        <p className="text-sm font-medium text-foreground">
                          {getUser(r.authorId)?.name}
                        </p>
                      </div>
                      <RatingDisplay rating={r.rating} />
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      "{r.public}"
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {r.tags.map((t) => (
                        <Badge key={t} tone="neutral">
                          {t}
                        </Badge>
                      ))}
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>

        <div className="space-y-6">
          <Section title="Overview">
            <DefinitionList
              items={[
                {
                  label: "Hourly rate",
                  value: (
                    <MoneyDisplay amount={talent.hourlyRate ?? 0} size="sm" />
                  ),
                },
                { label: "Success rate", value: `${talent.successRate}%` },
                {
                  label: "Total earned",
                  value: (
                    <MoneyDisplay
                      amount={talent.totalEarned ?? 0}
                      compact
                      size="sm"
                    />
                  ),
                },
                {
                  label: "Experience",
                  value: (
                    <span className="capitalize">{talent.experienceLevel}</span>
                  ),
                },
                {
                  label: "Member since",
                  value: formatDate(talent.joinedAt, "long"),
                },
              ]}
            />
          </Section>

          {talent.languages && (
            <Section title="Languages">
              <ul className="space-y-2">
                {talent.languages.map((l) => (
                  <li
                    key={l.name}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="inline-flex items-center gap-2 text-foreground">
                      <Languages className="size-4 text-muted-foreground" />{" "}
                      {l.name}
                    </span>
                    <span className="text-muted-foreground">{l.level}</span>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {talent.education && talent.education.length > 0 && (
            <Section title="Education">
              <ul className="space-y-3">
                {talent.education.map((e) => (
                  <li key={e.id} className="flex gap-3">
                    <GraduationCap className="size-4.5 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {e.degree}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {e.school} · {e.start}–{e.end}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {talent.certifications && talent.certifications.length > 0 && (
            <Section title="Certifications">
              <ul className="space-y-3">
                {talent.certifications.map((c) => (
                  <li key={c.id} className="flex gap-3">
                    <Award className="size-4.5 shrink-0 text-muted-foreground" />
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {c.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {c.issuer} · {c.year}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </Section>
          )}

          {!preview && (
            <Section title="Similar talent" noPadding>
              <ul className="divide-y divide-border">
                {similar.map((t) => (
                  <li key={t.id}>
                    <Link
                      href={`/client/talent/${t.id}`}
                      className="flex items-center gap-3 px-5 py-3 hover:bg-surface-muted"
                    >
                      <Avatar name={t.name} color={t.avatarColor} size="sm" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">
                          {t.name}
                        </p>
                        <p className="truncate text-xs text-muted-foreground">
                          {t.title}
                        </p>
                      </div>
                      <RatingDisplay rating={t.rating ?? 0} />
                    </Link>
                  </li>
                ))}
              </ul>
            </Section>
          )}
        </div>
      </div>

      {/* Invite modal */}
      <Dialog
        open={inviteOpen}
        onClose={() => setInviteOpen(false)}
        mobileFullscreen={false}
      >
        <DialogHeader
          title={`Invite ${talent.name}`}
          description="Invite this talent to apply to one of your open projects."
          onClose={() => setInviteOpen(false)}
          icon={<Send className="size-4.5" />}
        />
        <DialogBody className="space-y-4">
          <Field label="Project" required>
            <Select defaultValue={clientProjects[0]?.id}>
              {clientProjects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Personal message (optional)">
            <Textarea
              rows={3}
              placeholder={`Hi ${talent.name.split(" ")[0]}, I think you'd be a great fit for…`}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <Button variant="secondary" onClick={() => setInviteOpen(false)}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              setInviteOpen(false);
              toast({
                title: "Invitation sent",
                description: `${talent.name} was invited.`,
              });
            }}
          >
            Send invite
          </Button>
        </DialogFooter>
      </Dialog>
    </div>
  );
}
