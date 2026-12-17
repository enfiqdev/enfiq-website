"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Navbar } from "@/components/Navbar";
import { BookCallButton } from "@/components/BookCallButton";
import { InteractiveGrid } from "@/components/InteractiveGrid";

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#fdfdfd] pb-12">
      {/* Interactive Micro Varied-Square Grid Canvas */}
      <InteractiveGrid />
      {/* Soft bottom fade */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#fdfdfd] to-transparent"
      />

      <Navbar />

      <div className="relative z-10 mx-auto max-w-[1144px] px-5 pt-14 pb-12 md:px-6 md:pt-24 md:pb-16">
        <div className="relative mx-auto flex max-w-[949px] flex-col items-center text-center">
          {/* Top-right draggable floating bubble: Alex */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.7}
            dragTransition={{ bounceStiffness: 420, bounceDamping: 24 }}
            whileHover={{ scale: 1.03 }}
            whileDrag={{ scale: 1.07, zIndex: 50 }}
            className="mb-6 hidden cursor-grab select-none active:cursor-grabbing md:flex lg:absolute lg:-top-20 lg:-right-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: [0, -6, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.5, delay: 0.35 },
                scale: { duration: 0.5, delay: 0.35 },
                y: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="flex flex-col items-end"
            >
              <div className="rotate-[2.68deg] rounded-full border border-[#0c0b0b] bg-white/95 px-4 py-2 text-[15px] text-[#707070] shadow-xs backdrop-blur-xs">
                Need to start a SaaS company?
              </div>
              <div className="mt-1 mr-6 flex items-center gap-1.5">
                <span className="rounded-full bg-[#0c0b0b] px-2.5 py-1 text-[13px] text-white">
                  Alex
                </span>
                <img
                  src="/assets/1dfcf853e577f483.svg"
                  alt=""
                  draggable={false}
                  className="pointer-events-none size-5 -scale-y-100 rotate-[-131deg]"
                />
              </div>
            </motion.div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Your Product Delivered Right"
            className="cursor-default text-[44px] font-normal leading-[1.18] tracking-[-0.02em] text-black sm:text-[56px] md:text-[64px] md:leading-[83.2px]"
          >
            {["Your Product", "Delivered Right"].map((line, lineIdx) => (
              <span key={line} aria-hidden="true" className="block">
                {line.split("").map((char, idx) => {
                  if (char === " ") return " ";
                  const isBoldByDefault =
                    (lineIdx === 0 && idx === 2) ||
                    (lineIdx === 1 && idx === 12);
                  return (
                    <span
                      key={idx}
                      className={`inline-block transition-all duration-150 ${
                        isBoldByDefault
                          ? "font-bold hover:font-normal"
                          : "font-normal hover:font-bold"
                      }`}
                    >
                      {char}
                    </span>
                  );
                })}
              </span>
            ))}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 max-w-xl text-[16px] leading-[24px] text-[#707070]"
          >
            Your revenue, Elevated. Let&apos;s build a path to success together
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4 md:gap-6"
          >
            <BookCallButton />
            <Link
              href="#projects"
              className="inline-flex items-center justify-center rounded-[77px] border border-[#707070]/30 bg-[#fdfdfd] px-[24px] py-[10px] text-[16px] font-normal leading-[24px] text-[#707070] transition-colors hover:border-black hover:text-black"
            >
              View our work
            </Link>
          </motion.div>

          {/* Bottom-left draggable floating bubble: Elena */}
          <motion.div
            drag
            dragSnapToOrigin
            dragElastic={0.7}
            dragTransition={{ bounceStiffness: 420, bounceDamping: 24 }}
            whileHover={{ scale: 1.03 }}
            whileDrag={{ scale: 1.07, zIndex: 50 }}
            className="mt-8 hidden cursor-grab select-none active:cursor-grabbing md:flex lg:absolute lg:-bottom-24 lg:-left-12"
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: [0, 6, 0], scale: 1 }}
              transition={{
                opacity: { duration: 0.5, delay: 0.45 },
                scale: { duration: 0.5, delay: 0.45 },
                y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
              }}
              className="flex flex-col items-start"
            >
              <div className="-rotate-[4.44deg] rounded-full border border-[#d41717] bg-white/95 px-4 py-2 text-[15px] text-[#707070] shadow-xs backdrop-blur-xs">
                Need to modify the website?
              </div>
              <div className="mt-1 ml-10 flex items-center gap-1.5">
                <img
                  src="/assets/bc7843bd10100cde.svg"
                  alt=""
                  draggable={false}
                  className="pointer-events-none size-5 rotate-[-48.93deg]"
                />
                <span className="rounded-full bg-[#d41717] px-2.5 py-1 text-[13px] text-white">
                  Elena
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Our Proud Partners */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="mt-20 flex flex-col items-center gap-5 md:mt-28"
        >
          <span className="rounded-full border border-[#dddddd] bg-[#fdfdfd] px-[16px] py-[8px] text-[14px] uppercase text-black">
            Our Proud Partners
          </span>
          <div className="flex flex-wrap items-center justify-center gap-8 opacity-80 md:gap-16">
            <img
              src="/assets/6e7c2966fd1e2d37.svg"
              alt="Framer"
              className="h-[34px] w-auto object-contain md:h-[42px]"
            />
            <img
              src="/assets/03e01b6d69992f0e.svg"
              alt="Notion"
              className="h-[38px] w-auto object-contain md:h-[48px]"
            />
            <img
              src="/assets/d44cc05f5c386283.svg"
              alt="Voiceflow"
              className="h-[32px] w-auto -scale-y-100 object-contain md:h-[38px]"
            />
            <img
              src="/assets/17d932929f593bfb.svg"
              alt="Furlough"
              className="h-[38px] w-auto object-contain md:h-[48px]"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
