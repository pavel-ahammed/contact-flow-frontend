// Predefined mock AI responses for the frontend-only AI assistant features.

export const requirementAnalysis = {
  complexityScore: 72,
  recommendedBudget: { min: 9000, max: 15000 },
  missingRequirements: [
    "No acceptance criteria for the final designs are defined.",
    "Target breakpoints (mobile / tablet) aren't specified.",
    "Handoff format (Figma, tokens, Storybook) is unstated.",
  ],
  suggestedSkills: ["Design Systems", "Data Visualization", "Accessibility"],
  suggestedMilestones: [
    {
      title: "Discovery & IA",
      rationale: "De-risk direction before high-fidelity work.",
    },
    {
      title: "High-fidelity designs",
      rationale: "Core deliverable; fund once direction is locked.",
    },
    {
      title: "Component spec & handoff",
      rationale: "Ensure engineering can build without rework.",
    },
  ],
  risks: [
    {
      level: "medium" as const,
      text: "Dense financial data can balloon scope without a clear IA gate.",
    },
    {
      level: "low" as const,
      text: "No stated review SLA — approvals may slow milestones.",
    },
  ],
};

export const proposalDraft = {
  tones: ["Professional", "Friendly", "Concise", "Persuasive"],
  generated: (tone: string) =>
    `Hi there,\n\nI'm excited about this project. With deep experience in this exact problem space, I'd approach it in three clear phases — discovery, execution, and handoff — keeping you in the loop with regular check-ins.\n\nIn the first phase I'd align on goals and constraints, then move quickly into focused execution with measurable checkpoints. My priority is delivering work that's not just polished but genuinely moves your metrics.\n\nI'd love to discuss the specifics. I'm confident I can deliver this on time and to a high standard.\n\nBest regards${tone === "Friendly" ? " — looking forward to working together!" : ","}`,
};

export const contractRiskAnalysis = {
  overall: "moderate" as const,
  checks: [
    {
      label: "Scope clarity",
      status: "good" as const,
      note: "Deliverables are itemised and specific.",
    },
    {
      label: "Deadline risk",
      status: "warning" as const,
      note: "Final milestone has a tight 1.5-week window.",
    },
    {
      label: "Payment balance",
      status: "good" as const,
      note: "Milestone amounts are evenly distributed.",
    },
    {
      label: "Acceptance criteria",
      status: "warning" as const,
      note: "No explicit acceptance criteria on milestone 2.",
    },
    {
      label: "Revision policy",
      status: "good" as const,
      note: "2 rounds per milestone is clearly stated.",
    },
  ],
  recommendations: [
    "Add explicit acceptance criteria to the high-fidelity designs milestone.",
    "Consider extending the handoff milestone by a few days to reduce deadline risk.",
  ],
};

export const messageSummary = {
  keyDecisions: [
    "Idempotency keys will be global with a contract reference.",
    "Reconciliation table row height increased; compact toggle added.",
  ],
  openQuestions: ["Are push notifications in scope for milestone 2 or polish?"],
  deadlineChanges: ["Ledger transaction API milestone confirmed for July 5."],
  agreedDeliverables: [
    "IA proposal",
    "High-fidelity designs v2",
    "Component spec",
  ],
  nextActions: [
    "Client to review high-fidelity designs v2.",
    "Talent to begin refund-path implementation.",
  ],
};
