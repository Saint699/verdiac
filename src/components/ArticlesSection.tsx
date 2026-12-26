"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ARTICLES, type ArticleItem } from "@/data/verdiacData";
import { EASE_OUT_EXPO, SPRING_TACTILE } from "@/lib/motion";

const ACCORDION_EASE: [number, number, number, number] = [0.32, 0.72, 0, 1];

interface ArticlesSectionProps {
  onSelectArticle: (article: ArticleItem) => void;
}

export function ArticlesSection({ onSelectArticle }: ArticlesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeArticle = ARTICLES[activeIndex];

  return (
    <section
      id="resources"
      className="scroll-mt-20 bg-white pt-[52px] pb-[44px] lg:pt-[52px] lg:pb-[40px]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-[80px]">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.7, ease: EASE_OUT_EXPO }}
          className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between lg:mb-[42px]"
        >
          <h2 className="max-w-[680px] text-[34px] sm:text-[40px] lg:text-[44px] font-normal leading-[1.12] tracking-[-0.025em] text-[#003034]">
            Empowering the World with
            <br />
            Clean Energy Solutions
          </h2>

          <span className="inline-flex items-start gap-1 text-[16px] font-normal text-[#003034] whitespace-nowrap lg:pb-1">
            <sup className="mt-1.5 text-[10px] font-medium opacity-90">04</sup>
            <span>Articles &amp; Blog</span>
          </span>
        </motion.div>

        {/* Main Content Grid: Left 564x358 image + Right 4 stacked rows */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[564px_1fr] lg:gap-[24px] lg:items-start">
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={SPRING_TACTILE}
            onClick={() => onSelectArticle(activeArticle)}
            className="relative aspect-[16/10] sm:aspect-auto sm:h-[358px] w-full cursor-pointer overflow-hidden rounded-[20px] bg-[#003034]"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.img
                key={activeArticle.id}
                src={activeArticle.image}
                alt={activeArticle.alt}
                initial={{ opacity: 0.25, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.25, scale: 1.02 }}
                transition={{ duration: 0.45, ease: EASE_OUT_EXPO }}
                style={{ objectPosition: activeArticle.objectPosition }}
                className="h-full w-full object-cover"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(0,48,52,0) 58%, rgba(0,48,52,0.5) 100%)",
              }}
            />
          </motion.div>

          {/* Right Article Rows */}
          <div className="flex flex-col lg:min-h-[358px]">
            {ARTICLES.map((article, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={article.id}
                  onClick={() => setActiveIndex(idx)}
                  className="cursor-pointer border-b border-[#003034]/32 py-5 first:pt-0 lg:py-[22px] lg:first:pt-0"
                >
                  <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
                    <div className="min-w-0 flex-1">
                      <h3
                        className={`text-[21px] sm:text-[23px] font-normal leading-[1.24] tracking-[-0.02em] transition-colors duration-200 ${
                          isActive
                            ? "text-[#003034]"
                            : "text-[#030303]/64 hover:text-[#003034]"
                        }`}
                      >
                        {article.title}
                      </h3>

                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.div
                            key="excerpt"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                              transition: {
                                height: { duration: 0.4, ease: ACCORDION_EASE },
                                opacity: {
                                  duration: 0.28,
                                  delay: 0.06,
                                  ease: "easeOut",
                                },
                              },
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                              transition: {
                                opacity: { duration: 0.14, ease: "easeIn" },
                                height: {
                                  duration: 0.3,
                                  delay: 0.03,
                                  ease: ACCORDION_EASE,
                                },
                              },
                            }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-[400px] pt-3 text-[14.5px] leading-[1.52] text-[#030303]/64">
                              {article.excerpt}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectArticle(article);
                      }}
                      className="shrink-0 cursor-pointer border-b border-[#003034] pb-0.5 text-[14.5px] font-normal text-[#003034] transition-opacity hover:opacity-65 whitespace-nowrap"
                    >
                      Read More
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
