import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export interface LegalSection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

interface LegalPageLayoutProps {
  badge: string;
  title: string;
  lastUpdated: string;
  intro: string;
  sections: LegalSection[];
  alternateLink: {
    label: string;
    href: string;
  };
}

export function LegalPageLayout({
  badge,
  title,
  lastUpdated,
  intro,
  sections,
  alternateLink,
}: LegalPageLayoutProps) {
  return (
    <main className="min-h-screen w-full bg-[#fdfdfd] text-black">
      <Navbar />

      <section className="mx-auto w-full max-w-[900px] px-5 pt-14 pb-24 md:px-6 md:pt-20">
        <div className="flex flex-col items-center gap-4 text-center">
          <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[13px] uppercase tracking-wider text-black">
            {badge}
          </span>
          <h1 className="text-[36px] font-semibold leading-[1.2] tracking-[-0.02em] text-black md:text-[48px]">
            {title}
          </h1>
          <p className="text-[14px] text-[#707070]">
            Last updated: {lastUpdated}
          </p>
        </div>

        <article className="mt-10 rounded-[24px] border border-[#e5e5e5] bg-white p-6 shadow-xs md:p-12">
          <p className="text-[16px] leading-[1.75] text-[#323232]">{intro}</p>

          <div className="mt-10 flex flex-col gap-9">
            {sections.map((section, idx) => (
              <section key={section.title} className="flex flex-col gap-3">
                <h2 className="text-[20px] font-semibold text-black md:text-[22px]">
                  {idx + 1}. {section.title}
                </h2>
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] leading-[1.75] text-[#555555] md:text-[16px]"
                  >
                    {p}
                  </p>
                ))}
                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-1 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-[1.7] text-[#555555] md:text-[16px]">
                    {section.bullets.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#eeeeee] pt-6 text-[14px] text-[#707070]">
            <span>
              Questions? Email us at{" "}
              <a
                href="mailto:team@enfiq.com"
                className="font-medium text-[#d41717] hover:underline"
              >
                team@enfiq.com
              </a>
            </span>
            <Link
              href={alternateLink.href}
              className="font-medium text-black underline underline-offset-4 transition-colors hover:text-[#d41717]"
            >
              {alternateLink.label} →
            </Link>
          </div>
        </article>
      </section>

      <Footer />
    </main>
  );
}
