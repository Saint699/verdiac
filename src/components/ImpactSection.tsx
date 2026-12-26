"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { IMPACT_SLIDES } from "@/data/verdiacData";
import { SmoothImageCrossfade } from "./SmoothPrimitives";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";

const SMOOTH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ImpactSection() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [textHeight, setTextHeight] = useState<number | null>(null);
  const activeNodeRef = useRef<HTMLDivElement | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);

  const slide = IMPACT_SLIDES[index];
  const images = useMemo(
    () =>
      IMPACT_SLIDES.map((s) => ({
        src: s.image,
        alt: s.alt,
        objectPosition: s.objectPosition,
      })),
    []
  );

  // Measure only the currently active entering slide so the card smoothly glides to its exact height
  const attachActiveRef = useCallback((node: HTMLDivElement | null) => {
    if (observerRef.current) {
      observerRef.current.disconnect();
      observerRef.current = null;
    }
    activeNodeRef.current = node;
    if (!node) return;

    const measure = () => {
      setTextHeight(Math.ceil(node.getBoundingClientRect().height));
    };
    measure();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(measure);
      ro.observe(node);
      observerRef.current = ro;
    }
  }, []);

  useEffect(() => {
    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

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
      className="relative scroll-mt-20 overflow-hidden bg-[#003034] py-12 lg:py-[40px] lg:h-[618px]"
    >
      {/* Elliptically masked subtle square grid overlay from SVG #49 */}
      <div
        aria-hidden="true"
        className="impact-grid-overlay pointer-events-none absolute inset-0"
      />

      <div className="relative z-10 flex h-full w-full flex-col gap-10 lg:flex-row lg:items-center lg:gap-0">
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

        {/* Right Edge-Bleed Photo Stage — locked height so outer section never shifts */}
        <div className="relative mx-4 sm:mx-6 lg:mx-0 flex min-h-[580px] sm:min-h-[600px] flex-col items-center justify-between lg:h-[538px] lg:min-h-0 lg:flex-1 lg:justify-center overflow-hidden rounded-[20px] lg:rounded-none lg:rounded-l-[20px] bg-[#002326] px-4 py-6 sm:p-8 lg:px-6 lg:py-0">
          {/* Background full-bleed simultaneous crossfade — zero green flash */}
          <div className="pointer-events-none absolute inset-0 z-0">
            <SmoothImageCrossfade
              images={images}
              activeIndex={index}
              className="h-full w-full"
            />
          </div>

          {/* Subtle dark bottom gradient matching SVG paint4_linear */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[4]"
            style={{
              background:
                "linear-gradient(180deg, rgba(3,3,3,0) 40%, rgba(3,3,3,0.72) 100%)",
            }}
          />

          {/* Centered Floating White Card — only this card smoothly resizes inside the fixed stage */}
          <div className="relative z-10 flex w-full items-center justify-center">
            <motion.div
              whileHover={{ y: -4 }}
              transition={SPRING_TACTILE}
              className="relative w-full max-w-[340px] lg:max-w-[320px] overflow-hidden rounded-[20px] bg-white p-4 pb-6 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)]"
            >
              {/* Inset photo crossfade — stays solid with zero blank flash */}
              <div className="relative aspect-[4/3] sm:aspect-[5/4] lg:aspect-auto lg:h-[256px] w-full shrink-0 overflow-hidden rounded-[14px] bg-[#DCE5E7]">
                <SmoothImageCrossfade
                  images={images}
                  activeIndex={index}
                  className="h-full w-full"
                />
              </div>

              {/* Smoothly height-animated text wrapper matching SmoothCollapse curve */}
              <div
                style={{
                  height: textHeight !== null ? `${textHeight}px` : "auto",
                }}
                className="relative overflow-hidden transition-[height] duration-[620ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
                <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                  <motion.div
                    key={`text-${slide.id}`}
                    ref={attachActiveRef}
                    custom={direction}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: 0.54,
                        delay: 0.08,
                        ease: SMOOTH_EASE,
                      },
                    }}
                    exit={{
                      opacity: 0,
                      y: -8,
                      transition: {
                        duration: 0.22,
                        ease: SMOOTH_EASE,
                      },
                    }}
                    className="w-full pt-4 lg:pt-5"
                  >
                    <h3 className="text-[20px] sm:text-[21px] font-normal leading-[1.2] tracking-[-0.02em] text-[#003034]">
                      {slide.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.52] text-[#0F0F0F]/64">
                      {slide.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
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
