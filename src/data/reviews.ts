import type { Review } from "@/types";

export const reviews: Review[] = [
  {
    id: "rv-1",
    contractId: "ct-3",
    authorId: "cl-1",
    targetId: "tl-4",
    rating: 5,
    public:
      "Eitan transformed our platform reliability and cut our cloud bill by 28%. Clear communication, excellent documentation. Would hire again instantly.",
    private: "Genuinely senior. Pushed back where it mattered.",
    tags: ["On time", "Great communication", "Expert"],
    createdAt: "2026-05-29T09:00:00Z",
  },
  {
    id: "rv-2",
    contractId: "ct-3",
    authorId: "tl-4",
    targetId: "cl-1",
    rating: 5,
    public:
      "Northwind is a model client — clear scope, fast approvals, prompt funding. A pleasure throughout.",
    tags: ["Clear scope", "Pays promptly"],
    createdAt: "2026-05-29T10:00:00Z",
  },
  {
    id: "rv-3",
    contractId: "ct-1",
    authorId: "cl-1",
    targetId: "tl-1",
    rating: 5,
    public:
      "Priya's discovery work was outstanding — sharp thinking and beautiful execution. The IA proposal alone was worth it.",
    tags: ["Expert", "Great communication"],
    createdAt: "2026-06-19T09:00:00Z",
  },
  {
    id: "rv-4",
    contractId: "ct-2",
    authorId: "cl-1",
    targetId: "tl-2",
    rating: 5,
    public:
      "Tomás knows payments deeply. The ledger design was rigorous and well-tested.",
    tags: ["Expert", "High quality"],
    createdAt: "2026-05-27T10:00:00Z",
  },
];

export function getReviewsForUser(userId: string) {
  return reviews.filter((r) => r.targetId === userId);
}

export const REVIEW_TAGS = [
  "On time",
  "Great communication",
  "Expert",
  "High quality",
  "Clear scope",
  "Pays promptly",
  "Responsive",
  "Would hire again",
  "Exceeded expectations",
];
