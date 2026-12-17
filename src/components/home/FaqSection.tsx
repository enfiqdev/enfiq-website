"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Minus } from "lucide-react";
import { FAQS } from "@/data/siteData";
import { InteractiveGrid } from "@/components/InteractiveGrid";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="w-full px-5 py-12 md:px-6 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="relative mx-auto flex max-w-[960px] flex-col items-center gap-[48px] overflow-hidden rounded-[24px] border-[1.5px] border-[#d41717] bg-white px-5 py-10 md:gap-[64px] md:px-[64px] md:py-[40px]"
      >
        {/* Interactive Grid Background */}
        <InteractiveGrid />

        <div className="relative z-10 flex flex-col items-center gap-[16px]">
          <span className="rounded-full border border-[#dddddd] bg-white px-[16px] py-[8px] text-[14px] uppercase text-black">
            Frequently Ask Questions
          </span>
          <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
            Clear Answers to Common Questions
          </h2>
        </div>

        {/* Chat-style FAQ Accordion */}
        <div className="relative z-10 flex w-full max-w-[700px] flex-col gap-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question} className="flex flex-col gap-3">
                {/* Question Bubble (Right-aligned) */}
                <div className="flex items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className={`flex size-[44px] shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? "border-[#2a2a2a] bg-[#2a2a2a] text-white"
                        : "border-[#e9e9e9] bg-white text-black hover:border-black"
                    }`}
                    aria-label={isOpen ? "Collapse answer" : "Expand answer"}
                  >
                    {isOpen ? (
                      <Minus className="size-4" />
                    ) : (
                      <Plus className="size-4" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className={`cursor-pointer rounded-t-[24px] rounded-bl-[24px] px-[20px] py-[16px] text-left text-[14px] leading-[22px] tracking-[-0.14px] transition-colors ${
                      isOpen
                        ? "bg-[#2a2a2a] text-white"
                        : "bg-[#e9e9e9] text-black hover:bg-[#dedede]"
                    }`}
                  >
                    {faq.question}
                  </button>
                </div>

                {/* Answer Bubble (Left-aligned) */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, y: -6 }}
                      animate={{ opacity: 1, height: "auto", y: 0 }}
                      exit={{ opacity: 0, height: 0, y: -6 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="flex items-end gap-3 pt-1">
                        <img
                          src="/assets/2c2ab4ed453596a6.svg"
                          alt="Enfiq"
                          className="size-[38px] shrink-0"
                        />
                        <div className="max-w-[380px] rounded-t-[24px] rounded-br-[24px] border border-[#e9e9e9] bg-white p-[18px] text-[14px] leading-[23.8px] tracking-[-0.14px] text-black shadow-xs">
                          {faq.answer}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="relative z-10 flex w-full max-w-[700px] flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-[19px] tracking-[-0.03em] text-black">
            Can&apos;t find your answer?
          </p>
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <a
              href="mailto:team@enfiq.com"
              className="inline-flex items-center justify-center gap-4 rounded-[77px] bg-[#d41717] py-[10px] pl-[24px] pr-[10px] text-[16px] font-normal leading-[24px] text-white shadow-[inset_0px_4px_6px_2px_rgba(255,255,255,0.3)] transition-colors hover:bg-[#bc1313]"
            >
              <span>Send us a Mail</span>
              <span className="flex size-[28px] items-center justify-center rounded-full bg-white p-1">
                <img
                  src="/assets/42d07687f9cf051d.svg"
                  alt=""
                  className="size-4"
                />
              </span>
            </a>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
