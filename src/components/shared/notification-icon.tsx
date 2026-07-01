import {
  Bell,
  Briefcase,
  CreditCard,
  FileText,
  Gavel,
  MessageSquare,
  Milestone,
  Star,
  Wallet,
} from "lucide-react";
import type { NotificationType } from "@/types";

const map: Record<NotificationType, { icon: typeof Bell; tone: string }> = {
  proposal: { icon: FileText, tone: "bg-info-soft text-info" },
  contract: { icon: Briefcase, tone: "bg-primary-soft text-primary" },
  milestone: { icon: Milestone, tone: "bg-primary-soft text-primary" },
  payment: { icon: CreditCard, tone: "bg-success-soft text-success" },
  message: { icon: MessageSquare, tone: "bg-info-soft text-info" },
  dispute: { icon: Gavel, tone: "bg-danger-soft text-danger" },
  withdrawal: { icon: Wallet, tone: "bg-warning-soft text-warning" },
  system: { icon: Bell, tone: "bg-surface-muted text-muted-foreground" },
  review: { icon: Star, tone: "bg-accent-soft text-accent" },
};

export function notificationIcon(type: NotificationType) {
  const { icon: Icon, tone } = map[type];
  return (
    <span
      className={`flex size-8 shrink-0 items-center justify-center rounded-lg ${tone}`}
    >
      <Icon className="size-4" />
    </span>
  );
}
