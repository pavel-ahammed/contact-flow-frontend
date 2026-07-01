"use client";

import { MethodManager } from "@/components/payments/method-manager";
import { useSession } from "@/components/providers/session-provider";
import { PageHeader } from "@/components/shared/page-header";
import { getPaymentMethods } from "@/data/transactions";

export default function PaymentMethodsPage() {
  const { user } = useSession();
  const methods = getPaymentMethods(user.id);
  return (
    <div className="space-y-6">
      <PageHeader
        title="Payment methods"
        description="Manage the cards and accounts you use to fund projects."
        breadcrumbs={[
          { label: "Wallet", href: "/wallet" },
          { label: "Payment methods" },
        ]}
      />
      <MethodManager
        initial={methods.length ? methods : getPaymentMethods("cl-1")}
        kind="payment"
      />
    </div>
  );
}
