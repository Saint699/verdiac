"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SOLUTIONS, type SolutionItem } from "@/data/verdiacData";
import { PillArrowButton } from "./PillArrowButton";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

export function SolutionsSection({ onSelectSolution }: SolutionsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="solutions"
      className="bg-white pt-[76px] pb-[60px] lg:pt-[92px] lg:pb-[64px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[80px]">
        {/* Header Row matching exact SVG positions */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.72, ease: EASE_OUT_EXPO }}
          className="mb-10 flex flex-col gap-6 lg:mb-[36px] lg:flex-row lg:items-end lg:justify-between"
        >
          <h2 className="max-w-[680px] text-[34px] sm:text-[40px] lg:text-[44px] font-normal leading-[1.12] tracking-[-0.025em] text-[#003034]">
            Empowering the World with
            <br />
            Clean Energy Solutions
          </h2>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:gap-10 lg:gap-16 lg:pb-1">
            <span className="inline-flex items-start gap-1 text-[16px] font-normal text-[#003034] whitespace-nowrap">
              <sup className="mt-1.5 text-[10px] font-medium opacity-90">01</sup>
              <span>Our Solutions</span>
            </span>

            <p className="max-w-[425px] text-[15px] leading-[1.55] text-[#030303]/64">
              Discover the sustainable technologies we use to drive the global
              transition to renewable energy.
            </p>
          </div>
        </motion.div>

        {/* Interactive Horizontal Accordion Cards */}
        <div className="flex flex-col gap-6 lg:flex-row lg:h-[512px]">
          {SOLUTIONS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <motion.article
                key={item.id}
                layout
                transition={SPRING_TACTILE}
                onClick={() => setActiveIndex(idx)}
                style={{ flexGrow: isActive ? 512 : 360 }}
                className={`group relative h-[440px] lg:h-[512px] min-w-0 flex-1 basis-0 cursor-pointer overflow-hidden rounded-[20px] bg-[#003034] select-none`}
              >
                <motion.img
                  src={item.image}
                  alt={item.alt}
                  animate={{ scale: isActive ? 1.02 : 1.05 }}
                  transition={{ duration: 0.75, ease: EASE_OUT_EXPO }}
                  style={{ objectPosition: item.objectPosition }}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />

                {/* Bottom dark gradient matching exact SVG paint1/2/3 */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-500"
                  style={{
                    background: isActive
                      ? "linear-gradient(180deg, rgba(3,3,3,0) 6%, rgba(3,3,3,0.52) 52%, rgba(3,3,3,0.92) 100%)"
                      : "linear-gradient(180deg, rgba(3,3,3,0) 20%, rgba(3,3,3,0.45) 62%, rgba(3,3,3,0.9) 100%)",
                  }}
                />

                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-7 sm:p-9 lg:p-[40px]">
                  <motion.h3
                    layout="position"
                    transition={SPRING_TACTILE}
                    className="text-[24px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-white"
                  >
                    {item.title}
                  </motion.h3>

                  <AnimatePresence initial={false} mode="popLayout">
                    {isActive && (
                      <motion.div
                        key="details"
                        initial={{ opacity: 0, height: 0, y: 12 }}
                        animate={{ opacity: 1, height: "auto", y: 0 }}
                        exit={{ opacity: 0, height: 0, y: 8 }}
                        transition={{ duration: 0.42, ease: EASE_OUT_EXPO }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 text-[15px] font-medium text-white/85">
                          {item.subtitle}
                        </p>
                        <p className="mt-4 max-w-[405px] text-[15px] leading-[1.58] text-white/80">
                          {item.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <motion.div layout="position" className="mt-7">
                    <PillArrowButton
                      label="More Details"
                      variant={isActive ? "light" : "outline-white"}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSolution(item);
                      }}
                    />
                  </motion.div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
