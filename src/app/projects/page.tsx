"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FaqSection } from "@/components/home/FaqSection";
import { Footer } from "@/components/Footer";
import { ProjectIcon } from "@/components/ProjectIcon";
import { PROJECTS } from "@/data/siteData";

const FILTER_TABS = [
  { label: "All", icon: "/assets/75f208557b66a8fd.svg" },
  { label: "Design", icon: "/assets/7b25af3e48a4b41b.svg" },
  { label: "Web Development", icon: "/assets/416992c67d8d16b2.svg" },
  { label: "No-code Development", icon: "/assets/88e68d8c8403060e.svg" },
  { label: "Mobile Development", icon: "/assets/416992c67d8d16b2.svg" },
  { label: "n8n Automation", icon: "/assets/5a0fc593cfb7ee9a.svg" },
  { label: "SEO", icon: "/assets/3c0a27761befa84c.svg" },
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.filterCategories.includes(selectedCategory));

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#fdfdfd]">
      <Navbar />

      <section className="mx-auto flex w-full max-w-[1144px] flex-col items-center gap-14 px-5 pt-10 pb-16 md:px-6">
        {/* Header + 7 Figma Category Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex w-full max-w-[580px] flex-col items-center gap-10"
        >
          <div className="flex flex-col items-center gap-4 text-center">
            <h1 className="text-[32px] font-semibold leading-[1.3] text-black">
              Our Projects
            </h1>
            <p className="text-[16px] leading-[24px] text-[#707070]">
              We build scalable digital products, high-converting SaaS websites,
              and automated workflows tailored for ambitious teams.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {FILTER_TABS.map((tab) => {
              const active = selectedCategory === tab.label;
              return (
                <button
                  key={tab.label}
                  type="button"
                  onClick={() => setSelectedCategory(tab.label)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border px-2.5 py-1 text-[13px] transition-colors ${
                    active
                      ? "border-[#d41717] font-semibold text-[#d41717]"
                      : "border-[#707070] font-medium text-[#707070] hover:border-black hover:text-black"
                  }`}
                >
                  <img src={tab.icon} alt="" className="size-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Alternating Left-Right Zigzag Project Rows (Figma Enfiq - Projects layout) */}
        <div className="flex w-full max-w-[828px] flex-col gap-16">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-[16px] text-[#707070]">
              No projects in this category yet. Select &ldquo;All&rdquo; to view
              every project.
            </p>
          ) : (
            filtered.map((project, idx) => {
              const isReversed = idx % 2 === 1;
              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className={`group flex flex-col items-center justify-between gap-8 md:flex-row md:items-start ${
                    isReversed ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Text Column */}
                  <div className="flex w-full flex-col items-start gap-4 md:w-[425px]">
                    {project.url.startsWith("http") ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5"
                      >
                        <ProjectIcon project={project} />
                        <h2 className="text-[22px] font-normal leading-[1.35] text-black transition-colors group-hover:text-[#d41717] md:text-[24px]">
                          {project.fullTitle}
                        </h2>
                      </a>
                    ) : (
                      <Link
                        href={project.url}
                        className="flex items-center gap-2.5"
                      >
                        <ProjectIcon project={project} />
                        <h2 className="text-[22px] font-normal leading-[1.35] text-black transition-colors group-hover:text-[#d41717] md:text-[24px]">
                          {project.fullTitle}
                        </h2>
                      </Link>
                    )}

                    <p className="text-[16px] leading-[22.4px] text-[#707070]">
                      {project.longDescription}
                    </p>

                    <div className="flex flex-wrap gap-2 pt-1">
                      {project.detailTags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-[33px] border border-[#707070]/30 px-[16px] py-[2px] text-[14px] leading-[21px] text-[#707070]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Visual Card Column */}
                  {project.url.startsWith("http") ? (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative block h-[240px] w-full shrink-0 overflow-hidden rounded-[8px] border border-[#cccdce] transition-all duration-300 group-hover:border-[#d41717] group-hover:shadow-[4px_4px_0px_0px_#d41717] sm:h-[256px] md:w-[366px]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-[10px] top-[10px] flex size-[42px] items-center justify-center rounded-full border border-[#cccdce] bg-white text-black transition-all duration-300 group-hover:scale-105 group-hover:border-[#d41717] group-hover:text-[#d41717]">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </a>
                  ) : (
                    <Link
                      href={project.url}
                      className="relative block h-[240px] w-full shrink-0 overflow-hidden rounded-[8px] border border-[#cccdce] transition-all duration-300 group-hover:border-[#d41717] group-hover:shadow-[4px_4px_0px_0px_#d41717] sm:h-[256px] md:w-[366px]"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="absolute right-[10px] top-[10px] flex size-[42px] items-center justify-center rounded-full border border-[#cccdce] bg-white text-black transition-all duration-300 group-hover:scale-105 group-hover:border-[#d41717] group-hover:text-[#d41717]">
                        <ArrowUpRight className="size-4" />
                      </span>
                    </Link>
                  )}
                </motion.div>
              );
            })
          )}
        </div>
      </section>

      <FaqSection />
      <Footer />
    </main>
  );
}
