"use client";

import { notFound, useParams } from "next/navigation";
import { DisputeDetail } from "@/components/disputes/dispute-detail";
import { PageHeader } from "@/components/shared/page-header";
import { getDispute } from "@/data/disputes";

export default function AdminDisputeDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const dispute = getDispute(id);
  if (!dispute) notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Dispute ${dispute.reference}`}
        breadcrumbs={[
          { label: "Admin", href: "/admin" },
          { label: "Disputes", href: "/admin/disputes" },
          { label: dispute.reference },
        ]}
      />
      <DisputeDetail dispute={dispute} role="admin" />
    </div>
  );
}
