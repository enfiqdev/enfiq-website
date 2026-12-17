"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export function ContactSection() {
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "quick",
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong. Please try again.");
      } else {
        setSubmitted(true);
        setMessage("");
        setEmail("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="w-full px-5 py-10 md:px-6 md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="mx-auto flex max-w-[1200px] flex-col items-center justify-center gap-[32px] rounded-[15px] bg-[#f4f4f4] px-6 py-[40px] md:px-10"
      >
        <div className="flex flex-col items-center gap-[16px]">
          <span className="rounded-full border border-[#dddddd] px-[16px] py-[8px] text-[14px] uppercase text-black">
            Our Contact us
          </span>
          <h2 className="text-center text-[28px] font-semibold leading-[1.3] text-black md:text-[32px]">
            Start Your Next Project With Us
          </h2>
        </div>

        <p className="max-w-2xl text-center text-[18px] font-medium leading-[1.45] tracking-[-0.02em] text-[#323232] md:text-[24px]">
          Let&apos;s create solutions that takes your start-up to the next
          level. Contact us today to get started. Your future customers are
          waiting.
        </p>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex w-full max-w-[580px] items-center justify-center gap-3 rounded-2xl border border-emerald-200 bg-white p-6 text-emerald-800 shadow-sm"
          >
            <CheckCircle2 className="size-6 shrink-0 text-emerald-600" />
            <p className="text-[16px] font-medium">
              Thanks for reaching out! Our team will get back to you within 24
              hours.
            </p>
          </motion.div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex w-full max-w-[580px] flex-col gap-[16px]"
          >
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Message"
              required
              rows={3}
              className="h-[100px] w-full resize-none rounded-[16px] border border-[#2a2a2a]/20 bg-white p-[15px] text-[16px] text-black placeholder:text-black/30 focus:border-[#d41717] focus:outline-none"
            />
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your mail"
                required
                className="flex-1 rounded-[50px] border border-[#2a2a2a]/20 bg-white px-[18px] py-[13px] text-[16px] text-black placeholder:text-black/30 focus:border-[#d41717] focus:outline-none"
              />
              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: loading ? 1 : 1.03 }}
                whileTap={{ scale: loading ? 1 : 0.97 }}
                className="inline-flex cursor-pointer items-center justify-center rounded-[77px] bg-[#d41717] px-[24px] py-[13px] text-[16px] font-normal leading-[24px] text-white shadow-[inset_0px_4px_6px_2px_rgba(255,255,255,0.3)] transition-colors hover:bg-[#bc1313] disabled:opacity-60"
              >
                {loading ? "Sending..." : "Get in touch"}
              </motion.button>
            </div>
            {error && (
              <p className="text-center text-sm text-[#d41717]">{error}</p>
            )}
          </form>
        )}
      </motion.div>
    </section>
  );
}
