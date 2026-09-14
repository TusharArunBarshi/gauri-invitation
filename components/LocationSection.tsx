"use client";

import { motion } from "motion/react";
import { invitation } from "@/data/invitation";

export default function LocationSection() {
  return (
    <section className="relative overflow-hidden bg-[#f4ead5] px-5 py-24 sm:px-8">

      {/* Decorative background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b58a3a] opacity-[0.08] blur-[110px]" />

        <div className="absolute left-5 top-8 text-6xl text-[#741c24]/5">
          ❈
        </div>

        <div className="absolute bottom-8 right-5 text-6xl text-[#741c24]/5">
          ❈
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-3xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p
            className="text-sm tracking-[0.2em] text-[#741c24]"
            style={{
              fontFamily: "var(--font-devanagari-sans)",
            }}
          >
            आपले स्वागत आहे
          </p>

          <h2
            className="mt-3 text-4xl font-semibold text-[#481016] sm:text-5xl"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
           आमच्या घराचा पत्ता
          </h2>

          <div className="mx-auto mt-5 flex items-center justify-center gap-3">
            <span className="h-px w-14 bg-[#b58a3a]" />
            <span className="text-[#b58a3a]">❈</span>
            <span className="h-px w-14 bg-[#b58a3a]" />
          </div>
        </motion.div>

        {/* Location card */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.9 }}
          className="relative mt-12 rounded-[30px] border-2 border-[#b58a3a] bg-[#741c24] p-3 shadow-[0_25px_60px_rgba(72,16,22,0.2)]"
        >
          <div className="rounded-[23px] border border-[#b58a3a]/50 px-6 py-12 text-center sm:px-10">

            {/* Location symbol */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#b58a3a] text-3xl text-[#b58a3a]"
            >
              ♡
            </motion.div>

            <p
              className="mt-7 text-2xl text-[#f7f0df] sm:text-3xl"
              style={{
                fontFamily: "var(--font-devanagari-serif)",
              }}
            >
              बार्शी परिवार
            </p>

            <div className="mx-auto my-6 h-px w-16 bg-[#b58a3a]" />

            <p
              className="mx-auto max-w-xl text-lg leading-9 text-[#f7f0df]/90"
              style={{
                fontFamily: "var(--font-devanagari-serif)",
              }}
            >
              {invitation.location.address}
            </p>

            {/* Maps button */}
            <motion.a
              href={invitation.location.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="mt-9 inline-flex items-center gap-3 rounded-full border border-[#b58a3a] bg-[#f7f0df] px-7 py-3 text-base font-medium text-[#741c24] shadow-lg transition-colors duration-300 hover:bg-[#b58a3a] hover:text-[#481016]"
              style={{
                fontFamily: "var(--font-devanagari-sans)",
              }}
            >
              <span className="text-lg">↗</span>
              Google Maps वर पहा
            </motion.a>

          </div>
        </motion.div>

        {/* Bottom text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-10 text-center text-sm text-[#481016]/65"
          style={{
            fontFamily: "var(--font-devanagari-serif)",
          }}
        >
          आपल्या आगमनाने सोहळ्याची शोभा वाढेल.
        </motion.p>

      </div>
    </section>
  );
}