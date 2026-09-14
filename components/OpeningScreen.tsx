"use client";

import { useState } from "react";
import { motion } from "motion/react";
import Image from "next/image";
import { invitation } from "@/data/invitation";

type OpeningScreenProps = {
  onEnter: () => void;
};

export default function OpeningScreen({
  onEnter,
}: OpeningScreenProps) {
  const [opening, setOpening] = useState(false);

  const handleEnter = () => {
    if (opening) return;

    // Start the music immediately from the user's click.
    window.dispatchEvent(new Event("gauri-start-music"));

    // Begin curtain animation.
    setOpening(true);

    // Wait until curtains have opened before
    // switching completely to the main invitation.
    setTimeout(() => {
      onEnter();
    }, 1500);
  };

  return (
    <main className="fixed inset-0 z-[200] overflow-hidden bg-[#481016]">
      {/* BACKGROUND */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#741c24_0%,#481016_60%,#28090d_100%)]" />

      {/* GOLDEN GLOW */}
      <motion.div
        className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b58a3a]/10 blur-3xl"
        animate={{
          scale: opening ? 1.6 : 1,
          opacity: opening ? 0 : 1,
        }}
        transition={{
          duration: 1.3,
        }}
      />

      {/* CENTER CONTENT */}
      <motion.div
        className="absolute inset-0 z-[60] flex flex-col items-center justify-center px-6 text-center"
        animate={{
          opacity: opening ? 0 : 1,
          scale: opening ? 0.92 : 1,
        }}
        transition={{
          duration: 0.55,
          ease: "easeInOut",
        }}
      >
        {/* DIYA */}
        <motion.div
          className="mb-5 text-5xl"
          animate={{
            y: [0, -6, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 2.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          🪔
        </motion.div>

        {/* GANESH MANTRA */}
        <p className="mb-4 font-[var(--font-devanagari-sans)] text-sm tracking-[0.25em] text-[#e4c477]">
          ॥ श्री गणेशाय नमः ॥
        </p>

        {/* TITLE */}
        <h1 className="font-[var(--font-devanagari-serif)] text-4xl font-semibold leading-tight text-[#f7f0df] sm:text-6xl">
          {invitation.title}
        </h1>

        {/* GOLD LINE */}
        <div className="my-5 flex items-center gap-4">
          <span className="h-px w-14 bg-[#b58a3a]" />
          <span className="text-[#e4c477]">✦</span>
          <span className="h-px w-14 bg-[#b58a3a]" />
        </div>

        {/* SUBTITLE */}
        <p className="mb-9 font-[var(--font-devanagari-serif)] text-xl text-[#f0d9a0]">
          {invitation.subtitle}
        </p>

        {/* ENTER BUTTON */}
        <motion.button
          type="button"
          onClick={handleEnter}
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.96,
          }}
          className="relative z-[70] min-h-14 min-w-48 overflow-hidden rounded-full border-2 border-[#d1aa58] bg-[#741c24] px-10 py-3 font-[var(--font-devanagari-sans)] text-lg font-semibold text-[#fff8e8] shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
        >
          <span className="relative z-10">
            प्रवेश करा
          </span>

          <motion.span
            className="absolute inset-0 bg-[#922b35]"
            initial={{
              x: "-100%",
            }}
            whileHover={{
              x: "0%",
            }}
            transition={{
              duration: 0.35,
            }}
          />
        </motion.button>

        <p className="mt-5 text-xs text-[#d7bd83]/70">
          आमंत्रण पाहण्यासाठी प्रवेश करा
        </p>
      </motion.div>

      {/* LEFT CURTAIN */}
      <motion.div
        className="absolute left-0 top-0 z-40 h-full w-1/2 overflow-hidden"
        initial={{
          x: "0%",
        }}
        animate={{
          x: opening ? "-105%" : "0%",
        }}
        transition={{
          duration: 1.45,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <CurtainSide side="left" />
      </motion.div>

      {/* RIGHT CURTAIN */}
      <motion.div
        className="absolute right-0 top-0 z-40 h-full w-1/2 overflow-hidden"
        initial={{
          x: "0%",
        }}
        animate={{
          x: opening ? "105%" : "0%",
        }}
        transition={{
          duration: 1.45,
          ease: [0.76, 0, 0.24, 1],
        }}
      >
        <CurtainSide side="right" />
      </motion.div>

      {/* TOP GOLD TRIM */}
      <motion.div
        className="absolute left-0 top-0 z-50 h-3 w-full bg-[#2c080d]"
        animate={{
          opacity: opening ? 0 : 1,
        }}
        transition={{
          duration: 0.5,
        }}
      />

      {/* GOLD PARTICLES */}
      {!opening && (
        <>
          <FloatingParticle
            className="left-[12%] top-[25%]"
            delay={0}
          />

          <FloatingParticle
            className="left-[22%] top-[68%]"
            delay={0.8}
          />

          <FloatingParticle
            className="right-[14%] top-[30%]"
            delay={1.3}
          />

          <FloatingParticle
            className="right-[23%] top-[72%]"
            delay={0.4}
          />

          <FloatingParticle
            className="left-[40%] top-[18%]"
            delay={1.8}
          />

          <FloatingParticle
            className="right-[38%] top-[82%]"
            delay={1.1}
          />
        </>
      )}
    </main>
  );
}


/* =========================================
   CURTAIN
========================================= */

function CurtainSide({
  side,
}: {
  side: "left" | "right";
}) {
  return (
    <div className="relative h-full w-full">
      {/* VELVET */}
      <div
        className={`absolute inset-0 ${
          side === "left"
            ? "bg-[linear-gradient(90deg,#25060b_0%,#551019_18%,#861f29_42%,#68151e_65%,#3a0a10_85%,#210509_100%)]"
            : "bg-[linear-gradient(90deg,#210509_0%,#3a0a10_15%,#68151e_35%,#861f29_58%,#551019_82%,#25060b_100%)]"
        }`}
      />

      {/* VELVET FOLDS */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute left-[10%] top-0 h-full w-[10%] bg-black/25 blur-md" />

        <div className="absolute left-[28%] top-0 h-full w-[8%] bg-[#c23a48]/20 blur-md" />

        <div className="absolute left-[49%] top-0 h-full w-[11%] bg-black/25 blur-md" />

        <div className="absolute left-[72%] top-0 h-full w-[9%] bg-[#d04a56]/15 blur-md" />

        <div className="absolute left-[90%] top-0 h-full w-[7%] bg-black/30 blur-md" />
      </div>

      {/* GOLD EDGE */}
      <div
        className={`absolute top-0 h-full w-[2px] bg-[#c59a4a]/60 ${
          side === "left"
            ? "right-0"
            : "left-0"
        }`}
      />

      {/* DECORATIVE GOLD DOTS */}
      <div
        className={`absolute top-0 h-full w-3 opacity-60 ${
          side === "left"
            ? "right-2"
            : "left-2"
        }`}
        style={{
          backgroundImage:
            "radial-gradient(circle, #d1aa58 1px, transparent 1px)",
          backgroundSize: "6px 14px",
        }}
      />
    </div>
  );
}


/* =========================================
   FLOATING PARTICLES
========================================= */

function FloatingParticle({
  className,
  delay,
}: {
  className: string;
  delay: number;
}) {
  return (
    <motion.span
      className={`absolute z-[80] h-1.5 w-1.5 rounded-full bg-[#e4c477] ${className}`}
      animate={{
        y: [0, -14, 0],
        opacity: [0.2, 0.9, 0.2],
        scale: [0.8, 1.2, 0.8],
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    />
  );
}