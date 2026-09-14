"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { invitation } from "@/data/invitation";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#f6efe3]">

      {/* Background glow */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d2a84c]/10 blur-[140px]" />

        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#741c24]/5 blur-[100px]" />

        <div className="absolute -right-32 bottom-10 h-96 w-96 rounded-full bg-[#741c24]/5 blur-[100px]" />
      </div>

      {/* Decorative vertical borders */}
      <div className="pointer-events-none absolute bottom-5 left-3 top-5 hidden w-px bg-[#b58a3a]/30 sm:block" />
      <div className="pointer-events-none absolute bottom-5 right-3 top-5 hidden w-px bg-[#b58a3a]/30 sm:block" />

      {/* Main content */}
      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl items-center justify-center px-5 py-14 sm:px-10">

        <div className="relative w-full max-w-5xl">

          {/* Outer invitation frame */}
          <div className="absolute -inset-3 rounded-[40px] border border-[#b58a3a]/30" />

          <div className="absolute -inset-1 rounded-[36px] border border-[#741c24]/20" />

          {/* Main card */}
          <div className="relative overflow-hidden rounded-[34px] border border-[#b58a3a]/60 bg-[#f7f0df] px-6 py-10 shadow-[0_30px_100px_rgba(72,16,22,0.12)] sm:px-12 sm:py-14 md:px-16">

           

            {/* Corner decorations */}
            <div className="pointer-events-none absolute left-5 top-5 text-3xl text-[#b58a3a]/50">
              ❧
            </div>

            <div className="pointer-events-none absolute right-5 top-5 -scale-x-100 text-3xl text-[#b58a3a]/50">
              ❧
            </div>

            <div className="pointer-events-none absolute bottom-5 left-5 rotate-180 text-3xl text-[#b58a3a]/50">
              ❧
            </div>

            <div className="pointer-events-none absolute bottom-5 right-5 rotate-180 -scale-x-100 text-3xl text-[#b58a3a]/50">
              ❧
            </div>

            {/* Mantra */}
            <motion.div
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="pt-8 text-center"
            >
              <p
                className="text-sm tracking-[0.18em] text-[#741c24] sm:text-base"
                style={{
                  fontFamily: "var(--font-devanagari-serif)",
                }}
              >
                ॥ श्री गणेशाय नमः ॥
              </p>

              <div className="mx-auto mt-5 flex items-center justify-center gap-3">
                <span className="h-px w-16 bg-[#b58a3a]" />
                <span className="text-lg text-[#b58a3a]">❈</span>
                <span className="h-px w-16 bg-[#b58a3a]" />
              </div>
            </motion.div>

            {/* Title */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 1 }}
              className="mt-7 text-center"
            >
              <p
                className="text-sm text-[#741c24] sm:text-base"
                style={{
                  fontFamily: "var(--font-devanagari-serif)",
                }}
              >
                मंगल निमंत्रण
              </p>

              <h1
                className="mt-2 text-4xl font-bold leading-tight text-[#481016] sm:text-5xl md:text-6xl"
                style={{
                  fontFamily: "var(--font-devanagari-serif)",
                }}
              >
                गौरी आगमन
              </h1>

              <h2
                className="mt-1 text-3xl font-semibold text-[#741c24] sm:text-4xl md:text-5xl"
                style={{
                  fontFamily: "var(--font-devanagari-serif)",
                }}
              >
                सोहळा
              </h2>
            </motion.div>

            {/* Main visual area */}
            <div className="mt-10 flex flex-col items-center justify-center gap-10 md:flex-row md:gap-16">

              {/* Image */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  delay: 0.6,
                  duration: 1.2,
                }}
                className="relative shrink-0"
              >
                <div className="absolute -inset-4 rounded-[190px_190px_30px_30px] border border-[#b58a3a]/40" />

                <div className="absolute -inset-2 rounded-[185px_185px_28px_28px] border-2 border-[#b58a3a]" />

                <div className="relative h-[430px] w-[300px] overflow-hidden rounded-[175px_175px_24px_24px] border-4 border-[#741c24] bg-[#741c24] p-1 shadow-[0_25px_60px_rgba(72,16,22,0.25)] sm:h-[500px] sm:w-[350px]">

                  <div className="relative h-full w-full overflow-hidden rounded-[165px_165px_18px_18px]">

                    <Image
                      src={invitation.images.mainGauri}
                      alt="गौरी माता"
                      fill
                      priority
                      sizes="(max-width: 640px) 300px, 350px"
                      className="object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#481016]/25 via-transparent to-white/10" />

                  </div>
                </div>
              </motion.div>

              {/* Invitation text */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.9,
                  duration: 1,
                }}
                className="max-w-md text-center md:text-left"
              >

                <p
                  className="text-lg leading-9 text-[#481016]/80 sm:text-xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  श्री गौरी मातेच्या आगमनाचा
                  मंगल सोहळा आमच्या घरी आयोजित
                  केला आहे.
                </p>

                <p
                  className="mt-5 text-lg leading-9 text-[#481016]/80 sm:text-xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  या शुभ प्रसंगी आपण सहकुटुंब
                  सहपरिवार उपस्थित राहून
                  गौरी मातेचे दर्शन घ्यावे,
                  हीच मनःपूर्वक विनंती.
                </p>

                <div className="my-8 flex items-center justify-center gap-3 md:justify-start">
                  <span className="h-px w-14 bg-[#b58a3a]" />
                  <span className="text-[#b58a3a]">◆</span>
                  <span className="h-px w-14 bg-[#b58a3a]" />
                </div>

                <p
                  className="text-2xl font-semibold text-[#741c24] sm:text-3xl"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  {invitation.familyName}
                </p>

                <p
                  className="mt-5 text-lg text-[#481016]"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  {invitation.event.mainDay.date}
                </p>

                <p
                  className="mt-1 text-base text-[#741c24]"
                  style={{
                    fontFamily: "var(--font-devanagari-serif)",
                  }}
                >
                  {invitation.event.mainDay.day}
                </p>

                <div className="mt-6 inline-flex rounded-full border border-[#b58a3a] px-6 py-2">
                  <span
                    className="text-base text-[#741c24]"
                    style={{
                      fontFamily: "var(--font-devanagari-serif)",
                    }}
                  >
                    गौरी दर्शन
                  </span>
                </div>

              </motion.div>

            </div>

            {/* Bottom decoration */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 1.5, duration: 0.8 }}
              className="mx-auto mt-12 flex max-w-sm items-center justify-center gap-3"
            >
              <span className="h-px flex-1 bg-[#b58a3a]/50" />
              <span className="text-xl text-[#b58a3a]">❈</span>
              <span className="h-px flex-1 bg-[#b58a3a]/50" />
            </motion.div>

            {/* Scroll hint */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2, duration: 1 }}
              className="mt-7 text-center"
            >
              <p
                className="text-xs tracking-[0.15em] text-[#741c24]/60"
                style={{
                  fontFamily: "var(--font-devanagari-sans)",
                }}
              >
                पुढे पहा
              </p>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                }}
                className="mt-2 text-lg text-[#b58a3a]"
              >
                ↓
              </motion.div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}