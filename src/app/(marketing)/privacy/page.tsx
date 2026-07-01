import type { Metadata } from "next";
import { LegalPage } from "@/components/marketing/legal-page";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="June 1, 2026"
      intro="This policy explains what information ContractFlow collects, how it is used, and the controls you have over your data."
      sections={[
        {
          heading: "Information we collect",
          body: [
            "We collect account information you provide (such as name, email, and profile details), and activity generated as you use the platform.",
            "For payments and withdrawals, we collect the details needed to process and verify transactions.",
          ],
        },
        {
          heading: "How we use information",
          body: [
            "We use your information to operate the platform, match clients and talent, process payments, prevent fraud, and improve the product.",
            "We do not sell your personal information.",
          ],
        },
        {
          heading: "Sharing",
          body: [
            "Information is shared between contract parties as necessary to perform a contract.",
            "We may share information with service providers who help us operate the platform under appropriate safeguards.",
          ],
        },
        {
          heading: "Your controls",
          body: [
            "Privacy settings let you control profile visibility, whether your earnings or location are shown, and your presence in search.",
            "You can export or request deletion of your account data from settings.",
          ],
        },
        {
          heading: "Data retention",
          body: [
            "We retain information for as long as your account is active and as needed for legal, accounting, and dispute-resolution purposes.",
            "Some records, such as transaction history, may be retained to maintain an accurate financial ledger.",
          ],
        },
        {
          heading: "Security",
          body: [
            "We use access controls, audit logging, and verification to help protect your information.",
            "No system is perfectly secure; please use strong credentials and enable two-factor authentication.",
          ],
        },
        {
          heading: "Cookies",
          body: [
            "We use cookies and similar technologies for sign-in, preferences such as theme, and analytics.",
          ],
        },
        {
          heading: "Contacting us",
          body: [
            "For privacy questions or requests, contact privacy@contractflow.com.",
          ],
        },
      ]}
    />
  );
}
