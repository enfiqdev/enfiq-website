"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PRODUCTS } from "@/data/siteData";

export function ProductsSection() {
  return (
    <section id="products" className="w-full px-5 py-12 md:px-6 md:py-16">
      <div className="mx-auto flex max-w-[1143px] flex-col items-center gap-[48px] md:gap-[64px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-[16px]"
        >
          <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
            Our Products
          </span>
          <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
            Tools Designed to Solve Real Problems
          </h2>
        </motion.div>

        <div className="grid w-full grid-cols-1 gap-8 md:grid-cols-2 md:gap-[24px]">
          {PRODUCTS.map((product, idx) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -4 }}
              className="group flex flex-col gap-5"
            >
              <Link
                href="/projects"
                className="relative block h-[280px] w-full overflow-hidden rounded-[8px] border border-[#cccdce] bg-white transition-all duration-300 group-hover:border-[#d41717] group-hover:shadow-[4px_4px_0px_0px_#d41717] sm:h-[320px] md:h-[350px]"
              >
                {product.secondaryImage ? (
                  <>
                    <img
                      src={product.secondaryImage}
                      alt={product.title}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-x-0 top-0 h-[74%] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <img
                      src={product.image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-x-0 bottom-0 h-[62%] w-full object-cover"
                    />
                  </>
                ) : (
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-x-0 bottom-0 h-[96%] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                )}

                <span className="absolute right-[12px] top-[12px] flex size-[52px] items-center justify-center rounded-full border border-[#cccdce] bg-white text-black shadow-xs md:size-[58px]">
                  <ArrowUpRight className="size-5" />
                </span>
              </Link>

              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <div
                    className="size-[30px] shrink-0 overflow-hidden rounded-[6px] border border-black/10"
                    style={{ backgroundColor: product.iconBg }}
                  >
                    <img
                      src={product.iconImage}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                  </div>
                  <h3 className="text-[22px] font-normal leading-[1.35] text-black md:text-[24px]">
                    {product.title}
                  </h3>
                </div>
                <div>
                  <span className="inline-block rounded-[33px] border border-[#707070]/30 px-[16px] py-[2px] text-[14px] leading-[21px] text-black">
                    {product.tag}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
