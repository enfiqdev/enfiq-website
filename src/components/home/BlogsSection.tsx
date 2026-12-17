"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { BLOGS } from "@/data/siteData";
import { BlogIllustration } from "@/components/BlogIllustration";

export function BlogsSection() {
  return (
    <section id="blogs" className="w-full px-5 py-12 md:px-6 md:py-16">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-[32px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-[16px]"
        >
          <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
            Our Blogs
          </span>
          <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
            What We&apos;re Learning While Building
          </h2>
        </motion.div>

        <div className="grid w-full grid-cols-1 gap-[24px] md:grid-cols-3 lg:gap-[30px]">
          {BLOGS.map((blog, idx) => (
            <motion.article
              key={blog.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -4 }}
              className="flex flex-col gap-[10px] rounded-[16px] border border-black bg-white p-[10px] transition-shadow hover:shadow-md"
            >
              <Link href="/blogs" className="block">
                <BlogIllustration variant={blog.variant} />
              </Link>

              <div className="flex flex-col gap-[12px] p-1">
                <div className="flex items-center justify-between text-[14px] font-medium text-[#2a2a2a]">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>

                <Link href="/blogs">
                  <h3 className="text-[20px] font-semibold leading-[1.3] tracking-[0.005em] text-[#2a2a2a] transition-colors hover:text-[#d41717]">
                    {blog.title}
                  </h3>
                </Link>

                <div>
                  <span className="inline-flex items-center gap-1 rounded-[8px] border border-[#d41717] px-[8px] py-[4px] text-[12px] font-semibold text-[#d41717]">
                    {blog.category}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <Link
          href="/blogs"
          className="mt-2 rounded-full border border-[#dddddd] px-[24px] py-[12px] text-[18px] text-black transition-colors hover:border-black hover:bg-black hover:text-white md:text-[20px]"
        >
          Read More
        </Link>
      </div>
    </section>
  );
}
