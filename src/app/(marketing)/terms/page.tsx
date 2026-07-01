import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      updated="June 1, 2026"
      intro="These terms govern your use of the ContractFlow platform. By creating an account you agree to the terms set out below."
      sections={[
        {
          heading: "Acceptance of terms",
          body: [
            "By accessing or using ContractFlow, you agree to be bound by these Terms of Service and our Privacy Policy.",
            "If you are using the platform on behalf of an organisation, you represent that you have authority to bind that organisation.",
          ],
        },
        {
          heading: "Accounts and roles",
          body: [
            "You may use the platform as a client, talent, or, where authorised, an administrator.",
            "You are responsible for keeping your credentials secure and for all activity that occurs under your account.",
          ],
        },
        {
          heading: "Projects and proposals",
          body: [
            "Clients may post projects and invite talent. Talent may submit proposals describing scope, price, and timeline.",
            "All posted content must be accurate and must not misrepresent the work, budget, or parties involved.",
          ],
        },
        {
          heading: "Contracts and milestones",
          body: [
            "A contract sets out the agreed scope, deliverables, milestones, and revision policy between a client and talent.",
            "Milestones may be funded into escrow and released upon approval in accordance with the agreed terms.",
          ],
        },
        {
          heading: "Payments and escrow",
          body: [
            "Funds held in escrow remain allocated to the relevant milestone until released, refunded, or otherwise resolved.",
            "A platform fee applies to released milestones as described on the pricing page.",
          ],
        },
        {
          heading: "Withdrawals",
          body: [
            "Talent may withdraw available balances to verified payout methods, subject to review and applicable processing times and fees.",
          ],
        },
        {
          heading: "Disputes",
          body: [
            "Either party may open a dispute tied to a contract or milestone. Disputes are resolved based on submitted evidence.",
            "Administrators may request evidence, propose resolutions, and issue full or partial releases or refunds.",
          ],
        },
        {
          heading: "Prohibited conduct",
          body: [
            "You may not use the platform for unlawful purposes, to circumvent fees, or to harass other members.",
            "We may suspend or restrict accounts that violate these terms.",
          ],
        },
        {
          heading: "Limitation of liability",
          body: [
            "The platform is provided on an as-is basis. To the maximum extent permitted by law, we are not liable for indirect or consequential damages.",
          ],
        },
        {
          heading: "Changes to these terms",
          body: [
            "We may update these terms from time to time. Material changes will be communicated through the platform.",
          ],
        },
      ]}
    />
  );
}
