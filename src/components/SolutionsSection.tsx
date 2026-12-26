"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SOLUTIONS, type SolutionItem } from "@/data/verdiacData";
import { PillArrowButton } from "./PillArrowButton";
import { EASE_OUT_EXPO } from "@/lib/motion";

const ACCORDION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

interface SolutionsSectionProps {
  onSelectSolution: (solution: SolutionItem) => void;
}

export function SolutionsSection({ onSelectSolution }: SolutionsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="solutions"
      className="scroll-mt-20 bg-white pt-[76px] pb-[48px] lg:pt-[92px] lg:pb-[44px]"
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
        <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:h-[512px]">
          {SOLUTIONS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <article
                key={item.id}
                onClick={() => setActiveIndex(idx)}
                style={{ "--card-grow": isActive ? 512 : 360 } as React.CSSProperties}
                className="group relative flex w-full min-h-[280px] sm:min-h-[320px] flex-col justify-end lg:h-[512px] lg:min-h-0 lg:flex-1 lg:basis-0 lg:[flex-grow:var(--card-grow)] min-w-0 cursor-pointer overflow-hidden rounded-[20px] bg-[#003034] select-none lg:transition-[flex-grow] lg:duration-[560ms] lg:ease-[cubic-bezier(0.32,0.72,0,1)]"
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="eager"
                  decoding="async"
                  style={{ objectPosition: item.objectPosition }}
                  className={`absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out will-change-transform ${
                    isActive
                      ? "scale-[1.02] group-hover:scale-[1.05]"
                      : "scale-[1.05] group-hover:scale-[1.08]"
                  }`}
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

                <div className="relative z-10 flex flex-col justify-end pt-[160px] p-6 sm:pt-[180px] sm:p-8 lg:absolute lg:inset-x-0 lg:bottom-0 lg:pt-0 lg:p-[40px]">
                  <h3 className="text-[24px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key="details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{
                          height: "auto",
                          opacity: 1,
                          transition: {
                            height: { duration: 0.48, ease: ACCORDION_EASE },
                            opacity: {
                              duration: 0.3,
                              delay: 0.1,
                              ease: "easeOut",
                            },
                          },
                        }}
                        exit={{
                          height: 0,
                          opacity: 0,
                          transition: {
                            opacity: { duration: 0.15, ease: "easeIn" },
                            height: {
                              duration: 0.36,
                              delay: 0.04,
                              ease: ACCORDION_EASE,
                            },
                          },
                        }}
                        className="overflow-hidden"
                      >
                        <motion.div
                          initial={{ y: 8 }}
                          animate={{ y: 0 }}
                          exit={{ y: 4 }}
                          transition={{ duration: 0.38, ease: ACCORDION_EASE }}
                          className="pt-3 lg:w-[420px]"
                        >
                          <p className="text-[15px] font-medium text-white/85">
                            {item.subtitle}
                          </p>
                          <p className="mt-4 max-w-[405px] text-[15px] leading-[1.58] text-white/80">
                            {item.description}
                          </p>
                        </motion.div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="mt-7">
                    <PillArrowButton
                      label="More Details"
                      variant={isActive ? "light" : "outline-white"}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectSolution(item);
                      }}
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
