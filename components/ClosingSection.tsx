"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { invitation } from "@/data/invitation";

export default function ClosingSection() {
  return (
    <section className="relative overflow-hidden bg-[#481016] px-5 py-28 text-[#f7f0df] sm:px-8">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b58a3a]/10 blur-[140px]" />

        <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-[#b58a3a]/5 blur-[100px]" />

        <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#b58a3a]/5 blur-[100px]" />
      </div>

      {/* Decorative borders */}
      <div className="pointer-events-none absolute inset-4 rounded-[30px] border border-[#b58a3a]/30 sm:inset-8 sm:rounded-[40px]" />

      <div className="relative z-10 mx-auto max-w-3xl text-center">

        {/* Lotus */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mx-auto w-fit"
        >
          <Image
            src="/images/decorations/bunchflower.png"
            alt=""
            width={130}
            height={80}
            className="h-auto w-[150px] object-contain mix-blend-screen opacity-75"
          />
        </motion.div>

        {/* Mantra */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="mt-5 text-sm tracking-[0.18em] text-[#b58a3a]"
          style={{
            fontFamily: "var(--font-devanagari-serif)",
          }}
        >
          ॥ श्री गणेशाय नमः ॥
        </motion.p>

        {/* Ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mx-auto mt-6 flex max-w-xs items-center justify-center gap-4"
        >
          <span className="h-px flex-1 bg-[#b58a3a]/50" />
          <span className="text-xl text-[#b58a3a]">❈</span>
          <span className="h-px flex-1 bg-[#b58a3a]/50" />
        </motion.div>

        {/* Main closing message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 1 }}
          className="mt-10"
        >
          <p
            className="text-lg leading-9 text-[#f7f0df]/85 sm:text-xl sm:leading-10"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            आपल्या प्रेमळ उपस्थितीने
            <br />
            आमचा गौरी आगमन सोहळा
            <br />
            अधिक मंगलमय होईल.
          </p>

          <p
            className="mt-7 text-lg leading-9 text-[#f7f0df]/85 sm:text-xl"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            आपण सहकुटुंब सहपरिवार
            <br />
            उपस्थित राहून गौरी मातेचे
            <br />
            मंगल दर्शन घ्यावे.
          </p>
        </motion.div>

        {/* Divider */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mx-auto my-10 flex max-w-sm items-center gap-4"
        >
          <span className="h-px flex-1 bg-[#b58a3a]/50" />
          <span className="text-2xl text-[#b58a3a]">❈</span>
          <span className="h-px flex-1 bg-[#b58a3a]/50" />
        </motion.div>

        {/* Family */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.15, duration: 0.9 }}
        >
          <p
            className="text-3xl font-semibold text-[#f7f0df] sm:text-4xl"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            {invitation.familyName}
          </p>

          {invitation.hostNames && (
            <p
              className="mt-4 text-base text-[#f7f0df]/70"
              style={{
                fontFamily: "var(--font-devanagari-serif)",
              }}
            >
              {invitation.hostNames}
            </p>
          )}
        </motion.div>

        {/* Final decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.5, duration: 1 }}
          className="mt-12"
        >
          <div className="mx-auto flex max-w-xs items-center justify-center gap-3">
            <span className="h-px flex-1 bg-[#b58a3a]/40" />
            <span className="text-sm text-[#b58a3a]">ॐ</span>
            <span className="h-px flex-1 bg-[#b58a3a]/40" />
          </div>

          <p
            className="mt-6 text-sm text-[#f7f0df]/50"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            श्री गौरी मातेच्या चरणी कोटी प्रणाम
          </p>
        </motion.div>

      </div>
    </section>
  );
}