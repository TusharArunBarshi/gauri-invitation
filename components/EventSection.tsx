"use client";

import { motion } from "motion/react";
import { invitation } from "@/data/invitation";

export default function EventSection() {
  return (
    <section className="relative w-full overflow-hidden bg-[#481016] px-5 py-24 sm:px-8 sm:py-32">

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b58a3a]/10 blur-[130px]" />

        <div className="absolute -left-24 top-20 h-60 w-60 rounded-full bg-[#b58a3a]/5 blur-[90px]" />

        <div className="absolute -right-24 bottom-20 h-60 w-60 rounded-full bg-[#b58a3a]/5 blur-[90px]" />
      </div>

      {/* Main content */}
      <div className="relative z-10 mx-auto w-full max-w-4xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p
            className="text-sm tracking-[0.25em] text-[#b58a3a] sm:text-base"
            style={{
              fontFamily: "var(--font-devanagari-sans)",
            }}
          >
            शुभ प्रसंग
          </p>

          <h2
            className="mt-4 text-4xl font-semibold text-[#f7f0df] sm:text-5xl md:text-6xl"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            गौरी दर्शन
          </h2>

          {/* Ornament */}
          <div className="mx-auto mt-6 flex items-center justify-center gap-4">
            <span className="h-px w-16 bg-[#b58a3a]/60 sm:w-20" />

            <span className="text-xl text-[#b58a3a]">
              ❈
            </span>

            <span className="h-px w-16 bg-[#b58a3a]/60 sm:w-20" />
          </div>

          <p
            className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[#f7f0df]/75 sm:text-lg"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            श्री गौरी मातेचे दर्शन घेण्यासाठी आपण सहकुटुंब
            <br className="hidden sm:block" />
            सहपरिवार उपस्थित राहावे, हीच मनःपूर्वक विनंती.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mx-auto mt-16 w-full max-w-2xl sm:mt-20">

          {/* Central timeline line */}
          <div className="pointer-events-none absolute bottom-7 left-1/2 top-7 hidden w-px -translate-x-1/2 bg-[#b58a3a]/40 sm:block" />

          {/* ==================== 18 SEPTEMBER ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9 }}
            className="relative w-full"
          >

            {/* Timeline ornament */}
            <div className="relative z-20 mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#b58a3a] bg-[#481016]">
              <span className="text-xl text-[#b58a3a]">
                ❈
              </span>
            </div>

            {/* Event card */}
            <div className="relative mt-7 w-full rounded-[30px] border border-[#b58a3a]/50 bg-[#f7f0df] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.2)]">

              <div className="w-full rounded-[24px] border border-[#b58a3a]/40 px-5 py-9 text-center sm:px-10 sm:py-10">

                <p
                  className="text-xs tracking-[0.2em] text-[#741c24] sm:text-sm"
                  style={{
                    fontFamily: "var(--font-devanagari-sans)",
                  }}
                >
                  मुख्य दिवस
                </p>

                <h3
                  className="mt-4 text-3xl font-semibold text-[#481016] sm:text-4xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  {invitation.event.mainDay.date}
                </h3>

                <p
                  className="mt-2 text-lg text-[#741c24] sm:text-xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  {invitation.event.mainDay.day}
                </p>

                <div className="mx-auto my-6 h-px w-16 bg-[#b58a3a]" />

                <p
                  className="text-2xl font-semibold text-[#741c24] sm:text-3xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  गौरी दर्शन
                </p>

                <p
                  className="mt-3 text-sm leading-7 text-[#481016]/65 sm:text-base"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  गौरी मातेचे मंगल दर्शन
                </p>

              </div>
            </div>
          </motion.div>

          {/* Connector */}
          <div className="relative flex h-20 items-center justify-center">
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: 48 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="w-px bg-[#b58a3a]/50"
            />
          </div>

          {/* ==================== 19 SEPTEMBER ==================== */}
          <motion.div
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{
              delay: 0.15,
              duration: 0.9,
            }}
            className="relative w-full"
          >

            {/* Timeline ornament */}
            <div className="relative z-20 mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#b58a3a] bg-[#481016]">
              <span className="text-xl text-[#b58a3a]">
                ❈
              </span>
            </div>

            {/* Visarjan card */}
            <div className="relative mt-7 w-full rounded-[30px] border border-[#b58a3a]/50 bg-[#741c24] p-3 shadow-[0_25px_60px_rgba(0,0,0,0.25)]">

              <div className="w-full rounded-[24px] border border-[#b58a3a]/40 px-5 py-9 text-center sm:px-10 sm:py-10">

                <p
                  className="text-xs tracking-[0.2em] text-[#b58a3a] sm:text-sm"
                  style={{
                    fontFamily: "var(--font-devanagari-sans)",
                  }}
                >
                  अंतिम दिवस
                </p>

                <h3
                  className="mt-4 text-3xl font-semibold text-[#f7f0df] sm:text-4xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  {invitation.event.visarjan.date}
                </h3>

                <p
                  className="mt-2 text-lg text-[#f7f0df] sm:text-xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  {invitation.event.visarjan.day}
                </p>

                <div className="mx-auto my-6 h-px w-16 bg-[#b58a3a]" />

                <p
                  className="text-2xl font-semibold text-[#f7f0df] sm:text-3xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  गौरी विसर्जन
                </p>

                <p
                  className="mt-3 text-sm leading-7 text-[#f7f0df]/70 sm:text-base"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  मंगलमय निरोप
                </p>

              </div>
            </div>
          </motion.div>

        </div>

        {/* Bottom ornament */}
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.4,
            duration: 0.8,
          }}
          className="mx-auto mt-16 flex w-full max-w-sm items-center gap-4 sm:mt-20"
        >
          <span className="h-px flex-1 bg-[#b58a3a]/40" />

          <span className="text-xl text-[#b58a3a]">
            ❈
          </span>

          <span className="h-px flex-1 bg-[#b58a3a]/40" />
        </motion.div>

      </div>
    </section>
  );
}