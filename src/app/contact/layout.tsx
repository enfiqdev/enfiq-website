import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Book a free 30-minute discovery call with Enfiq or send us a message about your next design, web development, or AI automation project.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Enfiq",
    description:
      "Schedule a 30-minute call or get in touch with the Enfiq team.",
    url: "/contact",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
