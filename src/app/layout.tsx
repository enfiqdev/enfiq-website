import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import {
  Inter,
  Instrument_Sans,
  Instrument_Serif,
  Poppins,
  Space_Grotesk,
} from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

const pavelt = localFont({
  src: "./fonts/Pavelt.otf",
  variable: "--font-pavelt",
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://enfiq.com";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fdfdfd",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Enfiq - Your Product Delivered Right",
    template: "%s | Enfiq",
  },
  description:
    "Your revenue, elevated. Enfiq is a digital product agency specializing in UI/UX design, custom web & mobile development, Framer & no-code builds, SEO, and AI workflow automation.",
  keywords: [
    "Enfiq",
    "digital product agency",
    "UI/UX design",
    "web development",
    "Framer development",
    "no-code development",
    "AI workflow automation",
    "n8n automation",
    "technical SEO",
    "SaaS product design",
  ],
  authors: [{ name: "Enfiq", url: SITE_URL }],
  creator: "Enfiq",
  publisher: "Enfiq",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "Enfiq",
    title: "Enfiq - Your Product Delivered Right",
    description:
      "Creative UI/UX design, custom web & mobile development, no-code builds, SEO, and smart AI workflow automation.",
  },
  twitter: {
    card: "summary_large_image",
    site: "@EnfiqOfficial",
    creator: "@EnfiqOfficial",
    title: "Enfiq - Your Product Delivered Right",
    description:
      "Creative UI/UX design, custom web & mobile development, no-code builds, SEO, and smart AI workflow automation.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const ORGANIZATION_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Enfiq",
  url: SITE_URL,
  email: "team@enfiq.com",
  telephone: "+91-86574-48214",
  description:
    "Digital product agency offering UI/UX design, custom web and mobile development, no-code development, SEO, video editing, and smart AI workflow automation.",
  sameAs: [
    "https://www.linkedin.com/company/enfiq/",
    "https://x.com/EnfiqOfficial",
    "https://medium.com/@enfiq",
    "https://www.instagram.com/enfiqofficial/",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${pavelt.variable} ${inter.variable} ${instrumentSans.variable} ${instrumentSerif.variable} ${poppins.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fdfdfd] text-black">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(ORGANIZATION_JSON_LD),
          }}
        />
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
