"use client";

import { MethodManager } from "@/components/payments/method-manager";
import { useSession } from "@/components/providers/session-provider";
import { PageHeader } from "@/components/shared/page-header";
import { getPaymentMethods } from "@/data/transactions";

export default function WithdrawalMethodsPage() {
  const { user } = useSession();
  const methods = getPaymentMethods(user.id).filter((m) => m.type !== "card");
  return (
    <div className="space-y-6">
      <PageHeader
        title="Withdrawal methods"
        description="Manage the bank and mobile accounts you withdraw to."
        breadcrumbs={[
          { label: "Wallet", href: "/wallet" },
          { label: "Withdrawal methods" },
        ]}
      />
      <MethodManager
        initial={methods.length ? methods : getPaymentMethods("tl-1")}
        kind="withdrawal"
      />
    </div>
  );
}
