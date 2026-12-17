"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { FaqSection } from "@/components/home/FaqSection";
import { Footer } from "@/components/Footer";

type CalNamespaceFn = ((...args: unknown[]) => void) & {
  q?: unknown[];
};

type CalGlobalFn = ((...args: unknown[]) => void) & {
  loaded?: boolean;
  ns?: Record<string, CalNamespaceFn>;
  q?: unknown[];
};

declare global {
  interface Window {
    Cal?: CalGlobalFn;
  }
}

function ensureCalLoader() {
  if (typeof window === "undefined") return;
  if (window.Cal) return;

  const p = function (api: { q?: unknown[] }, args: IArguments | unknown[]) {
    api.q = api.q || [];
    api.q.push(args);
  };

  const cal: CalGlobalFn = function (...args: unknown[]) {
    const calRef = window.Cal!;
    if (!calRef.loaded) {
      calRef.ns = {};
      calRef.q = calRef.q || [];
      const script = document.createElement("script");
      script.src = "https://app.cal.com/embed/embed.js";
      script.async = true;
      document.head.appendChild(script);
      calRef.loaded = true;
    }
    if (args[0] === "init") {
      const api: CalNamespaceFn = function (...nsArgs: unknown[]) {
        p(api, nsArgs);
      };
      const namespace = args[1];
      api.q = api.q || [];
      if (typeof namespace === "string") {
        calRef.ns = calRef.ns || {};
        calRef.ns[namespace] = calRef.ns[namespace] || api;
        p(calRef.ns[namespace], args);
        p(calRef, ["initNamespace", namespace]);
      } else {
        p(calRef, args);
      }
      return;
    }
    p(calRef, args);
  };

  window.Cal = cal;
}

export default function ContactPage() {
  const calContainerRef = useRef<HTMLDivElement>(null);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const el = calContainerRef.current;
    if (!el) return;

    ensureCalLoader();
    el.innerHTML = "";

    const Cal = window.Cal;
    if (!Cal) return;

    Cal("init", "30min", { origin: "https://app.cal.com" });

    const ns = Cal.ns?.["30min"];
    if (ns) {
      ns("inline", {
        elementOrSelector: el,
        calLink: "enfiq/30min",
        config: {
          layout: "month_view",
          theme: "light",
        },
      });

      ns("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: {
            "cal-brand": "#d41717",
          },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      });
    }

    return () => {
      el.innerHTML = "";
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "contact",
          firstName,
          lastName,
          email,
          phone,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setMessage("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#fdfdfd]">
      <Navbar />

      {/* Book a Call (Live Cal.com Inline Embed) Section */}
      <section
        id="book-call"
        className="mx-auto w-full max-w-[1200px] px-5 pt-6 pb-12 md:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center gap-8 rounded-[16px] border border-[#707070]/60 bg-[#f3f4f6] px-4 py-10 md:px-8"
        >
          <span className="rounded-full border border-[#dddddd] bg-white px-[16px] py-[8px] text-[14px] text-black">
            Book a Call
          </span>

          {/* Official Cal.com Inline Embed (https://cal.com/enfiq/30min) */}
          <div className="w-full max-w-[1040px]">
            <div
              ref={calContainerRef}
              id="my-cal-inline-30min"
              className="min-h-[540px] w-full overflow-auto"
            />
          </div>

          {/* Direct Email & Phone Pills */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-2 md:gap-12">
            <a
              href="mailto:team@enfiq.com"
              className="flex items-center gap-4 transition-opacity hover:opacity-80"
            >
              <span className="flex size-[56px] items-center justify-center rounded-full border border-[#707070]/30 bg-[#efefef]">
                <img
                  src="/assets/6adc25eeb44906e0.svg"
                  alt=""
                  className="size-6"
                />
              </span>
              <span className="font-[family-name:var(--font-instrument)] text-[16px] text-black">
                team@enfiq.com
              </span>
            </a>

            <a
              href="tel:8657448214"
              className="flex items-center gap-4 transition-opacity hover:opacity-80"
            >
              <span className="flex size-[56px] items-center justify-center rounded-full border border-[#707070]/30 bg-[#efefef]">
                <img
                  src="/assets/157faf7af287eb21.svg"
                  alt=""
                  className="size-6"
                />
              </span>
              <span className="font-[family-name:var(--font-instrument)] text-[16px] text-black">
                86574 48214
              </span>
            </a>
          </div>
        </motion.div>
      </section>

      {/* Get in touch Form Section */}
      <section className="mx-auto flex w-full max-w-[1200px] flex-col items-center gap-8 px-5 pt-6 pb-16 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="flex flex-col items-center gap-4 text-center"
        >
          <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
            Contact us Form
          </span>
          <h1 className="text-[32px] font-semibold leading-[1.3] text-black md:text-[40px]">
            Get in touch
          </h1>
          <p className="text-[18px] font-medium text-[#323232] md:text-[22px]">
            We&apos;d love to hear from you. Please fill out this form.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex w-full max-w-[580px] items-center justify-center gap-3 rounded-2xl border border-emerald-200 bg-white p-8 text-emerald-800 shadow-sm"
          >
            <CheckCircle2 className="size-6 shrink-0 text-emerald-600" />
            <p className="text-[16px] font-medium">
              Message received! Our team at Enfiq will reach out shortly.
            </p>
          </motion.div>
        ) : (
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="flex w-full max-w-[580px] flex-col gap-5"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-8">
              <label className="flex flex-col gap-1.5">
                <span className="font-[family-name:var(--font-instrument)] text-[16px] text-black">
                  First name
                </span>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="First name"
                  className="rounded-[12px] border border-[#4c4c4c]/20 bg-[#f3f4f6] px-4 py-3 text-[16px] text-black shadow-xs focus:border-[#d41717] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="font-[family-name:var(--font-instrument)] text-[16px] text-black">
                  Last name
                </span>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Last name"
                  className="rounded-[12px] border border-[#4c4c4c]/20 bg-[#f3f4f6] px-4 py-3 text-[16px] text-black shadow-xs focus:border-[#d41717] focus:bg-white focus:outline-none"
                />
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="font-[family-name:var(--font-instrument)] text-[16px] text-black">
                Email
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="rounded-[12px] border border-[#4c4c4c]/20 bg-[#f3f4f6] px-4 py-3 text-[16px] text-black shadow-xs focus:border-[#d41717] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-[family-name:var(--font-instrument)] text-[16px] text-black">
                Phone number
              </span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="rounded-[12px] border border-[#4c4c4c]/20 bg-[#f3f4f6] px-4 py-3 text-[16px] text-black shadow-xs focus:border-[#d41717] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-[family-name:var(--font-instrument)] text-[16px] text-black">
                Message
              </span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell us about your project..."
                className="resize-none rounded-[12px] border border-[#4c4c4c]/20 bg-[#f3f4f6] px-4 py-3 text-[16px] text-black shadow-xs focus:border-[#d41717] focus:bg-white focus:outline-none"
              />
            </label>

            <label className="flex items-center gap-2.5 text-[14px] text-[#707070]">
              <input
                type="checkbox"
                required
                className="size-4 rounded border-[#4c4c4c]/30 accent-[#d41717]"
              />
              <span>
                You agree to our friendly{" "}
                <Link
                  href="/privacy-policy"
                  className="underline underline-offset-2 transition-colors hover:text-black"
                >
                  privacy policy
                </Link>
                .
              </span>
            </label>

            {error && (
              <p className="text-center text-sm text-[#d41717]">{error}</p>
            )}

            <motion.button
              type="submit"
              disabled={loading}
              whileHover={{ scale: loading ? 1 : 1.01 }}
              whileTap={{ scale: loading ? 1 : 0.99 }}
              className="mt-2 w-full cursor-pointer rounded-[77px] bg-[#d41717] px-6 py-3.5 text-[16px] font-medium text-white shadow-[inset_0px_4px_6px_2px_rgba(255,255,255,0.3)] transition-colors hover:bg-[#bc1313] disabled:opacity-60"
            >
              {loading ? "Sending..." : "Send message"}
            </motion.button>
          </motion.form>
        )}
      </section>

      <FaqSection />
      <Footer />
    </main>
  );
}
