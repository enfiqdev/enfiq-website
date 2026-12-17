"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { SERVICES } from "@/data/siteData";
import { BookCallButton } from "@/components/BookCallButton";
import { ServiceVisual } from "@/components/ServiceVisual";

export function ServicesSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIdx = Math.min(
      SERVICES.length - 1,
      Math.max(0, Math.floor(latest * SERVICES.length))
    );
    setActiveIndex(nextIdx);
  });

  const handleSelectStep = (index: number) => {
    setActiveIndex(index);
    const el = containerRef.current;
    if (!el || window.innerWidth < 1024) return;
    const rect = el.getBoundingClientRect();
    const scrollTop = window.scrollY + rect.top;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 0) {
      const targetProgress = (index + 0.15) / SERVICES.length;
      window.scrollTo({
        top: scrollTop + scrollable * targetProgress,
        behavior: "smooth",
      });
    }
  };

  const current = SERVICES[activeIndex];

  return (
    <section
      id="services"
      ref={containerRef}
      className="relative w-full px-5 py-12 md:px-6 lg:h-[360vh] lg:py-0"
    >
      <div className="lg:sticky lg:top-0 lg:flex lg:min-h-screen lg:w-full lg:items-center lg:py-10">
        <div className="mx-auto flex w-full max-w-[1144px] flex-col items-center gap-[36px] md:gap-[48px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-[16px]"
          >
            <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
              Our Services
            </span>
            <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
              Services Built to Grow Your Business
            </h2>
          </motion.div>

          <div className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:gap-12">
            {/* Left: 01 - 06 Vertical Stepper + Content */}
            <div className="flex w-full items-stretch gap-6 md:gap-[41px] lg:w-[540px]">
              {/* Vertical Counter */}
              <div className="flex shrink-0 flex-col items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    handleSelectStep(
                      activeIndex === 0 ? SERVICES.length - 1 : activeIndex - 1
                    )
                  }
                  aria-label="Previous service"
                  className="cursor-pointer font-[family-name:var(--font-serif)] text-[52px] leading-[1.1] text-[#707070] transition-colors hover:text-black md:text-[64px]"
                >
                  {current.number}
                </button>

                {/* Progress Track */}
                <div className="relative flex h-[220px] w-[2px] flex-col justify-between bg-[#e5e5e5] md:h-[260px]">
                  <motion.div
                    className="w-full bg-[#d41717]"
                    animate={{
                      height: `${((activeIndex + 1) / SERVICES.length) * 100}%`,
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 28 }}
                  />
                </div>

                <button
                  type="button"
                  onClick={() =>
                    handleSelectStep((activeIndex + 1) % SERVICES.length)
                  }
                  aria-label="Next service"
                  className="cursor-pointer font-[family-name:var(--font-serif)] text-[52px] leading-[1.1] text-[#d41717] transition-opacity hover:opacity-80 md:text-[64px]"
                >
                  06
                </button>
              </div>

              {/* Active Service Copy */}
              <div className="flex flex-1 flex-col justify-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.number}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col justify-center gap-5"
                  >
                    <div className="flex flex-col gap-3">
                      <h3 className="text-[22px] font-normal leading-[1.35] text-black md:text-[24px]">
                        {current.title}
                      </h3>
                      <p className="text-[16px] leading-[22.4px] text-[#707070]">
                        {current.description}
                      </p>
                    </div>

                    <ul className="flex flex-col gap-2">
                      {current.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-center gap-2.5">
                          <img
                            src="/assets/81c1a621dc52fe2b.svg"
                            alt=""
                            className="size-[10px] shrink-0"
                          />
                          <span className="text-[18px] font-bold leading-[26px] text-black md:text-[20px]">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </AnimatePresence>

              </div>
            </div>

            {/* Right: Dedicated Brand Visual Card per Service */}
            <div className="relative h-[300px] w-full sm:h-[340px] lg:h-[368px] lg:w-[600px] lg:shrink-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.25 }}
                  className="size-full"
                >
                  <ServiceVisual serviceNumber={current.number} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <BookCallButton />
        </div>
      </div>
    </section>
  );
}
