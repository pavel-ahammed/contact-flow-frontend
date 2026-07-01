import type { Proposal } from "@/types";

export const proposals: Proposal[] = [
  // Project pr-1 (Treasury dashboard) — accepted by tl-1, plus competitors
  {
    id: "pp-1",
    projectId: "pr-1",
    talentId: "tl-1",
    clientId: "cl-1",
    coverLetter:
      "I've spent the last six years designing data-dense fintech dashboards, including a treasury redesign at Razorpay that lifted task success by 34%. I'd start with a focused audit of your current reconciliation flow, propose a clearer information architecture, and deliver high-fidelity Figma screens with a tight component spec your engineers can build against. I work iteratively and keep handoff frictionless.",
    amount: 12000,
    estimatedDelivery: "6 weeks",
    milestones: [
      { title: "Discovery & IA", amount: 3000, duration: "1.5 weeks" },
      { title: "High-fidelity designs", amount: 6000, duration: "3 weeks" },
      {
        title: "Component spec & handoff",
        amount: 3000,
        duration: "1.5 weeks",
      },
    ],
    answers: [
      {
        questionId: "sq-1",
        answer:
          "The Razorpay treasury redesign — measured a 34% lift in task success and 18% fewer support tickets.",
      },
      {
        questionId: "sq-2",
        answer:
          "I lean on progressive disclosure, strong typographic hierarchy, and consistent number formatting so scanning is effortless.",
      },
    ],
    attachments: [
      {
        id: "at-10",
        name: "treasury-case-study.pdf",
        size: "5.2 MB",
        type: "pdf",
        uploadedAt: "2026-05-30T09:00:00Z",
      },
    ],
    status: "accepted",
    skillMatch: 96,
    shortlisted: true,
    clientNote: "Strongest portfolio of the lot. Clear process.",
    createdAt: "2026-05-30T09:00:00Z",
  },
  {
    id: "pp-2",
    projectId: "pr-1",
    talentId: "tl-7",
    clientId: "cl-1",
    coverLetter:
      "While I'm primarily a frontend engineer, I've designed and shipped several dashboard UIs and could bring an implementation-aware perspective. Happy to collaborate closely if you'd value design that's grounded in what's buildable.",
    amount: 9500,
    estimatedDelivery: "7 weeks",
    milestones: [
      { title: "Wireframes", amount: 3500, duration: "2 weeks" },
      { title: "Final designs", amount: 6000, duration: "5 weeks" },
    ],
    answers: [
      {
        questionId: "sq-1",
        answer:
          "A merchant analytics dashboard rebuild that hit 99 Lighthouse.",
      },
      {
        questionId: "sq-2",
        answer: "I prototype with real data early to pressure-test density.",
      },
    ],
    attachments: [],
    status: "rejected",
    skillMatch: 71,
    shortlisted: false,
    createdAt: "2026-05-31T14:00:00Z",
  },

  // Project pr-2 (ledger) — accepted by tl-2
  {
    id: "pp-3",
    projectId: "pr-2",
    talentId: "tl-2",
    clientId: "cl-1",
    coverLetter:
      "I've built a production double-entry ledger handling 4M+ daily entries with strict idempotency and reconciliation. For your escrow flow I'd model accounts for client funding, platform escrow, talent pending/available, and the fee account, then expose idempotent transaction APIs keyed on operation IDs. I'll include a reconciliation report and a full test suite covering refund and partial-release edge cases.",
    amount: 21000,
    estimatedDelivery: "8 weeks",
    milestones: [
      { title: "Schema & account model", amount: 5000, duration: "2 weeks" },
      {
        title: "Transaction APIs & idempotency",
        amount: 10000,
        duration: "4 weeks",
      },
      { title: "Reconciliation & tests", amount: 6000, duration: "2 weeks" },
    ],
    answers: [
      {
        questionId: "sq-3",
        answer:
          "Built the ledger at Remote.com powering contractor payouts — immutable entries, idempotency keys, daily reconciliation.",
      },
    ],
    attachments: [],
    status: "accepted",
    skillMatch: 98,
    shortlisted: true,
    clientNote: "Exactly the background we need.",
    createdAt: "2026-05-02T10:00:00Z",
  },

  // Project pr-3 (content) — open, several proposals incl tl-3
  {
    id: "pp-4",
    projectId: "pr-3",
    talentId: "tl-3",
    clientId: "cl-2",
    coverLetter:
      "I led the repositioning of a payroll startup ahead of its Series A and own brand voice work for fintech products. For your AP launch I'd start with a messaging framework anchored on the buyer's pain, then write homepage copy, three SEO-aware long-form posts, and a launch email sequence that builds toward a clear CTA.",
    amount: 5500,
    estimatedDelivery: "3 weeks",
    milestones: [
      { title: "Messaging framework", amount: 1500, duration: "1 week" },
      { title: "Homepage + blog posts", amount: 2500, duration: "1.5 weeks" },
      { title: "Email sequence", amount: 1500, duration: "0.5 weeks" },
    ],
    answers: [
      {
        questionId: "sq-4",
        answer:
          "The payroll repositioning — new narrative, homepage, and sales deck used in the raise.",
      },
    ],
    attachments: [],
    status: "shortlisted",
    skillMatch: 93,
    shortlisted: true,
    createdAt: "2026-06-19T11:00:00Z",
  },
  {
    id: "pp-5",
    projectId: "pr-3",
    talentId: "tl-1",
    clientId: "cl-2",
    coverLetter:
      "Cross-posting from design — I also write product narratives and could pair messaging with light visual direction. If you'd value a designer-writer hybrid, I'd love to talk.",
    amount: 6000,
    estimatedDelivery: "3 weeks",
    milestones: [{ title: "Full scope", amount: 6000, duration: "3 weeks" }],
    answers: [
      {
        questionId: "sq-4",
        answer: "Product narrative work for several fintech launches.",
      },
    ],
    attachments: [],
    status: "viewed",
    skillMatch: 64,
    shortlisted: false,
    createdAt: "2026-06-20T09:00:00Z",
  },

  // Project pr-4 (mobile) — submitted by tl-5
  {
    id: "pp-6",
    projectId: "pr-4",
    talentId: "tl-5",
    clientId: "cl-3",
    coverLetter:
      "I build offline-first Flutter apps and recently shipped one syncing 10k records with conflict resolution. I'd set up a clean architecture, wire push notifications, and obsess over the small interactions so the habit-tracking flow feels effortless. Designs being ready means I can move fast.",
    amount: 13000,
    estimatedDelivery: "9 weeks",
    milestones: [
      {
        title: "Architecture & core screens",
        amount: 4500,
        duration: "3 weeks",
      },
      {
        title: "Offline sync & notifications",
        amount: 5000,
        duration: "4 weeks",
      },
      { title: "Polish & store submission", amount: 3500, duration: "2 weeks" },
    ],
    answers: [
      {
        questionId: "sq-5",
        answer: "An offline-first field app on both stores.",
      },
      {
        questionId: "sq-6",
        answer:
          "Last-write-wins with a per-record version vector and a manual merge fallback for conflicts.",
      },
    ],
    attachments: [],
    status: "interviewing",
    skillMatch: 91,
    shortlisted: true,
    createdAt: "2026-06-23T13:00:00Z",
  },

  // Project pr-5 (fraud model) — submitted by tl-6
  {
    id: "pp-7",
    projectId: "pr-5",
    talentId: "tl-6",
    clientId: "cl-4",
    coverLetter:
      "I shipped a fraud scoring pipeline at Rappi that cut false positives 40%. For claims, I'd start with exploratory analysis on the de-identified data, build a gradient-boosted baseline with strong feature engineering, then package it with monitoring so your platform team can deploy with confidence.",
    amount: 95,
    estimatedDelivery: "12 weeks",
    milestones: [
      { title: "EDA & baseline model", amount: 0, duration: "4 weeks" },
      { title: "Model hardening & packaging", amount: 0, duration: "5 weeks" },
      { title: "Monitoring & docs", amount: 0, duration: "3 weeks" },
    ],
    answers: [
      {
        questionId: "sq-7",
        answer:
          "The Rappi fraud model — 40% fewer false positives, deployed with drift monitoring.",
      },
    ],
    attachments: [],
    status: "submitted",
    skillMatch: 94,
    shortlisted: false,
    createdAt: "2026-06-16T15:00:00Z",
  },

  // Project pr-6 (frontend) — accepted-ish, in_review, tl-7
  {
    id: "pp-8",
    projectId: "pr-6",
    talentId: "tl-7",
    clientId: "cl-2",
    coverLetter:
      "Performance and accessibility are exactly what I optimise for. I'd rebuild the dashboard against your design system, integrate the (mocked) GraphQL layer cleanly, and ship typed, tested components. I recently rebuilt a marketing site to a 99 Lighthouse score and bring the same rigor to app work.",
    amount: 15000,
    estimatedDelivery: "8 weeks",
    milestones: [
      { title: "Foundations & layout", amount: 4000, duration: "2 weeks" },
      { title: "Charts & filters", amount: 7000, duration: "4 weeks" },
      { title: "Polish & tests", amount: 4000, duration: "2 weeks" },
    ],
    answers: [
      {
        questionId: "sq-8",
        answer:
          "An Adyen merchant dashboard module and a 99-Lighthouse marketing rebuild.",
      },
    ],
    attachments: [],
    status: "shortlisted",
    skillMatch: 95,
    shortlisted: true,
    createdAt: "2026-06-11T10:00:00Z",
  },

  // Talent tl-1 own proposals across projects (for "My proposals" view) — already pp-1, pp-5
  // Add a draft + withdrawn for richer talent view
  {
    id: "pp-9",
    projectId: "pr-6",
    talentId: "tl-1",
    clientId: "cl-2",
    coverLetter:
      "Draft — exploring whether to pitch a design-led angle on this rebuild.",
    amount: 0,
    estimatedDelivery: "",
    milestones: [],
    answers: [],
    attachments: [],
    status: "draft",
    skillMatch: 58,
    shortlisted: false,
    createdAt: "2026-06-27T09:00:00Z",
  },
  {
    id: "pp-10",
    projectId: "pr-4",
    talentId: "tl-1",
    clientId: "cl-3",
    coverLetter:
      "I withdrew this proposal after taking on the Northwind treasury contract — happy to revisit once that wraps.",
    amount: 7000,
    estimatedDelivery: "6 weeks",
    milestones: [
      { title: "Design support", amount: 7000, duration: "6 weeks" },
    ],
    answers: [],
    attachments: [],
    status: "withdrawn",
    skillMatch: 60,
    shortlisted: false,
    createdAt: "2026-06-05T09:00:00Z",
  },
];

export function getProposalsByProject(projectId: string) {
  return proposals.filter((p) => p.projectId === projectId);
}

export function getProposalsByTalent(talentId: string) {
  return proposals.filter((p) => p.talentId === talentId);
}

export function getProposal(id: string) {
  return proposals.find((p) => p.id === id);
}
