"use client";

import { useSession } from "@/components/providers/session-provider";
import { disputes, getDisputesByUser } from "@/data/disputes";
import { getConversationsByUser } from "@/data/messages";
import { withdrawals } from "@/data/withdrawals";

export function useBadgeCounts(): Record<string, number> {
  const { role, user } = useSession();

  if (role === "admin") {
    return {
      disputes: disputes.filter(
        (d) => !["resolved", "closed"].includes(d.status),
      ).length,
      withdrawals: withdrawals.filter((w) =>
        ["pending", "under_review", "approved"].includes(w.status),
      ).length,
      messages: 0,
    };
  }

  const messages = getConversationsByUser(user.id).reduce(
    (sum, c) => sum + c.unread,
    0,
  );
  const userDisputes = getDisputesByUser(user.id).filter(
    (d) => !["resolved", "closed"].includes(d.status),
  ).length;

  return { messages, disputes: userDisputes, withdrawals: 0 };
}
