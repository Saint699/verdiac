"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { IMPACT_SLIDES } from "@/data/verdiacData";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";

export function ImpactSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const slide = IMPACT_SLIDES[index];

  const handleNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % IMPACT_SLIDES.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex(
      (prev) => (prev - 1 + IMPACT_SLIDES.length) % IMPACT_SLIDES.length
    );
  };

  return (
    <section
      id="impact"
      className="relative scroll-mt-20 overflow-hidden bg-[#003034] py-12 lg:py-[40px] lg:min-h-[618px]"
    >
      {/* Elliptically masked subtle square grid overlay from SVG #49 */}
      <div
        aria-hidden="true"
        className="impact-grid-overlay pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 flex w-full flex-col gap-10 lg:flex-row lg:items-center lg:gap-0">
        {/* Left Copy Column aligned to 1280px grid rail */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="px-5 sm:px-8 lg:w-[max(604px,calc(50vw-116px))] lg:shrink-0 lg:pl-[max(80px,calc(50vw-640px))] lg:pr-12"
        >
          <span className="inline-flex items-start gap-1 text-[16px] font-normal text-white">
            <sup className="mt-1.5 text-[10px] font-medium opacity-90">02</sup>
            <span>Impact</span>
          </span>

          <h2 className="mt-6 max-w-[400px] text-[36px] sm:text-[42px] lg:text-[46px] font-normal leading-[1.16] tracking-[-0.025em] text-white">
            Switching to Renewables Comes With Real Benefits—for You and the
            Earth
          </h2>

          <p className="mt-8 max-w-[365px] text-[15px] leading-[1.58] text-white/64">
            See how clean energy supports both the environment and the economy.
          </p>
        </motion.div>

        {/* Right Edge-Bleed Photo Stage with Floating White Viewfinder Card */}
        <div className="relative mx-4 sm:mx-6 lg:mx-0 flex flex-col items-center justify-between lg:min-h-[538px] lg:flex-1 lg:justify-center overflow-hidden rounded-[20px] lg:rounded-none lg:rounded-l-[20px] bg-[#002326] px-4 py-6 sm:p-8 lg:px-6 lg:py-[56px]">
          {/* Background full-bleed image */}
          <AnimatePresence initial={false} mode="wait" custom={direction}>
            <motion.img
              key={`bg-${slide.id}`}
              src={slide.image}
              alt={slide.alt}
              initial={{ opacity: 0.2, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0.2, scale: 1.03 }}
              transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
              style={{ objectPosition: slide.objectPosition }}
              className="absolute inset-0 h-full w-full object-cover"
            />
          </AnimatePresence>

          {/* Subtle dark bottom gradient matching SVG paint4_linear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(3,3,3,0) 40%, rgba(3,3,3,0.78) 100%)",
            }}
          />

          {/* Centered Floating White Card — resizes naturally to fit text on every slide */}
          <div className="relative z-10 flex w-full items-center justify-center">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_TACTILE}
              className="relative h-auto w-full max-w-[340px] lg:max-w-[320px] lg:min-h-[418px] overflow-hidden rounded-[20px] bg-white p-4 pb-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
            >
              <AnimatePresence initial={false} mode="wait" custom={direction}>
                <motion.div
                  key={`card-${slide.id}`}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -28 }}
                  transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                  className="flex flex-col"
                >
                  <div className="aspect-[4/3] sm:aspect-[5/4] lg:aspect-auto lg:h-[256px] w-full shrink-0 overflow-hidden rounded-[14px] bg-[#DCE5E7]">
                    <img
                      src={slide.image}
                      alt={slide.alt}
                      style={{ objectPosition: slide.objectPosition }}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="pt-4 lg:pt-5">
                    <h3 className="text-[20px] sm:text-[21px] font-normal leading-[1.2] tracking-[-0.02em] text-[#003034]">
                      {slide.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.52] text-[#0F0F0F]/64">
                      {slide.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Previous / Next Controls sit cleanly below card on mobile, flanking on desktop */}
          <div className="relative z-20 mt-6 flex w-full max-w-[340px] items-center justify-between px-1 lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:max-w-none lg:px-[82px] lg:pb-[52px]">
            <motion.button
              type="button"
              onClick={handlePrev}
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.94 }}
              transition={SPRING_TACTILE}
              aria-label="Previous impact highlight"
              className="pointer-events-auto inline-flex cursor-pointer items-center gap-2.5 text-[15px] font-normal text-white transition-opacity hover:opacity-80"
            >
              <ArrowLeft className="h-[18px] w-[18px] stroke-[1.6]" />
              <span>Previous</span>
            </motion.button>

            <motion.button
              type="button"
              onClick={handleNext}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.94 }}
              transition={SPRING_TACTILE}
              aria-label="Next impact highlight"
              className="pointer-events-auto inline-flex cursor-pointer items-center gap-2.5 text-[15px] font-normal text-white transition-opacity hover:opacity-80"
            >
              <span>Next</span>
              <ArrowRight className="h-[18px] w-[18px] stroke-[1.6]" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
