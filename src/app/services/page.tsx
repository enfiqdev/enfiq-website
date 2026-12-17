"use client";

import { motion } from "motion/react";
import { Navbar } from "@/components/Navbar";
import { BookCallButton } from "@/components/BookCallButton";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ServiceVisual } from "@/components/ServiceVisual";
import { SERVICES } from "@/data/siteData";

export default function ServicesPage() {
  return (
    <main className="flex min-h-screen w-full flex-col bg-[#fdfdfd]">
      <Navbar />

      <section className="mx-auto flex w-full max-w-[1144px] flex-col items-center gap-16 px-5 pt-10 pb-16 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex max-w-[560px] flex-col items-center gap-4 text-center"
        >
          <h1 className="text-[32px] font-semibold leading-[1.3] text-black md:text-[40px]">
            Our Services
          </h1>
          <p className="text-[16px] leading-[24px] text-[#707070]">
            Our holistic approach combines creativity, technical expertise, and
            strategic growth to build scalable digital experiences.
          </p>
        </motion.div>

        <div className="flex w-full flex-col gap-16 md:gap-20">
          {SERVICES.map((service, idx) => (
            <motion.div
              key={service.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45 }}
              className="flex w-full flex-col items-center justify-between gap-10 lg:flex-row lg:gap-12"
            >
              {/* Left: Number Track + Service Details (matching Figma Enfiq - Service) */}
              <div className="flex w-full items-stretch gap-6 md:gap-[40px] lg:w-[500px]">
                <div className="flex shrink-0 flex-col items-center justify-center gap-2">
                  <span className="font-[family-name:var(--font-serif)] text-[52px] leading-[1.1] text-[#d41717] md:text-[62px]">
                    {service.number}
                  </span>
                  <div className="relative h-[200px] w-[2px] bg-[#e5e5e5] md:h-[240px]">
                    <div
                      className="w-full bg-[#d41717]"
                      style={{
                        height: `${((idx + 1) / SERVICES.length) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="font-[family-name:var(--font-serif)] text-[52px] leading-[1.1] text-[#707070] md:text-[62px]">
                    06
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-center gap-5">
                  <div className="flex flex-col gap-3">
                    <h2 className="text-[22px] font-normal leading-[1.35] text-black md:text-[24px]">
                      {service.title}
                    </h2>
                    <p className="text-[16px] leading-[22.4px] text-[#707070]">
                      {service.description}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-2">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-center gap-2.5">
                        <img
                          src="/assets/81c1a621dc52fe2b.svg"
                          alt=""
                          className="size-[10px] shrink-0"
                        />
                        <span className="text-[18px] font-bold leading-[26px] text-black md:text-[19px]">
                          {b}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right: Dedicated Brand Visual Card */}
              <div className="h-[300px] w-full sm:h-[332px] lg:w-[560px] lg:shrink-0">
                <ServiceVisual serviceNumber={service.number} />
              </div>
            </motion.div>
          ))}
        </div>

        <BookCallButton />
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
