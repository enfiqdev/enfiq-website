"use client";

import { motion } from "motion/react";
import { BookCallButton } from "@/components/BookCallButton";

const CARD_PATH =
  "M272.139 404.55L357.228 334.701C362.781 330.142 366 323.336 366 316.151V25C366 11.7452 355.255 1 342 1H25C11.7452 1 1 11.7452 1 25V386C1 399.255 11.7452 410 25 410H256.911C262.464 410 267.846 408.074 272.139 404.55Z";

const FIGMA_ICON_PATH =
  "M277.68 259.828C287.534 259.828 295.484 251.878 295.484 242.023V224.219H277.68C267.825 224.219 259.875 232.169 259.875 242.023C259.875 251.878 267.825 259.828 277.68 259.828ZM259.875 206.414C259.875 196.559 267.825 188.609 277.68 188.609H295.484V224.219H277.68C267.825 224.219 259.875 216.269 259.875 206.414ZM259.875 170.805C259.875 160.95 267.825 153 277.68 153H295.484V188.609H277.68C267.825 188.609 259.875 180.659 259.875 170.805ZM295.484 153H313.289C323.144 153 331.094 160.95 331.094 170.805C331.094 180.659 323.144 188.609 313.289 188.609H295.484V153ZM331.094 206.414C331.094 216.269 323.144 224.219 313.289 224.219C303.434 224.219 295.484 216.269 295.484 206.414C295.484 196.559 303.434 188.609 313.289 188.609C323.144 188.609 331.094 196.559 331.094 206.414Z";

const VSCODE_ICON_PATH =
  "M315.166 258.276C316.01 258.605 316.912 258.757 317.817 258.722C318.721 258.687 319.609 258.467 320.425 258.074L342.249 247.573C343.372 247.032 344.321 246.184 344.984 245.128C345.648 244.072 346 242.85 346 241.603V170.398C346 169.151 345.648 167.928 344.985 166.872C344.321 165.816 343.373 164.968 342.249 164.427L320.425 153.927C319.192 153.334 317.805 153.139 316.456 153.368C315.107 153.598 313.862 154.241 312.895 155.209L271.116 193.325L252.919 179.511C252.098 178.888 251.085 178.572 250.055 178.617C249.025 178.663 248.044 179.068 247.282 179.761L241.445 185.07C240.99 185.484 240.627 185.988 240.378 186.55C240.129 187.112 240 187.72 240 188.335C239.999 188.95 240.127 189.558 240.375 190.121C240.623 190.683 240.986 191.188 241.44 191.602L257.222 206L241.441 220.399C240.987 220.813 240.624 221.318 240.377 221.88C240.129 222.443 240.001 223.051 240.001 223.665C240.002 224.28 240.131 224.888 240.379 225.45C240.628 226.012 240.991 226.516 241.446 226.93L247.283 232.239C248.045 232.932 249.026 233.337 250.056 233.383C251.085 233.429 252.098 233.113 252.92 232.49L271.117 218.677L312.896 256.791C313.542 257.438 314.315 257.943 315.166 258.276ZM319.516 181.937L287.816 206L319.517 230.064L319.516 181.937Z";

const NOTION_ICON_PATH =
  "M259.694 171.585C262.989 174.262 264.225 174.059 270.418 173.644L328.784 170.141C330.02 170.141 328.991 168.904 328.581 168.701L318.882 161.692C317.027 160.252 314.549 158.6 309.805 159.011L253.294 163.136C251.236 163.339 250.821 164.373 251.642 165.194L259.694 171.585ZM263.196 185.189V246.598C263.196 249.897 264.844 251.134 268.558 250.926L332.701 247.216C336.416 247.013 336.831 244.743 336.831 242.062V181.064C336.831 178.387 335.802 176.943 333.527 177.146L266.496 181.064C264.022 181.271 263.196 182.512 263.196 185.189ZM326.518 188.479C326.929 190.334 326.518 192.189 324.663 192.401L321.571 193.019V238.352C318.886 239.796 316.413 240.622 314.35 240.622C311.046 240.622 310.221 239.589 307.747 236.502L287.532 204.763V235.468L293.927 236.917C293.927 236.917 293.927 240.627 288.769 240.627L274.538 241.448C274.128 240.627 274.538 238.564 275.983 238.153L279.693 237.124V196.522L274.547 196.107C274.132 194.252 275.165 191.575 278.05 191.368L293.314 190.339L314.355 222.487V194.044L308.988 193.43C308.578 191.16 310.225 189.513 312.288 189.309L326.518 188.479ZM248.551 157.571L307.336 153.243C314.553 152.625 316.413 153.035 320.949 156.335L339.715 169.523C342.807 171.789 343.84 172.407 343.84 174.88V247.216C343.84 251.748 342.193 254.433 336.42 254.84L268.147 258.965C263.819 259.172 261.752 258.554 259.482 255.665L245.662 237.734C243.189 234.435 242.16 231.966 242.16 229.077V164.779C242.16 161.074 243.812 157.978 248.551 157.571Z";

const WHY_CARDS = [
  {
    title: "Scalable-Driven\nProduct Design",
    description:
      "Our projects combine clean UX, strong performance, and SEO-ready design, built to scale as your business grows.",
    iconPath: FIGMA_ICON_PATH,
    evenOdd: false,
  },
  {
    title: "Fast MVP\nDevelopment",
    description:
      "We help startups and businesses launch MVPs quickly using Framer and modern tech, so you can test ideas and reach users faster.",
    iconPath: VSCODE_ICON_PATH,
    evenOdd: true,
  },
  {
    title: "End-to-End\nProject Delivery",
    description:
      "From strategy to design to development and launch, we handle everything no handoffs, no delays, just execution.",
    iconPath: NOTION_ICON_PATH,
    evenOdd: false,
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="w-full px-5 py-12 md:px-6 md:py-16">
      <div className="mx-auto flex max-w-[1144px] flex-col items-center gap-16 md:gap-[90px]">
        {/* Cards Block */}
        <div className="flex w-full flex-col items-center gap-[48px] md:gap-[64px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-[16px]"
          >
            <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
              Why Choose Us
            </span>
            <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
              Built for Speed, Quality, and Growth
            </h2>
          </motion.div>

          <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-3">
            {WHY_CARDS.map((card, idx) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="group relative flex min-h-[360px] flex-col justify-between px-[32px] py-[28px] transition-all duration-300 hover:-translate-y-1.5 hover:drop-shadow-[4px_4px_0px_#d41717] md:h-[409px]"
              >
                {/* Chamfered Card Background + Icon */}
                <svg
                  preserveAspectRatio="none"
                  viewBox="0 0 367 411"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="pointer-events-none absolute inset-0 size-full"
                >
                  <path
                    d={CARD_PATH}
                    fill="#EFEFEF"
                    strokeWidth="1.5"
                    className="stroke-[#707070]/30 transition-colors duration-300 group-hover:stroke-[#d41717]"
                  />
                  <path
                    d={card.iconPath}
                    fillRule={card.evenOdd ? "evenodd" : undefined}
                    clipRule={card.evenOdd ? "evenodd" : undefined}
                    strokeWidth="2"
                    className="fill-[#E3E3E3] stroke-transparent transition-all duration-300 group-hover:fill-transparent group-hover:stroke-[#d41717]"
                  />
                </svg>

                <h3 className="relative z-10 whitespace-pre-line text-[28px] font-light leading-[1.35] text-black transition-all duration-300 group-hover:font-normal md:text-[32px]">
                  {card.title}
                </h3>
                <p className="relative z-10 max-w-[270px] text-[15px] font-normal leading-[22px] text-[#707070] transition-colors duration-300 group-hover:font-medium group-hover:text-black md:min-h-[88px]">
                  {card.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Trusted by 20+ Brands */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex w-full flex-col items-center gap-12"
        >
          <p className="font-[family-name:var(--font-poppins)] text-[16px] uppercase tracking-wide text-black">
            Trusted by 20+ Brands
          </p>

          <div className="flex w-full max-w-[1060px] flex-col items-center gap-10 md:gap-12">
            {[
              [
                { src: "/assets/brands/oriole-overseas.png", alt: "Oriole Overseas", className: "h-[38px]" },
                { src: "/assets/brands/soulace.png", alt: "Soulace", className: "h-[40px]" },
                { src: "/assets/brands/iron-wala.png", alt: "Iron Wala", className: "h-[38px]" },
                { src: "/assets/brands/earthmai-foundation.png", alt: "Earthmai Foundation", className: "h-[38px]" },
                { src: "/assets/brands/tripifive-tours.png", alt: "Tripifive Tours", className: "h-[38px]" },
              ],
              [
                { src: "/assets/brands/civillabs.png", alt: "Civillabs", className: "h-[38px]" },
                { src: "/assets/brands/doordunnes.png", alt: "DoorDunnes", className: "h-[36px]" },
                { src: "/assets/brands/reeler-ai.png", alt: "Reeler AI", className: "h-[38px]" },
                { src: "/assets/brands/newslettr-ai.png", alt: "newslettrAI", className: "h-[40px]" },
                { src: "/assets/brands/navo.png", alt: "NAVO", className: "h-[38px]" },
              ],
              [
                { src: "/assets/brands/spacecom.png", alt: "spacecom", className: "h-[38px]" },
                { src: "/assets/brands/white-oak.png", alt: "White oak", className: "h-[38px]" },
                { src: "/assets/brands/tartan.png", alt: "Tartan", className: "h-[38px]" },
                { src: "/assets/brands/expify.png", alt: "Expify", className: "h-[38px]" },
                { src: "/assets/brands/astro.png", alt: "Astro", className: "h-[38px]" },
              ],
              [
                { src: "/assets/brands/bikerr.png", alt: "BIKERR", className: "h-[30px]" },
                { src: "/assets/brands/toasty-design.png", alt: "toasty Design", className: "h-[26px]" },
                { src: "/assets/brands/promptrr.png", alt: "Promptrr", className: "h-[36px]" },
                { src: "/assets/brands/grame-labs.png", alt: "grame. LABS", className: "h-[36px]" },
                { src: "/assets/brands/moodeng-credit.png", alt: "Moodeng Credit", className: "h-[34px]" },
              ],
            ].map((row, rowIdx) => (
              <div
                key={rowIdx}
                className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
              >
                {row.map((brand) => (
                  <img
                    key={brand.alt}
                    src={brand.src}
                    alt={brand.alt}
                    loading="lazy"
                    decoding="async"
                    className={`${brand.className} w-auto object-contain transition-transform duration-200 hover:scale-105`}
                  />
                ))}
              </div>
            ))}
          </div>

          <BookCallButton />
        </motion.div>
      </div>
    </section>
  );
}
