"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Search } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { BlogIllustration } from "@/components/BlogIllustration";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { MEDIUM_BLOGS } from "@/data/siteData";

const BLOG_CATEGORIES = [
  "All",
  "Designing / Branding",
  "Full Stack Development",
  "AI & Tech",
  "SEO",
];

export default function BlogsPage() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered = MEDIUM_BLOGS.filter((b) => {
    const matchesCategory =
      selectedCategory === "All" || b.category === selectedCategory;
    const matchesQuery =
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.excerpt.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#fdfdfd]">
      <Navbar />

      <section className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-10 px-5 pt-10 pb-16 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex max-w-[598px] flex-col items-center gap-4 text-center"
        >
          <h1 className="text-[32px] font-semibold leading-[1.3] text-black md:text-[40px]">
            Read some quality studies
          </h1>
          <p className="text-[16px] leading-[24px] text-[#707070]">
            Insights on product design, web performance, SEO, AI agents, and
            building scalable startups from our Medium publication.
          </p>
        </motion.div>

        {/* Search + Filter */}
        <div className="flex w-full max-w-[640px] flex-col items-center gap-4">
          <div className="flex h-[44px] w-full max-w-[560px] items-center gap-3 rounded-full border border-[#707070]/30 bg-white px-4">
            <Search className="size-4 shrink-0 text-[#707070]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full bg-transparent text-[15px] text-black placeholder:text-[#92969b] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`cursor-pointer rounded-[8px] border px-3 py-1 text-[13px] font-semibold transition-colors ${
                  selectedCategory === cat
                    ? "border-[#d41717] bg-[#d41717]/5 text-[#d41717]"
                    : "border-[#dddddd] bg-white text-[#707070] hover:border-black hover:text-black"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blogs Grid (opens each article on Medium) */}
        <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3 lg:gap-[30px]">
          {filtered.map((blog, idx) => (
            <motion.a
              key={blog.id}
              href={blog.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.05, 0.3) }}
              whileHover={{ y: -4 }}
              className="group flex flex-col gap-[10px] rounded-[16px] border border-black bg-white p-[10px] transition-all hover:border-[#d41717] hover:shadow-[4px_4px_0px_0px_#d41717]"
            >
              {blog.image ? (
                <div className="relative h-[171px] w-full overflow-hidden rounded-[8px] bg-[#f8f8f8]">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute right-2 top-2 flex size-8 items-center justify-center rounded-full border border-black/10 bg-white/90 text-black transition-colors group-hover:border-[#d41717] group-hover:text-[#d41717]">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              ) : (
                <BlogIllustration variant={blog.variant} />
              )}

              <div className="flex flex-1 flex-col gap-3 p-1">
                <div className="flex items-center justify-between text-[14px] font-medium text-[#2a2a2a]">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>
                <h2 className="text-[20px] font-semibold leading-[1.3] text-[#2a2a2a] transition-colors group-hover:text-[#d41717]">
                  {blog.title}
                </h2>
                <p className="text-[14px] leading-[21px] text-[#707070]">
                  {blog.excerpt}
                </p>
                <div className="mt-auto pt-1">
                  <span className="inline-flex items-center rounded-[8px] border border-[#d41717] px-[8px] py-[4px] text-[12px] font-semibold text-[#d41717]">
                    {blog.category}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </section>

      <ContactSection />
      <Footer />
    </main>
  );
}
