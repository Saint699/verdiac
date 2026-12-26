"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { VerdiacCtaWatermark } from "./VerdiacIcons";
import { PillArrowButton } from "./PillArrowButton";
import { EASE_OUT_EXPO } from "@/lib/motion";

interface CtaBannerSectionProps {
  onGetInvolved: () => void;
}

export function CtaBannerSection({ onGetInvolved }: CtaBannerSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section
      ref={ref}
      className="bg-white py-10 lg:py-[40px]"
    >
      <div className="grid w-full grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-[836fr_580fr]">
        {/* Left photo banner — symmetric on mobile, edge-bleed on desktop */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.78, ease: EASE_OUT_EXPO }}
          className="relative mx-4 sm:mx-6 lg:mx-0 flex min-h-[280px] sm:min-h-[340px] lg:h-[538px] lg:min-h-0 items-center overflow-hidden rounded-[20px] lg:rounded-none lg:rounded-r-[20px] bg-[#003034]"
        >
          <motion.img
            src="/images/cta-hills.webp"
            alt="Rolling emerald hills shrouded in soft morning mist"
            style={{ y: bgY, scale: 1.12, objectPosition: "50% 32%" }}
            className="absolute inset-0 h-full w-full object-cover will-change-transform"
          />

          {/* Exact horizontal teal scrim matching SVG paint8_linear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(0,48,52,0.58) 0%, rgba(0,48,52,0.22) 60%, rgba(0,48,52,0) 100%)",
            }}
          />

          <div className="relative z-10 w-full py-12 px-6 sm:px-10 lg:py-0 lg:pl-[max(80px,calc(50vw-640px))] lg:pr-12">
            <h2 className="max-w-[460px] text-[36px] sm:text-[48px] lg:text-[62px] font-normal leading-[1.08] tracking-[-0.03em] text-white">
              For a Brighter,
              <br />
              Cleaner Future
            </h2>
          </div>
        </motion.div>

        {/* Right deep teal CTA card — symmetric on mobile, edge-bleed on desktop */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.78, delay: 0.08, ease: EASE_OUT_EXPO }}
          className="relative mx-4 sm:mx-6 lg:mx-0 flex min-h-[320px] lg:h-[538px] lg:min-h-0 flex-col justify-center overflow-hidden rounded-[20px] lg:rounded-none lg:rounded-l-[20px] bg-[#003034] py-12 px-6 sm:px-12 lg:py-0 lg:px-[80px]"
        >
          {/* Subtle screen-blended Verdiac watermark */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-84px] bottom-[-96px] w-[420px] lg:w-[512px] text-white opacity-[0.08] mix-blend-screen"
          >
            <VerdiacCtaWatermark className="h-auto w-full" />
          </div>

          <div className="relative z-10">
            <h2 className="max-w-none text-[28px] sm:text-[32px] lg:text-[34px] font-normal leading-[1.2] tracking-[-0.025em] text-white">
              Let’s Power the Planet
              <br />– Sustainably
            </h2>

            <p className="mt-6 max-w-[385px] text-[15px] leading-[1.6] text-white/85">
              Support innovative energy solutions that reduce emissions, protect
              ecosystems, and build a better tomorrow.
            </p>

            <div className="mt-10">
              <PillArrowButton
                label="Get Involved"
                variant="light"
                onClick={onGetInvolved}
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
