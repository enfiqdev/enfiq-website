import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore Enfiq's featured web development, UI/UX design, Framer, SEO, and AI automation projects including TartanHQ, Newslettr, Reeler AI, Toasty Design, DomainComp, and Phi Variate.",
  alternates: { canonical: "/projects" },
  openGraph: {
    title: "Projects | Enfiq",
    description:
      "Featured digital product design, Framer, web development, and AI automation work by Enfiq.",
    url: "/projects",
  },
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
