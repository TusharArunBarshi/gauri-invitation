"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { invitation } from "@/data/invitation";

export default function PhotoSection() {
  return (
    <section className="relative overflow-hidden bg-[#f6efe3] px-5 py-28 sm:px-8">

      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[650px] w-[650px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b58a3a]/10 blur-[140px]" />

        <div className="absolute -left-32 top-1/4 h-72 w-72 rounded-full bg-[#741c24]/5 blur-[100px]" />

        <div className="absolute -right-32 bottom-1/4 h-72 w-72 rounded-full bg-[#741c24]/5 blur-[100px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
          className="text-center"
        >
          <p
            className="text-sm tracking-[0.25em] text-[#741c24]"
            style={{
              fontFamily: "var(--font-devanagari-sans)",
            }}
          >
            मंगलमय आठवणी
          </p>

          <h2
            className="mt-4 text-4xl font-semibold text-[#481016] sm:text-5xl md:text-6xl"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            गौरीचे सुंदर क्षण
          </h2>

          <div className="mx-auto mt-6 flex items-center justify-center gap-4">
            <span className="h-px w-20 bg-[#b58a3a]/70" />

            <span className="text-xl text-[#b58a3a]">
              ❈
            </span>

            <span className="h-px w-20 bg-[#b58a3a]/70" />
          </div>

          <p
            className="mx-auto mt-7 max-w-xl text-base leading-8 text-[#481016]/65 sm:text-lg"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            प्रेम, श्रद्धा आणि भक्तीने सजलेले
            <br className="hidden sm:block" />
            हे मंगलमय क्षण.
          </p>
        </motion.div>

        {/* Gallery */}
        <div className="relative mx-auto mt-16 max-w-5xl">

          {/* Main Gauri photograph */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1 }}
            className="relative mx-auto w-full max-w-[520px]"
          >

            {/* Outer frame */}
            <div className="absolute -inset-4 rounded-[34px] border border-[#b58a3a]/40" />

            {/* Main frame */}
            <div className="relative rounded-[30px] border-2 border-[#b58a3a] bg-[#741c24] p-2 shadow-[0_30px_80px_rgba(72,16,22,0.2)]">

              <div className="relative aspect-[4/5] overflow-hidden rounded-[23px]">

                <Image
                  src={invitation.images.mainGauri}
                  alt="गौरी माता"
                  fill
                  sizes="(max-width: 768px) 90vw, 520px"
                  className="object-cover transition-transform duration-1000 hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#481016]/30 via-transparent to-white/10" />

              </div>
            </div>

            {/* Main image label */}
            <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-[#b58a3a] bg-[#f7f0df] px-7 py-2 shadow-lg">
              <p
                className="whitespace-nowrap text-sm text-[#741c24]"
                style={{
                  fontFamily: "var(--font-devanagari-serif)",
                }}
              >
                श्री गौरी माता
              </p>
            </div>

          </motion.div>

          {/* Secondary content */}
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 md:absolute md:-bottom-16 md:left-0 md:right-0 md:mt-0">

            {/* Gauri secondary image */}
            <motion.div
              initial={{ opacity: 0, x: -35, rotate: -5 }}
              whileInView={{ opacity: 1, x: 0, rotate: -4 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.2,
                duration: 0.9,
              }}
              className="relative mx-auto w-full max-w-[240px]"
            >

              <div className="rounded-[24px] border-2 border-[#b58a3a] bg-[#f7f0df] p-2 shadow-[0_20px_50px_rgba(72,16,22,0.18)]">

                <div className="relative aspect-[4/5] overflow-hidden rounded-[17px]">

                  <Image
                    src="/images/gauri/gauri-main.jpg"
                    alt="गौरी सोहळा"
                    fill
                    sizes="240px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />

                </div>

              </div>

            </motion.div>

            {/* Family / Event Video */}
            <motion.div
              initial={{ opacity: 0, x: 35, rotate: 5 }}
              whileInView={{ opacity: 1, x: 0, rotate: 4 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.35,
                duration: 0.9,
              }}
              className="relative mx-auto w-full max-w-[240px]"
            >

              <div className="rounded-[24px] border-2 border-[#b58a3a] bg-[#741c24] p-2 shadow-[0_20px_50px_rgba(72,16,22,0.22)]">

                <div className="relative aspect-[4/5] overflow-hidden rounded-[17px] bg-black">

                <Image
                    src="/images/gauri/gauri-01.jpg"
                    alt="गौरी सोहळा"
                    fill
                    sizes="240px"
                    className="object-cover transition-transform duration-700 hover:scale-105"
                  />

                </div>

              </div>

            </motion.div>

          </div>
        </div>

        {/* Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.25,
            duration: 0.9,
          }}
          className="mx-auto mt-32 max-w-3xl text-center"
        >

          <div className="mx-auto flex max-w-xs items-center justify-center gap-3">
            <span className="h-px flex-1 bg-[#b58a3a]/50" />

            <span className="text-[#b58a3a]">
              ❈
            </span>

            <span className="h-px flex-1 bg-[#b58a3a]/50" />
          </div>

          <p
            className="mt-8 text-lg leading-9 text-[#481016]/80 sm:text-xl"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            {invitation.message}
          </p>

          <p
            className="mt-7 text-2xl font-semibold text-[#741c24]"
            style={{
              fontFamily: "var(--font-devanagari-serif)",
            }}
          >
            {invitation.familyName}
          </p>

        </motion.div>

      </div>
    </section>
  );
}