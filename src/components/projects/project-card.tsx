"use client";

import { Bookmark, Clock, Eye, MapPin, Users } from "lucide-react";
import Link from "next/link";
import { MoneyDisplay } from "@/components/shared/money-display";
import { StatusBadge } from "@/components/shared/status-badge";
import { UserAvatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { getUser } from "@/data/users";
import { cn, formatMoney, relativeTime, truncate } from "@/lib/utils";
import type { Project } from "@/types";

function budget(p: Project) {
  return p.type === "hourly"
    ? `${formatMoney(p.budgetMin, { compact: false }).replace(".00", "")}–${formatMoney(p.budgetMax).replace(".00", "")}/hr`
    : `${formatMoney(p.budgetMin, { compact: true })}–${formatMoney(p.budgetMax, { compact: true })}`;
}

/** Client-facing project card (manage view). */
export function ClientProjectCard({ project }: { project: Project }) {
  return (
    <Card interactive className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <StatusBadge status={project.status} />
        <Badge tone="neutral">
          {project.type === "hourly" ? "Hourly" : "Fixed"}
        </Badge>
      </div>
      <Link href={`/client/projects/${project.id}`} className="mt-3">
        <h3 className="line-clamp-2 text-base font-semibold text-foreground hover:text-primary">
          {project.title}
        </h3>
      </Link>
      <p className="mt-1.5 line-clamp-2 flex-1 text-sm text-muted-foreground">
        {truncate(project.description, 130)}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.skills.slice(0, 3).map((s) => (
          <Badge key={s} tone="neutral">
            {s}
          </Badge>
        ))}
        {project.skills.length > 3 && (
          <Badge tone="neutral">+{project.skills.length - 3}</Badge>
        )}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <MoneyDisplay amount={project.budgetMax} compact size="sm" />
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1">
            <Users className="size-3.5" /> {project.proposalCount}
          </span>
          <span className="inline-flex items-center gap-1">
            <Eye className="size-3.5" /> {project.views}
          </span>
        </div>
      </div>
    </Card>
  );
}

/** Talent-facing project card (find-work view) with save action. */
export function TalentProjectCard({
  project,
  saved,
  onToggleSave,
}: {
  project: Project;
  saved?: boolean;
  onToggleSave?: () => void;
}) {
  const client = getUser(project.clientId);
  return (
    <Card interactive className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Clock className="size-3.5" /> {relativeTime(project.createdAt)}
        </div>
        {onToggleSave && (
          <button
            type="button"
            aria-label={saved ? "Unsave project" : "Save project"}
            onClick={onToggleSave}
            className={cn(
              "rounded-md p-1 transition-colors",
              saved
                ? "text-primary"
                : "text-subtle-foreground hover:text-foreground",
            )}
          >
            <Bookmark className={cn("size-4.5", saved && "fill-current")} />
          </button>
        )}
      </div>
      <Link href={`/talent/find-work/${project.id}`} className="mt-2">
        <h3 className="line-clamp-2 text-base font-semibold text-foreground hover:text-primary">
          {project.title}
        </h3>
      </Link>
      <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
        <span>{project.category}</span>·<span>{budget(project)}</span>·
        <span>{project.duration}</span>
      </div>
      <p className="mt-2.5 line-clamp-2 flex-1 text-sm text-muted-foreground">
        {truncate(project.description, 150)}
      </p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {project.skills.slice(0, 4).map((s) => (
          <Badge key={s} tone="neutral">
            {s}
          </Badge>
        ))}
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-border pt-4">
        <div className="flex items-center gap-2">
          <UserAvatar userId={project.clientId} size="xs" showOnline={false} />
          <div className="text-xs">
            <p className="font-medium text-foreground">
              {client?.company ?? client?.name}
            </p>
            <p className="flex items-center gap-1 text-muted-foreground">
              <MapPin className="size-3" />{" "}
              {client?.location.split(",").pop()?.trim()}
            </p>
          </div>
        </div>
        <span className="text-xs text-muted-foreground">
          {project.proposalCount} proposals
        </span>
      </div>
    </Card>
  );
}
