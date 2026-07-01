"use client";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { TalentProfile } from "@/components/talent/talent-profile";
import { Button } from "@/components/ui/button";
import { getUserOrThrow } from "@/data/users";

export default function TalentProfilePreviewPage() {
  const talent = getUserOrThrow("tl-1");
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Button variant="ghost" asChild>
          <Link href="/talent/profile">
            <ArrowLeft className="size-4" /> Back to editing
          </Link>
        </Button>
      </div>
      <TalentProfile talent={talent} preview />
    </div>
  );
}
