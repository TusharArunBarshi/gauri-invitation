"use client";

import Image from "next/image";
import { motion } from "motion/react";

type DecorativeFrameProps = {
  children: React.ReactNode;
};

export default function DecorativeFrame({
  children,
}: DecorativeFrameProps) {
  return (
    <div className="relative overflow-hidden">

      {/* Top decorative border */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 z-20 h-24">
        <div className="absolute left-1/2 top-0 h-px w-[75%] -translate-x-1/2 bg-[#b58a3a]/60" />

        <motion.div
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute left-1/2 top-2 -translate-x-1/2"
        >
          <Image
            src="/images/decorations/bunchflower.png"
            alt=""
            width={110}
            height={70}
            className="h-auto w-[150px] object-contain opacity-80"
          />
        </motion.div>
      </div>

      {/* Left decorative line */}
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-20 hidden w-8 sm:block">
        <div className="absolute bottom-10 left-4 top-10 w-px bg-[#b58a3a]/30" />
      </div>

      {/* Right decorative line */}
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-20 hidden w-8 sm:block">
        <div className="absolute bottom-10 right-4 top-10 w-px bg-[#b58a3a]/30" />
      </div>

      {children}

      {/* Bottom decorative border */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-20 h-24">
        <div className="absolute bottom-0 left-1/2 h-px w-[75%] -translate-x-1/2 bg-[#b58a3a]/60" />

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="absolute bottom-2 left-1/2 -translate-x-1/2 rotate-180"
        >
          <Image
            src="/images/decorations/bunchflower.png"
            alt=""
            width={110}
            height={70}
            className="h-auto w-[125px] object-contain opacity-80"
          />
        </motion.div>
      </div>

    </div>
  );
}