import type { Dispute } from "@/types";

export const disputes: Dispute[] = [
  {
    id: "dp-1",
    reference: "DSP-2041",
    contractId: "ct-5",
    milestoneId: "ms-13",
    raisedBy: "tl-3",
    clientId: "cl-2",
    talentId: "tl-3",
    reason: "Disagreement over revision scope",
    description:
      "I delivered the messaging framework (approved and released) and two full revisions of the homepage and blog content against the original brief, which specified a 'confident, professional' voice. The client is now requesting a substantially different, more casual tone that goes beyond the agreed scope. I'm requesting release of the milestone or a fair partial resolution.",
    requestedResolution:
      "Full release of the $2,500 milestone, or a 70/30 split reflecting the work delivered.",
    amount: 2500,
    status: "under_review",
    priority: "high",
    assignedAdminId: "ad-1",
    evidence: [
      {
        id: "ev-1",
        submittedBy: "tl-3",
        description:
          "Original brief specifying the requested tone, plus both revision deliverables.",
        attachments: [
          {
            id: "da-1",
            name: "original-brief.pdf",
            size: "640 KB",
            type: "pdf",
            uploadedAt: "2026-06-25T12:10:00Z",
          },
          {
            id: "da-2",
            name: "homepage-v2.docx",
            size: "88 KB",
            type: "doc",
            uploadedAt: "2026-06-25T12:10:00Z",
          },
        ],
        createdAt: "2026-06-25T12:10:00Z",
      },
      {
        id: "ev-2",
        submittedBy: "cl-2",
        description:
          "Examples of our brand voice from existing channels showing the casual tone we expected.",
        attachments: [
          {
            id: "da-3",
            name: "brand-voice-examples.pdf",
            size: "1.2 MB",
            type: "pdf",
            uploadedAt: "2026-06-26T09:00:00Z",
          },
        ],
        createdAt: "2026-06-26T09:00:00Z",
      },
    ],
    timeline: [
      {
        id: "dt-1",
        actorId: "tl-3",
        action: "Opened dispute",
        timestamp: "2026-06-25T12:05:00Z",
        type: "dispute",
      },
      {
        id: "dt-2",
        actorId: "cl-2",
        action: "Submitted evidence",
        timestamp: "2026-06-26T09:00:00Z",
        type: "dispute",
      },
      {
        id: "dt-3",
        actorId: "ad-1",
        action: "Assigned to review",
        timestamp: "2026-06-26T11:00:00Z",
        type: "system",
      },
      {
        id: "dt-4",
        actorId: "ad-1",
        action: "Requested clarifying evidence from client",
        timestamp: "2026-06-27T10:00:00Z",
        type: "dispute",
      },
    ],
    createdAt: "2026-06-25T12:05:00Z",
  },
  {
    id: "dp-2",
    reference: "DSP-2038",
    contractId: "ct-2",
    raisedBy: "cl-1",
    clientId: "cl-1",
    talentId: "tl-2",
    reason: "Delayed delivery",
    description:
      "A scoping disagreement on the transaction API milestone — resolved amicably after a call. Kept here as a record.",
    requestedResolution: "Adjusted timeline, no financial change.",
    amount: 10000,
    status: "resolved",
    priority: "low",
    assignedAdminId: "ad-1",
    evidence: [],
    timeline: [
      {
        id: "dt-5",
        actorId: "cl-1",
        action: "Opened dispute",
        timestamp: "2026-06-10T09:00:00Z",
        type: "dispute",
      },
      {
        id: "dt-6",
        actorId: "ad-1",
        action: "Proposed resolution",
        timestamp: "2026-06-11T10:00:00Z",
        type: "dispute",
      },
      {
        id: "dt-7",
        actorId: "cl-1",
        action: "Accepted resolution",
        timestamp: "2026-06-11T14:00:00Z",
        type: "dispute",
      },
      {
        id: "dt-8",
        actorId: "ad-1",
        action: "Closed dispute",
        timestamp: "2026-06-11T14:05:00Z",
        type: "system",
      },
    ],
    proposedResolution:
      "Extend milestone deadline by 10 days; no change to amounts.",
    finalResolution: "Timeline extended by 10 days. Both parties satisfied.",
    createdAt: "2026-06-10T09:00:00Z",
  },
  {
    id: "dp-3",
    reference: "DSP-2050",
    contractId: "ct-4",
    raisedBy: "cl-5",
    clientId: "cl-5",
    talentId: "tl-9",
    reason: "Work not as described",
    description:
      "Client reports the delivered automation suite does not run against the agreed environment. Talent account is also under a separate suspension review.",
    requestedResolution: "Full refund.",
    amount: 1800,
    status: "evidence_requested",
    priority: "urgent",
    assignedAdminId: "ad-1",
    evidence: [],
    timeline: [
      {
        id: "dt-9",
        actorId: "cl-5",
        action: "Opened dispute",
        timestamp: "2026-06-22T09:00:00Z",
        type: "dispute",
      },
      {
        id: "dt-10",
        actorId: "ad-1",
        action: "Requested evidence from both parties",
        timestamp: "2026-06-23T09:00:00Z",
        type: "dispute",
      },
    ],
    createdAt: "2026-06-22T09:00:00Z",
  },
];

export function getDisputesByUser(userId: string) {
  return disputes.filter((d) => d.clientId === userId || d.talentId === userId);
}

export function getDispute(id: string) {
  return disputes.find((d) => d.id === id);
}

export const DISPUTE_REASONS = [
  "Work not as described",
  "Delayed delivery",
  "Disagreement over revision scope",
  "Quality below expectations",
  "Scope creep",
  "Non-responsive party",
  "Payment issue",
  "Other",
];
