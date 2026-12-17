"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Services", href: "/services" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
];

export function EnfiqLogo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
      aria-label="Enfiq Home"
    >
      <span className="relative flex h-[28px] w-[18px] items-center justify-center">
        <img
          src="/assets/5a8e8ea98d3ef7da.svg"
          alt=""
          className="absolute top-[2px] left-0 h-[18px] w-[5px] rotate-[43.42deg]"
        />
        <img
          src="/assets/5a8e8ea98d3ef7da.svg"
          alt=""
          className="absolute top-[8px] left-0 h-[18px] w-[5px] rotate-[43.42deg]"
        />
        <img
          src="/assets/5a8e8ea98d3ef7da.svg"
          alt=""
          className="absolute top-[14px] left-0 h-[18px] w-[5px] rotate-[43.42deg]"
        />
      </span>
      <span className="font-[family-name:var(--font-display)] text-[28px] font-bold tracking-tight text-black">
        enfiq
      </span>
    </Link>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="relative z-40 w-full">
      <div className="mx-auto flex max-w-[1144px] items-center justify-between px-5 py-6 md:px-6 md:py-8">
        <EnfiqLogo />

        <nav className="hidden items-center gap-[28px] md:flex">
          {NAV_LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[16px] leading-[24px] transition-colors hover:text-[#d41717] ${
                  active ? "font-medium text-[#d41717]" : "font-normal text-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-[81px] bg-[#d41717] px-[24px] py-[10px] text-[16px] font-normal leading-[24px] text-white shadow-[inset_0px_4px_6px_2px_rgba(255,255,255,0.28)] transition-transform hover:scale-[1.02] hover:bg-[#bc1313] active:scale-[0.98]"
          >
            Get Started
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex size-10 items-center justify-center rounded-lg border border-black/10 bg-white text-black md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-x-0 top-full z-50 mx-4 rounded-2xl border border-black/10 bg-white p-6 shadow-xl md:hidden"
          >
            <nav className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`text-lg font-medium ${
                    pathname === link.href ? "text-[#d41717]" : "text-black"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-[81px] bg-[#d41717] px-6 py-3 text-center text-[16px] font-medium text-white"
              >
                Get Started
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
