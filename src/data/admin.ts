import type { AdminNote, AuditEntry, Report } from "@/types";

export const reports: Report[] = [
  {
    id: "rp-1",
    type: "project",
    targetId: "pr-7",
    targetLabel: "Product explainer film for SaaS launch",
    category: "Misleading scope",
    reason: "Budget seems inconsistent with described deliverables.",
    reportedBy: "tl-8",
    priority: "medium",
    status: "new",
    createdAt: "2026-06-26T12:00:00Z",
  },
  {
    id: "rp-2",
    type: "user",
    targetId: "cl-5",
    targetLabel: "Wendell Park (Gridcove)",
    category: "Payment risk",
    reason: "Multiple chargebacks reported by talent.",
    reportedBy: "tl-9",
    priority: "high",
    status: "reviewing",
    createdAt: "2026-06-23T09:00:00Z",
  },
  {
    id: "rp-3",
    type: "message",
    targetId: "cv-4",
    targetLabel: "Conversation: Brand Messaging",
    category: "Harassment",
    reason: "Aggressive tone reported during dispute.",
    reportedBy: "tl-3",
    priority: "low",
    status: "dismissed",
    createdAt: "2026-06-25T13:00:00Z",
  },
  {
    id: "rp-4",
    type: "user",
    targetId: "tl-9",
    targetLabel: "Mateusz Kowalski",
    category: "Quality concerns",
    reason: "Delivered work failed acceptance on two contracts.",
    reportedBy: "cl-5",
    priority: "high",
    status: "actioned",
    createdAt: "2026-06-18T09:00:00Z",
  },
];

export const auditLog: AuditEntry[] = [
  {
    id: "au-1",
    actorId: "ad-1",
    action: "Suspended user",
    target: "Mateusz Kowalski (tl-9)",
    timestamp: "2026-06-19T10:00:00Z",
  },
  {
    id: "au-2",
    actorId: "ad-1",
    action: "Restricted user",
    target: "Wendell Park (cl-5)",
    timestamp: "2026-06-23T11:00:00Z",
  },
  {
    id: "au-3",
    actorId: "ad-2",
    action: "Approved withdrawal",
    target: "WD-4471 ($2,000)",
    timestamp: "2026-06-26T14:00:00Z",
  },
  {
    id: "au-4",
    actorId: "ad-1",
    action: "Assigned dispute",
    target: "DSP-2041",
    timestamp: "2026-06-26T11:00:00Z",
  },
  {
    id: "au-5",
    actorId: "ad-2",
    action: "Flagged withdrawal",
    target: "WD-4468 ($8,000)",
    timestamp: "2026-06-28T15:00:00Z",
  },
  {
    id: "au-6",
    actorId: "ad-1",
    action: "Verified user",
    target: "Tomás Whitfield (tl-2)",
    timestamp: "2026-05-01T09:00:00Z",
  },
];

export const userAdminNotes: Record<string, AdminNote[]> = {
  "cl-5": [
    {
      id: "an-1",
      authorId: "ad-1",
      body: "Payment verification failed twice. Restricted pending updated documents.",
      createdAt: "2026-06-23T11:05:00Z",
    },
  ],
  "tl-9": [
    {
      id: "an-2",
      authorId: "ad-1",
      body: "Two contracts failed acceptance. Suspended for 30 days pending review.",
      createdAt: "2026-06-19T10:05:00Z",
    },
  ],
};

export const highPriorityAlerts = [
  {
    id: "al-1",
    level: "danger" as const,
    title: "Urgent dispute unassigned action",
    detail:
      "DSP-2050 ($1,800) is awaiting evidence and involves a suspended account.",
    href: "/admin/disputes/dp-3",
  },
  {
    id: "al-2",
    level: "warning" as const,
    title: "Withdrawal flagged medium risk",
    detail: "WD-4468 ($8,000) exceeds account history threshold.",
    href: "/admin/withdrawals/wd-4",
  },
  {
    id: "al-3",
    level: "warning" as const,
    title: "Reported project pending review",
    detail: "“Product explainer film” flagged for misleading scope.",
    href: "/admin/reports",
  },
];

export const adminQuickStats = [
  { label: "Pending KYC", value: 18 },
  { label: "Failed payments (24h)", value: 3 },
  { label: "New reports", value: 2 },
  { label: "Withdrawals to process", value: 5 },
];

export const platformSettings = {
  platformFeePct: 10,
  minWithdrawal: 50,
  maxWithdrawal: 25000,
  withdrawalHoldDays: 5,
  currencies: ["USD", "EUR", "GBP", "INR", "BRL"],
  categories: [
    "Design",
    "Frontend Development",
    "Backend Development",
    "Mobile Development",
    "Data Science",
    "DevOps",
    "Writing",
    "Motion Design",
    "Marketing",
  ],
  featureFlags: [
    {
      id: "ff-1",
      name: "AI Proposal Assistant",
      description: "Lets talent draft proposals with AI help.",
      enabled: true,
    },
    {
      id: "ff-2",
      name: "Project Requirement Analyzer",
      description: "AI analysis when clients post projects.",
      enabled: true,
    },
    {
      id: "ff-3",
      name: "Contract Risk Analysis",
      description: "Flags risky contract terms before acceptance.",
      enabled: true,
    },
    {
      id: "ff-4",
      name: "Message Summaries",
      description: "AI summaries of contract conversations.",
      enabled: false,
    },
    {
      id: "ff-5",
      name: "Instant Withdrawals",
      description: "Allows verified talent to withdraw instantly.",
      enabled: false,
    },
  ],
  maintenanceMode: false,
};
