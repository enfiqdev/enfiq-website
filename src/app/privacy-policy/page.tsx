import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Privacy Policy | Enfiq",
  description:
    "Learn how Enfiq collects, uses, and protects your information when you visit our website or reach out about a project.",
};

const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: "Information We Collect",
    paragraphs: [
      "We only collect the information you voluntarily provide when you contact us or book a discovery call:",
    ],
    bullets: [
      "Quick project inquiry form: your email address and project message.",
      "Contact page form: your first name, last name, email address, optional phone number, and project message.",
      "Call scheduling: your name, email address, and meeting details when you book a 30-minute call through our embedded Cal.com scheduler.",
    ],
  },
  {
    title: "How We Use Your Information",
    paragraphs: [
      "Your information is used strictly to communicate with you about your inquiry, prepare for discovery calls, and scope potential design, development, or automation projects.",
      "We never sell, rent, or trade your personal information to third parties for marketing or advertising.",
    ],
  },
  {
    title: "Where Data Is Stored & Third-Party Services",
    paragraphs: [
      "To respond to inquiries reliably, our website integrates with trusted third-party tools:",
    ],
    bullets: [
      "Google Sheets: contact and quick-lead submissions are recorded in our private internal tracking sheet.",
      "Cal.com: manages discovery call scheduling and calendar invitations.",
      "Vercel: hosts our website and handles standard server request routing.",
    ],
  },
  {
    title: "Cookies & Tracking",
    paragraphs: [
      "We do not run invasive advertising trackers or sell behavioral profiles. Essential browser storage or cookies may be used only as needed for core site functionality and embedded scheduling.",
    ],
  },
  {
    title: "Data Retention & Your Rights",
    paragraphs: [
      "We retain inquiry records only as long as necessary to follow up on your request or maintain active client communications.",
      "You may request to access, correct, or delete your submitted information at any time by emailing team@enfiq.com.",
    ],
  },
  {
    title: "Updates & Contact",
    paragraphs: [
      "We may update this Privacy Policy occasionally as our services evolve. If you have any questions about how your data is handled, reach out to team@enfiq.com or call 86574 48214.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPageLayout
      badge="Privacy Policy"
      title="Privacy Policy"
      lastUpdated="December 2026"
      intro="At Enfiq, we respect your privacy and keep data collection simple and transparent. This policy explains what information we collect through our website, how we use it, and how you can contact us about it."
      sections={PRIVACY_SECTIONS}
      alternateLink={{ label: "Read Terms of Use", href: "/terms-of-use" }}
    />
  );
}
