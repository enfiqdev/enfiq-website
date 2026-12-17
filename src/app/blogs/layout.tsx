import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "Insights and articles from Enfiq on AI, startup growth, scalable web architecture, UX design trends, and conversion optimization.",
  alternates: { canonical: "/blogs" },
  openGraph: {
    title: "Blogs | Enfiq",
    description:
      "Read Enfiq's latest articles on Medium covering AI, SaaS growth, web design, and engineering.",
    url: "/blogs",
  },
};

export default function BlogsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
