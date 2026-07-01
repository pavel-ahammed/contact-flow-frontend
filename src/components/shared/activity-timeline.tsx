import {
  CreditCard,
  Flag,
  MessageSquare,
  Milestone as MilestoneIcon,
  Settings2,
} from "lucide-react";
import { getUser } from "@/data/users";
import { cn, relativeTime } from "@/lib/utils";
import type { ActivityEntry } from "@/types";

const typeIcons = {
  milestone: MilestoneIcon,
  payment: CreditCard,
  message: MessageSquare,
  dispute: Flag,
  system: Settings2,
};

const typeTones = {
  milestone: "bg-primary-soft text-primary",
  payment: "bg-success-soft text-success",
  message: "bg-info-soft text-info",
  dispute: "bg-danger-soft text-danger",
  system: "bg-surface-muted text-muted-foreground",
};

export function ActivityTimeline({
  items,
  className,
}: {
  items: ActivityEntry[];
  className?: string;
}) {
  if (items.length === 0) {
    return (
      <p className="py-6 text-center text-sm text-muted-foreground">
        No activity yet.
      </p>
    );
  }
  return (
    <ol className={cn("relative space-y-5", className)}>
      {items.map((item, i) => {
        const type = item.type ?? "system";
        const Icon = typeIcons[type];
        const actor = getUser(item.actorId);
        return (
          <li key={item.id} className="relative flex gap-3.5">
            {i < items.length - 1 && (
              <span className="absolute left-4 top-9 h-[calc(100%-0.5rem)] w-px bg-border" />
            )}
            <span
              className={cn(
                "z-10 flex size-8 shrink-0 items-center justify-center rounded-full",
                typeTones[type],
              )}
            >
              <Icon className="size-4" />
            </span>
            <div className="min-w-0 flex-1 pt-1">
              <p className="text-sm text-foreground">
                <span className="font-medium">{actor?.name ?? "System"}</span>{" "}
                <span className="text-muted-foreground">
                  {item.action.toLowerCase()}
                </span>
              </p>
              {item.detail && (
                <p className="mt-0.5 text-sm text-muted-foreground">
                  {item.detail}
                </p>
              )}
              <p className="mt-0.5 text-xs text-subtle-foreground">
                {relativeTime(item.timestamp)}
              </p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
