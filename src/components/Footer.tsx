import Link from "next/link";

const SOCIAL_LINKS = [
  {
    label: "LinkedIn",
    icon: "/assets/4d52a7b0502cae31.svg",
    href: "https://www.linkedin.com/company/enfiq/",
  },
  {
    label: "Twitter / X",
    icon: "/assets/3ee0434a16ac1260.svg",
    href: "https://x.com/EnfiqOfficial",
  },
  {
    label: "Medium",
    icon: "/assets/7384f1a51654d230.svg",
    href: "https://medium.com/@enfiq",
  },
  {
    label: "Instagram",
    icon: "/assets/d71dc810bc65495e.svg",
    href: "https://www.instagram.com/enfiqofficial/",
  },
  {
    label: "Email",
    icon: "/assets/8c52132eceb70235.svg",
    href: "mailto:team@enfiq.com",
  },
  {
    label: "Schedule Call",
    icon: "/assets/dec389e524a8ec25.svg",
    href: "/contact",
  },
];

export function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-[#222222] px-5 pt-[52px] pb-0 text-[#898989] sm:px-6 sm:pt-[72px]">
      {/* Left & Right decorative wireframes */}
      <div className="pointer-events-none absolute -left-[460px] top-1/2 hidden -translate-y-1/2 opacity-30 lg:block">
        <img
          src="/assets/7a443bca658614d0.svg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-[755px] w-[620px] rotate-90"
        />
      </div>
      <div className="pointer-events-none absolute -right-[440px] top-1/2 hidden -translate-y-1/2 opacity-30 lg:block">
        <img
          src="/assets/7a443bca658614d0.svg"
          alt=""
          loading="lazy"
          decoding="async"
          className="h-[755px] w-[620px] rotate-90"
        />
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1144px] flex-col items-center gap-[28px] sm:gap-[40px]">
        <p className="max-w-2xl text-center text-[16px] leading-[24px] text-[#898989]">
          We&apos;re always eager to hear your vision. Share your thoughts, and
          let&apos;s kickstart your digital journey!
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          {SOCIAL_LINKS.map((item) => {
            const isExternal = item.href.startsWith("http");
            return (
              <Link
                key={item.label}
                href={item.href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                aria-label={item.label}
                className="opacity-60 transition-opacity hover:opacity-100"
              >
                <img
                  src={item.icon}
                  alt={item.label}
                  loading="lazy"
                  decoding="async"
                  className="size-[24px]"
                />
              </Link>
            );
          })}
        </div>

        <div className="h-px w-full bg-[#3a3a3a]" />

        <div className="flex w-full flex-col-reverse items-center justify-between gap-5 font-[family-name:var(--font-instrument)] text-[14px] leading-[22.4px] sm:flex-row sm:gap-4 sm:text-[16px]">
          <p className="text-center sm:text-left">
            © Copyright 2026, All Rights Reserved by{" "}
            <span className="font-[family-name:var(--font-display)] font-semibold tracking-tight text-white/80">
              Enfiq
            </span>
          </p>

          <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-[24px]">
            <Link href="/projects" className="transition-colors hover:text-white">
              Projects
            </Link>
            <Link href="/blogs" className="transition-colors hover:text-white">
              Blogs
            </Link>
            <Link href="/contact" className="transition-colors hover:text-white">
              Contact Us
            </Link>
            <Link href="/terms-of-use" className="transition-colors hover:text-white">
              Terms of Use
            </Link>
            <Link href="/privacy-policy" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
          </nav>
        </div>

        {/* Giant ENFIQ Watermark */}
        <div
          aria-hidden
          className="mt-2 -mb-[0.14em] w-full select-none text-center font-[family-name:var(--font-display)] text-[clamp(64px,21vw,280px)] font-bold leading-none tracking-[0.04em] text-[#707070]/15 sm:mt-4"
        >
          ENFIQ
        </div>
      </div>
    </footer>
  );
}
