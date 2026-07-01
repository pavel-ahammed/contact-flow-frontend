"use client";

import { notFound, useParams } from "next/navigation";
import { DisputeDetail } from "@/components/disputes/dispute-detail";
import { useSession } from "@/components/providers/session-provider";
import { PageHeader } from "@/components/shared/page-header";
import { getDispute } from "@/data/disputes";

export default function DisputeDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const { role } = useSession();
  const dispute = getDispute(id);
  if (!dispute) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Dispute ${dispute.reference}`}
        breadcrumbs={[
          { label: "Disputes", href: "/disputes" },
          { label: dispute.reference },
        ]}
      />
      <DisputeDetail
        dispute={dispute}
        role={role === "admin" ? "admin" : role}
      />
    </div>
  );
}
