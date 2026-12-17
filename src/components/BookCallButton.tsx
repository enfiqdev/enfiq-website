"use client";

import Link from "next/link";
import { motion } from "motion/react";

interface BookCallButtonProps {
  label?: string;
  href?: string;
  className?: string;
}

export function BookCallButton({
  label = "Book a free call",
  href = "/contact",
  className = "",
}: BookCallButtonProps) {
  return (
    <motion.div
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      className={`inline-block ${className}`}
    >
      <Link
        href={href}
        className="group relative inline-flex items-center justify-center gap-4 overflow-hidden rounded-[77px] bg-[#d41717] py-[10px] pl-[24px] pr-[10px] text-[16px] font-normal leading-[24px] text-white shadow-[inset_0px_4px_6px_2px_rgba(255,255,255,0.3)] transition-colors hover:bg-[#bc1313]"
      >
        <span className="relative z-10 whitespace-nowrap">{label}</span>
        <motion.span
          variants={{
            hover: { x: 2, rotate: 45 },
          }}
          transition={{ type: "spring", stiffness: 400, damping: 24 }}
          className="relative z-10 flex size-[26px] shrink-0 items-center justify-center rounded-full bg-white"
        >
          <img
            src="/assets/f5a097a43dd43a92.svg"
            alt=""
            className="size-[10px]"
          />
        </motion.span>
      </Link>
    </motion.div>
  );
}
