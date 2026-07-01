import type { BadgeTone } from "@/components/ui/badge";

interface StatusMeta {
  label: string;
  tone: BadgeTone;
}

export const statusConfig: Record<string, StatusMeta> = {
  // Projects
  draft: { label: "Draft", tone: "neutral" },
  open: { label: "Open", tone: "info" },
  in_review: { label: "In review", tone: "warning" },
  in_progress: { label: "In progress", tone: "primary" },
  completed: { label: "Completed", tone: "success" },
  cancelled: { label: "Cancelled", tone: "neutral" },
  archived: { label: "Archived", tone: "neutral" },

  // Proposals
  submitted: { label: "Submitted", tone: "info" },
  viewed: { label: "Viewed", tone: "neutral" },
  shortlisted: { label: "Shortlisted", tone: "accent" },
  interviewing: { label: "Interviewing", tone: "primary" },
  accepted: { label: "Accepted", tone: "success" },
  rejected: { label: "Rejected", tone: "danger" },
  withdrawn: { label: "Withdrawn", tone: "neutral" },

  // Contracts
  awaiting_acceptance: { label: "Awaiting acceptance", tone: "warning" },
  awaiting_funding: { label: "Awaiting funding", tone: "warning" },
  active: { label: "Active", tone: "primary" },
  paused: { label: "Paused", tone: "neutral" },
  disputed: { label: "Disputed", tone: "danger" },

  // Milestones
  funded: { label: "Funded", tone: "info" },
  revision_requested: { label: "Revision requested", tone: "warning" },
  approved: { label: "Approved", tone: "success" },
  released: { label: "Released", tone: "success" },
  refunded: { label: "Refunded", tone: "neutral" },

  // Transactions
  pending: { label: "Pending", tone: "warning" },
  processing: { label: "Processing", tone: "info" },
  failed: { label: "Failed", tone: "danger" },

  // Withdrawals
  under_review: { label: "Under review", tone: "warning" },

  // Disputes
  evidence_requested: { label: "Evidence requested", tone: "warning" },
  resolution_proposed: { label: "Resolution proposed", tone: "info" },
  resolved: { label: "Resolved", tone: "success" },
  closed: { label: "Closed", tone: "neutral" },

  // Users
  suspended: { label: "Suspended", tone: "danger" },
  restricted: { label: "Restricted", tone: "warning" },
  deactivated: { label: "Deactivated", tone: "neutral" },

  // Verification
  verified: { label: "Verified", tone: "success" },
  unverified: { label: "Unverified", tone: "neutral" },

  // Reports
  new: { label: "New", tone: "info" },
  reviewing: { label: "Reviewing", tone: "warning" },
  actioned: { label: "Actioned", tone: "success" },
  dismissed: { label: "Dismissed", tone: "neutral" },

  // Priority
  low: { label: "Low", tone: "neutral" },
  medium: { label: "Medium", tone: "warning" },
  high: { label: "High", tone: "danger" },
  urgent: { label: "Urgent", tone: "danger" },
};

export function getStatusMeta(status: string): StatusMeta {
  return (
    statusConfig[status] ?? {
      label: status.replace(/_/g, " "),
      tone: "neutral" as BadgeTone,
    }
  );
}

export const transactionTypeLabels: Record<string, string> = {
  deposit: "Deposit",
  escrow_funding: "Escrow funding",
  milestone_release: "Milestone release",
  refund: "Refund",
  platform_fee: "Platform fee",
  withdrawal: "Withdrawal",
  adjustment: "Adjustment",
};

export const notificationTypeLabels: Record<string, string> = {
  proposal: "Proposals",
  contract: "Contracts",
  milestone: "Milestones",
  payment: "Payments",
  message: "Messages",
  dispute: "Disputes",
  withdrawal: "Withdrawals",
  system: "System",
  review: "Reviews",
};
