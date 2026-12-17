"use client";

import { motion } from "motion/react";

interface ServiceVisualProps {
  serviceNumber: string;
  className?: string;
}

export function ServiceVisual({
  serviceNumber,
  className = "",
}: ServiceVisualProps) {
  return (
    <div
      className={`relative flex size-full items-center justify-center overflow-hidden rounded-[17.7px] border border-[#e6e6e6] bg-[#f7f7f8] p-5 sm:p-7 ${className}`}
    >
      {/* Subtle brand dot/grid backdrop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(0,0,0,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,0,0,0.04) 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      {/* Soft top-right Enfiq blush glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full bg-[#d41717]/10 blur-3xl"
      />

      {serviceNumber === "01" && <HolisticSolutionsVisual />}
      {serviceNumber === "02" && <UiUxDesignVisual />}
      {serviceNumber === "03" && <WebAppDevVisual />}
      {serviceNumber === "04" && <NoCodeDevVisual />}
      {serviceNumber === "05" && <SeoGrowthVisual />}
      {serviceNumber === "06" && <WorkflowAutomationVisual />}
    </div>
  );
}

/* 01: Comprehensive Digital Solutions */
function HolisticSolutionsVisual() {
  const pillars = [
    { tag: "UI/UX", label: "Design System" },
    { tag: "DEV", label: "Full-Stack & No-Code" },
    { tag: "SEO", label: "Organic Growth" },
    { tag: "AI", label: "Smart Automation" },
  ];

  return (
    <div className="relative z-10 flex w-full max-w-[470px] flex-col gap-3.5">
      {/* Top Studio Header Bar */}
      <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-[#d41717]" />
          <span className="font-[family-name:var(--font-display)] text-xs font-bold tracking-tight text-black">
            ENFIQ
          </span>
          <span className="text-xs text-[#707070]">/ Growth Engine</span>
        </div>
        <span className="rounded-full bg-[#fde8e8] px-2.5 py-0.5 text-[11px] font-semibold text-[#d41717]">
          End-to-End
        </span>
      </div>

      {/* Central Hub + 4 Pillars */}
      <div className="grid grid-cols-2 gap-3">
        {pillars.map((p, idx) => (
          <motion.div
            key={p.tag}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: idx * 0.06 }}
            className={`flex flex-col justify-between gap-3 rounded-xl border bg-white p-3.5 shadow-xs ${
              idx === 0
                ? "border-[#d41717] shadow-[3px_3px_0px_0px_#d41717]"
                : "border-black/10"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`rounded-md px-2 py-0.5 text-[10px] font-bold tracking-wider ${
                  idx === 0
                    ? "bg-[#d41717] text-white"
                    : "bg-[#f3f4f6] text-[#323232]"
                }`}
              >
                {p.tag}
              </span>
              <span className="size-1.5 rounded-full bg-emerald-500" />
            </div>
            <p className="text-[14px] font-semibold text-black">{p.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Bottom Metric Strip */}
      <div className="flex items-center justify-between rounded-xl border border-dashed border-[#d41717]/60 bg-white/90 px-4 py-2.5">
        <span className="text-xs font-medium text-[#707070]">
          Strategy → Design → Launch → Scale
        </span>
        <span className="text-xs font-bold text-[#d41717]">10+ Industries</span>
      </div>
    </div>
  );
}

/* 02: Creative UI/UX Design */
function UiUxDesignVisual() {
  return (
    <div className="relative z-10 flex w-full max-w-[470px] flex-col gap-3">
      {/* Artboard Canvas */}
      <div className="relative rounded-2xl border border-black/10 bg-white p-4 shadow-xs">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="size-2.5 rounded-full bg-[#e5e5e5]" />
            <span className="size-2.5 rounded-full bg-[#e5e5e5]" />
            <span className="size-2.5 rounded-full bg-[#d41717]" />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="size-4 rounded-full border border-black/10 bg-[#d41717]" />
            <span className="size-4 rounded-full border border-black/10 bg-[#141414]" />
            <span className="size-4 rounded-full border border-black/10 bg-[#f4f4f4]" />
            <span className="ml-1 text-[11px] font-medium text-[#707070]">
              Design Tokens
            </span>
          </div>
        </div>

        {/* Dashed Red Selection Frame with Corner Handles */}
        <div className="relative rounded-xl border-[1.5px] border-dashed border-[#d41717] bg-[#fafafa] p-4">
          <span className="absolute -left-1 -top-1 size-2 border border-[#d41717] bg-white" />
          <span className="absolute -right-1 -top-1 size-2 border border-[#d41717] bg-white" />
          <span className="absolute -bottom-1 -left-1 size-2 border border-[#d41717] bg-white" />
          <span className="absolute -bottom-1 -right-1 size-2 border border-[#d41717] bg-white" />

          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col gap-2">
              <span className="inline-block w-fit rounded-full border border-[#dddddd] bg-white px-2.5 py-0.5 text-[10px] uppercase text-black">
                Hero Component
              </span>
              <div className="h-3.5 w-36 rounded bg-[#141414]" />
              <div className="h-2.5 w-28 rounded bg-[#707070]/35" />
              <div className="mt-1 inline-flex w-fit items-center gap-1.5 rounded-full bg-[#d41717] px-3 py-1 text-[10px] font-medium text-white">
                <span>Get Started</span>
                <span className="size-2.5 rounded-full bg-white" />
              </div>
            </div>

            {/* Typography Specimen Card */}
            <div className="flex size-20 shrink-0 flex-col items-center justify-center rounded-xl border border-black/10 bg-white shadow-2xs">
              <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-[#d41717]">
                Aa
              </span>
              <span className="text-[10px] text-[#707070]">8px Grid</span>
            </div>
          </div>
        </div>

        {/* Floating Multiplayer Cursors */}
        <motion.div
          animate={{ x: [0, 8, 0], y: [0, -4, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-2.5 left-12 rounded-full bg-[#141414] px-2.5 py-0.5 text-[10px] font-medium text-white shadow-sm"
        >
          Alex · UI
        </motion.div>
        <motion.div
          animate={{ x: [0, -8, 0], y: [0, 4, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-2.5 right-10 rounded-full bg-[#d41717] px-2.5 py-0.5 text-[10px] font-medium text-white shadow-sm"
        >
          Elena · UX
        </motion.div>
      </div>
    </div>
  );
}

/* 03: Custom Web & App Development */
function WebAppDevVisual() {
  return (
    <div className="relative z-10 grid w-full max-w-[475px] grid-cols-1 gap-3 sm:grid-cols-[1.15fr_0.85fr]">
      {/* Dark Code Window */}
      <div className="flex flex-col gap-2.5 rounded-2xl bg-[#161616] p-4 text-left font-mono text-[11px] text-white shadow-sm">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-[#d41717]" />
            <span className="size-2 rounded-full bg-white/25" />
            <span className="size-2 rounded-full bg-white/25" />
          </div>
          <span className="text-[10px] text-white/50">app/page.tsx</span>
        </div>
        <div className="flex flex-col gap-1.5 leading-relaxed">
          <p>
            <span className="text-[#ff6b6b]">export async</span>{" "}
            <span className="text-white">function</span>{" "}
            <span className="text-amber-300">App</span>() {"{"}
          </p>
          <p className="pl-3 text-white/70">
            const data = <span className="text-[#ff6b6b]">await</span>{" "}
            api.fetch();
          </p>
          <p className="pl-3 text-white/70">
            return &lt;<span className="text-emerald-400">Dashboard</span>{" "}
            fast /&gt;;
          </p>
          <p>{"}"}</p>
        </div>
        <div className="mt-auto flex items-center gap-2 rounded-lg bg-white/5 px-2.5 py-1.5 text-[10px] text-emerald-400">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          <span>Build compiled in 420ms</span>
        </div>
      </div>

      {/* Live Performance Card */}
      <div className="flex flex-col justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-[3px_3px_0px_0px_#d41717]">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#707070]">
            Production Ready
          </span>
          <p className="mt-1 text-2xl font-bold text-black">99.9%</p>
          <p className="text-xs text-[#707070]">Uptime & Edge SSR</p>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-medium text-black">Performance</span>
            <span className="font-bold text-[#d41717]">100</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#efefef]">
            <motion.div
              initial={{ width: "40%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 0.7 }}
              className="h-full rounded-full bg-[#d41717]"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1">
          {["Next.js", "React", "APIs"].map((t) => (
            <span
              key={t}
              className="rounded-md border border-black/10 bg-[#f8f8f8] px-2 py-0.5 text-[10px] font-medium text-black"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 04: Custom No-Code Development */
function NoCodeDevVisual() {
  return (
    <div className="relative z-10 flex w-full max-w-[470px] flex-col gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-xs">
      {/* Top Breakpoint & Publish Bar */}
      <div className="flex items-center justify-between border-b border-[#efefef] pb-2.5">
        <div className="flex items-center gap-1.5">
          <span className="rounded-md bg-[#141414] px-2 py-0.5 text-[10px] font-semibold text-white">
            Desktop 1440
          </span>
          <span className="rounded-md bg-[#f3f4f6] px-2 py-0.5 text-[10px] font-medium text-[#707070]">
            Tablet
          </span>
          <span className="rounded-md bg-[#f3f4f6] px-2 py-0.5 text-[10px] font-medium text-[#707070]">
            Mobile 390
          </span>
        </div>
        <span className="rounded-full bg-[#d41717] px-3 py-0.5 text-[10px] font-semibold text-white">
          Publish Live
        </span>
      </div>

      {/* Layers + Visual Stack */}
      <div className="grid grid-cols-[120px_1fr] gap-3">
        <div className="flex flex-col gap-1.5 rounded-xl bg-[#f8f8f8] p-2.5 text-[11px]">
          <span className="text-[10px] font-semibold uppercase text-[#707070]">
            Layers
          </span>
          <span className="rounded bg-white px-2 py-1 font-medium text-black shadow-2xs">
            ▸ Navbar
          </span>
          <span className="rounded border border-[#d41717] bg-[#fde8e8]/60 px-2 py-1 font-semibold text-[#d41717]">
            ▾ Hero Stack
          </span>
          <span className="rounded bg-white px-2 py-1 font-medium text-black shadow-2xs">
            ▸ CMS Grid
          </span>
        </div>

        <div className="flex flex-col justify-between gap-2.5 rounded-xl border border-dashed border-[#d41717] bg-[#fcfcfc] p-3.5">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold text-black">
              Framer / Webflow CMS
            </span>
            <span className="rounded bg-[#fde8e8] px-1.5 py-0.5 text-[10px] font-bold text-[#d41717]">
              Auto-Layout
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div className="h-12 rounded-lg border border-black/10 bg-white p-2">
              <div className="h-2 w-12 rounded bg-black/80" />
              <div className="mt-1.5 h-1.5 w-16 rounded bg-black/20" />
            </div>
            <div className="h-12 rounded-lg border border-black/10 bg-white p-2">
              <div className="h-2 w-10 rounded bg-[#d41717]" />
              <div className="mt-1.5 h-1.5 w-14 rounded bg-black/20" />
            </div>
          </div>
          <span className="text-[10px] text-[#707070]">
            Zero-handoff visual launch in days
          </span>
        </div>
      </div>
    </div>
  );
}

/* 05: Strategic SEO Optimization */
function SeoGrowthVisual() {
  const bars = [34, 48, 44, 62, 78, 96];

  return (
    <div className="relative z-10 flex w-full max-w-[470px] flex-col gap-3">
      {/* Search Result Preview */}
      <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white px-4 py-2.5 shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="flex size-6 items-center justify-center rounded-full bg-[#fde8e8] text-xs font-bold text-[#d41717]">
            #1
          </span>
          <div>
            <p className="text-xs font-semibold text-black">
              enfiq.com — Scalable Digital Products
            </p>
            <p className="text-[10px] text-[#707070]">
              Core Web Vitals: Passed · Rich Schema Active
            </p>
          </div>
        </div>
        <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700">
          100 SEO
        </span>
      </div>

      {/* Organic Traffic Growth Card */}
      <div className="flex items-end justify-between gap-4 rounded-2xl border border-black/10 bg-white p-4 shadow-[3px_3px_0px_0px_#d41717]">
        <div className="flex flex-col gap-1">
          <span className="text-[11px] font-medium uppercase tracking-wide text-[#707070]">
            Organic Impressions
          </span>
          <span className="text-2xl font-bold text-black">+284%</span>
          <span className="text-[11px] font-medium text-[#d41717]">
            Compounding search growth
          </span>
        </div>

        {/* Animated Bar Chart */}
        <div className="flex h-20 items-end gap-2">
          {bars.map((h, i) => (
            <motion.div
              key={i}
              initial={{ height: 10 }}
              animate={{ height: `${h}%` }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className={`w-4 rounded-t-md ${
                i >= 4 ? "bg-[#d41717]" : "bg-[#141414]/15"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

/* 06: Smart Workflow Automation */
function WorkflowAutomationVisual() {
  return (
    <div className="relative z-10 flex w-full max-w-[475px] flex-col gap-3">
      {/* Top Pipeline Status */}
      <div className="flex items-center justify-between rounded-xl border border-black/10 bg-white px-4 py-2 shadow-xs">
        <div className="flex items-center gap-2">
          <span className="size-2 animate-pulse rounded-full bg-[#d41717]" />
          <span className="text-xs font-semibold text-black">
            n8n + AI Agent Pipeline
          </span>
        </div>
        <span className="rounded-full bg-[#141414] px-2.5 py-0.5 text-[10px] font-medium text-white">
          Running 24/7
        </span>
      </div>

      {/* Node Graph */}
      <div className="relative flex flex-col items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-4 shadow-xs sm:flex-row">
        {/* Trigger Node */}
        <div className="flex w-full flex-col gap-1 rounded-xl border border-black/10 bg-[#f8f8f8] p-3 sm:w-[125px]">
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#707070]">
            Trigger
          </span>
          <span className="text-xs font-semibold text-black">Webhook / CRM</span>
        </div>

        {/* Dashed Connector */}
        <div className="hidden h-[2px] flex-1 border-t-2 border-dashed border-[#d41717] sm:block" />

        {/* Central AI Agent Hub */}
        <div className="flex w-full flex-col items-center gap-1 rounded-xl border-[1.5px] border-[#d41717] bg-[#fde8e8]/45 px-3.5 py-3 text-center shadow-[3px_3px_0px_0px_#d41717] sm:w-[150px]">
          <span className="rounded bg-[#d41717] px-2 py-0.5 text-[9px] font-bold uppercase text-white">
            AI Agent
          </span>
          <span className="text-xs font-bold text-black">
            LLM + Tool Router
          </span>
          <span className="text-[10px] text-[#707070]">Make · Zapier · n8n</span>
        </div>

        {/* Dashed Connector */}
        <div className="hidden h-[2px] flex-1 border-t-2 border-dashed border-[#d41717] sm:block" />

        {/* Output Actions */}
        <div className="flex w-full flex-col gap-1.5 sm:w-[125px]">
          <div className="rounded-lg border border-black/10 bg-[#f8f8f8] px-2.5 py-1.5 text-[11px] font-semibold text-black">
            ✓ Lead Enriched
          </div>
          <div className="rounded-lg border border-black/10 bg-[#f8f8f8] px-2.5 py-1.5 text-[11px] font-semibold text-black">
            ✓ Slack & Email
          </div>
        </div>
      </div>
    </div>
  );
}
