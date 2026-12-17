import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Enfiq's digital product services: Creative Design, Scalable Web & App Development, No-Code Builds, SEO & Growth Optimization, Video Editing, and Smart AI Workflow Automation.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Services | Enfiq",
    description:
      "UI/UX design, full-stack web & app development, Framer & no-code, SEO, video editing, and n8n/AI workflow automation.",
    url: "/services",
  },
};

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
