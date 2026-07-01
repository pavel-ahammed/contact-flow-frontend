"use client";

import { notFound, useParams } from "next/navigation";
import { useDemoState } from "@/components/providers/demo-state-provider";
import { PageHeader } from "@/components/shared/page-header";
import { TalentProfile } from "@/components/talent/talent-profile";
import { getUser } from "@/data/users";

export default function ClientTalentProfilePage() {
  const { id } = useParams<{ id: string }>();
  const { isSavedTalent, toggleSavedTalent } = useDemoState();
  const talent = getUser(id);
  if (!talent || talent.role !== "talent") notFound();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Talent profile"
        breadcrumbs={[
          { label: "Client", href: "/client" },
          { label: "Find Talent", href: "/client/talent" },
          { label: talent.name },
        ]}
      />
      <TalentProfile
        talent={talent}
        saved={isSavedTalent(talent.id)}
        onToggleSave={() => toggleSavedTalent(talent.id)}
      />
    </div>
  );
}
