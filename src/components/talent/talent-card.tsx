"use client";

import { Bookmark, CheckCircle2, MapPin } from "lucide-react";
import Link from "next/link";
import { MoneyDisplay } from "@/components/shared/money-display";
import { RatingDisplay } from "@/components/shared/rating-display";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn, truncate } from "@/lib/utils";
import type { User } from "@/types";

const availabilityTone = {
  available: "success",
  open: "info",
  unavailable: "neutral",
} as const;

export function TalentCard({
  talent,
  saved,
  onToggleSave,
  onInvite,
  layout = "grid",
}: {
  talent: User;
  saved?: boolean;
  onToggleSave?: () => void;
  onInvite?: () => void;
  layout?: "grid" | "list";
}) {
  return (
    <Card
      interactive
      className={cn(
        "p-5",
        layout === "list" && "sm:flex sm:items-start sm:gap-5",
      )}
    >
      <div className={cn(layout === "list" && "sm:flex sm:flex-1 sm:gap-4")}>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar
              name={talent.name}
              color={talent.avatarColor}
              size="lg"
              online={talent.online}
            />
            <div>
              <div className="flex items-center gap-1.5">
                <Link
                  href={`/client/talent/${talent.id}`}
                  className="text-sm font-semibold text-foreground hover:text-primary"
                >
                  {talent.name}
                </Link>
                {talent.verification === "verified" && (
                  <CheckCircle2 className="size-3.5 text-info" />
                )}
              </div>
              <p className="text-xs text-muted-foreground">{talent.title}</p>
              <div className="mt-1">
                <RatingDisplay
                  rating={talent.rating ?? 0}
                  count={talent.reviewCount}
                />
              </div>
            </div>
          </div>
          {onToggleSave && (
            <button
              type="button"
              aria-label={saved ? "Unsave talent" : "Save talent"}
              onClick={onToggleSave}
              className={cn(
                "rounded-md p-1.5 transition-colors",
                saved
                  ? "text-primary"
                  : "text-subtle-foreground hover:text-foreground",
              )}
            >
              <Bookmark className={cn("size-4.5", saved && "fill-current")} />
            </button>
          )}
        </div>

        <p
          className={cn(
            "mt-3 line-clamp-2 text-sm text-muted-foreground",
            layout === "list" && "sm:mt-0",
          )}
        >
          {truncate(talent.bio ?? "", 130)}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {(talent.skills ?? []).slice(0, 4).map((s) => (
            <Badge key={s} tone="neutral">
              {s}
            </Badge>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "mt-4 border-t border-border pt-4",
          layout === "list" &&
            "sm:mt-0 sm:w-52 sm:shrink-0 sm:border-l sm:border-t-0 sm:pl-5 sm:pt-0",
        )}
      >
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Rate</span>
          <MoneyDisplay amount={talent.hourlyRate ?? 0} size="sm" />
        </div>
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1 text-muted-foreground">
            <MapPin className="size-3" />{" "}
            {talent.location.split(",").pop()?.trim()}
          </span>
          <Badge tone={availabilityTone[talent.availability ?? "open"]} dot>
            {talent.availability === "available"
              ? "Available"
              : talent.availability === "open"
                ? "Open"
                : "Busy"}
          </Badge>
        </div>
        <div className="mt-3 flex gap-2">
          <Button size="sm" variant="secondary" asChild className="flex-1">
            <Link href={`/client/talent/${talent.id}`}>View</Link>
          </Button>
          {onInvite && (
            <Button size="sm" onClick={onInvite} className="flex-1">
              Invite
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
