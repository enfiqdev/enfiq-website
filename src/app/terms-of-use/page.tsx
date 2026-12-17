import type { Metadata } from "next";
import { LegalPageLayout, type LegalSection } from "@/components/LegalPageLayout";

export const metadata: Metadata = {
  title: "Terms of Use | Enfiq",
  description:
    "Terms and conditions governing the use of Enfiq's website, portfolio showcase, and inquiry forms.",
};

const TERMS_SECTIONS: LegalSection[] = [
  {
    title: "Acceptance of Terms",
    paragraphs: [
      "By accessing or using the Enfiq website, you agree to be bound by these Terms of Use. If you do not agree with any part of these terms, please discontinue using the site.",
    ],
  },
  {
    title: "Informational Purpose & No Binding Offer",
    paragraphs: [
      "This website showcases Enfiq's design, web and mobile development, no-code, SEO, and AI workflow automation services, along with past work and articles.",
      "Submitting a contact form or booking a 30-minute discovery call does not create a binding client relationship or contract. Project scope, pricing, timelines, and deliverables are governed exclusively by a separate written proposal or Statement of Work signed by both parties.",
    ],
  },
  {
    title: "Intellectual Property",
    paragraphs: [
      "All original content on this website, including the Enfiq name, logo, visual design, copy, illustrations, and code, is owned by Enfiq and protected by applicable intellectual property laws.",
      "Client logos, brand names, and product marks displayed in our portfolio or partner sections remain the property of their respective owners.",
    ],
  },
  {
    title: "Acceptable Use",
    paragraphs: [
      "You agree to use this website only for lawful purposes. You may not:",
    ],
    bullets: [
      "Attempt to disrupt, overload, or gain unauthorized access to the site or its APIs.",
      "Submit spam, automated bot traffic, or misleading information through our contact forms.",
      "Republish or misrepresent Enfiq's portfolio work or brand assets as your own.",
    ],
  },
  {
    title: "Third-Party Links & Embeds",
    paragraphs: [
      "Our website contains links to external platforms such as Medium, LinkedIn, X, Instagram, and Cal.com. We are not responsible for the content, availability, or privacy practices of those third-party websites.",
    ],
  },
  {
    title: "Disclaimer & Limitation of Liability",
    paragraphs: [
      "This website is provided on an \"as is\" and \"as available\" basis without warranties of any kind. To the fullest extent permitted by law, Enfiq shall not be liable for any indirect, incidental, or consequential damages arising from your use of this website.",
    ],
  },
  {
    title: "Changes & Contact",
    paragraphs: [
      "We may revise these Terms of Use at any time by updating this page. Questions about these terms can be sent to team@enfiq.com.",
    ],
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalPageLayout
      badge="Terms of Use"
      title="Terms of Use"
      lastUpdated="December 2026"
      intro="Welcome to Enfiq. These Terms of Use outline the rules and guidelines for browsing our website, viewing our portfolio, and submitting project inquiries."
      sections={TERMS_SECTIONS}
      alternateLink={{ label: "Read Privacy Policy", href: "/privacy-policy" }}
    />
  );
}
