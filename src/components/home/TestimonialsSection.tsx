"use client";

import { motion } from "motion/react";
import { TESTIMONIALS, type TestimonialItem } from "@/data/siteData";

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <div className="flex w-[320px] shrink-0 flex-col gap-3.5 rounded-[15px] border border-[#ececec] bg-white p-[22px] shadow-xs sm:w-[480px]">
      <div className="flex items-center gap-3.5">
        <img
          src={item.avatar}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="size-[52px] shrink-0 rounded-full object-cover"
        />
        <div className="flex flex-col">
          <p className="font-[family-name:var(--font-poppins)] text-[18px] font-semibold leading-[22px] text-black">
            {item.name}
          </p>
          <p className="font-[family-name:var(--font-poppins)] text-[14px] leading-[18px] text-black/70">
            {item.role}
          </p>
        </div>
      </div>
      <p className="font-[family-name:var(--font-poppins)] text-[14px] font-medium leading-[1.55] text-black/90">
        {item.quote}
      </p>
    </div>
  );
}

export function TestimonialsSection() {
  // Disjoint sets: 4 unique on top, 3 unique on bottom.
  // Within max-w-[1040px] and sm:w-[480px] + gap-7 (28px), 2*480 + 3*28 = 1044px > 1040px,
  // guaranteeing the same card is never visible twice on the same row at any moment.
  const topUnique = TESTIMONIALS.slice(0, 4);
  const bottomUnique = TESTIMONIALS.slice(4);

  const row1Items = [...topUnique, ...topUnique];
  const row2Items = [...bottomUnique, ...bottomUnique];

  return (
    <section className="w-full py-12 md:py-16">
      <div className="mx-auto flex max-w-[1144px] flex-col items-center gap-[48px] px-5 md:gap-[56px] md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-[16px]"
        >
          <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
            Our Testimonials
          </span>
          <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
            Trusted by Founders and Teams Worldwide
          </h2>
        </motion.div>

        {/* Contained 2-Row Infinite Marquee (zero same-row or cross-row visible duplicates) */}
        <div className="marquee-container relative mx-auto flex w-full max-w-[1040px] flex-col gap-5 overflow-hidden">
          {/* Left & Right edge fades */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#fdfdfd] to-transparent md:w-24"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#fdfdfd] to-transparent md:w-24"
          />

          <div className="flex w-max gap-5 pr-5 animate-marquee-left sm:gap-7 sm:pr-7">
            {row1Items.map((item, idx) => (
              <TestimonialCard key={`row1-${idx}`} item={item} />
            ))}
          </div>

          <div className="flex w-max gap-5 pr-5 animate-marquee-right sm:gap-7 sm:pr-7">
            {row2Items.map((item, idx) => (
              <TestimonialCard key={`row2-${idx}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
