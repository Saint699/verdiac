"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS, type ProjectItem } from "@/data/verdiacData";
import { PillArrowButton } from "./PillArrowButton";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [expandedId, setExpandedId] = useState<string>(PROJECTS[0].id);

  return (
    <section
      id="projects"
      className="bg-white pt-[60px] pb-[44px] lg:pt-[56px] lg:pb-[40px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[80px]">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between lg:mb-[38px]"
        >
          <span className="inline-flex items-start gap-1 text-[16px] font-normal text-[#003034]">
            <sup className="mt-1.5 text-[10px] font-medium opacity-90">03</sup>
            <span>Our Projects</span>
          </span>

          <h2 className="text-[34px] sm:text-[42px] lg:text-[48px] font-normal leading-[1.1] tracking-[-0.025em] text-[#003034]">
            Real Projects. Real Impact
          </h2>
        </motion.div>

        {/* Accordion List */}
        <div>
          {PROJECTS.map((project, idx) => {
            const isOpen = expandedId === project.id;
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.05,
                  ease: EASE_OUT_EXPO,
                }}
                className="border-b border-[#003034]/32"
              >
                <button
                  type="button"
                  onClick={() =>
                    setExpandedId((prev) =>
                      prev === project.id ? "" : project.id
                    )
                  }
                  aria-expanded={isOpen}
                  className={`group grid w-full cursor-pointer grid-cols-1 items-center gap-4 text-left transition-colors lg:grid-cols-[392px_256px_112px_1fr] ${
                    isOpen ? "py-5 lg:py-[18px]" : "py-5 lg:py-[24px]"
                  }`}
                >
                  <span
                    className={`text-[24px] sm:text-[26px] font-normal leading-[1.2] tracking-[-0.02em] text-[#003034] transition-transform duration-300 group-hover:translate-x-1`}
                  >
                    {project.title}
                  </span>

                  <span className="text-[16px] font-normal text-[#030303]/64">
                    {project.location}
                  </span>

                  <span className="text-[16px] font-normal tabular-nums text-[#030303]/64">
                    {project.year}
                  </span>

                  <div className="flex flex-wrap items-center gap-3 lg:flex-nowrap lg:justify-end">
                    {project.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        layout
                        transition={SPRING_TACTILE}
                        className={`inline-flex h-[48px] items-center justify-center rounded-full border px-5 text-[15px] font-normal whitespace-nowrap transition-colors duration-300 ${
                          isOpen
                            ? "border-[#003034] bg-[#003034] text-white"
                            : "border-[#003034]/12 bg-white text-[#003034] group-hover:border-[#003034]/35"
                        }`}
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`content-${project.id}`}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <div className="pb-8 lg:pb-[32px] pt-2">
                        {/* Dual-image gallery matching 936:320 + 320:320 ratio */}
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[936fr_320fr]">
                          <div className="group relative h-[260px] sm:h-[320px] overflow-hidden rounded-[20px] bg-[#003034]">
                            <img
                              src={project.wideImage}
                              alt={project.wideAlt}
                              style={{ objectPosition: project.widePosition }}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  "linear-gradient(180deg, rgba(0,48,52,0) 56%, rgba(0,48,52,0.5) 100%)",
                              }}
                            />
                          </div>

                          <div className="group relative h-[260px] sm:h-[320px] overflow-hidden rounded-[20px] bg-[#030303]">
                            <img
                              src={project.squareImage}
                              alt={project.squareAlt}
                              style={{ objectPosition: project.squarePosition }}
                              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0"
                              style={{
                                background:
                                  "linear-gradient(180deg, rgba(3,3,3,0) 58%, rgba(3,3,3,0.48) 100%)",
                              }}
                            />
                          </div>
                        </div>

                        {/* Description + Learn More button */}
                        <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                          <p className="max-w-[910px] text-[15px] leading-[1.58] text-[#030303]/64">
                            {project.summary}
                          </p>
                          <div className="shrink-0">
                            <PillArrowButton
                              label="Learn More"
                              variant="outline-dark"
                              onClick={() => onSelectProject(project)}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
