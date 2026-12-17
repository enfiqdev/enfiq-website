"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/siteData";
import { BookCallButton } from "@/components/BookCallButton";
import { ProjectIcon } from "@/components/ProjectIcon";

export function ProjectsSection() {
  return (
    <section id="projects" className="w-full px-5 py-12 md:px-6 md:py-16">
      <div className="mx-auto flex max-w-[1144px] flex-col items-center gap-[48px] md:gap-[64px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-[16px]"
        >
          <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
            Our Projects
          </span>
          <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
            Ideas Turned Into Scalable Projects
          </h2>
        </motion.div>

        <div className="flex w-full flex-col items-start gap-10 lg:flex-row lg:gap-[24px]">
          {/* Left Sticky Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex w-full flex-col items-start gap-4 lg:sticky lg:top-24 lg:w-[365px] lg:shrink-0"
          >
            <h3 className="text-[28px] font-normal leading-[1.35] text-black md:text-[32px]">
              Where your ideas find{" "}
              <strong className="font-bold">direction</strong>
            </h3>
            <p className="text-[16px] leading-[24px] text-[#707070]">
              A proven record of delivering our services across 10 industries
              over 7 years
            </p>
            <div className="pt-2">
              <BookCallButton />
            </div>
          </motion.div>

          {/* Right 2x2 Project Grid */}
          <div className="grid w-full grid-cols-1 gap-8 sm:grid-cols-2 lg:flex-1 lg:gap-[24px]">
            {PROJECTS.slice(0, 4).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col gap-5"
              >
                <Link
                  href="/projects"
                  className="relative block h-[240px] w-full overflow-hidden rounded-[8px] border border-[#cccdce] transition-all duration-300 group-hover:border-[#d41717] group-hover:shadow-[4px_4px_0px_0px_#d41717] md:h-[256px]"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-[10px] top-[10px] flex size-[42px] items-center justify-center rounded-full border border-[#cccdce] bg-white text-black transition-all duration-300 group-hover:scale-110 group-hover:border-[#d41717] group-hover:text-[#d41717]">
                    <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </Link>

                <div className="flex flex-col gap-2">
                  <Link
                    href="/projects"
                    className="flex items-center gap-2 transition-colors hover:text-[#d41717]"
                  >
                    <ProjectIcon project={project} />
                    <h4 className="text-[22px] font-normal leading-[1.35] text-black transition-colors group-hover:text-[#d41717] md:text-[24px]">
                      {project.title}
                    </h4>
                  </Link>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-[33px] border border-[#707070]/30 px-[16px] py-[2px] text-[14px] leading-[21px] text-[#707070]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
