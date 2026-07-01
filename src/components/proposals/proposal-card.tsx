"use client";

import { Bookmark, Clock, MessageSquare } from "lucide-react";
import Link from "next/link";
import { MoneyDisplay } from "@/components/shared/money-display";
import { RatingDisplay } from "@/components/shared/rating-display";
import { StatusBadge } from "@/components/shared/status-badge";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { getUser } from "@/data/users";
import { cn, truncate } from "@/lib/utils";
import type { Proposal } from "@/types";

export function ProposalCard({
  proposal,
  shortlisted,
  onToggleShortlist,
  onHire,
  onReject,
}: {
  proposal: Proposal;
  shortlisted?: boolean;
  onToggleShortlist?: () => void;
  onHire?: () => void;
  onReject?: () => void;
}) {
  const talent = getUser(proposal.talentId);
  if (!talent) return null;

  return (
    <Card className="flex flex-col p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <Avatar
            name={talent.name}
            color={talent.avatarColor}
            size="md"
            online={talent.online}
          />
          <div>
            <Link
              href={`/client/talent/${talent.id}`}
              className="text-sm font-semibold text-foreground hover:text-primary"
            >
              {talent.name}
            </Link>
            <p className="text-xs text-muted-foreground">{talent.title}</p>
            <div className="mt-1 flex items-center gap-2">
              <RatingDisplay
                rating={talent.rating ?? 0}
                count={talent.reviewCount}
              />
            </div>
          </div>
        </div>
        {onToggleShortlist && (
          <button
            type="button"
            aria-label={shortlisted ? "Remove from shortlist" : "Shortlist"}
            onClick={onToggleShortlist}
            className={cn(
              "rounded-md p-1.5 transition-colors",
              shortlisted
                ? "text-accent"
                : "text-subtle-foreground hover:text-foreground",
            )}
          >
            <Bookmark
              className={cn("size-4.5", shortlisted && "fill-current")}
            />
          </button>
        )}
      </div>

      <p className="mt-3 line-clamp-2 flex-1 text-sm text-muted-foreground">
        {truncate(proposal.coverLetter, 160)}
      </p>

      <div className="mt-4 grid grid-cols-3 gap-2 rounded-lg border border-border bg-surface-muted/40 p-3 text-center">
        <div>
          <MoneyDisplay amount={proposal.amount} size="sm" />
          <p className="text-xs text-muted-foreground">Bid</p>
        </div>
        <div className="border-x border-border">
          <p className="text-sm font-semibold text-foreground">
            {proposal.estimatedDelivery || "—"}
          </p>
          <p className="text-xs text-muted-foreground">Delivery</p>
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            {proposal.skillMatch}%
          </p>
          <p className="text-xs text-muted-foreground">Match</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <StatusBadge status={proposal.status} />
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Clock className="size-3.5" /> {talent.completedContracts} contracts
        </span>
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
        <Button size="sm" variant="secondary" asChild className="flex-1">
          <Link href={`/client/proposals/${proposal.id}`}>View proposal</Link>
        </Button>
        {onReject && (
          <Button size="sm" variant="ghost" onClick={onReject}>
            Reject
          </Button>
        )}
        {onHire && (
          <Button size="sm" onClick={onHire}>
            Hire
          </Button>
        )}
        {!onHire && (
          <Button size="icon-sm" variant="ghost" aria-label="Message" asChild>
            <Link href="/messages">
              <MessageSquare className="size-4" />
            </Link>
          </Button>
        )}
      </div>
      {proposal.shortlisted && (
        <Badge tone="accent" className="mt-2 self-start">
          Shortlisted
        </Badge>
      )}
    </Card>
  );
}
